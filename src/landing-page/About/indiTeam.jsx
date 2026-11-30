function IndiTeam({ img, name, role }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-4">

          <div className="heroProfile">
            <div className="imageHero">
              <img src={img} alt="Subha" />
            </div>

            <div className="profileInfo">
              <h2>{name}</h2>
              <p>{role}</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default IndiTeam;
