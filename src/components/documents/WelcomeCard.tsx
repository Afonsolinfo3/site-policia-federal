import { Shield, FileText, Download, Eye } from 'lucide-react';

export function WelcomeCard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="text-center max-w-2xl">
        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
          <Shield className="w-14 h-14 text-gold" />
        </div>
        
        <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
          Sistema de Documentos
        </h1>
        <h2 className="font-serif text-xl text-gold mb-6">
          Polícia Federal - Los Santos
        </h2>
        
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Bem-vindo ao Sistema de Geração de Documentos Oficiais da Polícia Federal. 
          Selecione um tipo de documento no menu lateral para começar.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="form-section text-center">
            <FileText className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Preencha o Formulário</h3>
            <p className="text-sm text-muted-foreground">
              Complete os campos com as informações necessárias
            </p>
          </div>
          
          <div className="form-section text-center">
            <Eye className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Visualize o Documento</h3>
            <p className="text-sm text-muted-foreground">
              Confira a prévia formatada antes de exportar
            </p>
          </div>
          
          <div className="form-section text-center">
            <Download className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Exporte em PDF</h3>
            <p className="text-sm text-muted-foreground">
              Baixe o documento pronto para uso
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
