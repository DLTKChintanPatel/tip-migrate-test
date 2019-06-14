// LINT_TAG 1BFDFCF8F79BE0561F18D873AA008CBDC92B79CE7202A4F87CBECB19C5D9A112
'use strict';

class outByEmployee {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTreeListColumns(lang) {
        let columns = [ {
            "alignment": 'left',
            "dataField": 'toolNum',
            "caption":   lang.ASSET_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'toolNumDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'testStationNum',
            "caption":   lang.PARENT_TOOLNUMBER
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'calDueDate',
            "caption":   lang.DATE_NEXT_CALIBRATION_DUE
        },
        {
            "alignment": 'center',
            "dataField": 'location',
            "caption":   lang.STOCK_ROOM_LOCATION
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang.PART_REVISION
        },
        {
            "alignment": 'center',
            "dataField": 'unitOfMeasure',
            "caption":   lang.UNIT_OF_MEASURE
        },
        {
            "alignment": 'center',
            "dataField": 'transOutDisplayMessage',
            "caption":   lang.TRANS_OUT_DISPLAY_MESSAGE
        },
        {
            "alignment": 'center',
            "dataField": 'gtStatusCode',
            "caption":   lang.TOOL_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang.SKILL_LEVEL
        },
        {
            "alignment": 'center',
            "dataField": 'recalcCalDue',
            "caption":   lang.RECALCULATE_CALIBRATION_DUE_DATE,
            "dataType":  'boolean'
        },
        {
            "alignment": 'center',
            "dataField": 'lastCalDate',
            "caption":   lang.LAST_CAL_DATE
        },
        {
            "alignment": 'center',
            "dataField": 'recalcCalStatusDate',
            "caption":   lang.RECALCULATE_CALIBRATION_STATUS_DATE
        },
        {
            "alignment": 'center',
            "dataField": 'locationCode',
            "caption":   lang.LAST_ISSUED_TO_LOCATION_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang.PART_DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'partRevision',
            "caption":   lang.PART_REVISION
        },
        {
            "alignment": 'center',
            "dataField": '1',
            "caption":   lang.IN_QUANTITY
        }
        ];
        return columns;
    }

    static factory(dataService) {
        return new outByEmployee(dataService);
    }
}

outByEmployee.factory.$inject = [ 'dataService' ];
export default outByEmployee;
