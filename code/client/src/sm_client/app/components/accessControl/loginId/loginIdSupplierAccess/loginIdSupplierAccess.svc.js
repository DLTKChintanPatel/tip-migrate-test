// LINT_TAG 19D9F29112B6195C12F1441F6E6CA86ABF6CAF89A160C3C71243AB7A0B60AD5C
'use strict';

class loginIdSupplierAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'isDefault',
                caption: lang.DEFAULT,
                allowEditing: false,
                calculateCellValue: data => data.isDefault === 'T'
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                calculateCellValue: data => this.dateToFrmtDate(data.dateModified)
            }
        ];

        if (!this.activateBySiteCode) {
            columns.splice(3, 1);
        }
        return columns;
    }

    getHistoryGridColumns(lang) {
        const columns = [
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                calculateCellValue: data => this.dateToFrmtDate(data.dateModified)
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'recordStatus',
                caption: lang.RECORD_STATUS
            }
        ];

        if (!this.activateBySiteCode) {
            columns.splice(4, 1);
        }

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns = [
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'allowBuAccess',
                caption: lang.ALLOW_ACCESS
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            }
        ];

        if (!this.activateBySiteCode) {
            columns.splice(4, 1);
        }

        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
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
                loginId: supplierAccess.loginId,
                businessUnit: supplierAccess.businessUnit,
                supplier: supplierAccess.supplier,
                isDefault: supplierAccess.isDefault
            });
        });

        return Promise.all(promises);
    }

    deleteSupplierAccess(deletedSupplierAccessList) {
        const promises = deletedSupplierAccessList.map(supplierAccess => {
            return this.dataService.deleteLoginIdSupplierAccess({
                acIdSupplierRelPk: supplierAccess.acIdSupplierRelPk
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
