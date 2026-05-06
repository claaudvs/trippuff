import Link from "next/link";
import { BudgetCard, Button } from "../components/ui/atoms";
import { ImageCard } from "../components/ui/molecules";

export default function HomePage() {
  return (
    <div className="flex flex-col justify-between min-h-full gap-6 sm:gap-10 p-10">
      <Link href="/travel/321" className="block">
        <ImageCard
          image={
            "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          }
          className="h-150 sm:h-190 lg:h-200"
        >
          <div
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 60%, transparent 95%)",
            }}
            className="absolute inset-x-0 bottom-0 px-4 pb-8 sm:pb-14 lg:pb-20 flex flex-col gap-6"
          >
            <h2 className="font-[Georgia] text-center text-4xl sm:text-6xl lg:text-8xl leading-[0.8] tracking-[-0.02em] text-white">
              Buenos Aires
            </h2>

            <BudgetCard current={500} total={1000} />
          </div>
        </ImageCard>
      </Link>

      <Button variant="filled" size="lg">
        Registrar nuevo gasto
      </Button>
    </div>
  );
}
