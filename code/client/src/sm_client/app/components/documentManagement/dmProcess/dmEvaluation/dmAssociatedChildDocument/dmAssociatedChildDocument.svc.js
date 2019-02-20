// LINT_TAG 978E9AD0DF47BDA6141DB85FC268480082FC6C04A936DD865B1D021FE32979DB
'use strict';

class DmAssociatedChildDocumentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeApprGroupRelList(params) {
        return this.dataService.getCaTypeApprGroupRelList(params).then(result => result.data);
    }

    updateSaveCaApprGroupRelRecord(params) {
        return this.dataService.updateSaveCaApprGroupRelRecord(params).then(result => result.data);
    }

    deleteCaTypeApprGroupRelRecord(params) {
        return this.dataService.deleteCaTypeApprGroupRelRecord(params).then(result => result.data);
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