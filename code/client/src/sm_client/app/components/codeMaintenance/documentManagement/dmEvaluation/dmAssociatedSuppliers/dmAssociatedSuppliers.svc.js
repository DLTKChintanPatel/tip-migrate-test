// LINT_TAG E8B46274A8A0F0FA1AE5AEB87C5E57CEB0DC891367AE271765B92492B6B674AE
'use strict';

class DmAssociatedSuppliersService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getdmAssociateRelList(params) {
        return this.dataService.getdmAssociateRelList(params).then(result => result.data);
    }

    updateSavedmAssociateRecord(params) {
        return this.dataService.updateSavedmAssociateRecord(params).then(result => result.data);
    }

    deleteAssociateSuplRecord(params) {
        return this.dataService.deleteAssociateSuplRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'srCategory',
                caption: lang.SR_CATEGORY,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'supplierType',
                caption: lang.SUPPLIER_TYPE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                // calculateCellValue: function (data) {
                //     return self.dateToFrmtDate(data.dateModified);
                // }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new DmAssociatedSuppliersService(dataService);
    }
}

DmAssociatedSuppliersService.factory.$inject = ['dataService'];
export default DmAssociatedSuppliersService;