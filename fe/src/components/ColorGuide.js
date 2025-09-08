import React from 'react';
import './ColorGuide.css';

const ColorGuide = () => {
  return (
    <div className="color-guide">
      <span className="color-guide__title">Color Guide:</span>
      <div className="color-guide__items">
        <div className="color-guide__item">
          <div className="color-guide__box color-guide__box--default"></div>
          <span className="color-guide__text">No holidays</span>
        </div>
        <div className="color-guide__item">
          <div className="color-guide__box color-guide__box--light-green"></div>
          <span className="color-guide__text">1 holiday in week</span>
        </div>
        <div className="color-guide__item">
          <div className="color-guide__box color-guide__box--dark-green"></div>
          <span className="color-guide__text">2+ holidays in week</span>
        </div>
      </div>
    </div>
  );
};

export default ColorGuide;
