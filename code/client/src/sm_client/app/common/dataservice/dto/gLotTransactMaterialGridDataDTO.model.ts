import { GLotTransactions } from '../domain/gLotTransactions.model';
export interface GLotTransactMaterialGridDataDTO extends GLotTransactions {
    project?: string;
    task?: string;
}