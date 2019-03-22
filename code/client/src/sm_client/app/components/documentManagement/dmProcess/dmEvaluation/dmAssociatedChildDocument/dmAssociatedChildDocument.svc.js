// LINT_TAG 98D46CA42187CEF9394D7E062862F612C5FCC055BF5C401EFEC1344A5411FDC4
'use strict';

class DmAssociatedChildDocumentService {
    constructor(dataService) {
        this.dataService = dataService;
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

            let frmtDate = ( month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return null;
        }
    }

    static factory(dataService) {
        return new DmAssociatedChildDocumentService(dataService);
    }
}

DmAssociatedChildDocumentService.factory.$inject = ['dataService'];
export default DmAssociatedChildDocumentService;