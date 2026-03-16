import "../../assets/style.css";

function Home() {
  return (
   
    <div className="home-hero d-flex justify-content-center align-items-center">
      <div className="text-center">
        
        <h2 className="custom-title">
          歡 迎 選 購
        </h2>
        <p className="lead text-secondary">探索最優質的產品，享受購物的樂趣</p>
      </div>

      <div className="col-md-6 text-center">
            <img
              src="https://i.ibb.co/WNjFBh26/image.png"
              alt="Johnny"
              className="hero-image"
            />
          </div>
    </div>
  );
}

export default Home;