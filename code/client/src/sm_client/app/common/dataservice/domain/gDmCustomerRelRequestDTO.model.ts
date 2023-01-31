import { GDmCustomerRel } from '../domain/gDmCustomerRel.model';
export interface GDmCustomerRelRequestDTO {
    dmDocumentPk?: number;
    dmCustomerRelList?: GDmCustomerRel[];
}