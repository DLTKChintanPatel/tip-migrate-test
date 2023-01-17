import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { PopupSetupDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupDataSaveRequestDTO.model";
import { TipTreeListColumn } from "../../tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})

export class PopupCodeSetupService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPopupCodeSetupData(params: BaseDTO) {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }

    savePopupCodeSetupData(params: PopupSetupDataSaveRequestDTO) {
        return this.angularDataService.savePopupCodeSetupData(params).pipe(map(response => response.body));
    }

    getPopupCodeSetupGridColumns(lang: any[], screenIsViewOnly: boolean): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [
            {
                "alignment":    'left',
                "dataField":    'codeId',
                "caption":      lang["POPUP_CODE"],
                "allowEditing": false,
                // "isExpanded":   true
            },
            {
                "alignment":    'center',
                "dataField":    'codeDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": !screenIsViewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'default',
                "caption":      lang["DEFAULT"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang["LOGIN_ID"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'gdllCodesPk',
            //     "caption":      "CODE",
            //     "allowEditing": false
            // }
        ];
        return columns;
    }
}