import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { DmNotificationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmNotificationsRequestDTO.model';

@Injectable({
    providedIn: "root"
})
export class DmReleaseService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }
    
    documentProcessToNextStatus(params: DmDocumentRequestDTO) {
        return this.angularDataService.documentProcessToNextStatus(params).pipe(map(result => result.body));
    }

    saveOrUpdateDmDocument(params: DmDocumentManagementRequestDTO)  {
        return this.angularDataService.saveOrUpdateDmDocument(params).pipe(map(result => result.body));
    }

    saveOrUpdateDmNotifications(params: DmNotificationsRequestDTO)  {
        return this.angularDataService.saveOrUpdateDmNotifications(params).pipe(map(result => result.body));
    }

    getSerialAssignGridColumns(lang: Map<string, string>, readOnly: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "dataType":     'string',
                "caption":      lang['APPROVAL_GROUP_LOGIN_ID'],
                "allowEditing": !readOnly,
                "cellTemplate": readOnly? null: "approvalGroupLoginIdViewTemplate",
                "editCellTemplate": readOnly? null: "approvalGroupLoginIdEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'nextEscDate',
                "dataType":     'date',
                "caption":      lang['DATE_NEXT_EXCALATION_DUE'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lastEscLoginid',
                "dataType":     'string',
                "caption":      lang['LAST_EXCALATION_ID'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'isVerified',
                "dataType":     'string',
                "caption":      lang['IS_DOCUMENT_VIEWED'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'docReviewDate',
                "dataType":     'datetime',
                "caption":      lang['DATE_DOCUMENT_VIEWED'],
                "allowEditing": false
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'Status',
            //     "dataType":     'string',
            //     "caption":      lang['VIEWING_STATUS'],
            //     "allowEditing": false
            // },
            {
                "alignment":    'center',
                "dataField":    'docRev',
                "dataType":     'string',
                "caption":      lang['DOCUMENT_REVISION'],
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"],
                "allowEditing": false,
                "cssClass":     'readonly'
                // "cellTemplate": "supplierViewTemplate",
                // "editCellTemplate": "supplierEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "dataType":     'string',
                "caption":      lang["SITE_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "dataType":  'string',
                "caption":   lang["CUSTOMER"],
                "allowEditing": false,
                "cssClass":     'readonly'
                // "cellTemplate": "customerViewTemplate",
                // "editCellTemplate": "customerEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'customerName',
                "dataType":     'string',
                "caption":      lang["CUSTOMER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }

        ];
        return columns;
    }
}
