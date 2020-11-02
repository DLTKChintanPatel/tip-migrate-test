// LINT_TAG 298A4CCAF537CBE4E67A21698AF708EED74908833DE4531E73407121BD92B4FD
'use strict';

class IpSkipLotListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.SKIP_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.LOTS_SKIPPED
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": '',
                "caption":   lang.DATE_LAST_SKIPPED
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.LAST_SN_SKIPPED
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": '',
                "caption":   lang.DATE_LAST_INSPECTED
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.OVERRIDE_NUMBER_OF_DAYS
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.QUALIFYING_LOTS_REQUESTED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.QUALIFYING_LOTS_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.QUALIFYING_DAYS
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new IpSkipLotListService( dataService );
    }
}

IpSkipLotListService.factory.$inject = [ 'dataService' ];

export default IpSkipLotListService;