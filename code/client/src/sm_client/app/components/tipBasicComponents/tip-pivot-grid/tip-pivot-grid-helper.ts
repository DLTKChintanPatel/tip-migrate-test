import dxPivotGrid from "devextreme/ui/pivot_grid";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";

export class TipPivotGridHelper extends TipDxListHelper {
    constructor(dataService: DataService, container: string, genericConfigName: string, instance: dxPivotGrid) {
        super(dataService, container, genericConfigName, instance);
    }
}