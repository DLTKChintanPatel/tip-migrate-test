'use strict';

class RskTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaReportTypeList(params) {
        return this.dataService.getCaReportTypeList(params).then(result => result.data);
    }

    getRskTypeReportTypeRelList(params) {
        return this.dataService.getRskTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveCaReportTypeRelRecord(params) {
        return this.dataService.updateSaveCaReportTypeRelRecord(params).then(result => result.data);
    }

    deleteRskTypeReportTypeRelRecord(params) {
        return this.dataService.deleteRskTypeReportTypeRelRecord(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'caRptType',
                "caption":   lang.REPORT_SETUP_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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

    static factory(dataService) {
        return new RskTypeRelReportTypeService(dataService);
    }
}

RskTypeRelReportTypeService.factory.$inject = [ 'dataService' ];
export default RskTypeRelReportTypeService;