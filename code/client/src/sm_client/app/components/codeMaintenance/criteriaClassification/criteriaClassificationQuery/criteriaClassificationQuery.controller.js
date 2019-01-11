// LINT_TAG F6E75D0AB81B4F98F18F8758427E35CCB41FE3CAEB3E336790F666B7592C246A
'use strict';
import $log from 'hlog';
import CriteriaClassificationController from '../criteriaClassification.controller'

class CriteriaClassificationQueryController extends CriteriaClassificationController {
    constructor(criteriaClassificationQueryService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super("criteriaClassificationQuery", criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.criteriaClassificationQueryService = criteriaClassificationQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info('clearQuery');
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info('queryData');
        let params = {
            classification: this.domain.queryData.classification,
            description: this.domain.queryData.description,
            classCriticalityCode: this.domain.queryData.classCriticalityCode,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
        };
        this.criteriaClassificationQueryService.getClassCodeList(params)
            .then( data => {
                $log.info( 'criteriaClassificationList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.classCodeList != null) {
                        let modifiedData = data.classCodeList.map(row => {
                            row.dateRevised = this.dateToFrmtDateDetailed(row.dateRevised);
                            return row;
                        });
                        this.domain.originalGridData = modifiedData;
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
