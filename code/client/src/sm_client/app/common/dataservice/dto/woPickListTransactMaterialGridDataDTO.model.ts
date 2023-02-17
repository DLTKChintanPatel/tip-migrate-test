import { GWorkOrdersPickList } from '../domain/gWorkOrdersPickList.model';
export interface WoPickListTransactMaterialGridDataDTO extends GWorkOrdersPickList {
    project?: string;
    task?: string;
}