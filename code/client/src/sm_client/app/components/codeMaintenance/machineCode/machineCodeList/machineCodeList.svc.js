// LINT_TAG 420D442C215E27B543826A59DEFA57A58ADF4CCDD8C3A1746EE748040D2DD42C
'use strict';

class MachineCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'machine',
                "caption":   lang.MACHINE
            },
            {
                "alignment": 'center',
                "dataField": 'machineDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new MachineCodeListService(dataService);
    }
}

MachineCodeListService.factory.$inject = [ 'dataService' ];
export default MachineCodeListService;
