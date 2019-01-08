// LINT_TAG 9BC790943041123E51A67A1EE1BED2C41DA52BB560AB89E62A77DC66E34D8867
'use strict';
import $log from 'hlog';
import CriteriaStatusController from '../criteriaStatus.controller'

class CriteriaStatusQueryController extends CriteriaStatusController {
    constructor(criteriaStatusQueryService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, criteriaStatusService, messageDialogBoxService) {
        super("criteriaStatusQuery", criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.criteriaStatusQueryService = criteriaStatusQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            criteriaStatus: this.domain.queryData,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.criteriaStatusQueryService.getCriteriaStatusList( params )
            .then( data => {
                $log.info( 'criteriaStatusList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.criteriaStatusList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.criteriastatus.criteriastatuslist');
                }
            } );
    }
}

export default CriteriaStatusQueryController;
