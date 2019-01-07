// LINT_TAG B991DBB3AF146B3534811C2F653A6B3926FAE72F1D42E593F56D6DFEA2E2D90E
'use strict';
import $log from 'hlog';
import RiCriteriaClassificationController from '../riCriteriaClassification.controller'

class RiCriteriaClassificationQueryController extends RiCriteriaClassificationController {
    constructor(riCriteriaClassificationQueryService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaClassificationService, messageDialogBoxService) {
        super("riCriteriaClassificationQuery", riCriteriaClassificationService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaClassificationQueryService = riCriteriaClassificationQueryService;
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
        this.riCriteriaClassificationQueryService.getRiCriteriaClassificationList( params )
            .then( data => {
                $log.info('riCriteriaClassificationList: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.riCriteriaClassificationList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.ricriteriaclassification.ricriteriaclassificationlist');
                }
            } );
    }
  
}

export default RiCriteriaClassificationQueryController;