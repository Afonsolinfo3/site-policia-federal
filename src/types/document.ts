// Legal document types for PF document generation system

export interface DocumentData {
  numeroDocumento: string;
  nomeInvestigado: string;
  idRP: string;
  cpf: string;
  endereco: string;
  localData: string;
  autoridade: string;
  cargoAutoridade: string;
  descricaoFato: string;
  fundamentacaoLegal: string;
  assinaturaUrl?: string;
}

export type DocumentCategory = 'mandados' | 'investigacao' | 'administrativo';

export interface DocumentType {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  category: DocumentCategory;
}

export const documentTypes: DocumentType[] = [
  {
    id: 'mandado-prisao',
    title: 'Mandado de Prisão',
    shortTitle: 'Prisão',
    icon: 'handcuffs',
    description: 'Ordem judicial para captura e detenção de suspeito',
    category: 'mandados',
  },
  {
    id: 'mandado-busca',
    title: 'Mandado de Busca e Apreensão',
    shortTitle: 'Busca',
    icon: 'search',
    description: 'Autorização para busca em domicílio ou propriedade',
    category: 'mandados',
  },
  {
    id: 'mandado-veiculo',
    title: 'Mandado de Apreensão de Veículo',
    shortTitle: 'Veículo',
    icon: 'car',
    description: 'Ordem para apreensão de veículo',
    category: 'mandados',
  },
  {
    id: 'inquerito-policial',
    title: 'Abertura de Inquérito Policial',
    shortTitle: 'Inquérito',
    icon: 'file-text',
    description: 'Documento de abertura de investigação criminal',
    category: 'investigacao',
  },
  {
    id: 'relatorio-investigacao',
    title: 'Relatório Parcial de Investigação',
    shortTitle: 'Relatório',
    icon: 'clipboard',
    description: 'Relatório sobre andamento de investigação',
    category: 'investigacao',
  },
  {
    id: 'despacho-policial',
    title: 'Despacho da Autoridade Policial',
    shortTitle: 'Despacho',
    icon: 'stamp',
    description: 'Decisão ou encaminhamento da autoridade',
    category: 'administrativo',
  },
  {
    id: 'ordem-missao',
    title: 'Ordem de Missão / Ordem de Serviço',
    shortTitle: 'Missão',
    icon: 'target',
    description: 'Designação de operação policial',
    category: 'administrativo',
  },
  {
    id: 'parecer-corregedoria',
    title: 'Parecer Técnico da Corregedoria',
    shortTitle: 'Parecer',
    icon: 'scale',
    description: 'Análise técnica da Corregedoria',
    category: 'administrativo',
  },
];

export interface CategoryInfo {
  id: DocumentCategory;
  title: string;
  icon: string;
}

export const documentCategories: CategoryInfo[] = [
  { id: 'mandados', title: 'Mandados', icon: 'gavel' },
  { id: 'investigacao', title: 'Investigação', icon: 'search' },
  { id: 'administrativo', title: 'Administrativo', icon: 'folder' },
];
