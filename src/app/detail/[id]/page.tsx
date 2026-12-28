import { useParams } from "next/navigation";

const Detail = () => {
  const params = useParams();
  return <div>Detailid {params.id}</div>;
};
export default Detail;
