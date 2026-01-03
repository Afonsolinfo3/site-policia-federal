import { Shield, FileDown, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  documentTitle: string | null;
  onPreview: () => void;
  onExport: () => void;
  showPreview: boolean;
}

export function Header({ documentTitle, onPreview, onExport, showPreview }: HeaderProps) {
  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-serif font-bold text-primary">PF</span>
          <span className="text-muted-foreground">|</span>
        </div>
        <div>
          <h2 className="font-medium text-foreground">
            {documentTitle || 'Sistema de Documentos'}
          </h2>
          <p className="text-xs text-muted-foreground">
            Gerador de Documentos Oficiais
          </p>
        </div>
      </div>
      
      {documentTitle && (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            {showPreview ? 'Formulário' : 'Visualizar'}
          </Button>
          <Button
            size="sm"
            onClick={onExport}
            className="gap-2 btn-gold"
          >
            <FileDown className="w-4 h-4" />
            Exportar PDF
          </Button>
        </div>
      )}
    </header>
  );
}
