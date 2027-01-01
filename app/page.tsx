import Image from "next/image";
import Nav from "./components/Nav";

// Scattered tiles resolve into the greens and gold of Tessera’s mosaic.
const mosaicRows = [
  "    1   1  23 324 1 ",
  " 1   2  21344235431 ",
  "   1  3342543346332 ",
  "1   2432463425534421",
  "  2  1325435533242  ",
  "    1  23233462 31  ",
  "      1 1 22 13  1  ",
];
const tileColors = ["", "#29454b", "#315b50", "#438061", "#72a782", "#b7ceb0", "#e3bd78"];

function TesseraMosaic() {
  return (
    <svg className="solution-mark" viewBox="0 0 179 62" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      {mosaicRows.map((row, y) => (
        <g key={y} transform={`translate(0 ${y * 9})`}>
          {Array.from(row, (tile, x) => tile === " " ? null : (
            <rect key={x} x={x * 9} width="7" height="7" rx="1.35" fill={tileColors[Number(tile)]} />
          ))}
        </g>
      ))}
    </svg>
  );
}

// Echo the connected points on Alan’s landing page.
function AlanNetwork() {
  return (
    <svg aria-hidden="true" className="solution-mark" viewBox="0 0 120 42" preserveAspectRatio="xMaxYMid meet" fill="none">
      <g stroke="#81bbbc" strokeWidth="1" strokeLinejoin="round">
        <path opacity=".36" d="M4 24 25 10 42 31 57 6 79 26 98 11 115 23 93 36 79 26 62 36 42 31 18 35 25 10 57 6 98 11 93 36M4 24 42 31 79 26 115 23M25 10 79 26"/>
        <path opacity=".64" d="M4 24 25 10 42 31 68 18 98 11 115 23 M57 6 68 18 79 26 93 36 M68 18 62 36"/>
      </g>
      <path stroke="#d7b16a" opacity=".65" d="M4 24Q33 4 68 18Q85 24 98 11"/>
      <g fill="#80b0b4">
        <circle cx="4" cy="24" r="1.8"/>
        <circle cx="25" cy="10" r="2.4"/>
        <circle cx="18" cy="35" r="1.6"/>
        <circle cx="57" cy="6" r="2"/>
        <circle cx="62" cy="36" r="1.8"/>
        <circle cx="79" cy="26" r="2.3"/>
        <circle cx="93" cy="36" r="1.9"/>
        <circle cx="115" cy="23" r="1.8"/>
      </g>
      <g stroke="#dbb465" strokeOpacity=".52" fill="#1b2a39">
        <circle cx="42" cy="31" r="6"/>
        <circle cx="68" cy="18" r="7"/>
        <circle cx="98" cy="11" r="6"/>
        <circle cx="68" cy="18" r="10.5" strokeOpacity=".22"/>
      </g>
      <g fill="#ddb566">
        <circle cx="42" cy="31" r="2.6"/>
        <circle cx="68" cy="18" r="3.1"/>
        <circle cx="98" cy="11" r="2.6"/>
      </g>
    </svg>
  );
}

export default function Page() {
  return (
    <>
      <Nav />

      <section className="hero" id="top">
        <div className="hero-inner">
          <p className="hero-label settle">Advise &nbsp;·&nbsp; Build &nbsp;·&nbsp; Invest</p>
          <h1 className="settle settle-2">
            Marine Street solves complexity for companies that touch real estate.
          </h1>
          <p className="hero-sub settle settle-3">
            We provide senior real estate leadership, strategic advisory and hands-on engineering, working alongside the people who know your business.
          </p>
          <a href="#contact" className="hero-cta settle settle-4">Let&apos;s Connect</a>
        </div>
      </section>

      <section className="execute" id="execute">
        <div className="container">
          <p className="section-label">How We Execute</p>
          <h2 className="section-title">Advice, technology, and capital, connected.</h2>
          <ol className="flow">
            <li className="flow-step">
              <span className="flow-mark" aria-hidden="true"><b>{"/"}</b></span>
              <h3>Advise</h3>
              <p>
                We advise executive teams, boards and investors on real estate strategy, capital markets and technology. We work alongside management to execute strategy, extend the reach of senior judgment and, where needed, provide fractional executive leadership.
              </p>
            </li>
            <li className="flow-step">
              <span className="flow-mark" aria-hidden="true">{"/"}<b>{"/"}</b></span>
              <h3>Build</h3>
              <p>
                We bring real estate experience and systems engineering together to solve business problems, working alongside your team from strategy through implementation. We evaluate and connect existing technology, design custom software solutions and build automation and AI capabilities around the way your business operates.
              </p>
            </li>
            <li className="flow-step">
              <span className="flow-mark" aria-hidden="true">{"//"}<b>{"/"}</b></span>
              <h3>Invest</h3>
              <p>
                We invest alongside the operators and platforms we work with, where real estate and technology intersect. We look for opportunities where our operating experience and technical expertise give us a deeper understanding of risk and a distinct advantage in creating value.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="audience" id="audience">
        <div className="container">
          <h2 className="section-title">Who It&apos;s For</h2>
          <div className="audience-grid">
            <div className="audience-card">
              <h3>Companies That Use Real Estate</h3>
              <p>
                We work with multi-site businesses across logistics, retail and restaurants. We help leadership teams connect operating performance, real estate strategy and capital allocation to determine where to grow, reinvest or exit. We design and implement technology solutions, support existing teams and serve as a fractional Head of Real Estate when needed.
              </p>
            </div>
            <div className="audience-card">
              <h3>Real Estate Investors &amp; Operators</h3>
              <p>
                We work with investors, operators and family offices to refine investment strategy, allocate capital and improve execution. We design and implement technology solutions that connect relationships, investment decisions and operating performance. We also provide transaction support and fractional investment leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="view" id="view" aria-labelledby="view-heading">
        <div className="container view-grid">
          <div className="view-intro">
            <p className="section-label">Technology and adoption</p>
            <h2 className="section-title" id="view-heading">A View from Our Seat</h2>
            <p className="view-lede">Real estate runs on judgment and relationships built over years. Technology should give your people more time for both.</p>
          </div>
          <ol className="view-points">
            <li>
              <span className="view-number" aria-hidden="true">01</span>
              <div>
                <h3>Technology should multiply human interaction.</h3>
                <p>Let the system pull together the last three conversations. Make time for the fourth.</p>
              </div>
            </li>
            <li>
              <span className="view-number" aria-hidden="true">02</span>
              <div>
                <h3>Extend the reach of your best judgment.</h3>
                <p>Make the experience of your senior people available to everyone responsible for carrying out your strategy.</p>
              </div>
            </li>
            <li>
              <span className="view-number" aria-hidden="true">03</span>
              <div>
                <h3>Connect what your firm knows.</h3>
                <p>Bring relationships, information and decisions together so people can see what changed, who is responsible and what needs attention.</p>
              </div>
            </li>
            <li>
              <span className="view-number" aria-hidden="true">04</span>
              <div>
                <h3>Make each decision improve the next.</h3>
                <p>Compare what you expected with what happened. Carry that experience into the next decision.</p>
              </div>
            </li>
            <li>
              <span className="view-number" aria-hidden="true">05</span>
              <div>
                <h3>Keep what your firm learns.</h3>
                <p>Your knowledge, methods and operating history should stay with your organization as people and technology change.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="solutions" id="solutions" aria-labelledby="solutions-heading">
        <div className="container">
          <div className="solutions-intro">
            <div>
              <p className="section-label">Solutions</p>
              <h2 className="section-title" id="solutions-heading">Built around your business. Designed to evolve with it.</h2>
            </div>
            <p>Tessera and Alan are solutions we build around your business. We work directly with your team to design, implement and continuously improve them as your strategy and priorities evolve.</p>
          </div>
          <div className="solutions-grid">
            <article>
              <h3 className="solution-heading">Tessera<TesseraMosaic /></h3>
              <h4>Firm memory for real estate investors and operators</h4>
              <p>Every relationship, conversation, investment and decision is a piece of a larger picture.</p>
              <p>Tessera brings those pieces together across the tools and systems your team already uses. By connecting people, properties, markets and capital, your firm can uncover relationships, recognize opportunities earlier and apply its collective experience to each new decision.</p>
              <p>Marine Street builds and maintains Tessera around your firm, incorporating automation and specialized AI agents to extend the reach of your team and give your people more time for the relationships and decisions that matter most.</p>
              <a href="https://tess.marine-street.com/landing">Explore Tessera <span aria-hidden="true">↗</span></a>
            </article>
            <article>
              <h3 className="solution-heading">Alan<AlanNetwork /></h3>
              <h4>Connected intelligence for multi-site businesses</h4>
              <p>Every decision about growth, capital and real estate has implications across your business.</p>
              <p>Alan connects financial performance, operations and real estate across the systems your team uses, helping you uncover opportunities, anticipate risks and understand how decisions in one part of the business affect another.</p>
              <p>Marine Street builds and manages Alan around your organization, extending the reach of your team’s judgment and freeing leadership to focus on growing the business.</p>
              <a href="https://alan.marine-street.com/">Explore Alan <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </div>
      </section>

      <section className="principals" id="principals">
        <div className="container">
          <p className="section-label">Principals</p>
          <p className="principals-lede">
            We help companies expand the scope of what’s possible.
          </p>
          <div className="principals-grid">
            <div>
              <div className="principal-head">
                <Image src="/jeremy.webp" alt="Jeremy Griffin" width={84} height={104} />
                <div>
                  <h3>Jeremy Griffin</h3>
                  <p className="principal-role">CEO</p>
                  <p className="principal-link">
                    <a href="https://www.linkedin.com/in/jeremyrgriffin/" target="_blank" rel="noopener noreferrer">
                      LinkedIn &#8599;
                    </a>
                  </p>
                </div>
              </div>
              <div className="principal-bio">
                <p>
                  Jeremy brings 20 years of experience in real estate investing, capital
                  markets and operations, including 14 years at Rialto Capital Management and
                  more than $3 billion in debt and equity transactions. As Managing Director,
                  he led Rialto’s West Coast investment strategy, following earlier roles at
                  J.P. Morgan and Macerich.
                </p>
                <p>
                  At Marine Street, Jeremy works directly with executives, boards and
                  investors to refine strategy, allocate capital and improve execution. He
                  helps identify where technology can extend the reach of experienced judgment
                  across an organization.
                </p>
              </div>
              <p className="principal-meta">
                Real estate strategy, capital markets and executive leadership.
                <br />
                <strong>MBA, Columbia Business School.</strong>
              </p>
            </div>
            <div>
              <div className="principal-head">
                <Image src="/matt.webp" alt="Matt Fitzgerald" width={84} height={104} />
                <div>
                  <h3>Matt Fitzgerald</h3>
                  <p className="principal-role">CTO</p>
                  <p className="principal-link">
                    <a href="https://www.linkedin.com/in/matthewmaguirefitzgerald/" target="_blank" rel="noopener noreferrer">
                      LinkedIn &#8599;
                    </a>
                  </p>
                </div>
              </div>
              <div className="principal-bio">
                <p>
                  Matt is a systems engineer with experience leading the development of
                  technology platforms spanning hardware and software. His background in the
                  smart-hardware industry informs how he evaluates emerging technologies and
                  their practical applications.
                </p>
                <p>
                  At Marine Street, Matt works directly with leadership teams to shape
                  technology strategy, evaluate existing systems and determine which
                  technology solutions are worth the investment. He leads the design,
                  integration and implementation of custom solutions that expand what an
                  organization can accomplish.
                </p>
              </div>
              <p className="principal-meta">
                Technology strategy, systems architecture and engineering.
                <br />
                <strong>MS, Columbia School of Engineering and Applied Sciences.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <p className="section-label">Connect</p>
          <h2 className="section-title">Let&apos;s talk.</h2>
          <p className="contact-body">
            What are you trying to accomplish, and what&apos;s standing in the way?
          </p>
          <a href="mailto:connect@marine-street.com" className="contact-email">
            connect@marine-street.com
          </a>
          <p className="contact-place">Los Angeles, California</p>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <p>
            &copy; 2026 Marine Street &nbsp;·&nbsp;{" "}
            <a href="https://www.linkedin.com/company/marinestreet/" target="_blank" rel="noopener noreferrer">
              LinkedIn &#8599;
            </a>
          </p>
          <p>Not an offer to sell or the solicitation of an offer to buy securities.</p>
        </div>
      </footer>
    </>
  );
}
