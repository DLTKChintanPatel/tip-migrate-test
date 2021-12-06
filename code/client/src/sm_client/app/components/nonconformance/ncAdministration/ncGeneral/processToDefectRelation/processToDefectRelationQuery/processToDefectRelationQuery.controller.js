// LINT_TAG DD5BE143986D4998A6C540C2E3348F9101E773739D83384E01EC8B4FBA16833B
'use strict';
import $log from 'hlog';
import processToDefectRelationController from '../processToDefectRelation.controller';
import { openProcessCodeFindForm } from '../../../../../common/processCodeFindForm/processCodeFindForm.controller';

class processToDefectRelationQueryController extends processToDefectRelationController {
    constructor(processToDefectRelationQueryService, dataService, $state, peocesstodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('processToDefectRelationQuery', dataService, peocesstodefectrelationdomain, processToDefectRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = peocesstodefectrelationdomain;
        this.processToDefectRelationQueryService = processToDefectRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = [];

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("processToDefectRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    queryProcess() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "processCode":  this.queryData.processCode ? this.queryData.processCode.toUpperCase() : "",
            "processDesc":  this.queryData.processDesc ? this.queryData.processDesc : "",
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProcessList(params)
            .then(data => {
                $log.info('ProcessList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalProcessWarningModal').modal('show');
                } else {
                    this.domain.processList = data.data.processList;
                    this.domain.selectedProcessIndex = -1;
                    this.domain.selectedProcess = null;
                    this.domain.gridSetting = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.processtodefectrelation.processtodefectrelationlist');
    }

    //Find Form Start

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.queryData.processCode = selectedRow[0].processCode;
    }

    //Find Form End

    clearProcess() {
        this.queryData = [];
        this.domain.usingChildren = false;
    }
}

export default processToDefectRelationQueryController;