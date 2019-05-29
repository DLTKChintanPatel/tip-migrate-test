// LINT_TAG 6EE8443DDBF04701148B38084579187A2A3681B8F8316EF0264BC4F2CF23EEA8
'use strict';

class ChTypeRelSourceCodeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getChTypeToSourceList(params) {
        return this.dataService.getChTypeToSourceList(params).then(result => result.data);
    }

    saveUpdateChTypeToSource(params) {
        return this.dataService.saveUpdateChTypeToSource(params).then(result => result.data);
    }

    deleteChTypeToSource(params) {
        return this.dataService.deleteChTypeToSource(params).then(result => result.data);
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'sourceCode',
                "caption":   lang.SOURCE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ChTypeRelSourceCodeService(dataService);
    }
}

ChTypeRelSourceCodeService.factory.$inject = [ 'dataService' ];
export default ChTypeRelSourceCodeService;