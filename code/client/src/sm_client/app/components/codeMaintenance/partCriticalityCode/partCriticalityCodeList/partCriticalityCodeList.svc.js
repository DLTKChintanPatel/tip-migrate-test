// LINT_TAG 95E4EA2A26D9322AF35DFE897C941ABA3E405FBFA58F00C33BEB959B9767F06A
'use strict';

class PartCriticalityCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption: lang.PART_CRITICALITY
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {            
                alignment: 'center',
                dataType: 'date',
                dataField: 'dateRevised',
                format: 'MM/dd/yyyy HH:mm:ss',
                caption: lang.DATE_REVISED
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new PartCriticalityCodeListService(dataService);
    }
}

PartCriticalityCodeListService.factory.$inject = ['dataService'];
export default PartCriticalityCodeListService;
