'use strict';
import $log from 'hlog';
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {TipGridColumn} from "../../tipBasicComponents/grid/grid.types";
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
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang["OPERATION_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'operationDesc',
                caption: lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

}
