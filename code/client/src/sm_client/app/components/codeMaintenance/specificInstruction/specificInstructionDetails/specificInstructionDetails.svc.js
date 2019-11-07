// LINT_TAG 62FEDA4E604DE9A2E915B510289D38BFFE4B7294D88E1A3BF68F3A3ECF87D79D
'use strict';
import $log from 'hlog';

class SpecificInstructionDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    updateRecordsToElementsRelation ( params ) {
        return this.dataService.updateRecordsToElementsRelation( params ).then( result => result.data );
    }

    getAllCustomElements ( params ) {
        return this.dataService.getAllCustomElements( params ).then( result => result.data );
    }

    getAuditTrailListGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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

    getSpecificInstructionAuditTrail(params) {
        return this.dataService.getSpecificInstructionQueryResult(params).then(result => result.data);
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.dataService.saveOrUpdateSpecificInstructionData(params).then(result => result.data);
    }

    getSnSetup () {
        return this.dataService.getSnSetup().then( result => result.data );
    }

    static factory(dataService) {
        return new SpecificInstructionDetailsService(dataService);
    }
}

SpecificInstructionDetailsService.factory.$inject = [ 'dataService' ];
export default SpecificInstructionDetailsService;