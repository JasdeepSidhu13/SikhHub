import { NEWS_KIND_LABEL, currentNewsWeek, newsWeeks, type NewsItem, type NewsWeek } from "../data/news";
import { themeById } from "../data/themes";
import { esc } from "../lib/html";
import { asset, href, routes } from "../lib/paths";

export function shaheediCover(): string {
  return `
    <section class="parkash-cover is-shaheedi" id="shaheedi">
      <img class="parkash-bg" src="${asset("/media/gurdwaras/fatehgarh.jpg")}" alt="Gurdwara Fatehgarh Sahib, Sirhind, where the younger Sahibzade were martyred" />
      <div class="parkash-shade"></div>
      <div class="wrap parkash-copy">
        <p class="parkash-kicker">Shaheedi week · 21–28 December 2026</p>
        <p class="parkash-eyebrow">The Sahibzade</p>
        <h1>The Sahibzade still stand in the ardas.</h1>
        <p class="parkash-lede">Sri Guru Gobind Singh Ji emptied Anandpur Sahib on 6 Poh. At the Sarsa the family was cut in the flood. Baba Ajit Singh and Baba Jujhar Singh — eighteen and fourteen — rode out of the garhi at Chamkaur and fell with forty Sikhs. Baba Zorawar Singh, nine, and Baba Fateh Singh, six, were taken with Mata Gujri Ji to Sirhind. They refused Islam. Wazir Khan had them bricked alive. Mata Gujri died the same night in the Thanda Burj. The ardas names all four sons, and their grandmother, every day. This week the Panth walks that map again: Chamkaur, then Fatehgarh Sahib, then Jyoti Sarup.</p>
        <blockquote class="parkash-strike">Nine years old and six refused a governor’s religion.</blockquote>
        <div class="parkash-bani">
          <article>
            <p class="kicker">Vadde Sahibzade</p>
            <h2>Baba Ajit Singh</h2>
            <p>Eighteen. The first sally from the garhi at Chamkaur. A son of Guru Gobind Singh sent out because the siege had no other move. Katalgarh keeps his pyre.</p>
          </article>
          <article>
            <p class="kicker">Vadde Sahibzade</p>
            <h2>Baba Jujhar Singh</h2>
            <p>Fourteen. He asked to go after his brother. Guru Gobind Singh sent him. He fell on the same field. The ardas does not rank them. It names both.</p>
          </article>
          <article>
            <p class="kicker">Chhote Sahibzade</p>
            <h2>Baba Zorawar Singh</h2>
            <p>Nine. Held in the Thanda Burj with his grandmother, then stood in Wazir Khan’s court. He would not bow. The wall at Fatehgarh Sahib is his charge-sheet.</p>
          </article>
          <article>
            <p class="kicker">Chhote Sahibzade</p>
            <h2>Baba Fateh Singh</h2>
            <p>Six. The youngest son of Guru Gobind Singh. He stood with Baba Zorawar Singh and refused the same offer. Banda Singh Bahadur later named the town Fatehgarh — fort of victory — over that refusal.</p>
          </article>
        </div>
        <div class="parkash-charges">
          <article>
            <p class="kicker">Sakhi · Anandpur and the Sarsa</p>
            <h2>The forts emptied</h2>
            <p>The hill rajas and the Mughal posts had closed on Anandpur Sahib. After a long siege Sri Guru Gobind Singh Ji left the five forts — Anandgarh, Lohgarh, Holgarh, Fatehgarh, Kesgarh — under a promise of safe passage that did not hold. On 6 Poh the Khalsa walked out of a city it had built. The Nishan Sahib came down from a keep. It did not come down from the Panth.</p>
            <p>At the Sarsa the winter river rose. The family of Guru Gobind Singh was separated in the crossing. Mata Gujri Ji and the two younger Sahibzade were cut from the Guru’s column. Sikh memory holds that the household cook, Gangu, later handed them to the Mughal post. Chamkaur was still ahead for the rest. Sirhind was already waiting for the children.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Chamkaur</p>
            <h2>Forty in the garhi</h2>
            <p>A small mud fort. A Mughal host. Forty Sikhs. Guru Gobind Singh directed the Battle of Chamkaur from that garhi. Baba Ajit Singh rode out first and fell. Baba Jujhar Singh asked for the next sally and fell. Three of the original Panj Pyare — Bhai Himmat Singh, Bhai Mohkam Singh, Bhai Sahib Singh — were spent on the same field. The elder Sahibzade did not die a private death. They died a Khalsa action.</p>
            <p>Gurdwara Katalgarh Sahib marks their pyre. From Damdama Sahib at Chamkaur, Guru Gobind Singh took the sangat’s hukam and left at night with Bhai Daya Singh, Bhai Dharam Singh, and Bhai Maan Singh. Machhiwara was ahead. The sons were already shaheed. This week, 21–23 December, the jor mela sits on that ground again.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Thanda Burj</p>
            <h2>The cold tower</h2>
            <p>Mata Gujri Ji kept Baba Zorawar Singh and Baba Fateh Singh through flight, capture, and the Thanda Burj at Sirhind. She had already given a husband — Guru Tegh Bahadur — to Delhi’s sword in 1675. In the cold tower she kept two grandsons who were nine and six. The tower is not a footnote. It is where a grandmother held the Khalsa’s children until the court called them.</p>
            <p>Wazir Khan of Sirhind offered them Islam, land, and a governor’s favour. They refused. The offer was the test. The refusal is why the Panth still tells this sakhi to children — not as a tale of pity, as a constitution. A six-year-old who will not sell the Name is why Fatehgarh Sahib exists.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Sirhind</p>
            <h2>The wall, then the fire</h2>
            <p>Wazir Khan had Baba Zorawar Singh and Baba Fateh Singh bricked alive. That was the method. Fatehgarh Sahib is that wall, raised as a gurdwara on the ground where a Mughal governor murdered children of Guru Gobind Singh’s house. Mata Gujri died the same night. Diwan Todar Mal bought the cremation ground at a price of gold coins stood on edge — a tariff meant to be impossible. Gurdwara Jyoti Sarup stands on that purchase.</p>
            <p>In 1710 Banda Singh Bahadur took Sirhind, killed Wazir Khan at Chappar Chiri, and named the place Fatehgarh. The town’s name is not a later caption. It is a hukam after a child-murder. Every December the Panth occupies the wall and the pyre. The jor mela is not a fair. It is a yearly return to the crime scene the flag refused to leave.</p>
          </article>
        </div>
        <p class="parkash-close">Chamkaur is filling tonight. Fatehgarh Sahib waits for the 26th. Langar is plain. The siropa is put away. Walk the garhi. Walk the wall. Then say the ardas as if the names still cost something. That is how the Panth keeps the Sahibzade — not as a greeting, as a spine.</p>
        <div class="hero-actions parkash-actions">
          <a class="btn btn-primary" href="${href(routes.gurdwara("chamkaur-katalgarh"))}">Chamkaur</a>
          <a class="btn btn-ghost" href="${href(routes.gurdwara("fatehgarh"))}">Fatehgarh Sahib</a>
          <a class="btn btn-ghost" href="${href(routes.gurdwara("jyoti-sarup"))}">Jyoti Sarup</a>
          <a class="btn btn-ghost" href="${href(routes.gurdwara("anandgarh"))}">Anandpur Sahib</a>
        </div>
      </div>
    </section>`;
}

export function gurpurabCover(): string {
  return `
    <section class="parkash-cover" id="gurpurab">
      <img class="parkash-bg" src="${asset("/media/gurdwaras/nankana.jpg")}" alt="Gurdwara Janam Asthan, Nankana Sahib, the birthplace of Guru Nanak" />
      <div class="parkash-shade"></div>
      <div class="wrap parkash-copy">
        <p class="parkash-kicker">557th Parkash Purab · 24 November 2026</p>
        <p class="parkash-eyebrow">Sri Guru Nanak Dev Ji</p>
        <h1>Guru Nanak’s Parkash still lights the world.</h1>
        <p class="parkash-lede">Sri Guru Nanak Dev Ji was born in 1469 at Rai Bhoi di Talwandi — Nankana Sahib — to Mehta Kalu and Mata Tripta. The Panth keeps that Parkash as a living light, not a birthday. Guru Nanak gave Sikhi its first word, Ik Onkar; composed Japji Sahib, with which Guru Granth Sahib still opens; walked the udasis with Bhai Mardana’s rabab; and at Kartarpur founded a town where sangat, kirat, and langar sat on one floor. His bani remains the first voice of the Granth. His life remains the first map. Five hundred and fifty-seven years later the lamps are lit. The work is to sit as Guru Nanak sat.</p>
        <blockquote class="parkash-strike">Japji Sahib is how Guru Nanak taught the world to begin.</blockquote>
        <div class="parkash-bani">
          <article>
            <p class="kicker">Bani</p>
            <h2>Japji Sahib</h2>
            <p>The opening of Guru Granth Sahib. The Mul Mantar — Ik Onkar, Satnam — then the stanzas by which a Sikh still learns how to stand before the One, without a priest holding the door.</p>
          </article>
          <article>
            <p class="kicker">Bani</p>
            <h2>Asa di Var</h2>
            <p>Guru Nanak asked why a woman should be called inferior, when every king, every saint, every body entered the world through her. The shabad is not a later reform. It is in the Granth.</p>
          </article>
          <article>
            <p class="kicker">Bani</p>
            <h2>Sidh Gosht</h2>
            <p>At Achal, Guru Nanak answered the yogis who had left the household. The Name was not a cave. Kirat and the sangat were the path. The Granth keeps that dialogue.</p>
          </article>
          <article>
            <p class="kicker">Bani</p>
            <h2>Babarvani</h2>
            <p>When Babur’s army sacked Saidpur, Guru Nanak did not write a court hymn. He named the wound: the women dragged away, the Punjab broken. The verses are witness, not ornament.</p>
          </article>
        </div>
        <div class="parkash-charges">
          <article>
            <p class="kicker">Sakhi · Sacha Sauda</p>
            <h2>The true bargain</h2>
            <p>Mehta Kalu sent Guru Nanak, still a youth, to trade with a sum of money. On the road Guru Nanak met hungry sadhus, spent the capital on food, and called the outlay sacha sauda — the true bargain. Gurdwara Sacha Sauda at Farooqabad still stands on that account. Dasvandh and langar both begin in this arithmetic: feeding people is the only trade that balances.</p>
            <p>The father’s ledger wanted profit. Guru Nanak kept the other books. A child who treated the hungry as the correct purchase is why the Panth still tells this sakhi to children. Langar is not European charity. It is a correct trade, named before any takht existed.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Sultanpur Lodhi</p>
            <h2>Three days in the Bein</h2>
            <p>Guru Nanak kept the Modikhana at Sultanpur Lodhi, accounts for Daulat Khan’s stores, in a working market town. Then he entered the Bein and was gone three days. He came out with the sentence that still organises Sikh life: not Hindu, not Musalman — a third path. Tradition holds that Guru Nanak sat after that under the ber tree. Gurdwara Ber Sahib marks the bank. The udasis started from here.</p>
            <p>Japji Sahib is the fruit of that crossing. Guru Nanak did not return to the Modikhana as anyone’s sectarian. He named a path that would need its own book, its own langar, and its own flag. Kartarpur would be the last courtyard. Sultanpur is the first departure.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Eminabad</p>
            <h2>Bhai Lalo’s house</h2>
            <p>At Saidpur, the town now called Eminabad, the janamsakhis place Guru Nanak in the house of Bhai Lalo, a carpenter, rather than at the feast of Malik Bhago. Guru Nanak ate the coarse bread of honest labour. The rich man’s plate, the sakhi says, ran with blood. Then Babur’s army sacked the town. Guru Nanak was taken with the captives, and sat on a bed of rori — pebbles. Gurdwara Rori Sahib marks that sitting.</p>
            <p>Babarvani in Guru Granth Sahib is the documentary core of that week: invasion named in shabad, not in a fresco. A state that prefers Guru Nanak as a harmless mystic has to walk past this courtyard. The pebbles are not gentle. The carpenter’s house is the theology.</p>
          </article>
          <article>
            <p class="kicker">Sakhi · Kartarpur</p>
            <h2>The last courtyard</h2>
            <p>Guru Nanak founded Kartarpur on the Ravi and spent his last years in the fields. Sangat and pangat on one plane. Kirat as worship. Langar as the public law. His Jyoti Jot was in 1539. The Darbar Sahib that stands at Kartarpur is that courtyard raised in marble and a Nishan Sahib. On udasi, Sikh memory also holds the halt at Hasan Abdal, where Guru Nanak stopped a stone with his hand and a spring rose — Panja Sahib, still on the Grand Trunk Road.</p>
            <p>Guru Nanak did not end as a wandering guest. He sat. He made a town. He left a Granth that begins in his voice, and a floor that still admits no second plate for a throne. The corridor to that courtyard is a file. The sitting is not.</p>
          </article>
        </div>
        <p class="parkash-close">Tonight Harmandir Sahib is lit. Nankana Sahib is full. Kartarpur waits across a locked corridor. Recite Japji Sahib. Then take your place in the row. That is how the Panth keeps Guru Nanak’s Parkash — not as a greeting, as a life.</p>
        <div class="hero-actions parkash-actions">
          <a class="btn btn-primary" href="${href(routes.gurdwara("nankana-janam"))}">Nankana Sahib</a>
          <a class="btn btn-ghost" href="${href(routes.gurdwara("ber-sahib"))}">Ber Sahib</a>
          <a class="btn btn-ghost" href="${href(routes.gurdwara("kartarpur"))}">Kartarpur</a>
          <a class="btn btn-ghost" href="${href(routes.feat("sangat-pangat"))}">Sangat and pangat</a>
        </div>
      </div>
    </section>`;
}

function kindChip(kind: NewsItem["kind"]): string {
  return `<span class="kind kind-news-${kind}">${esc(NEWS_KIND_LABEL[kind])}</span>`;
}

export function newsCard(item: NewsItem, featured = false): string {
  const related = (item.themeIds ?? [])
    .map((id) => themeById[id])
    .filter(Boolean)
    .slice(0, 1);
  return `
    <article class="news-card${featured ? " is-lead" : ""}">
      <div class="news-cover">
        <img src="${asset(item.image)}" alt="${esc(item.imageAlt)}" />
        ${kindChip(item.kind)}
      </div>
      <div class="news-copy">
        <p class="news-meta"><time>${esc(item.date)}</time></p>
        <h3>${esc(item.headline)}</h3>
        <p>${esc(item.dek)}</p>
        <p class="news-foot">
          <a class="ext" href="${esc(item.url)}" rel="noopener noreferrer" target="_blank">${esc(item.source)} — open the original</a>
          ${related
            .map((theme) => `<a href="${href(routes.issue(theme.id))}">In this archive: ${esc(theme.title)}</a>`)
            .join("")}
        </p>
      </div>
    </article>`;
}

export function newsWeekBlock(week: NewsWeek, compact = false): string {
  const [lead, ...rest] = week.items;
  if (!lead) return "";
  if (compact) {
    return `
      <div class="news-grid">
        ${week.items.map((item) => newsCard(item)).join("")}
      </div>`;
  }
  return `
    <div class="news-spread">
      ${newsCard(lead, true)}
      <div class="news-stack">
        ${rest.map((item) => newsCard(item)).join("")}
      </div>
    </div>`;
}

export function newsDeskPreview(): string {
  const week = currentNewsWeek;
  return `
    <section class="section section-cream" id="news">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="kicker">${esc(week.label)}</p>
            <h2>News</h2>
            <p>${esc(week.summary)}</p>
          </div>
          <a class="btn btn-navy" href="${href(routes.news)}">All news</a>
        </div>
        ${newsWeekBlock(week)}
        <p class="news-note">Extracted every Monday from the papers, then edited from a Sikh standpoint. Each item opens the original. Sikh issues, below, is the same fight — dated.</p>
      </div>
    </section>`;
}

export function newsIndexView(): string {
  return `
    ${shaheediCover()}
    ${newsWeeks
      .map(
        (week, index) => `
    <section class="section${index % 2 ? " section-cream" : ""}" id="${esc(week.id)}">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="kicker">${esc(week.kicker)}</p>
            <h2>${esc(week.label)}</h2>
            <p>${esc(week.summary)}</p>
          </div>
        </div>
        ${newsWeekBlock(week, index > 0)}
      </div>
    </section>`,
      )
      .join("")}
    <section class="section">
      <div class="wrap">
        <p class="news-note">SikhHub is a non-profit archive. The desk extracts every Monday from published originals, then edits from a Sikh standpoint. It does not replace the papers. It sits beside them.</p>
        <p><a class="btn btn-navy" href="${href(routes.issues)}">Open Sikh issues</a> <a class="btn btn-ghost" href="${href(routes.about)}#contact" style="color:var(--navy);border-color:var(--navy)">Send a story</a></p>
      </div>
    </section>`;
}
