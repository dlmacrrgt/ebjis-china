# assets/files

这里用于存放**已获得授权、已匿名化**的站内资料，例如：

- 课程讲义（PDF）
- 病例讨论资料（脱敏 PDF / PPTX）
- 诊断路径图、核对清单（PDF）
- 推荐阅读清单（PDF）

## 使用方式

1. 将文件放在本目录，例如 `pji-diagnostic-pathway.pdf`；
2. 打开 `assets/js/resources.data.js`，找到对应条目；
3. 将 `status` 改为 `"available"`；
4. 将 `url` 改为 `"assets/files/pji-diagnostic-pathway.pdf"`；
5. 刷新页面验证下载/打开是否正常。

## 上线前检查

- [ ] 作者 / 讲者已书面授权本站发布
- [ ] 病例资料已去标识化，无患者姓名、住院号、面部特征等可识别信息
- [ ] 图片、表格、引用均已确认版权
- [ ] 文件命名清晰、无空格，使用英文或拼音
- [ ] 文件大小适中（建议单个 PDF < 20MB）
