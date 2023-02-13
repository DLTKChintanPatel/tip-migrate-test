import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { ViewMonthlyResultsService } from '../viewMonthlyResults.service';

@Injectable({
    providedIn: 'root',
})

export class SupplierGridViewService {
    angularDataService: AngularDataService;
    dataService: DataService;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    
    constructor(angularDataService: AngularDataService, dataService: DataService, messageDialogBoxAngularService: MessageDialogBoxAngularService) {
        this.angularDataService = angularDataService;
    }

    getSupplierGridViewColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPPLIER_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpStatus',
                "caption":   lang.SM_MRP_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "caption":   lang.PRINT_GROUP,
            },
            {
                "alignment": 'center',
                "dataField": 'parentSupplierId',
                "caption":   lang.SM_PARENT_SUPPLIER_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'surveyApprovalClass',
                "caption":   lang.SURVEY_APPROVAL_CLASS,
            },
        ];
        return columns;
    }

}