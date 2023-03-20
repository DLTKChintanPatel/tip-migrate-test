import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class IpMainSerialService {

    constructor(private angularDataService: AngularDataService) {}

    getSerialColumn(lang) {
        let column: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
        return column;
    }

    getIpMaintenanceSerialColumns(lang) {
        let column: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mrpStatus',
                "caption":   lang.DISPOSITION_STATUS
            }
        ];
        return column;
    }

    saveIpIdent(params) {
        return this.angularDataService.updateIpRecord(params).pipe(
            map(response => response.body)
        );
    }
}