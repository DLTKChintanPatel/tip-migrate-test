// LINT_TAG E899A1F9DFE43C8E84AFF2B8356AE4D459C36B2077A0D1E81F6E22FA248E8E80
'use strict';

class RiCriteriaStatusListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.CRITERIA_STATUS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.APPLIES_TO_AM
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.APPLIES_TO_GT
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.APPLIES_TO_IP
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.APPLIES_TO_RI
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.IS_AM_OPERATION_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.IS_GT_OPERATION_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.IS_IP_OPERATION_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.IS_RI_OPERATION_COMPLETE
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.EXCLUDE_CRITERIA_FROM_AM_REPORTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.EXCLUDE_CRITERIA_FROM_GT_REPORTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.EXCLUDE_CRITERIA_FROM_IP_REPORTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.EXCLUDE_CRITERIA_FROM_RI_REPORTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.SUPPRESS_IP_CRITERIA_MEASUREMENTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.SUPPRESS_RI_CRITERIA_MEASUREMENTS
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'model',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }

    static factory(dataService) {
        return new RiCriteriaStatusListService(dataService);
    }
}

RiCriteriaStatusListService.factory.$inject = ['dataService'];
export default RiCriteriaStatusListService;
