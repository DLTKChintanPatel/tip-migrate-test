// LINT_TAG F8B393876526EA5673590F46E9B6F4E0C16FE16E08514CED1175A8DFA35DBD2C
'use strict';

class ipMasterRelationSamplingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpSampleLevelListForIpMaster(request) {
        return this.dataService.getIpSampleLevelListForIpMaster(request).then(result => result.data);
    }

    getAutoLevelsList() {
        return this.dataService.getAutoLevelsList().then(result => result.data);
    }

    saveUpdateIpSampleLevelList(request) {
        return this.dataService.saveUpdateIpSampleLevelList(request).then(result => result.data);
    }

    getIpSampleLevelHistoryList(request) {
        return this.dataService.getIpSampleLevelHistoryList(request).then(result => result.data);
    }

    getIpSampleLevelColumnsList(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'planCode',
                "caption":   lang.SAMPLE_METHOD
            },
            {
                "alignment":    'center',
                "dataField":    'useAsSamp',
                "caption":      lang.RECORD_USED_IN_SAMPLING,
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'currLevel',
                "caption":      lang.CURRENT_LEVEL,
                "allowEditing": true

            },
            {
                "alignment":    'center',
                "dataField":    'changeDirection',
                "caption":      lang.CHANGE_DIRECTION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'prevLevel',
                "caption":      lang.PREVISOUS_LEVEL,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeId',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeDate',
                "caption":      lang.DATE_REVISED,
                "dataType":     "date",
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeReason',
                "caption":      lang.REASON_CHANGED,
                "allowEditing": true

            },
            {
                "alignment":    'center',
                "dataField":    'currLvlRev',
                "caption":      lang.CURRENT_LEVEL_REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'discontinue',
                "caption":      lang.DISCONTINUE,
                "allowEditing": true

            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new ipMasterRelationSamplingService( dataService );
    }
}

ipMasterRelationSamplingService.factory.$inject = [ 'dataService' ];
export default ipMasterRelationSamplingService;
