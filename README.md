# 金榜 · Jinbang Focus

Set a focus timer on a hanging scroll. As you work, the scroll rolls up and the incense burns down. When the gong sounds, a lantern lights in the courtyard.

> For a fully immersive Jinbang experience, please download and install the [**Jinbang theme**](https://community.obsidian.md/themes/jinbang). It brings the timer’s warm paper and dark ink palettes to your notes.

![Jinbang Focus during a session in Daybreak](./screenshots/daybreak.png)

## Your first session

1. In Obsidian, open **Settings → Community plugins → Browse**. Search for **Jinbang Focus**, install it and choose **Enable**.
2. Select the timer icon or run **Jinbang Focus → Open the focus timer** from the command palette.
3. Choose **Focus**, set **Minutes** between 1 and 720, and select **Start focus**. To begin later, choose **At time…** and set a local time.
4. Close the panel and write. On desktop the status bar shows the remaining time. Keep Obsidian open for the alert. The device may suspend sounds or background timers. When you return, the timer checks the saved end time.

Open **Courtyard** to add a task. Select its circle to assign the next session. Check its square to add a 成 seal. The **Golden list** shows today’s sessions by task. Its sample data stays separate from your work.

![The scroll, lanterns and a welcome message at night](./screenshots/nightfall.png)

The previews arrange the timer, courtyard and greeting side by side. In Obsidian, the timer and courtyard share a scrollable panel and greetings appear as small notices. The plugin follows Obsidian’s light and dark modes. It works with the default theme or the optional [Jinbang theme](https://github.com/alex3l3t33/obsidian-jinbang).

## Progress in the courtyard

Each focus session adds a lantern and a bamboo segment. Reach your daily goal and the carp leaps through the Dragon Gate. A 15-minute break becomes available after every four completed focus sessions. Change your daily goal from 1 to 12 in the courtyard.

The ranks for the first four sessions of the day are 秀才, 举人, 进士 and 状元. The illustrations are inspired by the imperial examinations. The ranks are a playful measure of practice.

| Moment | Scroll | Pinyin | English |
| --- | --- | --- | --- |
| Start | 一马当先 | yì mǎ dāng xiān | Take the lead. |
| Focus | 专心致志 | zhuān xīn zhì zhì | Give it your full attention. |
| Break | 劳逸结合 | láo yì jié hé | Balance work with rest. |
| Finish | 马到成功 | mǎ dào chéng gōng | Swift success! |
| Break over | 整装待发 | zhěng zhuāng dài fā | Ready to go again. |

[马到成功](https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=-100418) means to succeed quickly and smoothly. As a wish, it reads “May success come swiftly!” When a focus session ends, the shorter “Swift success!” celebrates what you just finished.

[一炷香](https://dict.concised.moe.edu.tw/dictView.jsp?ID=40166&la=0&powerMode=0) (yí zhù xiāng) is the time it takes an incense stick to burn. The illustration follows the length of your session.

[鲤鱼跃龙门](https://dict.idioms.moe.edu.tw/idiomView.jsp?ID=10847&la=0&webMd=2) (lǐ yú yuè lóng mén) describes a breakthrough after hard work. In the legend a carp clears the Dragon Gate and becomes a dragon. The courtyard celebrates your daily goal with that transformation.

## Welcome messages

Explore 60 Chinese sayings with pinyin and English, or write your own greetings. By default, one message appears on opening the vault and after five minutes away. In **Settings → Jinbang Focus**, change the interval, turn off startup or return greetings, choose one of ten topics or add one personal line per message. Clear your custom lines to return to the built-in collection. The **Show now** button previews the next message.

## A calendar that follows the day

**Device calendar** uses the calendar reported by the system’s date formatter. When it reports a Chinese calendar, Jinbang reads the lunar year and date directly. On a Gregorian system, Jinbang uses the local civil date to look up the lunar year. You can also select **Gregorian** or **Chinese lunar**. The date refreshes at local midnight and when the window regains focus.

For 2025 through 2038, the Gregorian conversion uses lunar month boundaries from the [Hong Kong Observatory](https://www.hko.gov.hk/en/gts/time/conversion1_text.htm), including leap months. Other years use the device’s Chinese-calendar formatter. A device that reports only the Gregorian calendar can still display lunar dates through the selector.

The year changes on Lunar New Year. For example, February 5, 2027 is in the Horse year and [February 6, 2027](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf) starts the Goat year. Open **Zodiac greetings** to preview two wishes for each of the twelve signs. Select **Current year** to return to today. Some New Year wishes use a playful substitution for a familiar character.

## Local data and privacy

The companion keeps its clock, up to 80 tasks, the latest 400 sessions and saying history in Obsidian’s local storage for this vault. Custom greetings and preferences are stored in the plugin settings file and may sync if you sync those settings. The code makes no network requests. Ko-fi opens only when you follow the support link.

## Manual installation

Download `manifest.json`, `main.js` and `styles.css` from the [latest release](https://github.com/alex3l3t33/obsidian-jinbang-focus/releases/latest). Place the three files in `.obsidian/plugins/jinbang-focus/` in your vault. Reload Obsidian and enable **Jinbang Focus** in **Community plugins**.

## Development

Use Node.js 20 or newer. There are no third-party packages to install. Run `npm run build` to assemble the JavaScript in `src/` in a fixed order. Run `npm test` to check the clock, rewards, greeting lifecycle, calendar, metadata and embedded assets. Obsidian provides the runtime API.

## License and support

[MIT](./LICENSE) · Alex Charbit · [Support Jinbang on Ko-fi](https://ko-fi.com/alexandre42682)
