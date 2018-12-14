// LINT_TAG 71C098690522DC896BE59E24F6E3D151ED4D9B4CD27FB1D6355FC202010973A3
'use strict';

class SpcPastResultsListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.SPC_SESSION
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.MACHINE_CODE
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.RECEIVER
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.PART_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.OPERATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.SUB_STEP_ORDER
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.EMPLOYEE
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.EMPLOYEE_NAME
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.DATE_OF_SESSION
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.CRITERIA_CODE
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.CRITERIA_CODE_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.AQL
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.MINIMUM
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.TARGET
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.MAXIMUM
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.UNIT_OF_MEASURE
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.X_BAR_LOWER_LIMIT
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.X_BAR_UPPER_LIMIT
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.RANGE_LOWER_LIMIT
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.RANGE_UPPER_LIMIT
            },
            {
                alignment: 'center',
                dataField: 'spcPastResults',
                caption: lang.CHART_STYLE
            }
        ]

        return columns;
    }

    static factory(dataService) {
        return new SpcPastResultsListService(dataService);
    }
}

SpcPastResultsListService.factory.$inject = ['dataService'];
export default SpcPastResultsListService;
