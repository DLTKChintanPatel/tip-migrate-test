// LINT_TAG EC46356CB8ADE282AAECE64437D7AFB01F74B5276D29A36259A5EFF4B8FA9F13
'use strict';

class ComplaintHandlingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    reverseNc ( params ) {
        return this.dataService.reverseNc( params ).then( result => result.data );
    }

    getNcSubscriptionList ( params ) {
        return this.dataService.getNcSubscriptionList( params ).then( result => result.data );
    }

    updateNcSubscriptionRelation ( params ) {
        return this.dataService.updateNcSubscriptionRelation( params ).then( result => result.data );
    }

    saveNcSubscriptionRelation ( params ) {
        return this.dataService.saveNcSubscriptionRelation( params ).then( result => result.data );
    }

    deleteNcSubscriptionRelation ( params ) {
        return this.dataService.deleteNcSubscriptionRelation( params ).then( result => result.data );
    }

    getNcKeyData ( params ) {
        return this.dataService.getNcKeyData ( params ).then( result => result.data  );
    }

    updateNcKeyData ( params ) {
        return this.dataService.updateNcKeyData ( params ).then( result => result.data  );
    }

    getSubscriptionIdentifierList(params) {
        return this.dataService.getSubscriptionIdentsForCodeMaintenance(params).then(result => result.data);
    }

    getNcTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getNcSubscriptionGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'deptName',
                "caption":   lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.PHONE,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTitle',
                "caption":   lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":  'readonly',
                "customizeText": e => e.value ? this.dateToFrmtDate(e.value) : ''
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":  'readonly'
            }
        ];
        return columns;
    }

    getKeyDataGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            }
        ];
        return columns;
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate ( dateObj ) {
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
            let frmtDate = ( month + '/' + day + '/' + year );
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ComplaintHandlingService( dataService );
    }
}

ComplaintHandlingService.factory.$inject = [ 'dataService' ];
export default ComplaintHandlingService;
