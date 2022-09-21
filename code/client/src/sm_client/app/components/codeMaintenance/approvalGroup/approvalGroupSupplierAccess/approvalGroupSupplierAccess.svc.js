// LINT_TAG 483C6E0DCE35B343D5D827A1FEBE3124C2D64B3BE122740A96EB1672C02E242C
'use strict';

class approvalGroupSupplierAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'supplierNumber',
                "caption":      lang.VENDOR,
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
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            }
        ];

        return columns;
    }

    getAuditGridColumns(lang) {
        let self = this;
        const columns = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "calculateCellValue": data => self.dataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            },
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang.VENDOR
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

    addOrDeleteApprGrSuppRel(params) {
        return this.dataService
            .addOrDeleteApprGrSuppRel(params)
            .then(result => result.data);
    }

    getApprovalGroupSupplierAccessList(params) {
        return this.dataService
            .getApprovalGroupSupplierAccessList(params)
            .then(result => result.data);
    }

    getApprovalGroupSupplierAccessAuditList(params) {
        return this.dataService
            .getApprovalGroupSupplierAccessAuditList(params)
            .then(result => result.data);
    }

    static factory ( dataService ) {
        return new approvalGroupSupplierAccessService( dataService );
    }
}

approvalGroupSupplierAccessService.factory.$inject = [ 'dataService' ];
export default approvalGroupSupplierAccessService;
