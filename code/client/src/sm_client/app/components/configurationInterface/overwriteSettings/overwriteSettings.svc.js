// LINT_TAG E938E48D433AFBA04F119660C83C4E2B5EC4DF703F71F08C7987FF74EC817A3B
'use strict';

class overwriteSettingsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGridAgentOverwriteSettingsColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'keyField',
                "caption":      lang.KEY_FIELD,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'overwriteField',
                "caption":      lang.OVERWRITE_FIELD,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'keyValue',
                "caption":      lang.KEY_VALUE,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'overwriteSetting',
                "caption":   lang.OVERWRITE_SETTING,
                "lookup":    {
                    "dataSource": [
                        { "id": 0, "name": lang.ALLOW },
                        { "id": 1, "name": lang.ALLOW_EXCEPT_NULLS },
                        { "id": 2, "name": lang.DO_NOT_ALLOW },
                    ],
                    "valueExpr":   "id",
                    "displayExpr": "name"
                }
            },
        ];
        return columns;
    }

    static factory(dataService) {
        return new overwriteSettingsService(dataService);
    }
}

overwriteSettingsService.factory.$inject = [ 'dataService' ];
export default overwriteSettingsService;
