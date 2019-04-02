// LINT_TAG C58C6249FFDD51C42881413BCE3E040F46200F968D42609A10514BA69286DA0F
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessCalResultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtToolCriteriaColumns( lang ){
        return [
            {
                "alignment":    "center",
                "dataField":    'critCode',
                "caption":      lang.CRITERIA_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
        ]
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessCalResultService(dataService);
    }
}

GtProcessCalResultService.factory.$inject = ['dataService'];

export default GtProcessCalResultService;
