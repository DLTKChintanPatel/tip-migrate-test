import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types"

export type FindFormGridInfo<TRowData> = {
    gridConfig?: TipGridConfig<TRowData>;
    gridContainer?: string;
    gridData?: any;
    rowSelectionKey?: string;   //should set for only pagination
}