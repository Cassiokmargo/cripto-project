import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { CoinProps } from "../home";
import styles from './detail.module.css'

const Detail = () => {
  const { cripto } = useParams();
  const navigate = useNavigate();

  const [coin, setCoin] = useState<CoinProps>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cripto) return;

    async function getCoin() {
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${cripto}`)
        if (!res.ok) {
          
          navigate("/");
          return;
        }

        const json = await res.json();

        
        const market = json.market_data ?? {};
        const priceUsd = market.current_price?.usd ?? 0;
        const changePercent24Hr = market.price_change_percentage_24h ?? 0;
        const marketCapUsd = market.market_cap?.usd ?? 0;
        const volumeUsd24Hr = market.total_volume?.usd ?? 0;
        const image = json.image?.large ?? json.image?.thumb ?? "";

        const price = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        });

        const priceCompact = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          notation: "compact",
        });

        const resultData: CoinProps = {
          id: json.id ?? cripto,
          name: json.name ?? cripto,
          symbol: (json.symbol ?? "").toUpperCase(),
          priceUsd,
          changePercent24Hr,
          marketCapUsd,
          volumeUsd24Hr,
          image,
          formatedPrice: price.format(priceUsd),
          formatedMarket: priceCompact.format(marketCapUsd),
          formatedVolume: priceCompact.format(volumeUsd24Hr),
        };

        setCoin(resultData);
        console.log(resultData)
        setLoading(false)


      } catch (error) {
        console.error("Erro ao buscar detalhe:", error);
        navigate("/");
      }
    }

    getCoin();
  }, [cripto, navigate]);

  if(loading || !coin) {
    return (
      <div className={styles.container}>
        <h4 className={styles.center}>Carregando detalhes...</h4>
      </div>
    )
  }

  return (
    <div className={styles.container}>    
      <h1 className={styles.center}>{coin?.name}</h1>
      <h1 className={styles.center}>{coin?.symbol}</h1>

      <section className={styles.content}>
        <img className={styles.logo} src={coin?.image.toLowerCase()} alt="Logo da cripto" />
        <h1>{coin?.name} | {coin?.symbol}</h1>

        <p><strong>Preço: </strong>{coin?.formatedPrice}</p>
        <a><strong>Mercado: </strong>{coin?.formatedMarket}</a>
        <a><strong>Volume: </strong>{coin?.formatedVolume}</a>
        <a><strong>Mudança 24hrs: </strong><span className={Number(coin?.changePercent24Hr) > 0 ? styles.profit : styles.loss}>{Number(coin?.changePercent24Hr).toFixed(3)}</span></a>

      </section>
      
    </div>
  );
};

export default Detail;
