'use strict';

class loginIdSupplierAccessService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'isDefault',
                caption: lang.DEFAULT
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
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.dateLastLoggedIn);
                }
            }
        ];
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

    static factory ( dataService ) {
        return new loginIdSupplierAccessService( dataService );
    }
}

loginIdSupplierAccessService.factory.$inject = [ 'dataService' ];
export default loginIdSupplierAccessService;
