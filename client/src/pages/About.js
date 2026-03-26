import React from 'react';
import { useTranslation } from 'react-i18next';
import "../App.css"
import { useNavigate } from "react-router-dom";
const About = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <section className="team-section">
        <div className="container">
          <div className="contents">
            <div className="content-1">
              <h1>{t('about.Our Team')}</h1>
            </div>
            <div className="content-2">
              <div className="founders">
                <h1>{t('about.founder')}</h1>
                <div className="founders-contnet">
                  <div className="cont cont-1">
                    <img src="https://img.freepik.com/premium-photo/senior-businessman-smiling-happily-with-hand-hip-confident-positive-proud-friendly-attitude_1194-243613.jpg?w=1060"></img>
                    <h3>{t('about.Bob-Brown')}</h3>
                    <h4>{t('about.Founder-CEO')}</h4>
                    <p>{t('about.text')}.</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook'></i></a>
                      <a href=""><i className='bx bxl-twitter'></i></a>

                    </div>
                  </div>


                </div>
              </div>
              <div className="diresctor">
                <h1>{t('about.directors')}</h1>
                <div className="diresctor-contnet">
                  <div className="cont cont-1">
                    <img src="https://img.freepik.com/premium-photo/satisfied-senior-businessman-working-inside-modern-office-with-multiethnic-team-him-concept-leadership-teamwork-achieving-goals-focus-eyes_646109-1600.jpg"></img>
                    <h3>{t('about.John-Grant')}</h3>
                    <h4>{t('about.Director-of-Operations')}</h4>
                    <p>{t('about.text-2')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook'></i></a>
                      <a href=""><i className='bx bxl-twitter'></i></a>

                    </div>
                  </div>
                  <div className="cont cont-2">
                    <img src="https://img.freepik.com/free-photo/manager-sitting-office_1098-22033.jpg?t=st=1765106045~exp=1765109645~hmac=4c9dae19f5fff5a9cbdbe7f49aded45dfdab4bab57e48c579033eb60eed483f0&w=1060"></img>
                    <h3>{t('about.Alex-Smith')}</h3>

                    <h4>{t('about.Director-of-Strategy')}</h4>
                    <p>{t('about.text-3')}
                    </p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                </div>
              </div>
              <div className='managers'>
                <h1>{t('about.managers')}</h1>
                <h6 onClick={() => navigate("/pages/managers")} className="see-all">
                  {t('about.see')}
                </h6>

                <div className="managers-contnet">
                  <div className="cont cont-1">
                    <img src="https://img.freepik.com/free-photo/handsome-manager-glasses-working-using-clipboard-standing_1258-26559.jpg?t=st=1765106528~exp=1765110128~hmac=2b3f37eea28e95bcbc5ddb1a3cf3caa014a717f06bac148da4934d440b22af1b&w=1480"></img>
                    <h3>{t('about.Adam-Jonson')}</h3>
                    <h4>{t('about.Logistics-Manager')}</h4>
                    <p>{t('about.text-4')}
                    </p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook'></i></a>
                      <a href=""><i className='bx bxl-twitter'></i></a>

                    </div>
                  </div>
                  <div className="cont cont-2">
                    <img src="https://img.freepik.com/free-photo/portrait-serious-confident-businessman_1262-17126.jpg?t=st=1765107211~exp=1765110811~hmac=f87c1783a90940745a2cf1913b382cdd88987b4527f800e537f7efbfe9dffb9a&w=1060"></img>
                    <h3>{t('about.Games-Larson')}</h3>
                    <h4>{t('about.Technical-Operations-Manager')}</h4>
                    <p>{t('about.text-5')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                  <div className="cont cont-3">
                    <img src="https://img.freepik.com/free-photo/business-concept-beautiful-business-woman-write-paper-report-isolated-white-background_1258-104594.jpg?t=st=1765107566~exp=1765111166~hmac=244dba9f288c2dc76fd2d91f7ddaf374c9130a4a62c3eae6d64053f9ec4d4e73&w=1060"></img>
                    <h3>{t('about.Irma-Maxwell')}</h3>
                    <h4>{t('about.HR-Manager')}</h4>
                    <p>{t('about.text-6')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                  <div className="cont cont-4">
                    <img src="https://img.freepik.com/free-photo/portrait-confident-businessman-black-suit-signing-documents-smiling-standing-happy-against-white-background_1258-65182.jpg?t=st=1765106738~exp=1765110338~hmac=641847009d176d03f5e0f0dd918bce1216ba2cb845f53fcbf31fb9c5154d7873&w=1060"></img>
                    <h3>{t('about.Paul-Perry')}</h3>
                    <h4>{t('about.Finance-Manager')}</h4>
                    <p>{t('about.text-7')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                  <div className="cont cont-5">
                    <img src="https://img.freepik.com/free-photo/successful-business-woman-holding-laptop-white-wall_231208-10784.jpg?t=st=1765106860~exp=1765110460~hmac=41d52417ba0701790a7f519b0ae5e9fa809d65a099b2ceb716f6abf08a1cf1f6&w=1060"></img>
                    <h3>{t('about.Ann-Richmond')}</h3>
                    <h4>{t('about.Marketing-Manager')}</h4>
                    <p>{t('about.text-8')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                  <div className="cont cont-6">
                    <img src="https://img.freepik.com/free-photo/successful-businessman-stylish-suit-carry-laptop-looking-confident-camera-smiling-pleased_1258-173634.jpg?t=st=1765106929~exp=1765110529~hmac=60cf607ee2a52b4d63c9f8353a6971cf9b081ceca96fe2e925beba533ff8ba16&w=1060"></img>
                    <h3>{t('about.Loo-Scavo')}</h3>
                    <h4>{t('about.Client-Relations-Manager')}</h4>
                    <p>{t('about.text-9')}</p>
                    <div className="links">
                      <a href=""><i className='bx bxl-instagram'></i></a>
                      <a href=""><i className='bx bxl-facebook' ></i></a>
                      <a href=""><i className='bx bxl-twitter' ></i></a>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

    </>

  );
};

export default About; 