// LINT_TAG 9FDCFE876E3EAD39E05CDC05F8098CF5270896BD050A4BBE0A123A261F03ED83
'use strict';
import $log from 'hlog';

class SpecificInstructionListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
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
                dataField: 'routeCode',
                caption: lang.ROUTE_CODE
            },
            {            
                alignment: 'center',
                dataField: 'routeNumber',
                caption: lang.ROUTING_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'dateModified',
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
            {            
                alignment: 'center',
                dataField: 'planNumber',
                caption: lang.PLAN_NUMBER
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

    static factory(dataService) {
        return new SpecificInstructionListService(dataService);
    }
}

SpecificInstructionListService.factory.$inject = ['dataService'];
export default SpecificInstructionListService;