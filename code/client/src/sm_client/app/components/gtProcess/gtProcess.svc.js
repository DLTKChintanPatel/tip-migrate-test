// LINT_TAG FFFC39BED777D98012AE5AF6E639FBDCD9490FA2E511BB6CE109A5E65FD5EFC9
'use strict';
import $log from 'hlog';
import lodash from 'lodash';


class GtProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCriteriaColumns( lang ){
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
                "dataField":    'piece',
                "caption":      lang.PIECE,
                "allowEditing": true,
            },
            {
                "alignment":    "center",
                "dataField":    'critType',
                "caption":      lang.CRITERIA_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'specMin',
                "caption":      lang.MIN,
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
            {
                "alignment":    "center",
                "dataField":    'measurementType',
                "caption":      lang.AV_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'minimumNumberToolsRequired',
                "caption":      lang.MINIMUM_DECIMAL_PRECISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            }  
        ]
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessService(dataService);
    }
}

GtProcessService.factory.$inject = ['dataService'];

export default GtProcessService;
