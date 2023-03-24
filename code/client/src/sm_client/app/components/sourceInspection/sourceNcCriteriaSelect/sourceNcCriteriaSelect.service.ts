import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";



@Injectable({
    providedIn: 'root'
})
export class SourceNcCriteriaSelectService {
    constructor(private angularDataService: AngularDataService) {}

    createNcFromSi(request) {
        return this.angularDataService.saveNcIdentification(request).pipe(map(response => response.body));
    }

    getNcRecord(request) {
        return this.angularDataService.getNcRecord(request).pipe(map(response => response.body));
    }

    getNcTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            businessUnit: userData.businessUnit,
            loginId: userData.loginId, // rjw: required, users may be restricted access to some types
            modLinkFrom: 'RI'
        }
        return this.angularDataService.getNcTypeList(request).pipe(map(response => response.body));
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

  
}