// LINT_TAG 76873D6F16569462E56C00551834ECD0B15D539B2093911124DFFB9A45461C47
'use strict';

class NonconformanceService {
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

    getNcRecord(request) {
        return this.dataService.getNcRecord(request).then(result => result.data);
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

    getCaTypesListForSpc(params) {
        return this.dataService.getCaTypesListForSpc(params).then(result => result.data);
    }

    saveCaIdentification(params) {
        return this.dataService.saveCaIdentification(params).then(result => result.data);
    }

    getCaRecord(params) {
        return this.dataService.getCaRecord(params).then(result => result.data);
    }

    saveCaDiscrepancy(request) {
        return this.dataService.saveCaDiscrepancy(request).then(result => result.data);
    }

    saveNcDiscrepancy(request) {
        return this.dataService.saveNcDiscrepancy(request).then(result => result.data);
    }

    saveLabelData(request) {
        return this.dataService.saveLabelData(request).then(result => result.data);
    }

    getVendorContactInfoForMassEmail(request) {
        return this.dataService.getVendorContactInfo(request).then(result => result.data);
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
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'dateModified',
                "dataType":      'date',
                "caption":       lang.DATE_REVISED,
                "allowEditing":  false,
                "cssClass":      'readonly',
                "customizeText": e => e.value ? this.dateToFrmtDate(e.value) : ''
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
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

    getLetterDataGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.QTY
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.STATUS
            }
        ];
        return columns;
    }

    getForceReassignGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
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
        return new NonconformanceService( dataService );
    }
}

NonconformanceService.factory.$inject = [ 'dataService' ];
export default NonconformanceService;
