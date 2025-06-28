import { GSnTransactions } from '../domain/gSnTransactions.model';
export interface SnTransactMaterialGridDataDTO extends GSnTransactions {
    project?: string;
    task?: string;
}