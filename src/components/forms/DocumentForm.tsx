import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { DocumentData, documentTypes } from '@/types/document';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { FileText, User, MapPin, Calendar, Shield, Scale, Signature } from 'lucide-react';

const documentSchema = z.object({
  numeroDocumento: z.string().min(1, 'Número do documento é obrigatório'),
  nomeInvestigado: z.string().min(1, 'Nome é obrigatório'),
  idRP: z.string().min(1, 'ID RP é obrigatório'),
  cpf: z.string().min(1, 'CPF é obrigatório'),
  endereco: z.string().min(1, 'Endereço é obrigatório'),
  localData: z.string().min(1, 'Local e data são obrigatórios'),
  autoridade: z.string().min(1, 'Nome da autoridade é obrigatório'),
  cargoAutoridade: z.string().min(1, 'Cargo é obrigatório'),
  descricaoFato: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres'),
  fundamentacaoLegal: z.string().min(1, 'Fundamentação legal é obrigatória'),
  assinaturaUrl: z.string().optional(),
});

interface DocumentFormProps {
  documentId: string;
  onSubmit: (data: DocumentData) => void;
  initialData?: Partial<DocumentData>;
}

export function DocumentForm({ documentId, onSubmit, initialData }: DocumentFormProps) {
  const documentType = documentTypes.find(d => d.id === documentId);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DocumentData>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      numeroDocumento: initialData?.numeroDocumento || generateDocNumber(),
      nomeInvestigado: initialData?.nomeInvestigado || '',
      idRP: initialData?.idRP || '',
      cpf: initialData?.cpf || '',
      endereco: initialData?.endereco || '',
      localData: initialData?.localData || getCurrentDate(),
      autoridade: initialData?.autoridade || '',
      cargoAutoridade: initialData?.cargoAutoridade || ' de Polícia Federal',
      descricaoFato: initialData?.descricaoFato || '',
      fundamentacaoLegal: initialData?.fundamentacaoLegal || getDefaultFundamentacao(documentId),
      assinaturaUrl: initialData?.assinaturaUrl || '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-fade-in">
      <div className="form-section">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="font-serif font-bold text-lg">Informações do Documento</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="numeroDocumento">Número do Documento</Label>
            <Input
              id="numeroDocumento"
              {...register('numeroDocumento')}
              placeholder="Ex: 001/2024"
              className="font-mono"
            />
            {errors.numeroDocumento && (
              <p className="text-sm text-destructive">{errors.numeroDocumento.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="localData" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Local e Data
            </Label>
            <Input
              id="localData"
              {...register('localData')}
              placeholder="Ex: Brasil RP, 05 de dezembro de 2025"
            />
            {errors.localData && (
              <p className="text-sm text-destructive">{errors.localData.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-primary" />
          <h3 className="font-serif font-bold text-lg">Dados do Investigado/Suspeito</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nomeInvestigado">Nome Completo</Label>
            <Input
              id="nomeInvestigado"
              {...register('nomeInvestigado')}
              placeholder="Nome do investigado"
            />
            {errors.nomeInvestigado && (
              <p className="text-sm text-destructive">{errors.nomeInvestigado.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="idRP">ID</Label>
            <Input
              id="idRP"
              {...register('idRP')}
              placeholder="Ex: 12345"
              className="font-mono"
            />
            {errors.idRP && (
              <p className="text-sm text-destructive">{errors.idRP.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cpf">RG</Label>
            <Input
              id="cpf"
              {...register('cpf')}
              placeholder="Ex: 123.456.789-00"
              className="font-mono"
            />
            {errors.cpf && (
              <p className="text-sm text-destructive">{errors.cpf.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="endereco" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Endereço
            </Label>
            <Input
              id="endereco"
              {...register('endereco')}
              placeholder="Endereço completo"
            />
            {errors.endereco && (
              <p className="text-sm text-destructive">{errors.endereco.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="flex items-center gap-2 mb-4">
          <Scale className="w-5 h-5 text-primary" />
          <h3 className="font-serif font-bold text-lg">Fundamentação</h3>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="descricaoFato">Descrição Detalhada do Fato</Label>
            <Textarea
              id="descricaoFato"
              {...register('descricaoFato')}
              placeholder="Descreva detalhadamente os fatos que motivam este documento..."
              className="min-h-[150px] resize-y"
            />
            {errors.descricaoFato && (
              <p className="text-sm text-destructive">{errors.descricaoFato.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="fundamentacaoLegal">Fundamentação Legal</Label>
            <Textarea
              id="fundamentacaoLegal"
              {...register('fundamentacaoLegal')}
              placeholder="Artigos e leis que fundamentam o documento..."
              className="min-h-[100px] resize-y font-mono text-sm"
            />
            {errors.fundamentacaoLegal && (
              <p className="text-sm text-destructive">{errors.fundamentacaoLegal.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="font-serif font-bold text-lg">Autoridade Responsável</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="autoridade">Nome da Autoridade</Label>
            <Input
              id="autoridade"
              {...register('autoridade')}
              placeholder="Nome completo"
            />
            {errors.autoridade && (
              <p className="text-sm text-destructive">{errors.autoridade.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cargoAutoridade">Cargo</Label>
            <Input
              id="cargoAutoridade"
              {...register('cargoAutoridade')}
              placeholder="Ex: Delegado de Polícia Federal"
            />
            {errors.cargoAutoridade && (
              <p className="text-sm text-destructive">{errors.cargoAutoridade.message}</p>
            )}
          </div>
        </div>
        
        <div className="mt-4 space-y-2">
          <Label htmlFor="assinaturaUrl" className="flex items-center gap-2">
            <Signature className="w-4 h-4" />
            URL da Assinatura (opcional)
          </Label>
          <Input
            id="assinaturaUrl"
            {...register('assinaturaUrl')}
            placeholder="https://exemplo.com/assinatura.png"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button type="submit" className="btn-gold px-8">
          <FileText className="w-4 h-4 mr-2" />
          Gerar Documento
        </Button>
      </div>
    </form>
  );
}

function generateDocNumber(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 9999) + 1;
  return `${String(num).padStart(4, '0')}/${year}`;
}

function getCurrentDate(): string {
  const date = new Date();
  const months = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];
  return `Los Santos, ${date.getDate()} de ${months[date.getMonth()]} de ${date.getFullYear()}`;
}

function getDefaultFundamentacao(documentId: string): string {
  const fundamentos: Record<string, string> = {
    'mandado-prisao': 'Art. 283 do Código de Processo Penal; Art. 5º, LXI da Constituição Federal',
    'mandado-busca': 'Art. 240, 241, 242, 243, 244, 245 do Código de Processo Penal; Art. 5º, XI da Constituição Federal',
    'mandado-veiculo': 'Art. 240 do Código de Processo Penal; Art. 262 do Código de Trânsito Brasileiro',
    'inquerito-policial': 'Art. 4º ao 23 do Código de Processo Penal',
    'relatorio-investigacao': 'Art. 10 do Código de Processo Penal',
    'despacho-policial': 'Art. 6º e 10 do Código de Processo Penal',
    'ordem-missao': 'Portaria DG/PF nº 123/2024; Regimento Interno da Polícia Federal',
    'parecer-corregedoria': 'Lei nº 4.878/65; Decreto nº 73.332/73; Regimento Interno da Corregedoria-Geral',
  };
  return fundamentos[documentId] || '';
}
