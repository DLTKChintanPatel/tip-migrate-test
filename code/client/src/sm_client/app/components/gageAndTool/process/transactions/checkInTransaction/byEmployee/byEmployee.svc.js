// LINT_TAG F027CE8FAD1125F5188C327DAD071891208F1E0AF3EC9A3E633EB7985E94D497
'use strict';

class byEmployee {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getTreeListColumns(lang) {
        let columns = [{
                alignment: 'left',
                dataField: 'toolNum',
                caption: lang.ASSET_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'testStationNum',
                caption: lang.PARENT_TOOLNUMBER
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'outDate',
                caption: lang.DATE_TAKEN
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'calDueDate',
                caption: lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'dueDate',
                caption: lang.DATE_OF_RETURN
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.PART_DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'outEmployee',
                caption: lang.REQUESTING_EMPLOYEE
            },
            {
                alignment: 'center',
                dataField: 'firstName',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'outLocation',
                caption: lang.OUT_STOCK_ROOM_LOCATION
            },
            
            {
                alignment: 'center',
                dataField: 'outStockRoom',
                caption: lang.OUT_STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'inLocation',
                caption: lang.IN_STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'outQty',
                caption: lang.OUT_QUANTITY
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang.IN_QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'unitOfMeasure',
                caption: lang.UNIT_OF_MEASURE
            },
            {
                alignment: 'center',
                dataField: 'maintenanceDetailsNeeded',
                caption: lang.MAINTENANCE_DETAILS_NEEDED
            },
            {
                alignment: 'center',
                dataType: 'boolean',
                dataField: 'maintenanceDetailsUpdated',
                caption: lang.MAINTENANCE_DETAILS_UPDATED
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang.ASSET_STATUS
            },
            {
                alignment: 'center',
                dataField: 'issuedToLocation',
                caption: lang.LAST_ISSUED_TO_LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'toolCriticalityCode',
                caption: lang.TOOL_CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'priority',
                caption: lang.PRIORITY
            },
            
        ];
        return columns;
    }

    static factory(dataService) {
        return new byEmployee(dataService);
    }
}

byEmployee.factory.$inject = ['dataService'];
export default byEmployee;
