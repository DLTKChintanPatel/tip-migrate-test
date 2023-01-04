import dxTreeList from "devextreme/ui/tree_list";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";

export class TipTreeListHelper extends TipDxListHelper {
    constructor(dataService: DataService, container: string, genericConfigName: string, instance: dxTreeList) {
        super(dataService, container, genericConfigName, instance);
    }
}