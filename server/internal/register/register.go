// Package register 向运维控制台上报本服务实例的注册信息（中立纳管）。
// 平台只据此登记部署单元与实例身份，不反推业务拓扑；OPS_REGISTRY_URL 为空则不上报。
package register

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"time"
)

// Service 描述本服务的静态部署元信息与实例身份。
type Service struct {
	Name        string
	Category    string
	Endpoint    string
	Proto       string
	HealthPath  string
	VersionPath string
	ImageRepo   string
	Repo        string
	Branch      string
	InstanceID  string
	Role        string
	Version     string
	Commit      string
}

// Start 启动定时上报 goroutine；未配置 OPS_REGISTRY_URL 时直接返回。
// ctx 取消时上报协程随之退出。
func Start(ctx context.Context, svc Service) {
	url := os.Getenv("OPS_REGISTRY_URL")
	if url == "" {
		return
	}
	if svc.Proto == "" {
		svc.Proto = "http"
	}
	if svc.Category == "" {
		svc.Category = "service"
	}
	interval := 30 * time.Second
	if sec := envInt("OPS_REGISTER_SEC", 30); sec > 0 {
		interval = time.Duration(sec) * time.Second
	}

	opt := options{
		url:      url,
		token:    os.Getenv("OPS_AGENT_TOKEN"),
		interval: interval,
		svc:      svc,
	}
	go worker(ctx, opt)
}

type options struct {
	url      string
	token    string
	interval time.Duration
	svc      Service
}

func worker(ctx context.Context, opt options) {
	push := func() {
		if err := post(ctx, opt); err != nil {
			log.Printf("[register] 上报失败: %v", err)
		}
	}
	push() // 启动即登记一次，避免等满一个周期才出现在控制台
	ticker := time.NewTicker(opt.interval)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			push()
		}
	}
}

func post(ctx context.Context, opt options) error {
	body, _ := json.Marshal(map[string]any{
		"name":        opt.svc.Name,
		"category":    opt.svc.Category,
		"endpoint":    opt.svc.Endpoint,
		"proto":       opt.svc.Proto,
		"healthPath":  opt.svc.HealthPath,
		"versionPath": opt.svc.VersionPath,
		"imageRepo":   opt.svc.ImageRepo,
		"repo":        opt.svc.Repo,
		"branch":      opt.svc.Branch,
		"instanceId":  opt.svc.InstanceID,
		"role":        opt.svc.Role,
		"version":     opt.svc.Version,
		"commit":      opt.svc.Commit,
	})

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, opt.url+"/api/register", bytes.NewReader(body))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	if opt.token != "" {
		req.Header.Set("X-Agent-Token", opt.token)
	}

	client := &http.Client{Timeout: 5 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return fmt.Errorf("register 返回 %s", resp.Status)
	}
	return nil
}

func envInt(key string, def int) int {
	if v := os.Getenv(key); v != "" {
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return def
}
