// LINT_TAG 58EBD60780AB60B5F693010DA17ABC289AA687D8FF25B0137EAA511159C5D2E8
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class GtProcessService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getGtCriteriaColumns( lang ) {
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
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMin;
                    }
                }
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
                "caption":      lang.MINIMUM_NUMBER_OF_TOOL_REQUIRED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'minimumDecimalPrecision',
                "caption":      lang.MINIMUM_DECIMAL_PRECISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
        ];
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessService(dataService);
    }
}

GtProcessService.factory.$inject = [ 'dataService' ];

export default GtProcessService;
