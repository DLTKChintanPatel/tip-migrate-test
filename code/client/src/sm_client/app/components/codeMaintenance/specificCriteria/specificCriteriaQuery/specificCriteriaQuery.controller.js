// LINT_TAG B4AEB844A439A5BFDDFB17EE4853BFA51A50D78C2E427B3B06172DFA35953BF2
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDefectLocationFindForm } from '../../../common/defectLocationFindForm/defectLocationFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class SpecificCriteriaQueryController extends SpecificCriteriaController {
    constructor(specificCriteriaQueryService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain, messageDialogBoxService) {
        super('specificCriteriaQuery', dataService, specificcriteriadomain, specificCriteriaQueryService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.specificcriteriadomain = specificcriteriadomain;
        this.workinstructiondomain = workinstructiondomain;
        this.specificCriteriaQueryService = specificCriteriaQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.specificcriteriadomain.accessType = $stateParams.accessType;
        }  else {
            this.specificcriteriadomain.accessType =  this.userData && this.userData.menuAccessMap.IPfrmIpCriteria121 ? this.userData.menuAccessMap.IPfrmIpCriteria121.accessType : "N";
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        var self = this;
        this.critStatusArray = [ '', 'A', 'W', 'N' ];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaQuery tip:logout");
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

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.scope.$parent.vm.scope.$parent.vm.opStepListGridData = self.workinstructiondomain.workInstructions.opListGridData;
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('specificcriteria')) {
            this.initializeVariables();
        }

        this.setReadOnlyFlags();

        this.specificcriteriadomain.setCurrentGridResults(this.specificcriteriadomain.criteriaGridData);
    }

    initializeVariables() {
        // this.operationMethodList ={
        //     "": this.vari[0].BLANK,
        //     "I": this.vari[0].IN_PROCESS_INSPECTION,
        //     "S": this.vari[0].SIMPLE_TEST_INSPECTION,
        //     "N": this.vari[0].NORMAL_MANUFACTURING,
        // };
        this.activeDeactive = true;
        this.specificcriteriadomain.queryObject.revisionRequired = undefined;

        this.specificcriteriadomain.queryObject.critCode = "";
        this.specificcriteriadomain.queryObject.operationCode = "";
        this.specificcriteriadomain.queryObject.stepOrderSub = undefined;
        this.specificcriteriadomain.queryObject.partNumber = "";
        this.specificcriteriadomain.queryObject.defectLocation = "";
        this.specificcriteriadomain.queryObject.customer = "";
        this.specificcriteriadomain.queryObject.revisedBy = "";
        this.specificcriteriadomain.queryObject.skillLevel = "";
        this.specificcriteriadomain.queryObject.accountability = "";
        this.specificcriteriadomain.queryObject.stepOrder = undefined;
        this.specificcriteriadomain.queryObject.processCode = "";
        this.specificcriteriadomain.queryObject.partRevision = "";
        this.specificcriteriadomain.queryObject.refrenceLocation = "";
        this.specificcriteriadomain.queryObject.approvedBy = "";
        this.specificcriteriadomain.queryObject.completedBy = "";
        this.specificcriteriadomain.queryObject.critStatus = '';
        this.specificcriteriadomain.queryObject.dateRevised = null;
        this.specificcriteriadomain.queryObject.dateApproved = null;
        this.specificcriteriadomain.queryObject.dateCompleted = null;
        this.specificcriteriadomain.queryObject.prvntIfPriorCritIncmp = undefined,
        this.specificcriteriadomain.queryObject.approved = undefined,
        this.specificcriteriadomain.queryObject.completed = undefined,
        this.specificcriteriadomain.queryObject.deviceId = "";
        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.specificcriteriadomain.usingChildren = false;
    }

    performQuery() {
        if (this.specificcriteriadomain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.specificcriteriadomain.queryObject.partNumber);
        }
        if (this.specificcriteriadomain.queryObject.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.specificcriteriadomain.queryObject.customer);
        }
        let params = {
            "critCode":              this.specificcriteriadomain.queryObject.critCode,
            "operationCode":         this.specificcriteriadomain.queryObject.operationCode,
            "stepOrderSub":          this.specificcriteriadomain.queryObject.stepOrderSub,
            "partNumber":            this.specificcriteriadomain.queryObject.partNumber,
            "defectLocation":        this.specificcriteriadomain.queryObject.defectLocation,
            "customer":              this.specificcriteriadomain.queryObject.customer,
            "revisedBy":             this.specificcriteriadomain.queryObject.revisedBy,
            "skillLevel":            this.specificcriteriadomain.queryObject.skillLevel,
            "accountability":        this.specificcriteriadomain.queryObject.accountability,
            "stepOrder":             this.specificcriteriadomain.queryObject.stepOrder,
            "processCode":           this.specificcriteriadomain.queryObject.processCode,
            "partRevision":          this.specificcriteriadomain.queryObject.partRevision,
            "refrenceLocation":      this.specificcriteriadomain.queryObject.refrenceLocation,
            "revisionRequired":      (this.specificcriteriadomain.queryObject.revisionRequired == true || this.specificcriteriadomain.queryObject.revisionRequired == false) ? ((this.specificcriteriadomain.queryObject.revisionRequired == true) ? "T" : "F") : undefined,
            "criteriaStatus":        this.specificcriteriadomain.queryObject.criteriaStatus,
            "approvedBy":            this.specificcriteriadomain.queryObject.approvedBy,
            "completedBy":           this.specificcriteriadomain.queryObject.completedBy,
            "activeDeactive":        this.specificcriteriadomain.queryObject.activeDeactive ? "A" : "I",
            "businessUnit":          this.userData.businessUnit,
            "critStatus":            this.specificcriteriadomain.queryObject.critStatus,
            "prvntIfPriorCritIncmp": this.specificcriteriadomain.queryObject.prvntIfPriorCritIncmp == true ? "T" : (this.specificcriteriadomain.queryObject.prvntIfPriorCritIncmp == false ? 'F' : this.specificcriteriadomain.queryObject.prvntIfPriorCritIncmp),
            "approved":              this.specificcriteriadomain.queryObject.approved == true ? "T" : (this.specificcriteriadomain.queryObject.approved == false ? 'F' : this.specificcriteriadomain.queryObject.approved),
            "completed":             this.specificcriteriadomain.queryObject.completed == true ? "T" : (this.specificcriteriadomain.queryObject.completed == false ? 'F' : this.specificcriteriadomain.queryObject.completed),
            "dateRevised":           this.specificcriteriadomain.queryObject.dateRevised ? this.dateToFrmtDate(this.specificcriteriadomain.queryObject.dateRevised) : this.specificcriteriadomain.queryObject.dateRevised,
            "dateApproved":          this.specificcriteriadomain.queryObject.dateApproved ? this.dateToFrmtDate(this.specificcriteriadomain.queryObject.dateApproved) : this.specificcriteriadomain.queryObject.dateApproved,
            "dateCompleted":         this.specificcriteriadomain.queryObject.dateCompleted ? this.dateToFrmtDate(this.specificcriteriadomain.queryObject.dateCompleted) : this.specificcriteriadomain.queryObject.dateCompleted,
            "machineDataDeviceId":   this.specificcriteriadomain.queryObject.deviceId,
            "queryLbu":              this.specificcriteriadomain.usingChildren
        };
        this.specificCriteriaQueryService.getSpecificCriteriaList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#specCriteriaQueryWarningModal").modal("show");
            } else {
                this.specificcriteriadomain.clear();
                this.specificcriteriadomain.criteriaGridData = data.ipCriteriaList;
                this.specificcriteriadomain.newQueryExecuted = true;
                this.specificcriteriadomain.modifiedCritRecord = null;
                // this.specificcriteriadomain.clear();
                this.$state.go( 'app.specificcriteria.specificcriterialist' );
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.specificcriteriadomain.queryObject.operationCode = rowData[0].operationCode;
        }
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.specificcriteriadomain.queryObject.processCode = selectedRow[0].processCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.specificcriteriadomain.queryObject.partNumber = rowData[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.specificcriteriadomain.queryObject.customer = selectedRow[0].customer;
    }

    openLoginIdFindForm(field) {
        this.selectedField = field;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.specificcriteriadomain.queryObject[this.selectedField] = selectedRowData[0].loginId;
        }
    }

    //Find Form
    openDefectLocationFindForm() {
        angular.element('#defectLocationQuery').modal('show');
        openDefectLocationFindForm(this);
    }

    defectLocationFindFormGridClickOK(selectedRow) {
        angular.element('#defectLocationQuery').modal('hide');
        if (selectedRow && selectedRow.defectLocation) {
            this.specificcriteriadomain.queryObject.defectLocation = selectedRow.defectLocation;
        }
    }

    openSkillLevelFindFormModal() {
        angular.element("#skillLevelQuery").modal("show");
        openSkillLevelFindForm(this);
    }

    skillLevelFindFormGridClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData.skillLevel) {
            this.specificcriteriadomain.queryObject.skillLevel = selectedRowData.skillLevel;
        }
    }
}

export default SpecificCriteriaQueryController;
