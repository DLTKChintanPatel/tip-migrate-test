// LINT_TAG 19EB193B0DBA5BE132154A46A73C87BBE8EE3E4EF5988C65721CB9130C934254
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';


// For handling the common functionality
class GtResultsController extends GtProcessController {
    constructor(name,  dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $timeout, gtprocessservice) {
        super(name, dataService, gtprocessdomain, gtprocessservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.$state = $state;
        // this.fromState = $stateParams.fromState;
        this.gtprocessservice = gtprocessservice;
        this.parentScope = $scope.$parent.$parent.vm;
        // this.gtprocessservice = gtprocessservice;
        // this.isInspectionComplete = true;
        // this.resultAcceptedWarnings = [];
        // this.failedCriteriaListGridContainer = this.enums.FAILED_CRITERIA_LIST_GRID_CONTAINER;
        // this.failedCriteriaGenericName = this.enums.FAILED_CRITERIA_GENERIC_NAME;
        // this.failedCriteriaListGridConfig = this.getFailedCriteriaListGridConfigs();
        // this.failedCriteriaListGridData = [];
        // this.quantities = {};
        // this.previousQuantity = {};

        let self = this;

        // $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
        //     this.loadData();
        // });

        // $scope.$on('RELOAD_RI_RESULT', () => {
        //     this.loadData();
        // });

        // $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
        //     this.isInspectionComplete = false;
        //     this.saveRiResult();
        // });

        // $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
        //     this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
        //     this.cancelChanges();
        //     this.loadUILayout();
        //     this.loadGridData();
        //     this.loadResultRemarks();
        //     this.getAttachmentSettings();
        //     this.clearQuantities();
        //     this.domain.setFlagChange(false);
        // });

        // this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        // this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup;
        // this.getAttachmentSettings();
        // this.loadUILayout();

        // if(!this.objectIsEmpty(this.domain.currentSelectedRI) && (this.objectIsEmpty(this.domain.modifiedRiIdentRec) || this.domain.modifiedRiIdentRec.riRecord.risn != this.domain.currentSelectedRI.risn)) {
        //     if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
        //         this.getPwAdmin().then(()=> {
        //             this.loadData();
        //         });
        //     } else {
        //         this.loadData();
        //     }
        // } else if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
        //     this.loadUILayout();
        //     this.loadResultRemarks();
        //     this.getAttachmentSettings();
        //     $timeout(() => { this.clearQuantities(); }, 300);
        // }
    }


}

export default GtResultsController;
