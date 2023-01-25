// LINT_TAG 24EB9D4D7527AE6DD8BD2DC1E1933C85985307AF6951B7A5E41BE53562D0A1B0
'use strict';
import $log from 'hlog';
import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
@Injectable({
    providedIn: 'root',
})
export class IpTypeListService {
    constructor(public angularDataService: AngularDataService) {
    }

    getIpTypeList() {
        return this.angularDataService.getIPTypeList().pipe(map(response => response.body));
    }

    getIpTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.IP_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.TYPE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.TYPE_REVISION
            }
        ];
        return columns;
    }

}


