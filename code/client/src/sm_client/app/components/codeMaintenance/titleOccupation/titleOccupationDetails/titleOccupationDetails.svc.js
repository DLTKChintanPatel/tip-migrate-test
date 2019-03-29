// LINT_TAG C691E8B7A92391274A30D02644DB5A745FBD9CEBAB9C27898E4B8D5BC457C2D0
'use strict';
import $log from 'hlog';

class TitleOccupationDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getAuditTrailListGridColumns(lang){
        let self = this;
        let columns = [
            {
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'specInstOrder',
                caption: lang.DISPLAY_ORDER
            },
            {
                alignment: 'center',
                dataField: 'stepOrder',
                caption: lang.STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'subStepOrder',
                caption: lang.SUB_STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'specInstRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED,
                calculateCellValue: function (data) {
                    return self.dateToFrmtDate(data.dateModified);
                }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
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

    getTitleOccupationAuditTrail(params){
        return this.dataService.getTitleOccupationQueryResult(params).then(result => result.data);
    }

    saveOrUpdateTitleOccupationData(params) {
        return this.dataService.saveOrUpdateTitleOccupationData(params).then(result => result.data);
    }

    getSnSetup () {
        return this.dataService.getSnSetup().then( result => result.data );
    }

    static factory(dataService) {
        return new TitleOccupationDetailsService(dataService);
    }
}

TitleOccupationDetailsService.factory.$inject = ['dataService'];
export default TitleOccupationDetailsService;
