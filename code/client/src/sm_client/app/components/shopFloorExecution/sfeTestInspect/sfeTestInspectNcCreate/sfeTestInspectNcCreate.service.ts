import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NcCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SfeTestInspectNcCreateService {
    constructor(private angularDataService: AngularDataService) {}

    createNcFromSi(request: NcCreateAndUpdateRequestDTO) {
        return this.angularDataService.saveNcIdentification(request).pipe(map(response => response.body));
    }

    getNcTypeList() {
        let userData = this.angularDataService.getUser().getUserData();
        let request: NcTypeRequestDTO = {
            "businessUnit": userData.businessUnit,
            "loginId":      userData.loginId, // rjw: required, users may be restricted access to some types
            "modLinkFrom":  "SN"
        };
        return this.angularDataService.getNcTypeList(request).pipe(map(response => response.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(request).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string,string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "caption":      lang['SERIAL_NUMBER'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'serial'
            },
            {
                "caption":      lang['TOTAL_DEFECT_QUANTITY'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'defectQty'
            }, {
                "caption":      lang['DEFECT_CODE'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    "center",
                "dataField":    'defectCode'
            }

        ];
        return columns;
    }

    getNcTypeListGridColumns(lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang['NC_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['NC_TYPE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang['TYPE_CLASSIFICATION']
            }
        ];
        return columns;
    }

}
