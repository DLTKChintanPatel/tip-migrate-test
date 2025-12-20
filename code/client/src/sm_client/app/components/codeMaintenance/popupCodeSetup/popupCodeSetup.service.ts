import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { PopupSetupDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupDataSaveRequestDTO.model";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { Observable } from "rxjs";
import { PopupSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model";
import { TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";

@Injectable({
    providedIn: 'root',
})

export class PopupCodeSetupService {

    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPopupCodeSetupData(params: BaseDTO): Observable<PopupSetupResponseDTO> {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }

    savePopupCodeSetupData(params: PopupSetupDataSaveRequestDTO) {
        return this.angularDataService.savePopupCodeSetupData(params).pipe(map(response => response.body));
    }

    getPopupCodeSetupGridColumns(lang: Map<string, string>, screenIsViewOnly: boolean): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [
            {
                "alignment":    'left',
                "dataField":    'codeId',
                "caption":      lang["POPUP_CODE"],
                "allowEditing": false,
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
                "allowEditing": false,
                "calculateCellValue": ((data) =>  {
                    let cellvalue = (data.isDefault == 'T') ? "Yes" : "No";
                    return cellvalue;
                }),
            },
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang["LOGIN_ID"],
                "cellTemplate": "popupCodeSetupViewTemplate",
                "editCellTemplate": "popupCodeSetupEditTemplate",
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

    getAvailablePopupIds() {
        return [
            TIP_POPUP_IDS.CA_6M_POPUP,
            TIP_POPUP_IDS.SUPP_RECOVERY_POPUP,
            TIP_POPUP_IDS.NC_PREDISP_POPUP_7,
            TIP_POPUP_IDS.NC_CONCLUSION_POPUP,            
            TIP_POPUP_IDS.NC_CLOSURE_POPUP_4,
            TIP_POPUP_IDS.NC_GENERIC_POPUP_1,
            TIP_POPUP_IDS.CA_CONCLUSION_POPUP,
            TIP_POPUP_IDS.NC_PREDISP_POPUP_9,
            TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP,
            TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2,
            TIP_POPUP_IDS.NC_PREDISP_POPUP_13,
            TIP_POPUP_IDS.NC_DISP_POPUP_7
        ]
    }
}
