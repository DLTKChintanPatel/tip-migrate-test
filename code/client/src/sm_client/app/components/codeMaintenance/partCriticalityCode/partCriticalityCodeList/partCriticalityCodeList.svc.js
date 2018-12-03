// LINT_TAG 3ABF6985356D814B30C00F1049B0F234FBA05CE9A56A0795CF1BB22A465E6772
'use strict';

class PartCriticalityCodeListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'findingCode',
                caption: lang.PART_CRITICALITY
            },
            {
                alignment: 'center',
                dataField: 'findingCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        ]
        return columns;
    }

    static factory(dataService) {
        return new PartCriticalityCodeListService(dataService);
    }
}

PartCriticalityCodeListService.factory.$inject = ['dataService'];
export default PartCriticalityCodeListService;
