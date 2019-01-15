// LINT_TAG AA716BC96ED5B9838BF12CBF9869E665BE44FEC884FC481858A7B009D1B52049
'use strict';

class riMasterRelationSamplingService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiSampleLevelListForRiMaster(request){
        return this.dataService.getRiSampleLevelListForRiMaster(request).then(result => result.data);
    }

    getAutoLevelsList(){
        return this.dataService.getAutoLevelsList().then(result => result.data);
    }

    saveUpdateRiSampleLevelList(request){
        return this.dataService.saveUpdateRiSampleLevelList(request).then(result => result.data);
    }

    getRiSampleLevelColumnsList(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'planCode',
                caption: lang.SAMPLE_METHOD
            },
            {
                alignment: 'center',
                dataField: 'useAsSamp',
                caption: lang.RECORD_USED_IN_SAMPLING,
                allowEditing: true
            },
            {
                alignment: 'center',
                dataField: 'currLevel',
                caption: lang.CURRENT_LEVEL,
                allowEditing: true

            },
            {
                alignment: 'center',
                dataField: 'changeDirection',
                caption: lang.CHANGE_DIRECTION,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'prevLevel',
                caption: lang.PREVISOUS_LEVEL,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'changeId',
                caption: lang.REVISED_BY,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'changeDate',
                caption: lang.DATE_REVISED,
                dataType: "date",
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'changeReason',
                caption: lang.REASON_CHANGED,
                allowEditing: true

            },
            {
                alignment: 'center',
                dataField: 'currLvlRev',
                caption: lang.CURRENT_LEVEL_REVISION,
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'discontinue',
                caption: lang.DISCONTINUE,
                allowEditing: true


            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        return new riMasterRelationSamplingService( dataService );
    }
}

riMasterRelationSamplingService.factory.$inject = [ 'dataService' ];
export default riMasterRelationSamplingService;
