import { AcIdsBum } from '../domain/acIdsBum.model';
export interface CurrentBusinessUnitDTO extends AcIdsBum {
    supervisorFirstName?: string;
    supervisroLastName?: string;
    personnelTitleDescription?: string;
    deptNumDescription?: string;
    workShiftDescription?: string;
    restrictCustomerName?: string;
    commentText?: string;
    commentTextUpdated?: boolean;
}