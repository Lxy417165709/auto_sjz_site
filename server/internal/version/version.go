// Package version 承载构建期通过 ldflags 注入的版本信息；
// 未注入时各字段保持空串，由运维平台按兜底口径处理。
package version

var (
	// Version 语义版本号，可由 CI 或镜像 tag 传入。
	Version string
	// Commit 构建对应的 git commit。
	Commit string
	// BuildTime 构建时间（RFC3339）。
	BuildTime string
)
