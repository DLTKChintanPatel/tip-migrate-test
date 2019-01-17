// LINT_TAG F05488B828A5F5C36AEA24A7CC7025C6C4AB3546C55AE9F98B672218E9256700
'use strict';

class InspectionLevelListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInspectionLevelListCurrentGridColumns(lang) {
        let columns = [{
                alignment: 'center',
                dataField: 'inspectionLevel',
                caption: lang.INSPECTION_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'inspLevelName',
                caption: lang.DESCRIPTION
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new InspectionLevelListService(dataService);
    }
}

InspectionLevelListService.factory.$inject = ['dataService'];
export default InspectionLevelListService;