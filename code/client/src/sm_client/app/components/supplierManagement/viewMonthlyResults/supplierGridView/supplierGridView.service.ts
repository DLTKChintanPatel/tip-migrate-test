import { NavigationService } from "../../../../services/navigation.service";
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SupplierGridViewService {
    angularDataService: AngularDataService;
    
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierGridViewColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'supplierGridViewGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER,
            },
            {
				"id":	'supplierGridViewGrid2',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
				"id":	'supplierGridViewGrid3',
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPPLIER_NAME,
            },
            {
				"id":	'supplierGridViewGrid4',
                "alignment": 'center',
                "dataField": 'mrpStatus',
                "caption":   lang.SM_MRP_STATUS,
            },
            {
				"id":	'supplierGridViewGrid5',
                "alignment": 'center',
                "dataField": 'printGroup',
                "caption":   lang.PRINT_GROUP,
            },
            {
				"id":	'supplierGridViewGrid6',
                "alignment": 'center',
                "dataField": 'parentSupplierId',
                "caption":   lang.SM_PARENT_SUPPLIER_ID,
            },
            {
				"id":	'supplierGridViewGrid7',
                "alignment": 'center',
                "dataField": 'surveyApprovalClass',
                "caption":   lang.SURVEY_APPROVAL_CLASS,
            },
        ];
        return columns;
    }

}