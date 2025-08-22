'use strict';
import { Injectable } from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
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

