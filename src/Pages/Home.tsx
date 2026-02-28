import "../styles/home.css";

export default function Home() {
  const flowers = [
    {
      name: "Rose Bouquet",
      price: "₹499",
      img: "https://tse4.mm.bing.net/th/id/OIP.7S98ioyS2MNDJwPwSCkbMwHaHa?pid=Api",
    },
    {
      name: "Tulips",
      price: "₹699",
      img: "https://tse1.mm.bing.net/th/id/OIP.6tAZ751k9HctkuMBSxKF-gHaE8?pid=Api",
    },
    {
      name: "Wedding Flowers",
      price: "₹1999",
      img: "https://tse1.mm.bing.net/th/id/OIP.DYCe3aN5FHmOYD5FmVGWOAHaE7?pid=Api",
    },
  ];

  return (
    <>
      <h2>Welcome to Blooming Flowers Mart</h2>

      <div className="flowers-grid">
        {flowers.map((f, i) => (
          <div className="flower-card" key={i}>
            <img src={f.img} alt={f.name} />
            <h4>{f.name}</h4>
            <p>{f.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
}