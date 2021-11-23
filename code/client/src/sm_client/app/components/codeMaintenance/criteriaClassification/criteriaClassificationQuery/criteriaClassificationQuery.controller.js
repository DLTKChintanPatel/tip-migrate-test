// LINT_TAG 8D843CF539F8FF08D9921FBF1671631C0C7F2153DEFE0E482A4AFCCD2955A644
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
