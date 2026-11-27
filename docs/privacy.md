# Yoread 隐私说明

## GitHub 界面汉化

开启汉化时，浏览器会请你授权 Yoread 访问 `github.com`。汉化开关和档位保存在浏览器的本地扩展存储中。Yoread 使用安装包内的词库在本机替换界面文案。为恢复原文而保留的文案在当前页面内存中，页面关闭后释放。界面汉化不会将网页内容发送到翻译服务。关闭汉化会恢复原文，并请求浏览器移除这项站点访问权限。

## Chrome 网页正文翻译

Chrome 版支持使用你自己的 DeepSeek API Key。Yoread 把 Key 和扩展设置保存在浏览器的本地扩展存储中。测试连接时，扩展使用 Key 向 DeepSeek 发送固定短句 `Hello, world.`。

每次打开网页后，首次点击翻译需要你确认发送。在 GitHub 页面手动翻译时，待译内容也包括可见的工作流名称、链接、按钮等界面文字。代码块、运行日志和输入框内的草稿会跳过。确认后，扩展会把待译文字片段通过 HTTPS 直接发送到 `api.deepseek.com`，同页重试或翻译新增内容可继续发送。刷新或切换页面后会再次询问。Key 用于认证请求。扩展不会在请求正文中附带网页地址，也不会转发网站的 Cookie 或请求头。DeepSeek 对收到的数据的处理见其开放平台隐私政策。 [DeepSeek 开放平台隐私政策](https://cdn.deepseek.com/policies/zh-CN/deepseek-open-platform-privacy-policy.html)

Yoread 没有接入统计或广告服务。你可以在弹窗设置中清除已保存的 Key。恢复原文会撤销本页的译文展示，已经发送到翻译服务的请求由该服务处理。

## 反馈

如需报告问题，请提供浏览器、Yoread 版本和可复现步骤。公开反馈中请勿粘贴 API Key、私有页面正文或含敏感内容的截图。 [Yoread 问题反馈](https://github.com/kingjian0801/yoread/issues/new)
