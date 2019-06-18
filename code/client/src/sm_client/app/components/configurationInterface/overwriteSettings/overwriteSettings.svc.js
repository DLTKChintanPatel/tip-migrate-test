// LINT_TAG C0B2B4555D0D5A0B53C0BFB997896A1BCF3005A4DABB31BE136A44ED45A50BD1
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
