// LINT_TAG 49C7DC7EC77C9F5C9A8306D69D0BA459A1FE5F84426E36E402BF3FE2DEA948D8
'use strict';

class loginIdSupplierAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
    }

    getListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'isDefault',
                "caption":            lang.DEFAULT,
                "allowEditing":       false,
                "calculateCellValue": data => data.isDefault === 'T'
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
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

    getHistoryGridColumns(lang) {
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
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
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

    getAllBusinessUnitsGridColumns(lang) {
        const columns = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'allowBuAccess',
                "caption":   lang.ALLOW_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SUPPLIER_NAME
            },
            // {
            //     alignment: 'center',
            //     dataField: 'siteCode',
            //     caption: lang.SITE_CODE
            // }
        ];

        return columns;
    }

    getLoginIdSupplierAccess(params) {
        return this.dataService
            .getLoginIdSupplierAccess(params)
            .then(result => result.data);
    }

    getLoginIdSupplierAccessAuditTrail(params) {
        return this.dataService
            .getLoginIdSupplierAccessAuditTrail(params)
            .then(result => result.data);
    }

    getLoginIdSupplierAccessAllBusinessUnits(params) {
        return this.dataService
            .getLoginIdSupplierAccessAllBusinessUnits(params)
            .then(result => result.data);
    }

    addSupplierAccess(newSupplierAccessList) {
        const promises = newSupplierAccessList.map(supplierAccess => {
            return this.dataService.addLoginIdSupplierAccess({
                "loginId":      supplierAccess.loginId,
                "businessUnit": supplierAccess.businessUnit,
                "supplier":     supplierAccess.supplier,
                "siteCode":     supplierAccess.siteCode,
                "isDefault":    supplierAccess.isDefault
            });
        });

        return Promise.all(promises);
    }

    deleteSupplierAccess(deletedSupplierAccessList) {
        const promises = deletedSupplierAccessList.map(supplierAccess => {
            return this.dataService.deleteLoginIdSupplierAccess({
                "acIdSupplierRelPk": supplierAccess.acIdSupplierRelPk
            });
        });

        return Promise.all(promises);
    }

    setDefaultLoginIdSupplierAccess(currentDefaultSupplierData) {
        return this.dataService.setDefaultLoginIdSupplierAccess(currentDefaultSupplierData);
    }

    static factory ( dataService ) {
        return new loginIdSupplierAccessService( dataService );
    }
}

loginIdSupplierAccessService.factory.$inject = [ 'dataService' ];
export default loginIdSupplierAccessService;
