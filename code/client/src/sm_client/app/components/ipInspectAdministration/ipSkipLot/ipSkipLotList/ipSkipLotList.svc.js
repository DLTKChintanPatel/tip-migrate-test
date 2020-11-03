// LINT_TAG D3698BEF517AD62F9CB21D4158667CBAFB47FF55D3D53F8A567FD79EFD605AA0
'use strict';

class IpSkipLotListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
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
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.SKIP_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'lotsSkipped',
                "caption":   lang.LOTS_SKIPPED
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastSkipDate',
                "caption":   lang.DATE_LAST_SKIPPED
            },
            {
                "alignment": 'center',
                "dataField": 'lastSkipSn',
                "caption":   lang.LAST_SN_SKIPPED
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastInspection',
                "caption":   lang.DATE_LAST_INSPECTED
            },
            {
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang.OVERRIDE_NUMBER_OF_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang.QUALIFYING_LOTS_REQUESTED
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsCompl',
                "caption":   lang.QUALIFYING_LOTS_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'qualDays',
                "caption":   lang.QUALIFYING_DAYS
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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