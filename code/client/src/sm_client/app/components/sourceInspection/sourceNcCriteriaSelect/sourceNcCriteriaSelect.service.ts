import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { NcCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { IPInstructionsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/iPInstructionsListRequestDTO.model";
import { SaveSourceInspectionRowRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveSourceInspectionRowRequestDTO.model";
import { NonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model";

@Injectable({
    providedIn: 'root'
})
export class SourceNcCriteriaSelectService {
    constructor(private angularDataService: AngularDataService) {}

    createNcFromSi(request: NcCreateAndUpdateRequestDTO) {
        return this.angularDataService.saveNcIdentification(request).pipe(map(response => response.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(request).pipe(map(response => response.body));
    }

    getIPInstructionsTextList(params: IPInstructionsListRequestDTO) {
        return this.angularDataService.getIPInstructionsTextList(params).pipe(
            map(response => response.body)
        )
    }

    getNcTypeList() {
        let userData = this.angularDataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit,
            loginId: userData.loginId, // rjw: required, users may be restricted access to some types
            modLinkFrom: 'RI'
        }
        return this.angularDataService.getNcTypeList(request).pipe(map(response => response.body));
    }

    setNcData(data: NonconformanceDTO) {
        this.angularDataService.setNcData(data);
    }

    saveInspection(params: SaveSourceInspectionRowRequestDTO, hideLoadPanel: boolean) {
        return this.angularDataService.saveInspection(params, hideLoadPanel);
    }

    getListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                caption: 'Serial Number',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'serialNumber',
                sortIndex: 0,
                sortOrder: "asc",
                // visible: this.isSerialized
            }, {
                caption: 'Criteria Code',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'critCode',
                sortIndex: 1,
                sortOrder: "asc"
            }, {
                caption: 'Description',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'critDesc'
            }, {
                caption: 'Quantity',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'failQty'
            }, {
                caption: 'Defect Code',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: "center",
                dataField: 'defectCode'
            }

       ];
       return columns;
   }

   getNcTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
    let columns: TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'typeCode',
            "dataType":  'string',
            "caption":   lang["NC_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'typeDesc',
            "dataType":  'string',
            "caption":   lang["NC_TYPE_DESCRIPTION"]
        },
        {
            "alignment": 'center',
            "dataField": 'typeSrClass',
            "dataType":  'string',
            "caption":   lang["TYPE_CLASSIFICATION"]
        }
    ];
    return columns;
}

}