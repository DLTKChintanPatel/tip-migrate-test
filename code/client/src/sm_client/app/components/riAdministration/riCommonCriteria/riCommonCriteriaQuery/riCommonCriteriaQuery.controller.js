// LINT_TAG F5F6167294E07D893AA871E22F7CBF947E3E70E42718531FCE548E62F116FABF
'use strict';
import $log from 'hlog';
import RiCommonCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openCriteriaClassCodeFindForm } from '../../../common/criteriaClassCodeFindForm/criteriaClassCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiCommonCriteriaQueryController extends RiCommonCriteriaController {
    constructor(riCommonCriteriaQueryService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('riCommonCriteriaQuery', dataService, ricommoncriteriadomain, riCommonCriteriaQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = ricommoncriteriadomain;
        this.riCommonCriteriaQueryService = riCommonCriteriaQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
        $scope.$on( 'tip:logout', () => {
            $log.info("riCommonCriteriaQuery tip:logout");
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

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('ricommoncriteria')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.criteriaGridData);
    }

    initializeVariables() {
        this.activeDeactive = true;
        this.domain.queryObject.includeChildBu = false;
        this.domain.queryObject.revisionRequired = undefined;

        this.domain.queryObject.critCode = "";
        this.domain.queryObject.critDesc = "";
        this.domain.queryObject.classification = "";
        this.domain.queryObject.revisedDateFrom = undefined;
        this.domain.queryObject.revisedDateTo = undefined;
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.accountabilityType = "";
        this.domain.queryObject.machineDataDeviceId = null;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "critCode":            this.domain.queryObject.critCode,
            "critDesc":            this.domain.queryObject.critDesc,
            "classification":      this.domain.queryObject.classification,
            "revisedBy":           this.domain.queryObject.revisedBy,
            "skillLevel":          this.domain.queryObject.skillLevel,
            "accountabilityType":  this.domain.queryObject.accountabilityType,
            "revisedDateFrom":     this.domain.queryObject.revisedDateFrom ? this.dateToFrmtDate(this.domain.queryObject.revisedDateFrom) : this.domain.queryObject.revisedDateFrom,
            "revisedDateTo":       this.domain.queryObject.revisedDateTo ? this.dateToFrmtDate(this.domain.queryObject.revisedDateTo) : this.domain.queryObject.revisedDateTo,
            // dateCompleted: this.domain.queryObject.dateCompleted? this.dateToFrmtDate(this.domain.queryObject.dateCompleted) : this.domain.queryObject.dateCompleted,
            "includeChildBu":      this.domain.queryObject.includeChildBu,
            "businessUnit":        this.userData.businessUnit,
            "machineDataDeviceId": this.domain.queryObject.machineDataDeviceId
        };
        this.riCommonCriteriaQueryService.getRiCommonCriteriaList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#riCommonCriteriaQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.criteriaGridData = data.riCommCritList;
                this.domain.criteriaGridData = this.domain.criteriaGridData.map((data) => {
                    return this.fixDecimalPrecision(data);
                });
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.$state.go( 'app.ricommoncriteria.ricommoncriterialist' );
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    // openOperationFind () {
    //     let findFormParams = {};
    //     findFormParams.appliesTo = [];
    //     findFormParams.appliesTo.push( "APPLIES_TO_IP" );
    //     openOperationFindForm( this, findFormParams );
    //     angular.element( '#operationQuery' ).modal( 'show' );
    // }

    // selectOperationFind ( rowData ) {
    //     angular.element( '#operationQuery' ).modal( 'hide' );
    //     this.domain.queryObject.operationCode = rowData[0].operationCode;
    // }

    openCommonCriteriaFindForm () {
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm(this, 'RI', false);
    }

    commonCriteriaFindFormGridClickOK ( selectedRowData ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if (selectedRowData && selectedRowData[0] && selectedRowData[0].critCode) {
            this.domain.queryObject.critCode = selectedRowData[0].critCode;
        }
    }

    openLoginIdFindFormModal () {
        angular.element( '#loginIdQuery' ).modal( 'show' );
        openLoginIdFindForm( this, false );
    }

    loginIdFindFormGridClickOK ( selectedRowData ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        if (selectedRowData && selectedRowData[0] && selectedRowData[0].loginId) {
            this.domain.queryObject.revisedBy = selectedRowData[0].loginId;
        }
    }

    openSkillLevelFindFormModal () {
        angular.element( '#skillLevelQuery' ).modal( 'show' );
        openSkillLevelFindForm( this, "RI" );
    }

    skillLevelFindFormGridClickOK ( rowData ) {
        angular.element( '#skillLevelQuery' ).modal( 'hide' );
        if (rowData && rowData.skillLevel) {
            this.domain.queryObject.skillLevel = rowData.skillLevel;
        }
    }

    openCriteriaClassCodeFindForm () {
        angular.element('#criteriaClassQuery').modal('show');
        openCriteriaClassCodeFindForm(this, false);
    }

    criteriaClassCodeFindFormGridClickOK (rowsData) {
        angular.element('#criteriaClassQuery').modal('hide');
        if (rowsData && rowsData.length > 0 && rowsData[0] && rowsData[0].classification) {
            this.domain.queryObject.classification = rowsData[0].classification;
        }
    }

    // openCustomerFindForm () {
    //     angular.element( '#customerQuery' ).modal( 'show' );
    //     openCustomerFindForm( this );
    // }

    // customerFindFormGridClickOK ( selectedRow ) {
    //     angular.element( '#customerQuery' ).modal( 'hide' );
    //     this.domain.queryObject.customer = selectedRow[0].customer;
    // }
}

export default RiCommonCriteriaQueryController;
