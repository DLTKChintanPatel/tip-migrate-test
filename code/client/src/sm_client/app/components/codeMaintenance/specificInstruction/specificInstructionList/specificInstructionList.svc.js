'use strict';
import $log from 'hlog';

class SpecificInstructionListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang){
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
                caption: lang.DATE_REVISED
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

    static factory(dataService) {
        return new SpecificInstructionListService(dataService);
    }
}

SpecificInstructionListService.factory.$inject = ['dataService'];
export default SpecificInstructionListService;