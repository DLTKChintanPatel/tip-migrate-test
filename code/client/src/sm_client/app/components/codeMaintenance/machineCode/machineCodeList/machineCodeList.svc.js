// LINT_TAG C81AF5F2AD3AD1F9F8E1BA5D39BCCDBA2B26FA7AA6866C8008C98A0AABAB06CD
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
