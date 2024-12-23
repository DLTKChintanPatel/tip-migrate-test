import { TipGridColumn } from "../components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "../components/tipBasicComponents/grid/gridHelper.util";

export type KeysByType<T, K> = {[P in keyof T]: T[P] extends K ? P : never }[keyof T]
export type PickKeysByType<T, K> = Pick<T, KeysByType<T, K>>
export type ClipboardLinkParamsType = {
    state        : string;
    snKey        : string;
    snValue      : string;
    businessUnit : string;
};

export type TaskPlanUtilParamsType<ComponentType> = {
    parentComponent: ComponentType,
    module: string,
    container: string,
    gridCanEdit: boolean,
    columns: TipGridColumn[],
    taskPlanGridDataName: string,
    taskPlanGridName: string,
    gridHelper: GridHelper,
}
