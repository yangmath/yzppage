# 杨志鹏个人主页维护指南

[查看网站](https://www.yzpmath.com/) · [打开网页版编辑器](https://github.dev/yangmath/yzppage) · [查看修改历史](https://github.com/yangmath/yzppage/commits/main/)

**改一句话**，点下表中的文件，点击右上角的铅笔，搜索页面上的原文，修改后点 **Commit changes**。确认提交到 `main` 后，等待网站部署，再打开对应页面检查。网站直接使用这些 HTML 文件，无需编译。

**改多个页面**，在仓库首页按英文句号 `.` 打开网页版编辑器。Mac 上按 `⌘ F` 搜当前文件，按 `⌘ ⇧ F` 搜全站。在搜索结果中跳过 `yzpweb-old/`。改好后打开左侧 **Source Control**，点文件旁的 `+`，填写说明并点 **Commit & Push**。

## 去哪里改

| 内容 | 打开文件 | 搜索关键词 |
| --- | --- | --- |
| 首页简介、研究摘要、代表作、邮箱 | [index.html](index.html) | 首页首屏、首页短简介、首页代表作、首页联系方式 |
| 个人介绍、学历、工作、荣誉 | [about.html](about.html) | 个人简介、教育经历、工作经历、荣誉与奖励 |
| 研究方向与项目 | [research.html](research.html) | 研究方向、科研项目、项目编号 |
| 著作、论文、预印本 | [publications.html](publications.html) | 著作、已发表与待刊论文、预印本、题名或 arXiv 编号 |
| 学生、获奖、课程 | [teaching.html](teaching.html) | 学生姓名、竞赛指导、本科课程、研究生课程 |
| 报告、参会、审稿 | [academic-life.html](academic-life.html) | 会议报告、受邀讨论班报告、参会记录、学术服务 |
| PDE 讨论班 | [pde-seminar.html](pde-seminar.html) | 报告人姓名、年份或 `seminar-entry` |
| 云师大会议列表 | [ynnu-events.html](ynnu-events.html) | 会议中英文名称或 `event-entry` |
| 会议日程、摘要、名单 | 列表中会议标题的 `href` 所指文件，例如 [第三届讲习班](conference-yawm2026.html) | 短期课程、邀请报告、日程表 |
| AI4Math | [ai4math.html](ai4math.html) | 我的观点、学术动态、数学工具 |
| 邮箱和地址 | [contact.html](contact.html) | 联系方式、邮箱地址 |

`<!-- 中文说明 -->` 只在源文件里显示。复制一条记录时，从开始标签复制到同名的结束标签。只改文字时，保留周围的标签和引号。链接的地址在 `href` 里，访客看到的文字在 `>` 和 `</a>` 之间。

## 更新论文

打开 [论文总表](publications.html)，找题名中有辨识度的几个词，或搜 arXiv 编号。

- **新增**。在 `id="preprints"` 或 `id="published"` 对应的 `paper-list` 内，复制一整篇 `<article class="paper" …>` 到 `</article>`，粘贴到想显示的位置。替换题名、作者和链接。若有 `data-year`，一并更新年份。若有 `data-search`，替换或删掉原文的数学检索别名。
- **预印本录用**。剪切整个 `article`，移入 `id="published"` 下的 `paper-list`。在作者下一行补上期刊信息。已有 arXiv 全文链接可继续保留。
- **正式出版**。把 `to appear in` 那一行换成正式卷期、年份和页码或文章号。若有 DOI，将题名链接改为 DOI 地址。
- **删除**。只删该篇的整个 `article`。保留外层的 `paper-list` 和 `section`。

两组都从 1 开始编号。网页按条目顺序自动计算编号、各组篇数及总数。**保留空的 `paper-number`，不用填写数字。** 搜索和筛选时编号保持不变。著作不计入论文总数。

下面是一个可复制的预印本模板。把题名、作者和两处 `ARXIV_ID` 换成实际内容。

```html
<article class="paper">
  <div class="paper-meta"><span class="paper-number"></span></div>
  <div class="paper-content">
    <h3><a href="https://arxiv.org/abs/ARXIV_ID" target="_blank" rel="noopener">论文题名</a></h3>
    <p class="authors">合作者; <strong>Yang, Zhipeng</strong>.</p>
  </div>
  <div class="paper-actions">
    <a class="paper-link" href="https://arxiv.org/pdf/ARXIV_ID" target="_blank" rel="noopener">PDF</a>
  </div>
</article>
```

录用时可在作者下一行加入下面这行，替换期刊缩写。

```html
<p class="paper-journal">to appear in <strong>期刊缩写</strong>.</p>
```

同一篇论文若也出现在首页的 **Selected work** 或某位学生名下，需在 [首页](index.html) 和 [教学页](teaching.html) 分别检查。这两处可以保留各自的写法。

## 更新学生、荣誉和项目

- **学生**。先搜入学年或姓名。已有展开栏时，在该生的 `<ul>` 内添加一行 `<li>获奖或论文信息</li>`。若原来只有姓名，把原来的 `<p class="student-name" …>` 整行换成下面的结构。竞赛总表单独维护。
- **个人荣誉**。在 [about.html](about.html) 搜“荣誉与奖励”，将新的 `<li>奖项名称、单位和年份</li>` 放在该列表最前面。
- **项目**。在 [research.html](research.html) 搜“科研项目”，复制一个完整的 `li`。日期有两处写法，例如 `<time datetime="2026-08">2026.08</time>`，改起止月份时两处一起改。再核对项目编号、金额和角色。

```html
<details class="student-details" lang="zh">
  <summary>学生姓名</summary>
  <ul>
    <li>第一条获奖或论文信息</li>
  </ul>
</details>
```

## 更新报告和会议

- **个人报告或参会**。在 [academic-life.html](academic-life.html) 的对应栏目复制包含 `dated-entry` 的整个 `li`，分别填写日期和地点等信息。
- **PDE 讨论班**。在 [pde-seminar.html](pde-seminar.html) 对应年份下复制完整的 `<article class="seminar-entry">`。核对北京时间、`datetime`、报告人链接、单位、题名、摘要和个人简介。新开一年时，给年度 `section` 设置新的 `id`，并在年份导航增加同名的 `#` 链接。
- **云师大会议**。在 [ynnu-events.html](ynnu-events.html) 对应年份下复制一个 `event-entry`，换成唯一的 `id`。只有名称时可直接写标题。有详情页时再加链接。新建详情页请一起改页签标题、页面简介、分享信息、正式网址，并在 [sitemap.xml](sitemap.xml) 添加新网址。

## 上传简历、照片和论文附件

在对应目录点击 **Add file → Upload files**，上传后提交。文件名区分大小写。

| 文件 | 位置和注意事项 |
| --- | --- |
| 简历 | 在仓库根目录同名替换 [ZhipengCV.pdf](ZhipengCV.pdf)，首页与个人介绍页共用这份文件。 |
| 肖像 | 同名替换 [assets/portrait.jpg](assets/portrait.jpg)，建议用方形照片。 |
| 论文 PDF | 先查 [PDF 文件名对照表](pdf/README.md)。有 arXiv 直链的论文无需另传。 |
| 论文海报 | 先查 [海报文件名对照表](posters/README.md)。改扩展名时同步改论文页的链接。 |

新附件先上传，再加链接。文件名以论文页中按钮的 `href` 为准，和论文编号无关。新增或改名时一并更新对照表。目录中只有说明文件时，下载链接会返回 404。

## 提交前后

1. 检查修改范围。换邮箱时，同时核对可见文字、`mailto:` 和其他页面的同一邮箱。导航也由各页分别维护。
2. 日常改内容只需编辑对应的 HTML。样式在 CSS 中，菜单、旧书签跳转、论文统计和筛选在 [script.js](script.js) 中。**[yzpweb-old](yzpweb-old/) 是旧版备份，保持原样。**
3. 提交到 `main` 后，在[正式网站](https://www.yzpmath.com/)打开刚改的页面，核对文字、链接和附件。若仍显示旧内容，可稍后按 `⌘ ⇧ R` 刷新。
4. 若误改，打开文件的 **History**，找到上一次正确版本，复制需要恢复的内容，改回并重新提交。恢复某个条目时只替换该条目，以免覆盖其他更新。
