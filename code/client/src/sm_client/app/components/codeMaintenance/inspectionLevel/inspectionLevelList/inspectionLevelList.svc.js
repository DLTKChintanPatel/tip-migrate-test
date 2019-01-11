// LINT_TAG 41B590E0DE9D58DEB836302792DBAC37047648CE05B9EE2161727362D71265B6
'use strict';

class InspectionLevelListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'inspectionLevel',
                caption: lang.INSPECTION_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'inspLevelName',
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
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED
            },

        ]
        return columns;
    }

    getInspectionLevel(params) {
        return this.dataService.getInspectionLevelListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new InspectionLevelListService(dataService);
    }
}

InspectionLevelListService.factory.$inject = ['dataService'];
export default InspectionLevelListService;
