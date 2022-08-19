// LINT_TAG B85BFB228086DD6E98439CDA11AC3F1F836D797B697B6D510941167FA163B741
'use strict';
import $log from 'hlog';
import TmPersonnelToSkillRelationController from '../tmPersonnelToSkillRelation.controller';

class TmPersonneltoSkillRelationQueryController extends TmPersonnelToSkillRelationController {
    constructor(tmPersonnelToSkillRelationQueryService, dataService, $state, tmpersonneltoskillrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('tmPersonnelToSkillRelationQuery', dataService, tmpersonneltoskillrelationdomain, tmPersonnelToSkillRelationQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = tmpersonneltoskillrelationdomain;
        this.tmPersonnelToSkillRelationQueryService = tmPersonnelToSkillRelationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmPersonnelToSkillRelationQuery tip:logout");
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
            this.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('tmpersonneltoskillrelation')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.tmPersonnelToSkillRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.loginId = "";
        this.domain.queryObject.personnelId = "";
        this.domain.queryObject.firstName = "";
        this.domain.queryObject.lastName = "";
        this.domain.queryObject.deptNumber = "";
        this.domain.queryObject.supervisor = "";
        this.domain.queryObject.dateSkillObtained = null;
        this.domain.queryObject.dateSkillExpires = null;
        this.domain.queryObject.skillRequired = undefined;
        this.domain.queryObject.designationAchieved = "";
        this.domain.queryObject.documentAchieved = "";
        this.domain.queryObject.appliesToAm = undefined;
        this.domain.queryObject.appliesToNc = undefined;
        this.domain.queryObject.appliesToCa = undefined;
        this.domain.queryObject.appliesToRi = undefined;
        this.domain.queryObject.appliesToGt = undefined;
        this.domain.queryObject.appliesToSn = undefined;
        this.domain.queryObject.appliesToIp = undefined;
        this.domain.queryObject.appliesToTm = undefined;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        // this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             this.domain.queryObject.rstatus == "T" ? "A" : "I",
            "skillLevel":          this.domain.queryObject.skillLevel,
            "loginId":             this.domain.queryObject.loginId,
            "personnelId":         this.domain.queryObject.personnelId,
            "firstName":           this.domain.queryObject.firstName,
            "lastName":            this.domain.queryObject.lastName,
            "deptNumber":          this.domain.queryObject.deptNumber,
            "supervisor":          this.domain.queryObject.supervisor,
            "designationAchieved": this.domain.queryObject.designationAchieved,
            "documentAchieved":    this.domain.queryObject.documentAchieved,
            "dateSkillExpires":    this.domain.queryObject.dateSkillExpires ? this.dateToFrmtDate(this.domain.queryObject.dateSkillExpires) : this.domain.queryObject.dateSkillExpires,
            "dateSkillObtained":   this.domain.queryObject.dateSkillObtained ? this.dateToFrmtDate(this.domain.queryObject.dateSkillObtained) : this.domain.queryObject.dateSkillObtained,
            "skillRequired":       this.domain.queryObject.skillRequired ? (this.domain.queryObject.skillRequired == true ? "T" : "F") :  this.domain.queryObject.skillRequired == false ? 'F' : this.domain.queryObject.skillRequired,
            "appliesToAm":         this.domain.queryObject.appliesToAm ? (this.domain.queryObject.appliesToAm == true ? "T" : "F") :  this.domain.queryObject.appliesToAm == false ? 'F' : this.domain.queryObject.appliesToAm,
            "appliesToNc":         this.domain.queryObject.appliesToNc ? (this.domain.queryObject.appliesToNc == true ? "T" : "F") :  this.domain.queryObject.appliesToNc == false ? 'F' : this.domain.queryObject.appliesToNc,
            "appliesToCa":         this.domain.queryObject.appliesToCa ? (this.domain.queryObject.appliesToCa == true ? "T" : "F") :  this.domain.queryObject.appliesToCa == false ? 'F' : this.domain.queryObject.appliesToCa,
            "appliesToRi":         this.domain.queryObject.appliesToRi ? (this.domain.queryObject.appliesToRi == true ? "T" : "F") :  this.domain.queryObject.appliesToRi == false ? 'F' : this.domain.queryObject.appliesToRi,
            "appliesToGt":         this.domain.queryObject.appliesToGt ? (this.domain.queryObject.appliesToGt == true ? "T" : "F") :  this.domain.queryObject.appliesToGt == false ? 'F' : this.domain.queryObject.appliesToGt,
            "appliesToSn":         this.domain.queryObject.appliesToSn ? (this.domain.queryObject.appliesToSn == true ? "T" : "F") :  this.domain.queryObject.appliesToSn == false ? 'F' : this.domain.queryObject.appliesToSn,
            "appliesToIp":         this.domain.queryObject.appliesToIp ? (this.domain.queryObject.appliesToIp == true ? "T" : "F") :  this.domain.queryObject.appliesToIp == false ? 'F' : this.domain.queryObject.appliesToIp,
            "appliesToTm":         this.domain.queryObject.appliesToTm ? (this.domain.queryObject.appliesToTm == true ? "T" : "F") :  this.domain.queryObject.appliesToTm == false ? 'F' : this.domain.queryObject.appliesToTm,
        };
        this.tmPersonnelToSkillRelationQueryService.getPersonnelToSkillRelQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#tmPersonnelToSkillRelationQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                // this.domain.headerFlagsReset();
                this.domain.tmPersonnelToSkillRelGridData = data.personnelToSkillRelList;
                this.domain.tmPersonnelToSkillRelGridData.forEach(element => {
                    element.deptNum = lodash.upperCase(element.deptNum);
                });
                this.domain.currentGridResults = data.personnelToSkillRelList;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.$state.go( 'app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    // getSupplier() {
    //     if (this.domain.queryObject && this.domain.queryObject.supplier) {
    //         let params = {
    //             "businessUnit": this.userData.businessUnit,
    //             "supplier": this.domain.queryObject.supplier
    //         };
    //         this.dataService.getSupplierName(params).then(data => {
    //                 this.siteCodeArray = data.data.siteCodeList ? data.data.siteCodeList : [];
    //         });
    //     }
    // }

    // openPartFindForQuery () {
    //     openPartNumberFindForm( this, true );
    // }

    // partNumberFindFormGridClickOK ( rowData ) {
    //     angular.element( '#partNumberQuery' ).modal( 'hide' );
    //     if(rowData && rowData[0].partNumber){
    //         this.domain.queryObject.partNumber = rowData[0].partNumber;
    //         this.domain.queryObject.partCriticalityCode = rowData[0].partCriticalityCode;
    //     }
    // }

    // partNumberFindFormClickCancel(){
    //     angular.element( '#partNumberQuery' ).modal( 'hide' );
    // }

    // openManufacturerFindFormModalForQuery() {
    //     angular.element('#manufacturerQuery').modal('show');
    //     openManufacturerFindForm(this);
    // }

    // manufacturerFindFormGridClickOK(rowData) {
    //     this.domain.queryObject.manufacturer = rowData[0].manufacturer;
    //     angular.element('#manufacturerQuery').modal('hide');
    // }

    // openPartFamilyFindFormModalForQuery() {
    //     angular.element('#partFamilyQuery').modal('show');
    //     openPartFamilyFindForm(this);
    // }
    // partFamilyFindFormGridClickOK(data) {
    //     this.domain.queryObject.partFamily = data[0].partFamily;
    //     angular.element('#partFamilyQuery').modal('hide');
    // }

    // openSupplierFindFormModalForQuery() {
    //     if (!this.isRiMasterViewOnly()) {
    //         angular.element('#supplierQuery').modal('show');
    //         openSupplierFindForm(this);
    //     }
    // }

    // supplierFindFormGridClickOK(supplierRowData) {
    //     //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
    //     this.domain.queryObject.supplier = supplierRowData.supplierNumber;
    // }

    // openLoginIdFindFormForQuery(){
    //     angular.element('#loginIdQuery').modal('show');
    //     openLoginIdFindForm(this, false);
    // }

    // loginIdFindFormGridClickOK(rowData){
    //     angular.element('#loginIdQuery').modal('hide');
    //     if(rowData && rowData[0].loginId){
    //         this.domain.queryObject.revisedBy = rowData[0].loginId;
    //     }
    // }
}

export default TmPersonneltoSkillRelationQueryController;
