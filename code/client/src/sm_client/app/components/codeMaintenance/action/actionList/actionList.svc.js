// LINT_TAG D23394D8EB477E1E6A886389B6BDCC47A75AF3F6034B7AC08136256F79D38B04
'use strict';

class ActionListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'actionCode',
                "caption":   lang.ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'actionCodeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'isReplacementAction',
                "caption":            lang.REPLACEMENT_ACTION,
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isReplacementAction === 'T'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    static factory(dataService) {
        return new ActionListService(dataService);
    }
}

ActionListService.factory.$inject = [ 'dataService' ];
export default ActionListService;
