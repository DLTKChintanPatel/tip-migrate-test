'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {Injectable} from "@angular/core";
@Injectable({
    providedIn: 'root',
})
export class OperationToCommonListService
{
    constructor(public angularDataService: AngularDataService) {}

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'operationToCommonListGrid1',
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang["OPERATION_CODE"]
            },
            {
				"id":	'operationToCommonListGrid2',
                alignment: 'center',
                dataField: 'operationDesc',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'operationToCommonListGrid3',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

}
