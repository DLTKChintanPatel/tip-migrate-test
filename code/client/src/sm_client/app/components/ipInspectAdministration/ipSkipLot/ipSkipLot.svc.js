// LINT_TAG 3094BE2F7C572A518598280AAA68A4156F89FBFF866E898B04B517338A22CFC6
'use strict';

class IpSkipLotService {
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
                "dataField": 'lotsSkipped',
                "caption":   lang.SKIP_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'currentSkipped',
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

    saveOrUpdateIpSkipLot(params) {
        return this.dataService.saveOrUpdateIpSkipLot(params).then(result => result.data);
    }

    getIpGlobalSetupParam(request) {
        return this.dataService.getIpGlobalSetupParam(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new IpSkipLotService( dataService );
    }
}

IpSkipLotService.factory.$inject = [ 'dataService' ];
export default IpSkipLotService;
