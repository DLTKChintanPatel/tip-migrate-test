// LINT_TAG 10A69761790298AFAFCF5AAC05116D293280FA21D5AEE91E98007E7D09A14801
'use strict';

class DocumentManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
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
        return new DocumentManagementService( dataService );
    }
}

DocumentManagementService.factory.$inject = [ 'dataService' ];
export default DocumentManagementService;
