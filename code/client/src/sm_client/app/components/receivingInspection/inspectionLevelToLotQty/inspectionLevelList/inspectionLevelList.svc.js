// LINT_TAG 14FBB4E5E8459504A57FB016648EDA5A9E68EFFF7F96D85CF00454ADA567C8AC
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