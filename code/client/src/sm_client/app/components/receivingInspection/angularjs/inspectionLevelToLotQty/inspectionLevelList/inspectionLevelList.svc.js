// LINT_TAG C29E32B6321C7547DE7BF4A28FFC54F38B9F890F6C44298A0556F804DBAEBFA
'use strict';

class InspectionLevelListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInspectionLevelListCurrentGridColumns(lang) {
        let columns = [ {
            "alignment": 'center',
            "dataField": 'inspectionLevel',
            "caption":   lang.INSPECTION_LEVEL
        },
        {
            "alignment": 'center',
            "dataField": 'inspLevelName',
            "caption":   lang.DESCRIPTION
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new InspectionLevelListService(dataService);
    }
}

InspectionLevelListService.factory.$inject = [ 'dataService' ];
export default InspectionLevelListService;