import { DocumentData, documentTypes } from '@/types/document';
import { Shield } from 'lucide-react';

interface DocumentPreviewProps {
  documentId: string;
  data: DocumentData;
  previewRef?: React.RefObject<HTMLDivElement>;
}

export function DocumentPreview({ documentId, data, previewRef }: DocumentPreviewProps) {
  const documentType = documentTypes.find(d => d.id === documentId);
  
  return (
    <div 
      ref={previewRef}
      className="document-paper max-w-4xl mx-auto p-12 animate-fade-in"
      style={{ minHeight: '297mm', width: '210mm' }}
    >
      {/* Header */}
      <div className="document-header">
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-navy flex items-center justify-center">
            <Shield className="w-12 h-12 text-gold" />
          </div>
        </div>
        <h1 className="text-sm font-bold tracking-widest text-navy mb-1">
          REPÚBLICA FEDERATIVA DA BRASIL
        </h1>
        <h2 className="text-xs tracking-wider text-navy-light mb-1">
          MINISTÉRIO DA JUSTIÇA E SEGURANÇA PÚBLICA
        </h2>
        <h3 className="text-lg font-bold tracking-wide text-gold mb-4">
          POLÍCIA FEDERAL
        </h3>
        <p className="text-xs text-muted-foreground">
          Superintendência Regional da Brasil Roleplay
        </p>
      </div>

      {/* Document Title */}
      <div className="text-center my-8">
        <h2 className="document-title text-2xl">
          {documentType?.title.toUpperCase()}
        </h2>
        <p className="text-sm text-muted-foreground mt-2 font-mono">
          Nº {data.numeroDocumento}
        </p>
      </div>

      {/* Document Body */}
      <div className="document-body space-y-6 text-sm leading-7">
        <DocumentBody documentId={documentId} data={data} />
      </div>

      {/* Signature */}
      <div className="document-signature mt-16">
        <p className="text-sm text-muted-foreground mb-8">{data.localData}</p>
        
        <div className="flex flex-col items-center">
          {data.assinaturaUrl ? (
            <img 
              src={data.assinaturaUrl} 
              alt="Assinatura" 
              className="h-16 object-contain mb-2"
            />
          ) : (
            <div className="w-48 border-b-2 border-foreground mb-2 h-12" />
          )}
          <p className="font-bold text-sm">{data.autoridade}</p>
          <p className="text-xs text-muted-foreground">{data.cargoAutoridade}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-4 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          Documento gerado pelo Sistema de Documentos da Polícia Federal - Brasil Roleplay.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Este documento possui validade em todo território da Brasil.
        </p>
      </div> 
    </div>
  );
}

function DocumentBody({ documentId, data }: { documentId: string; data: DocumentData }) {
  switch (documentId) {
    case 'mandado-prisao':
      return (
        <>
          <p>
            Em nome da Lei, da República Federativa do Brasil e por determinação da Autoridade Policial competente,
          </p>
          <p>
            <strong>DETERMINA-SE</strong> a imediata prisão de <strong>{data.nomeInvestigado}</strong>, 
            portador do ID nº <strong>{data.idRP}</strong>, inscrito no RG sob o nº <strong>{data.cpf}</strong>, 
            residente e domiciliado em <strong>{data.endereco}</strong>.
          </p>
          <p>
            <strong>DOS FATOS:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>DA FUNDAMENTAÇÃO LEGAL:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            Determina-se o cumprimento imediato do presente mandado, devendo o preso ser encaminhado 
            à Superintendência da Polícia Federal em Brasil Roleplay para as providências cabíveis, 
            garantindo-se todos os direitos constitucionais ao detido.
          </p>
          <p>
            O não cumprimento desta ordem constitui crime de desobediência, nos termos do Art. 330 
            do Código Penal Brasileiro.
          </p>
        </>
      );
      
    case 'mandado-busca':
      return (
        <>
          <p>
            A Autoridade Policial abaixo subscrita, no uso de suas atribuições legais,
          </p>
          <p> 
            <strong>AUTORIZA</strong> a realização de busca e apreensão no endereço: <strong>{data.endereco}</strong>, 
            vinculado a <strong>{data.nomeInvestigado}</strong>, ID nº <strong>{data.idRP}</strong>, 
            RG nº <strong>{data.cpf}</strong>.
          </p>
          <p>
            <strong>DOS FATOS QUE MOTIVAM A DILIGÊNCIA:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>DA FUNDAMENTAÇÃO LEGAL:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            <strong>OBJETOS A SEREM APREENDIDOS:</strong> Quaisquer materiais, documentos, equipamentos 
            ou objetos relacionados aos fatos investigados, especialmente aqueles que possam servir 
            como prova da prática delituosa.
          </p>
          <p>
            A diligência deverá ser realizada durante o dia, salvo se houver consentimento do morador 
            ou em caso de flagrante delito, conforme preceito constitucional.
          </p>
        </>
      );
      
    case 'mandado-veiculo':
      return (
        <>
          <p>
            A Autoridade Policial abaixo subscrita, no uso de suas atribuições legais,
          </p>
          <p>
            <strong>DETERMINA</strong> a apreensão do veículo vinculado a <strong>{data.nomeInvestigado}</strong>, 
            ID nº <strong>{data.idRP}</strong>, RG nº <strong>{data.cpf}</strong>, 
            residente em <strong>{data.endereco}</strong>.
          </p>
          <p>
            <strong>DOS FATOS:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>DA FUNDAMENTAÇÃO LEGAL:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            O veículo deverá ser encaminhado ao pátio da Polícia Federal para perícia e guarda, 
            lavrando-se o competente auto de apreensão.
          </p>
        </>
      );
      
    case 'inquerito-policial':
      return (
        <>
          <p>
            <strong>PORTARIA DE INSTAURAÇÃO DE INQUÉRITO POLICIAL</strong>
          </p>
          <p>
            A Autoridade Policial que esta subscreve, no uso de suas atribuições conferidas pelo 
            Art. 4º do Código de Processo Penal,
          </p>
          <p>
            <strong>RESOLVE</strong> instaurar o presente INQUÉRITO POLICIAL para apurar os fatos 
            descritos a seguir, envolvendo <strong>{data.nomeInvestigado}</strong>, 
            ID nº <strong>{data.idRP}</strong>, RG nº <strong>{data.cpf}</strong>, 
            residente em <strong>{data.endereco}</strong>.
          </p>
          <p>
            <strong>DOS FATOS:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>DA FUNDAMENTAÇÃO LEGAL:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            <strong>DETERMINO</strong> as seguintes diligências iniciais: oitiva do investigado, 
            coleta de provas documentais e testemunhais, requisição de laudos periciais pertinentes.
          </p>
        </>
      );
      
    case 'relatorio-investigacao':
      return (
        <>
          <p>
            <strong>RELATÓRIO PARCIAL DE INVESTIGAÇÃO</strong>
          </p>
          <p>
            Referente ao Inquérito Policial nº {data.numeroDocumento}
          </p>
          <p>
            <strong>INVESTIGADO:</strong> {data.nomeInvestigado}, ID nº {data.idRP}, 
            RG nº {data.cpf}, residente em {data.endereco}.
          </p>
          <p>
            <strong>DO ANDAMENTO DA INVESTIGAÇÃO:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>DA FUNDAMENTAÇÃO:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            <strong>CONCLUSÃO PARCIAL:</strong> As investigações prosseguem com a análise das provas 
            colhidas e realização de novas diligências necessárias ao esclarecimento dos fatos.
          </p>
        </>
      );
      
    case 'despacho-policial':
      return (
        <>
          <p>
            <strong>DESPACHO</strong>
          </p>
          <p>
            Referente ao procedimento envolvendo <strong>{data.nomeInvestigado}</strong>, 
            ID RP nº <strong>{data.idRP}</strong>, CPF nº <strong>{data.cpf}</strong>.
          </p>
          <p>
            <strong>DECISÃO:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>FUNDAMENTAÇÃO:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            Cumpra-se. Dê-se ciência às partes interessadas.
          </p>
        </>
      );
      
    case 'ordem-missao':
      return (
        <>
          <p>
            <strong>ORDEM DE SERVIÇO</strong>
          </p>
          <p>
            A Autoridade Policial abaixo identificada, no uso de suas atribuições,
          </p>
          <p>
            <strong>DESIGNA</strong> operação policial relacionada a <strong>{data.nomeInvestigado}</strong>, 
            ID RP nº <strong>{data.idRP}</strong>, localizado em <strong>{data.endereco}</strong>.
          </p>
          <p>
            <strong>OBJETIVO DA MISSÃO:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>AMPARO LEGAL:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            Os agentes designados deverão observar todos os protocolos operacionais e garantir 
            a segurança da operação.
          </p>
        </>
      );
      
    case 'parecer-corregedoria':
      return (
        <>
          <p>
            <strong>PARECER TÉCNICO DA CORREGEDORIA</strong>
          </p>
          <p>
            Procedimento Administrativo nº {data.numeroDocumento}
          </p>
          <p>
            <strong>INTERESSADO:</strong> {data.nomeInvestigado}, ID RP nº {data.idRP}, 
            CPF nº {data.cpf}.
          </p>
          <p>
            <strong>RELATÓRIO E ANÁLISE:</strong>
          </p>
          <p>{data.descricaoFato}</p>
          <p>
            <strong>FUNDAMENTAÇÃO:</strong>
          </p>
          <p className="font-mono text-xs bg-muted p-3 rounded">
            {data.fundamentacaoLegal}
          </p>
          <p>
            <strong>CONCLUSÃO:</strong> Face ao exposto, opina esta Corregedoria pelo prosseguimento 
            das apurações, adotando-se as providências cabíveis.
          </p>
        </>
      );
      
    default:
      return <p>Documento não reconhecido.</p>;
  }
}
