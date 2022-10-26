// LINT_TAG 756C56E7C5FDBBDE2BE4E3F9FFF085E94314AEF4EFA044A06882D20777D7E20
'use strict';

class CaTypeRelReportTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaReportTypeList(params) {
        return this.dataService.getCaReportTypeList(params).then(result => result.data);
    }

    getCaTypeReportTypeRelList(params) {
        return this.dataService.getCaTypeReportTypeRelList(params).then(result => result.data);
    }

    updateSaveCaReportTypeRelRecord(params) {
        return this.dataService.updateSaveCaReportTypeRelRecord(params).then(result => result.data);
    }

    deleteCaTypeReportTypeRelRecord(params) {
        return this.dataService.deleteCaTypeReportTypeRelRecord(params).then(result => result.data);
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
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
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
        return new CaTypeRelReportTypeService(dataService);
    }
}

CaTypeRelReportTypeService.factory.$inject = [ 'dataService' ];
export default CaTypeRelReportTypeService;