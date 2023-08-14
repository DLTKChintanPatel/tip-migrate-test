// LINT_TAG 24EB9D4D7527AE6DD8BD2DC1E1933C85985307AF6951B7A5E41BE53562D0A1B0
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import {AngularDataService} from "../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
})
export class IpTypeListService {
    constructor ( public angularDataService: AngularDataService) {}

    getIpTypeList() {
        return this.angularDataService.getIPTypeList().pipe(map(response => response.body));
    }

    getIpTypeListGridColumns(lang: Map<string, string>){
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'ipTypeListGrid1',
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang["IP_TYPE"]
            },
            {
				"id":	'ipTypeListGrid2',
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang["TYPE_DESC"]
            },
            {
				"id":	'ipTypeListGrid3',
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang["TYPE_REVISION"]
            }
        ];
        return columns;
    }

}


