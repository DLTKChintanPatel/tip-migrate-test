import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprGrSuppRelAddDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGrSuppRelAddDeleteRequestDTO.model";
import { ApprovalGroupSuppRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ApprovalGroupSupplierAccessService {

    constructor(private angularDataService: AngularDataService) {}

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'supplierNumber',
                "caption":      lang.SUPPLIER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "caption":      lang.SUPPLIER_NAME,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang.SITE_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            }
        ];

        return columns;
    }

    getAuditGridColumns(lang) {
        
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            },
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    addOrDeleteApprGrSuppRel(params: ApprGrSuppRelAddDeleteRequestDTO) {
        return this.angularDataService.addOrDeleteApprGrSuppRel(params);
            .pipe(map(response => response.body));
    }

    getApprovalGroupSupplierAccessList(params: ApprovalGroupSuppRelRequestDTO) {
        return this.angularDataService
            .getApprovalGroupSupplierAccessList(params);
             .pipe(map(response => response.body));
    }

    getApprovalGroupSupplierAccessAuditList(params: ApprovalGroupSuppRelRequestDTO) {
        return this.angularDataService
            .getApprovalGroupSupplierAccessAuditList(params);
             .pipe(map(response => response.body));
    }
}