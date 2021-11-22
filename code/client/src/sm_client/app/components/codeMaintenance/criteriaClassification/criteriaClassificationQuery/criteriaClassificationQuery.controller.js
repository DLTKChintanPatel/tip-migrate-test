// LINT_TAG B549A2430943483F760D9CB84BAF3191FA7C29C775A2C20D4E821CCBC5624850
'use strict';
import $log from 'hlog';
import CriteriaClassificationController from '../criteriaClassification.controller';

class CriteriaClassificationQueryController extends CriteriaClassificationController {
    constructor(criteriaClassificationQueryService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super("criteriaClassificationQuery", criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.criteriaClassificationQueryService = criteriaClassificationQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "classification":       this.domain.queryData.classification,
            "description":          this.domain.queryData.description,
            "classCriticalityCode": this.domain.queryData.classCriticalityCode,
            "rStatus":              this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.queryData.usingChildren
        };
        this.criteriaClassificationQueryService.getClassCodeList(params)
            .then( data => {
                $log.info( 'criteriaClassificationList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.classCodeList != null) {
                        this.domain.originalGridData =  data.classCodeList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.criteriaclassification.criteriaclassificationlist');
                }
            } );
    }
}

export default CriteriaClassificationQueryController;
