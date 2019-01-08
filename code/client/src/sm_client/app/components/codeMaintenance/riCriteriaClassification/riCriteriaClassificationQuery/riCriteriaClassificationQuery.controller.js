// LINT_TAG 320F8AD4704F00786F88391912A972AA9ECD3AB4CCFEC939ED8F5CF6FACD1363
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