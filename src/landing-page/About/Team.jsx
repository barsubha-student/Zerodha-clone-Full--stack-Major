import IndiTeam from './indiTeam';

function Team() {
  return (
    <div className="container">
      <div className="row mt-5 p-5">

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Kamala Bar" role="Housewife" />
        </div>

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Pankaj Bar" role="Housewife" />
        </div>

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Sankar Bar" role="Housewife" />
        </div>

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Krishna Rajbanshi" role="Housewife" />
        </div>

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Tushar Rajbanshi" role="Housewife" />
        </div>

        <div className="col-md-4">
          <IndiTeam img="/media/subha.jpeg" name="Indra Rajbanshi" role="Housewife" />
        </div>
      </div>
    </div>
  );
}

export default Team;