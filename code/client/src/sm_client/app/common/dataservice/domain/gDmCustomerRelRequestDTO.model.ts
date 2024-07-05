import { GDmCustomerRel } from '../domain/gDmCustomerRel.model';
export interface GDmCustomerRelRequestDTO {
    dmDocumentPk?: number;
    dmCustomerRelList?: GDmCustomerRel[];
    businessUnit?: string;
    dmsn?: number;
}