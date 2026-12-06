import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseKey = import.meta.env.PUBLIC_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

// Tipos das tabelas (deixam o autocomplete mais esperto e o código mais seguro)
export type Academia = {
  id: string;
  nome: string;
  cidade: string;
  estado: string | null;
  endereco: string | null;
  Modalidades: string | null;
  telefone: string | null;
  whatsapp: string | null;
  website: string | null;
  instagram: string | null;
  descricao: string | null;
  imagem_url: string | null;
  climbeiros_indica: boolean;
};

export type Curso = {
  id: string;
  nome: string;
  instituicao: string | null;
  cidade: string | null;
  modalidade: string | null;
  nivel: string | null;
  preco: string | null;
  link_inscricao: string | null;
  descricao: string | null;
  imagem_url: string | null;
};

export type Local = {
  id: string;
  nome: string;
  slug: string | null;
  regiao: string | null;
  cidade: string | null;
  estado: string | null;
  latitude: number | null;
  longitude: number | null;
  descricao: string | null;
  como_chegar: string | null;
  imagem_capa_url: string | null;
  tipos: string[] | null;
  guia_recomendado: string | null;
  croqui_referencias: { label: string; url: string; principal?: boolean }[] | null;
  // true = o site não lista setores/vias daqui; só informações gerais + link pro guia (ex: Serra do Cipó).
  croqui_so_externo?: boolean | null;
  // Vídeos de quem já escalou aqui (com autorização de quem publicou).
  videos?: { label: string; url: string; autor?: string | null }[] | null;
  // true = mapeamento revisado e completo: esconde o aviso de "página em construção".
  pagina_completa?: boolean | null;
  // Regras e boas práticas do local (seção "Antes de escalar", que abre e fecha).
  boas_praticas?: { itens: string[]; fonte?: string | null } | null;
  // Instagram da comunidade local (quem posta croqui novo, estadia, avisos de acesso).
  // Ex.: "@piraiescalada". Quando preenchido, vira um botão no topo da página do local.
  instagram?: string | null;
  // Mapa aéreo com a área de cada setor clicável (pontos: largura da imagem = 1000).
  mapa_setores?: {
    imagem_url: string;
    largura: number;
    altura: number;
    credito?: string | null;
    areas: { slug: string; pontos: [number, number][] }[];
  } | null;
};

export type Setor = {
  id: string;
  local_id: string | null;
  lado: string | null;
  nome: string;
  slug: string | null;
  regiao: string | null;
  cidade: string | null;
  estado: string | null;
  latitude: number | null;
  longitude: number | null;
  descricao: string | null;
  como_chegar: string | null;
  croqui_tipo: 'link' | 'pdf' | 'foto' | 'referencia' | null;
  croqui_url: string | null;
  croqui_texto: string | null;
};

export type Croqui = {
  id: string;
  setor_id: string;
  tipo: 'link' | 'pdf' | 'foto' | 'referencia';
  url: string | null;
  texto: string | null;
  titulo: string | null;
  autores: string | null;
  versao: string | null;
  texto_credito: string | null;
};

// Pedra de boulder ou parte de um setor (ex: "Beach Park" no Guardião).
// O site só enxerga blocos com publicado = true (RLS).
export type Bloco = {
  id: string;
  setor_id: string;
  nome: string;
  slug: string | null;
  ordem: number | null;
  latitude: number | null;
  longitude: number | null;
  descricao: string | null;
};

// Via ou boulder. O site só enxerga rotas com publicado = true (RLS).
export type Rota = {
  id: string;
  setor_id: string;
  bloco_id: string | null;
  numero: string | null;
  ordem: number | null;
  nome: string;
  grau: string | null;
  grau_sistema: string | null;
  grau_alternativo: string | null;
  tipo: 'esportiva' | 'trad' | 'mista' | 'artificial' | 'boulder' | 'top_rope' | null;
  estrelas: number | null;
  chapas: number | null;
  paradas: number | null;
  numero_enfiadas: number | null;
  altura_m: number | null;
  conquistadores: string | null;
  ano_conquista: number | null;
  primeira_ascensao: string | null;
  variante_de: string | null;
  situacao: 'ativa' | 'projeto' | 'quebrada' | 'confirmar';
  observacoes: string | null;
  croqui_id: string | null;
  fotos_url: string[] | null;
  croqui_url: string | null;
  descricao: string | null;
};

// Croqui padrão Climbeiros: foto do paredão + traçado de cada via por cima.
export type CroquiFoto = {
  id: string;
  setor_id: string;
  titulo: string | null;
  imagem_url: string;
  largura: number;
  altura: number;
  ordem: number;
  credito: string | null;
  pdf_url: string | null;
  pdf_pagina: number | null;
};

// pontos: [[x, y], ...] numa escala em que a largura da foto vale 1000.
// O primeiro ponto é a base (onde a via começa).
export type CroquiLinha = {
  id: string;
  foto_id: string;
  rota_id: string;
  pontos: [number, number][];
};

export type Artigo = {
  id: string;
  titulo: string;
  slug: string;
  categoria: string | null;
  resumo: string | null;
  conteudo: string;
  imagem_capa_url: string | null;
  autor: string | null;
  publicado_em: string;
};

export type Parceiro = {
  id: string;
  nome_marca: string;
  logo_url: string | null;
  descricao: string | null;
  codigo_cupom: string | null;
  link_afiliado: string | null;
};

export type SiteConfig = {
  chave: string;
  valor: string | null;
  tipo: string | null;
};

export type AvaliacaoPublica = {
  id: string;
  academia_id: string;
  nome: string;
  nota: number;
  comentario: string | null;
  enviado_em: string;
};

// Guia e Hospedagem vêm direto do "inbox" de inscrições (inscricoes_guias /
// inscricoes_hospedagens): não existe mais tabela curada separada. O que o
// site lê já é filtrado no banco (RLS) por processado=true e rejeitado=false,
// então aparecer aqui = aprovado no painel de pendências.
export type Guia = {
  id: number;
  nome: string;
  cidade: string | null;
  uf: string | null;
  especialidades_lista: string[] | null;
  bio: string | null;
  foto_url: string | null;
  telefone: string | null;
  instagram: string | null;
  email: string | null;
  certificacao: string | null;
  locais_ids: string[] | null;
  ordem: number;
  climbeiros_indica?: boolean | null;
};

export type Hospedagem = {
  id: number;
  nome: string;
  contato_reserva: string | null;
  link_reserva: string | null;
  distancia: string | null;
  tem_desconto: string | null;
  desconto_codigo: string | null;
  desconto_desc: string | null;
  locais_ids: string[] | null;
  ordem: number;
};

export type AvaliacaoLocalPublica = {
  id: string;
  local_id: string;
  nome: string;
  nota: number;
  comentario: string | null;
  link_video: string | null;
  enviado_em: string;
};

export type FotoAvaliacaoLocalPublica = {
  id: string;
  avaliacao_id: string;
  imagem_url: string;
  enviado_em: string;
};

// Data curta das avaliações, no formato "out/2026" (horário de São Paulo).
const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export function mesAno(data: string | null | undefined): string {
  if (!data) return '';
  const d = new Date(data);
  if (isNaN(d.getTime())) return '';
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', month: 'numeric', year: 'numeric' }).formatToParts(d);
  const mes = Number(partes.find((x) => x.type === 'month')?.value);
  const ano = partes.find((x) => x.type === 'year')?.value;
  return mes && ano ? `${MESES_CURTOS[mes - 1]}/${ano}` : '';
}

// Busca as configs da Home/Sobre e devolve como um objeto fácil de usar: { headline: "...", foto_capa: "..." }
export async function getSiteConfig(): Promise<Record<string, string>> {
  const { data } = await supabase.from('site_config').select('chave, valor');
  const config: Record<string, string> = {};
  (data ?? []).forEach((row) => {
    if (row.valor) config[row.chave] = row.valor;
  });
  return config;
}
