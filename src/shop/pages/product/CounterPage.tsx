import { userCounterStore } from "@/auth/store/counter.store";
import { Button } from "@/components/ui/button";

const ProductPage = () => {
  const { count, dec, inc, incBy } = userCounterStore();

  return (
    <div>
      <h1 className="font-montserrat text-2xl">{count}</h1>

      <Button onClick={inc}>+1</Button>

      <Button onClick={dec}>-1</Button>

      <Button onClick={() => incBy(2)}>+2</Button>
    </div>
  );
};

export default ProductPage;
