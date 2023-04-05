import dxPivotGrid from "devextreme/ui/pivot_grid";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";

export class TipPivotGridHelper extends TipDxListHelper {
    constructor(angularDataService: AngularDataService, container: string, genericConfigName: string, instance: dxPivotGrid) {
        super(angularDataService, container, genericConfigName, instance);
    }
}