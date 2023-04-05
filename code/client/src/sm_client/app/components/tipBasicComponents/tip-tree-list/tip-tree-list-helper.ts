import dxTreeList from "devextreme/ui/tree_list";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";

export class TipTreeListHelper extends TipDxListHelper {
    constructor(angularDataService: AngularDataService, container: string, genericConfigName: string, instance: dxTreeList) {
        super(angularDataService, container, genericConfigName, instance);
    }
}