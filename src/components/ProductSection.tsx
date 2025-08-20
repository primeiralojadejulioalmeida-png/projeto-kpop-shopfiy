import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const productImage = "/lovable-uploads/2d6bc27c-715a-4a2f-adbd-d6db5bc6d88d.png";

const ProductSection = () => {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 animate-pulse-glow">
            PRODUTOS
          </h2>
          <p className="text-purple-300 text-lg max-w-2xl mx-auto">
            Descubra nossa coleção exclusiva de moletons com designs únicos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 group">
            <CardContent className="p-6">
              <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-white/10">
                <img 
                  src={productImage} 
                  alt="Moletom Roxo KPOP HxNTRK"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Moletom KPOP HxNTRK
              </h3>
              <p className="text-purple-300 text-sm mb-4">
                Moletom roxo exclusivo com design anime KPOP, disponível em vários tamanhos
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-purple-400">
                  R$ 89,90
                </span>
                <Button 
                  variant="outline" 
                  className="bg-purple-600/20 border-purple-400 text-white hover:bg-purple-600/40 hover:border-purple-300"
                >
                  Comprar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Placeholder products */}
          <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 group opacity-60">
            <CardContent className="p-6">
              <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-purple-600/20 flex items-center justify-center">
                <span className="text-purple-300 text-sm">Em breve</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Produto 2
              </h3>
              <p className="text-purple-300 text-sm mb-4">
                Novo produto chegando em breve...
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-purple-400">
                  R$ --,--
                </span>
                <Button 
                  variant="outline" 
                  disabled
                  className="bg-purple-600/10 border-purple-500/30 text-purple-400"
                >
                  Em breve
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 group opacity-60">
            <CardContent className="p-6">
              <div className="aspect-square overflow-hidden rounded-lg mb-4 bg-purple-600/20 flex items-center justify-center">
                <span className="text-purple-300 text-sm">Em breve</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Produto 3
              </h3>
              <p className="text-purple-300 text-sm mb-4">
                Novo produto chegando em breve...
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-purple-400">
                  R$ --,--
                </span>
                <Button 
                  variant="outline" 
                  disabled
                  className="bg-purple-600/10 border-purple-500/30 text-purple-400"
                >
                  Em breve
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;