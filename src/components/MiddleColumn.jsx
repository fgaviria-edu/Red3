import React from 'react';

const MiddleColumn = () => {
    return (
        <div className="w3-col m7">
            <div className="w3-row-padding">
                <div className="w3-col m12">
                    <div className="w3-card w3-round w3-white">
                        <div className="w3-container w3-padding">
                            <h6 className="w3-opacity">Social Media template by w3.css</h6>
                            <p className="w3-border w3-padding">Status: Feeling Blue</p>
                            <button type="button" className="w3-button w3-theme">
                                <i className="fa fa-pencil"></i> Post
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w3-container w3-card w3-white w3-round w3-margin"><br />
                <img
                    src="https://www.w3schools.com/w3images/avatar2.png"
                    alt="Avatar"
                    className="w3-left w3-circle w3-margin-right"
                    style={{ width: '2.5rem', height: '2.5rem', objectFit: 'cover' }}
                />
                <span className="w3-right w3-opacity">1 min</span>
                <h4>John Doe</h4><br />
                <hr className="w3-clear" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <div className="w3-row">
                    <div className="w3-half">
                        <img
                            src="https://www.w3schools.com/w3images/lights.jpg"
                            style={{ width: '80%', height: 'auto' }}
                            className="w3-margin-bottom"
                            alt="Northern Lights"
                        />
                    </div>
                    <div className="w3-half">
                        <img
                            src="https://www.w3schools.com/w3images/nature.jpg"
                            style={{ width: '80%', height: 'auto' }}
                            className="w3-margin-bottom"
                            alt="Nature"
                        />
                    </div>
                </div>
                <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
                    <i className="fa fa-thumbs-up"></i> Like
                </button>
                <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
                    <i className="fa fa-comment"></i> Comment
                </button>
            </div>
            <div className="w3-container w3-card w3-white w3-round w3-margin"><br />
                <img
                    src="https://www.w3schools.com/w3images/avatar5.png"
                    alt="Avatar"
                    className="w3-left w3-circle w3-margin-right"
                    style={{ width: '2.5rem', height: '2.5rem', objectFit: 'cover' }}
                />
                <span className="w3-right w3-opacity">16 min</span>
                <h4>Jane Doe</h4><br />
                <hr className="w3-clear" />
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
                    <i className="fa fa-thumbs-up"></i> Like
                </button>
                <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
                    <i className="fa fa-comment"></i> Comment
                </button>
                <div className="w3-container w3-card w3-white w3-round w3-margin"><br />
                    <img
                        src="https://www.w3schools.com/w3images/avatar6.png"
                        alt="Avatar"
                        className="w3-left w3-circle w3-margin-right"
                        style={{ width: '2.5rem', height: '2.5rem', objectFit: 'cover' }}
                    />
                    <span className="w3-right w3-opacity">32 min</span>
                    <h4>Angie Jane</h4><br />
                    <hr className="w3-clear" />
                    <p>Have you seen this?</p>
                    <img
                        src="https://www.w3schools.com/w3images/nature.jpg"
                        style={{ width: '100%', height: 'auto' }}
                        className="w3-margin-bottom"
                        alt="Nature"
                    />
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                    <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom">
                        <i className="fa fa-thumbs-up"></i> Like
                    </button>
                    <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom">
                        <i className="fa fa-comment"></i> Comment
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MiddleColumn;