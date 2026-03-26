import React from "react";
import { useTranslation } from "react-i18next";
import "../App.css";

const Managers = () => {
    const { t } = useTranslation();

    return (
        <>
            <section className="managers-section">
                <div className="container">
                    <div className="contents">
                        <h1 className="head">Managers</h1>
                        <div className="manager-contents">
                            <div className="cont cont-1">
                                <img src="https://img.freepik.com/free-photo/handsome-manager-glasses-working-using-clipboard-standing_1258-26559.jpg?t=st=1765106528~exp=1765110128~hmac=2b3f37eea28e95bcbc5ddb1a3cf3caa014a717f06bac148da4934d440b22af1b&w=1480"></img>
                                <h3>{t('managers.Adam-Jonson')}</h3>
                                <h4>{t('managers.Logistics-Manager')}</h4>
                                <p>{t('managers.text-4')}
                                </p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook'></i></a>
                                    <a href=""><i className='bx bxl-twitter'></i></a>

                                </div>
                            </div>

                            <div className="cont cont-2">
                                <img src="https://img.freepik.com/free-photo/portrait-serious-confident-businessman_1262-17126.jpg?t=st=1765107211~exp=1765110811~hmac=f87c1783a90940745a2cf1913b382cdd88987b4527f800e537f7efbfe9dffb9a&w=1060"></img>
                                <h3>{t('managers.Games-Larson')}</h3>
                                <h4>{t('managers.Technical-Operations-Manager')}</h4>
                                <p>{t('managers.text-5')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-3">
                                <img src="https://img.freepik.com/free-photo/business-concept-beautiful-business-woman-write-paper-report-isolated-white-background_1258-104594.jpg?t=st=1765107566~exp=1765111166~hmac=244dba9f288c2dc76fd2d91f7ddaf374c9130a4a62c3eae6d64053f9ec4d4e73&w=1060"></img>
                                <h3>{t('managers.Irma-Maxwell')}</h3>
                                <h4>{t('managers.HR-Manager')}</h4>
                                <p>{t('managers.text-6')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-4">
                                <img src="https://img.freepik.com/free-photo/portrait-confident-businessman-black-suit-signing-documents-smiling-standing-happy-against-white-background_1258-65182.jpg?t=st=1765106738~exp=1765110338~hmac=641847009d176d03f5e0f0dd918bce1216ba2cb845f53fcbf31fb9c5154d7873&w=1060"></img>
                                <h3>{t('managers.Paul-Perry')}</h3>
                                <h4>{t('managers.Finance-Manager')}</h4>
                                <p>{t('managers.text-7')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-5">
                                <img src="https://img.freepik.com/free-photo/successful-business-woman-holding-laptop-white-wall_231208-10784.jpg?t=st=1765106860~exp=1765110460~hmac=41d52417ba0701790a7f519b0ae5e9fa809d65a099b2ceb716f6abf08a1cf1f6&w=1060"></img>
                                <h3>{t('managers.Ann-Richmond')}</h3>
                                <h4>{t('managers.Marketing-Manager')}</h4>
                                <p>{t('managers.text-8')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-6">
                                <img src="https://img.freepik.com/free-photo/successful-businessman-stylish-suit-carry-laptop-looking-confident-camera-smiling-pleased_1258-173634.jpg?t=st=1765106929~exp=1765110529~hmac=60cf607ee2a52b4d63c9f8353a6971cf9b081ceca96fe2e925beba533ff8ba16&w=1060"></img>
                                <h3>{t('managers.Loo-Scavo')}</h3>
                                <h4>{t('managers.Client-Relations-Manager')}</h4>
                                <p>{t('managers.text-9')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-7">
                                <img src="https://img.freepik.com/free-photo/inspiring-new-boss_1098-93.jpg?t=st=1766597592~exp=1766601192~hmac=ce3efb94d9371ba1038ec9dc84834abc3d50061ef57355c8bea9026143bdc322&w=1480"></img>
                                <h3>{t('managers.Michael-Turner')}</h3>
                                <h4>{t('managers.Supply-Chain')}</h4>
                                <p>{t('managers.text-10')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-8">
                                <img src="http://img.freepik.com/free-photo/stylish-businesswoman-with-glasses_23-2147989567.jpg?t=st=1766597851~exp=1766601451~hmac=9f7c59a0b9f752f5dc9e6aa5070193ffbc94fec366afdcee670a9e1ab6ba29e9&w=1480"></img>
                                <h3>{t('managers.Sophia-Clark')}</h3>
                                <h4>{t('managers.Project-Delivery-Manager')}</h4>
                                <p>{t('managers.text-11')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-9">
                                <img src="https://img.freepik.com/free-photo/portrait-optimistic-businessman-formalwear_1262-3600.jpg?t=st=1766597725~exp=1766601325~hmac=f933a57547f087ba1ca1e3e983d4f5882ca183848764ff61de8130566b1d6844&w=1480"></img>
                                <h3>{t('managers.Daniel-Brooks')}</h3>
                                <h4>{t('managers.Warehouse-Operations-Manager')}</h4>
                                <p>{t('managers.text-12')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>

                            <div className="cont cont-10">
                                <img src="https://img.freepik.com/free-photo/confident-smiling-young-businesswoman-with-laptop-table_23-2148073234.jpg?t=st=1766597808~exp=1766601408~hmac=e66b272d05420f90842e24477af174392988256edb4cf65ce35afbe89b6f9b5a&w=1480"></img>
                                <h3>{t('managers.Emma-Wilson')}</h3>
                                <h4>{t('managers.Quality-Assurance-Manager')}</h4>
                                <p>{t('managers.text-13')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>


                            <div className="cont cont-11">
                                <img src="https://img.freepik.com/free-photo/man-portrait-posing-loft-modern-space_158595-5365.jpg?t=st=1766597695~exp=1766601295~hmac=52f97e18e20c39b03ee7d50d41a24d875e8cc614625b2fecbea250679eedf2cd&w=1480"></img>
                                <h3>{t('managers.Robert-King')}</h3>
                                <h4>{t('managers.Fleet-Transport-Manager')}</h4>
                                <p>{t('managers.text-14')}</p>
                                <div className="links">
                                    <a href=""><i className='bx bxl-instagram'></i></a>
                                    <a href=""><i className='bx bxl-facebook' ></i></a>
                                    <a href=""><i className='bx bxl-twitter' ></i></a>

                                </div>
                            </div>


                        </div>
                    </div>

                </div>
            </section>

        </>
    );
};

export default Managers;
