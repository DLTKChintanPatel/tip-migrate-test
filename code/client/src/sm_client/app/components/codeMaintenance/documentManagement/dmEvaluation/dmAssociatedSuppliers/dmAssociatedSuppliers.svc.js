// LINT_TAG F498060A3C58A4626D6627F4B57E5F41DB2C141F151D42741A62FC1D3F244A3B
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