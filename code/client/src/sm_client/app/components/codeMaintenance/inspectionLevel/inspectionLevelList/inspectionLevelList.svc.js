// LINT_TAG C92EDA3745F57522D1A0973FA7BB9B62E1DE138A6F847F7650E756330BBFA8FA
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
                dataType: 'date',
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
