

const   Linkmap = ()=> {
    const business = {
  name: "Bitto's Cloud Kitchen",
  address: "Bapu Bazar, Nada Khada, Udaipur, Rajasthan 313001",
  phone: "09602071874",
};

const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  business.name + ", " + business.address
)}`;
  return (
    <div>
      <h2>{business.name}</h2>

      <a href={mapLink} target="_blank" rel="noreferrer">
        View on Google Maps
      </a>

      <p>{business.address}</p>

      <a href={`tel:${business.phone}`}>
        Call Now
      </a>
    </div>
  );
}

export default Linkmap;