// LINT_TAG E8FDBF88ECDBA6888C9893FBB28DB5126CD7AEFA63374F3F07239F4C2ADBA4A5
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
        this.gtprocessdomain = gtprocessdomain;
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

    enableDisableShowHideFields(lookUpUIElementById, gtMasterRec){
        let gtTypeObj = this.domain.gtType;
        if(gtTypeObj){
            lookUpUIElementById["startDate"].isReadOnly = gtTypeObj.lockCalStartdate == "T";
            lookUpUIElementById["supplier"].isRequiredIconVisible = gtTypeObj.supValidate == "V";
            lookUpUIElementById["siteCode"].isRequiredIconVisible = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && gtTypeObj.supValidate == "V";
            lookUpUIElementById["completeDate"].isReadOnly = gtTypeObj.editCompleteDate == 'F' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T');
            lookUpUIElementById["endLogin"].isReadOnly = gtTypeObj.editCalEmployee == 'F' || (gtTypeObj.editCalEmployee == 'T' && gtMasterRec.calIntOrExt == 'E');
            lookUpUIElementById["locationCode"].isRequiredIconVisible = gtTypeObj.issuedToValidate == 'V';
            lookUpUIElementById["calDueDate"].isReadOnly = gtTypeObj.lockCalDueRslt == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
            lookUpUIElementById["nextCalDate"].isReadOnly = gtTypeObj.lockNextCalDate == 'T' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
        }
            lookUpUIElementById["supplier"].isReadOnly = gtMasterRec.calIntOrExt == "I";
            lookUpUIElementById["siteCode"].isReadOnly = gtMasterRec.calIntOrExt == "I";
            lookUpUIElementById["cirtificateNumber"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
            lookUpUIElementById["passOrFail"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
            lookUpUIElementById["locationCode"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T' ? true : (this.domain.gtSelectRow.inspStatus != 'C' ? true: false) 
            lookUpUIElementById["calibrationCost"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'W' || (this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal == 'F');
            lookUpUIElementById["calibWithAdj"].isReadOnly = this.domain.gtSelectRow.inspStatus == 'C' && this.userData.gtData.gtPwadmin.editClosedCal != 'T';
    }

    commonValidateSupplierAndGetSiteCodes(mainRecord, supplier, businessUnit) {
        if (supplier) {
            let params = {
                "businessUnit": businessUnit,
                "supplier": supplier
            };
            this.dataService.validateSupplier(params).then(data => {
                if(data.data.message && data.data.message != "Supplier Name"){
                    this.warningMessage = data.data.message;
                    angular.element("#gtCalibResultsWarningModal").modal("show");
                }
                else{
                    mainRecord.siteCodeList = data.data.siteCodeList || [];
                    mainRecord.siteCode = "";
                    if (mainRecord.siteCodeList && mainRecord.siteCode && mainRecord.siteCodeList.indexOf(mainRecord.siteCode) < 0) {
                        mainRecord.siteCode = "";
                    }
                }
                
            });
        }
    }

    


}

export default GtResultsController;
