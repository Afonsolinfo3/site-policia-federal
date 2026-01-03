import { useState, useRef } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { DocumentForm } from '@/components/forms/DocumentForm';
import { DocumentPreview } from '@/components/documents/DocumentPreview';
import { WelcomeCard } from '@/components/documents/WelcomeCard';
import { DocumentData, documentTypes } from '@/types/document';
import { exportToPDF } from '@/utils/pdfExport';
import { toast } from 'sonner';

const Index = () => {
  const [activeDocument, setActiveDocument] = useState<string | null>(null);
  const [documentData, setDocumentData] = useState<DocumentData | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const documentType = activeDocument 
    ? documentTypes.find(d => d.id === activeDocument) 
    : null;

  const handleSelectDocument = (id: string) => {
    setActiveDocument(id);
    setDocumentData(null);
    setShowPreview(false);
  };

  const handleFormSubmit = (data: DocumentData) => {
    setDocumentData(data);
    setShowPreview(true);
    toast.success('Documento gerado com sucesso!');
  };

  const handleTogglePreview = () => {
    if (!documentData && !showPreview) {
      toast.error('Preencha o formulário primeiro');
      return;
    }
    setShowPreview(!showPreview);
  };

  const handleExportPDF = async () => {
    if (!previewRef.current || !documentData) {
      toast.error('Gere o documento primeiro');
      return;
    }

    try {
      toast.loading('Gerando PDF...');
      await exportToPDF(
        previewRef.current,
        `${documentType?.shortTitle || 'documento'}_${documentData.numeroDocumento.replace('/', '-')}`
      );
      toast.dismiss();
      toast.success('PDF exportado com sucesso!');
    } catch (error) {
      toast.dismiss();
      toast.error('Erro ao exportar PDF');
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar 
        activeDocument={activeDocument} 
        onSelectDocument={handleSelectDocument} 
      />
      
      <div className="flex-1 flex flex-col">
        <Header 
          documentTitle={documentType?.title || null}
          onPreview={handleTogglePreview}
          onExport={handleExportPDF}
          showPreview={showPreview}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          {!activeDocument ? (
            <WelcomeCard />
          ) : showPreview && documentData ? (
            <div className="flex justify-center py-8 bg-muted/30 min-h-full">
              <DocumentPreview 
                previewRef={previewRef}
                documentId={activeDocument} 
                data={documentData} 
              />
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {documentType?.title}
                </h2>
                <p className="text-muted-foreground mt-1">
                  {documentType?.description}
                </p>
              </div>
              
              <DocumentForm 
                documentId={activeDocument}
                onSubmit={handleFormSubmit}
                initialData={documentData || undefined}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Index;
