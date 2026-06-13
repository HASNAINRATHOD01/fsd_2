export default function Product(props) {
    return (
      <div>
        {props.data.map((p, index) => (
          <div key={index}>
            <img src={p.pic} alt={p.name} height={200} width={200} />
            <h1>{p.name}</h1>
            <h1>{p.price}</h1>
          </div>
        ))}
      </div>
    );
  }