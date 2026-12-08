// Planes de oficina virtual, con los textos del sitio actual.
// Cada plan incluye todo lo del anterior. No hay precios publicados;
// si el cliente los da, se agregan en "precio".

export type Plan = {
  nombre: string;
  precio?: string;
  destacado?: boolean;
  incluye: string[];
};

const basico = [
  "Atención personalizada al SAT, IMSS, INFONAVIT, e instituciones bancarias",
  "Servicio de recepción, paquetería y correspondencia",
  "Servicio de notificación por correo electrónico",
  "Apoyo en la recepción de documentos",
  "Domicilio Comercial",
];

const pro = [...basico, "Dirección fiscal"];

const empresarial = [
  ...pro,
  "20 horas mensuales de área común (cowork y/o sala de juntas)",
  "15 impresiones en blanco y negro",
  "Servicio de agua, luz, limpieza, aire acondicionado",
];

const ejecutiva = [
  ...empresarial,
  "10 horas mensuales en uso de oficina privada",
  "Secretaría Virtual Personalizada 24/7",
];

export const planes: Plan[] = [
  { nombre: "Oficina Virtual Básico", incluye: basico },
  { nombre: "Oficina Virtual Pro", incluye: pro },
  { nombre: "Oficina Virtual Empresarial", incluye: empresarial },
  { nombre: "Oficina Virtual Ejecutiva", incluye: ejecutiva },
];
