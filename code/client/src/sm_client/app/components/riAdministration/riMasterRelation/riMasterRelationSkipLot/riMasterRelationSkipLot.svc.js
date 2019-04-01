// LINT_TAG 90A2625FE58A541B6AC79A2AC71214158344C9061D1DAC2CC6436792F225CF28
'use strict';

class riMasterRelationSkipLotService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiSkipLotHistoryList(request){
        return this.dataService.getRiSkipLotHistoryList(request).then(result => result.data);
    }

    getSkipLotHistoryColumnsList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType : 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'useAsSkipLot',
                caption: lang.RECORD_USED_IN_SKIP_LOT
            },
            {
                alignment: 'center',
                dataField: 'allowSkipLotTmpl',
                caption: lang.ALLOW_AUTOMATIC_UPDATES_FROM_SKIP_LOT_TEMPLATE
            },
            {
                alignment: 'center',
                dataField: 'lotsSkipped',
                caption: lang.LOTS_SKIPPED
            },
            {
                alignment: 'center',
                dataField: 'skipFrequency',
                caption: lang.SKIP_LOTS
            },
            {
                alignment: 'center',
                dataField: 'overrideDays',
                caption: lang.OVERRIDE_NUMBER_OF_DAYS
            },
            {
                alignment: 'center',
                dataField: 'qualLotsReq',
                caption: lang.QUALIFYING_LOTS_REQUESTED,

            },
            {
                alignment: 'center',
                dataField: 'allowSkipLotTmpl',
                caption: lang.ALLOW_AUTOMATIC_FROM_UPDATED_FROM_SKIP_LOT_TEMPLATE,

            },
            {
                alignment: 'center',
                dataField: 'qualLotsCompl',
                caption: lang.QUALIFICATION_LOTS,

            },
            {
                alignment: 'center',
                dataField: 'lastSkipDate',
                dataType: "date",
                caption: lang.DATE_LAST_SKIPPED,
    
            },
            {
                alignment: 'center',
                dataField: 'lastSkipSn',
                caption: lang.LAST_SN_SKIPPED,

            },
            {            
                alignment: 'center',
                dataField: 'lastInspection',
                dataType: "date",
                caption: lang.DATE_LAST_INSPECTED
            },
            {            
                alignment: 'center',
                dataField: 'skipChngReason',
                caption: lang.REASON_CHANGED
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new riMasterRelationSkipLotService( dataService );
    }
}

riMasterRelationSkipLotService.factory.$inject = [ 'dataService' ];
export default riMasterRelationSkipLotService;
