// LINT_TAG 605B9415AF0F413EDB32E9F64279DD16567EF2F4A91E67610C7C59ED1CD8087F
'use strict';

class currentBusinessUnitService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getLoginIdData(params) {
        return this.dataService.getLoginIdData(params).then(result => result.data);
    }

    getMemoText (request) {
        return this.dataService.getMemo( request ).then(result => result.data);
    }

    getCurrentBusinessUnitAuditTrail(params) {
        return this.dataService.getCurrentBusinessUnitAuditTrail(params).then(result => result.data);
    }

    getCurrentBusinessUnitAuditTrailGridColumns(lang){
        let self = this;
        let columns = [
            {            
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {            
                alignment: 'center',
                dataField: 'allowBuAccess',
                caption: lang.ACCESS_TO_CURRENT_BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'acTrace',
                caption: lang.SECURITY_ACCESS_TO_AC
            },
            {            
                alignment: 'center',
                dataField: 'caTrace',
                caption: lang.SECURITY_ACCESS_TO_CA
            },
            {            
                alignment: 'center',
                dataField: 'gtTrace',
                caption: lang.SECURITY_ACCESS_TO_GT
            },
            {            
                alignment: 'center',
                dataField: 'ncTrace',
                caption: lang.SECURITY_ACCESS_TO_NC
            },
            {            
                alignment: 'center',
                dataField: 'snTrace',
                caption: lang.SECURITY_ACCESS_TO_SN
            },
            {            
                alignment: 'center',
                dataField: 'srTrace',
                caption: lang.SECURITY_ACCESS_TO_SR
            },
            {            
                alignment: 'center',
                dataField: 'amTrace',
                caption: lang.SECURITY_ACCESS_TO_AM
            },
            {            
                alignment: 'center',
                dataField: 'chTrace',
                caption: lang.SECURITY_ACCESS_TO_CH
            },
            {            
                alignment: 'center',
                dataField: 'ipTrace',
                caption: lang.SECURITY_ACCESS_TO_IP
            },
            {            
                alignment: 'center',
                dataField: 'riTrace',
                caption: lang.SECURITY_ACCESS_TO_RI
            },
            {            
                alignment: 'center',
                dataField: 'spcTrace',
                caption: lang.SECURITY_ACCESS_TO_SPC
            },
            {            
                alignment: 'center',
                dataField: 'tmTrace',
                caption: lang.SECURITY_ACCESS_TO_TM
            },
            {            
                alignment: 'center',
                dataField: 'dmTrace',
                caption: lang.SECURITY_ACCESS_TO_DM
            },
            {            
                alignment: 'center',
                dataField: 'sqmTrace',
                caption: lang.SECURITY_ACCESS_TO_SQM
            },
            {            
                alignment: 'center',
                dataField: 'sfeTrace',
                caption: lang.SECURITY_ACCESS_TO_SFE
            },
            {            
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {            
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'restrictSupplier',
                caption: lang.RESTRICT_ACCESS_TO_SUPPLIER
            },
            {            
                alignment: 'center',
                dataField: 'restrictCustomer',
                caption: lang.RESTRICT_ACCESS_TO_CUSTOMER
            },
            {            
                alignment: 'center',
                dataField: 'pwRevalidTime',
                caption: lang.PASSWORD_REVALIDATION_TIME
            },
            {            
                alignment: 'center',
                dataField: 'showPartCost',
                caption: lang.SHOW_PART_COST_WHEN_VIEWING_A_SCREEN
            },
            {            
                alignment: 'center',
                dataField: 'printPartCost',
                caption: lang.SHOW_PART_COST_WHEN_PRINTING_A_REPORT
            },
            {            
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.dateRevised);
                }
            },
            {            
                alignment: 'center',
                dataField: 'projectAccess',
                caption: lang.PROJECT_ACCESS
            },
            {            
                alignment: 'center',
                dataField: 'webAdministrator',
                caption: lang.UI_ADMINISTRATOR
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        if ( dateObj ) {
            let date = new Date( dateObj );
            let str = "" + ( date.getMonth() + 1 );
            let pad = "00";
            let month = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getDate();
            let day = pad.substring( 0, pad.length - str.length ) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring( 0, pad.length - str.length ) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring( 0, pad.length - str.length ) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring( 0, pad.length - str.length ) + str;
            let amOrPm = hours >= 12 ? ' pm' : ' am';

            let frmtDate = ( month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }

    getAllBusinessUnitGridColumns(lang) {
        let columns = [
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
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {            
                alignment: 'center',
                dataField: 'amTrace',
                caption: 'AM'
            },
            {            
                alignment: 'center',
                dataField: 'caTrace',
                caption: 'CA'
            },
            {            
                alignment: 'center',
                dataField: 'ipTrace',
                caption: 'IP'
            },
            {            
                alignment: 'center',
                dataField: 'gtTrace',
                caption: 'GT'
            },
            {            
                alignment: 'center',
                dataField: 'ncTrace',
                caption: 'NC'
            },
            {            
                alignment: 'center',
                dataField: 'riTrace',
                caption: 'RI'
            },
            {            
                alignment: 'center',
                dataField: 'snTrace',
                caption: 'SN'
            },
            {            
                alignment: 'center',
                dataField: 'spcTrace',
                caption: 'SPC'
            },
            {            
                alignment: 'center',
                dataField: 'srTrace',
                caption: 'SR'
            },
            {            
                alignment: 'center',
                dataField: 'restrictSupplier',
                caption: lang.RESTRICT_SUPPLIER
            },
            {            
                alignment: 'center',
                dataField: 'showPartCost',
                caption: lang.SHOW_PART_COST
            },
            {            
                alignment: 'center',
                dataField: 'projectAccess',
                caption: lang.PROJECT_ACCESS
            },
            {            
                alignment: 'center',
                dataField: 'webAdministrator',
                caption: lang.UI_ADMINISTRATOR
            }
        ];
        return columns;
    }

    getAllBusinessUnits(params) {
        return this.dataService.getAllBusinessUnits(params).then(result => result.data);
    }

    static factory (dataService) {
        return new currentBusinessUnitService(dataService);
    }
}

currentBusinessUnitService.factory.$inject = [ 'dataService' ];
export default currentBusinessUnitService;
