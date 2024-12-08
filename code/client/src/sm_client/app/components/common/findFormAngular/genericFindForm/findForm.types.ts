import CustomStore from "devextreme/data/custom_store";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types"

export type FindFormGridInfo<TRowData> = {
    gridConfig?: TipGridConfig<TRowData>;
    gridContainer?: string;
    gridData?: any;
}