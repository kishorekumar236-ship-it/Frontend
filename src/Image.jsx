import './style.css';

const Image = () => {
  return (
    <div className="main-container">
      <img 
        className="img-1" 
        src="https://i.pinimg.com/1200x/de/ca/cb/decacb275387b27858cfca8ff3e83d14.jpg" 
        alt="Main background" 
      />
      
      <div className="content">
        <div className="text"><h1>Psycho:((</h1></div>
        <div className="Button"><button className="btn">Download image</button></div>
      </div>

      <div className="img-2-container">
        <img 
          className="img-2" 
          src="https://i.pinimg.com/736x/0e/10/35/0e1035e4818ce2f47d09bea3bf95af41.jpg" 
          alt="Left thumbnail" 
        />
      </div>

      <div className="img-3-container">
        <img 
          className="img-3" 
          src="https://i.pinimg.com/736x/89/06/54/8906549e8eb8ee03f6811e7d426dddaf.jpg" 
          alt="Right thumbnail" 
        />
      </div>
    </div>
  );
};

export default Image;
