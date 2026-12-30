/** The brand drawing: one page that rearranges itself from laptop to phone as it is scrolled past. */
const Blocks = () => (
  <div className="blocks" data-scrub aria-hidden="true">
    <div className="blocks-window">
      <span className="b b-title" />
      <span className="b b-one" />
      <span className="b b-two" />
      <span className="b b-three" />
      <span className="b b-four" />
    </div>
  </div>
);

export default Blocks;
