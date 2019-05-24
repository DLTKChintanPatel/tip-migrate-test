// LINT_TAG A9BB5E71002D647002BC8FBC845745D34FA4CA18D04FFB4F98288D8C35C1BD2B
'use strict';

class woSerialNumbersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getWoSerialNumbers(request) {
        return this.dataService.getWoSerialNumbers(request).then(result => result.data);
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR
            },
            {
                "alignment": 'center',
                "dataField": 'opdatetime',
                "dataType":  "datetime",
                "caption":   lang.DATE_OF_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang.LAST_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_FAIL
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang.NEXT_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  "datetime",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            }
            //need to update rest of columns
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new woSerialNumbersService( dataService );
    }
}

woSerialNumbersService.factory.$inject = [ 'dataService' ];
export default woSerialNumbersService;
