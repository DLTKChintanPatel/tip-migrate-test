// LINT_TAG 350CC83B3608E9A7A18F93E57F2147D58BB18BA92AF73B5CF5BB8693893FF791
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
                "dataField":    'gtsn',
                "caption":      lang.SEQUENCE_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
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
            //Cant find serial number in Db
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.SERIAL_NUMBER,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'piece',
                "caption":      lang.PIECE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.MINIMUM_DECIMAL_PRECISION,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.MIN,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.TARGET,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.MAX,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.UOM,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.REQUIRED,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'measurementType',
                "caption":      lang.AV_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.VARIABLE_ACTUAL,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'attribute',
                "caption":      lang.ATTRIBUTE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'actionCode',
                "caption":      lang.ACTION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'findingCode',
                "caption":      lang.FINDING,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'beforeCal',
                "caption":      lang.BEFORE,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'afterCal',
                "caption":      lang.AFTER,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'operationStatus',
                "caption":      lang.CRITERIA_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'passFail',
                "caption":      lang.PASS_FAIL,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.MEASUREMENT_REQUIRED,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            {
                "alignment":    "center",
                "dataField":    'critRev',
                "caption":      lang.CRITERIA_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly',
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
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    "center",
                "dataField":    'revision',
                "caption":      lang.REVISION,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.COMPONENT_PART_NUMBER,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
            // {
            //     "alignment":    "center",
            //     "dataField":    '',
            //     "caption":      lang.COMPONENT_PART_NUMBER_DESCRIPTION,
            //     "allowEditing": false,
            //     "cssClass":     'readonly',
            // },
        ]
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GtProcessCalResultService(dataService);
    }
}

GtProcessCalResultService.factory.$inject = ['dataService'];

export default GtProcessCalResultService;
