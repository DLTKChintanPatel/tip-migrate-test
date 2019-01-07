// LINT_TAG F604C806938F49F713CA22D20B81F6A87C422C5CBA3E3899AE792D2D2DBABBFE
'use strict';
import $log from 'hlog';
import RiCriteriaStatusController from '../riCriteriaStatus.controller'

class RiCriteriaStatusQueryController extends RiCriteriaStatusController {
    constructor(riCriteriaStatusQueryService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaStatusService, messageDialogBoxService) {
        super("riCriteriaStatusQuery", riCriteriaStatusService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaStatusQueryService = riCriteriaStatusQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info('clearQuery');
        this.domain.queryData = {
            includeChild: false,
            active: true
        };
    }

    queryData(){
        $log.info('queryData');
        let params = {
            model: this.domain.queryData.model,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.queryData.includeChild
        };
        this.riCriteriaStatusQueryService.getRiCriteriaStatusList(params)
            .then( data => {
                $log.info('riCriteriaStatusList: ', data);
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riCriteriaStatusList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.ricriteriastatus.ricriteriastatuslist');
                }
            } );
    }
}

export default RiCriteriaStatusQueryController;
