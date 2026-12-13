const brands = [
  ["Netflix", "netflix.svg"],
  ["Tata Power", "tata-power.svg"],
  ["American Tourister", "american-tourister.svg"],
  ["Amazon Prime Video", "primevideo.svg"],
  ["Xiaomi", "xiaomi.svg"],
  ["realme", "realme.svg"],
  ["Google", "google.svg"],
  ["Titan Eye+", "titan-eye-plus.png"],
  ["boAt", "boat.png"],
];

export function SelectedBrands() {
  return (
    <section className="wrap brands-section" aria-labelledby="brands-title">
      <div className="section-heading">
        <h2 id="brands-title">Selected Brands<span>.</span></h2>
      </div>
      <ul className="brand-row">
        {[0, 1, 2].map(slot => (
          <li key={slot}>
            {brands.filter((_, index) => index % 3 === slot).map(([name, file]) => (
              <img key={file} src={`/brands/${file}`} alt={name} />
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}