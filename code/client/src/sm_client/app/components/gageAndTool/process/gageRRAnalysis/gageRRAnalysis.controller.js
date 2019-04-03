// LINT_TAG 18547785BBE5726AAAF290A8FC273F5F6EA7EB563ECEC727BEB3016D9713FB48
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';

class GageRRAnalysisController extends ComponentController {
    constructor ( name, dataService, gagerranalysisdomain, gagerranalysisservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = gagerranalysisdomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.gagerranalysisservice = gagerranalysisservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        // this.gageRRAnalysisListGridContainer = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER;
        // this.gageRRAnalysisListGenericName = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME;
        // this.gageRRAnalysisList = [];
        
        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("GageRRAnalysisController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }


    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentGageRRAnalysisRecordIndex > 0 ) {
                this.domain.currentGageRRAnalysisRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRAnalysisRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentGageRRAnalysisRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentGageRRAnalysisRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRAnalysisRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentGageRRAnalysisRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRAnalysisRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentGageRRAnalysisRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentGageRRAnalysisRecordIndex], this.Scope );
            }
        }
    }

    deleteWarning(){
        this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        angular.element( "#gageRRAnalysisYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord
    }

    deleteRecord(){
        this.saveDataToDb(true);
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentGageRRAnalysisRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentGageRRAnalysisRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    isGageRRAnalysisViewOnly(){
        let isViewOnly = false;
        if(this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit){
            isViewOnly = true;
        }
        return isViewOnly;
    }

    // saveDataToDb (isDeleting) {
    //     $log.info( "saveDataToDb" );
    //     if(this.domain.selectedListRow){
    //         this.domain.selectedListRow.bodyText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.bodyText);
    //         let params = {
    //             "snProcRptRec":             this.domain.selectedListRow,
    //             "businessUnit":             this.domain.selectedListRow.businessUnit,
    //             "isCreating":               ( this.domain.selectedListRow.snDevHistRptPk != 0 && this.domain.selectedListRow.snDevHistRptPk > 0 ) ? false : true,
    //             "isUpdating":               !isDeleting && this.domain.selectedListRow.snDevHistRptPk > 0 ? true : false,
    //             "isDeleting" :              isDeleting? true: false,
    //         };
    //         if((params.isCreating || params.isUpdating) && !this.validateData()){
    //             return;
    //         }
    //         this.dataService.saveUpdateDelSnProcRptType( params ).then( data =>{
    //             $log.info( "saveDataToDb result: ", data );
    //             if ( data.data.message ) {
    //                 this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
    //                 angular.element( "#gageRRAnalysisParentWarningModal" ).modal( "show" );
    //             } else {
    //                 if ( params.isUpdating ) {
    //                     this.domain.currentGridResults[this.domain.currentGageRRAnalysisRecordIndex] = data.data.snProcRptRec;
    //                 } else if(params.isCreating) {
    //                     this.domain.currentGridResults.push( data.data.snProcRptRec );
    //                     this.domain.currentGageRRAnalysisRecordIndex = this.domain.currentGridResults.length - 1;
    //                 } else if(params.isDeleting) {
    //                     if ( this.domain.gageRRAnalysisGridData && this.domain.gageRRAnalysisGridData.length > 0 ) {
    //                         let rowIndex = this.domain.gageRRAnalysisGridData.indexOf( this.domain.selectedListRow );
    //                         if ( rowIndex > -1 ) {
    //                             this.domain.gageRRAnalysisGridData.splice( rowIndex, 1 );
    //                         }
    //                     }
    //                     if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
    //                         let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
    //                         if ( rowIndex > -1 ) {
    //                             this.domain.currentGridResults.splice( rowIndex, 1 );
    //                         }
    //                     }
    //                     this.domain.selectedListRow = null;
    //                     this.domain.originalRecord = null;
    //                     this.$state.go( "app.snprocreporttype.snprocreporttypelist", {},  { "reload": 'app.snprocreporttype.snprocreporttypelist' } );
    //                     return;
    //                 }
                    
    //                 this.setRecord( data.data.snProcRptRec, this.Scope );
    //             }
    //         });
    //     }
    // }

    createNewRecord(){
        // this.domain.recordCreationInProcess = true;
        // this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        // this.domain.createNewDisable = true
        // this.domain.deleteDisable = true
        // this.domain.dataChanged = true;


        // this.domain.selectedListRow = {};
        // this.domain.selectedListRow.snDevHistRptPk = 0;
        // this.domain.selectedListRow.isTextRevised = "F";
        // this.domain.selectedListRow.snRptType = "";
        // this.domain.selectedListRow.snRptTypeOrder = null;
        // this.domain.selectedListRow.listNc = "F";
        // this.domain.selectedListRow.listLinkedCa = "F";
        // this.domain.selectedListRow.listRiSummary = "F";
        // this.domain.selectedListRow.listIpSummary = "F";
        // this.domain.selectedListRow.listTiSummary = "F";
        // this.domain.selectedListRow.useDevHistOnly = "F";
        // this.domain.selectedListRow.showDevHistApproval = "F";
        // this.domain.selectedListRow.addPageFooter = "F";
        // this.domain.selectedListRow.pageFooterMtsn = 0;
        // this.domain.selectedListRow.businessUnit = this.userData.businessUnit;


        // this.$state.go( "app.snprocreporttype.snprocreporttypegeneral", {},  { "reload": 'app.snprocreporttype.snprocreporttypegeneral' } );
    }

    cancelEdit () {
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.dataChanged = false;
        this.domain.recordCreationInProcess = false;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // validateData(){
    //     let isValid = true;
    //     this.warningMessage = "";
    //     if(!this.domain.selectedListRow.snRptType){
    //         this.warningMessage = this.vari[0].PLEASE_ENTER_SN_REPORT_SETUP_TYPE;
    //     }
    //     else if(!this.domain.selectedListRow.snRptTypeOrder){
    //         this.warningMessage = this.vari[0].PLEASE_ENTER_A_DISAPLAY_ORDER;
    //     }

    //     if(this.warningMessage){
    //         isValid = false;
    //         angular.element( "#gageRRAnalysisParentWarningModal" ).modal( "show" );
    //     }
    //     return isValid;
    // }

    dataModified(){
        if (!this.isGageRRAnalysisViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    
    checkIfUnsavedDataAvailable(){
        if(this.domain.dataChanged){
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#gageRRAnalysisParentWarningModal" ).modal( "show" );
            return true
        }
        return false;
    }

    openPartNumberFindFormModal(){
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows){
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
        }
    }

    openCustomerFindFormModal(){
        angular.element("#customerQuery").modal("show")
        openCustomerFindForm(this, null);
    }

    customerFindFormGridClickOK(selectedListRows){
        angular.element("#customerQuery").modal("hide")
        if(selectedListRows && selectedListRows.length > 0){
            this.domain.selectedListRow.customerName = selectedListRows[0].customer;
        }
    }

    openAssetNumberFindFormModal(){
        angular.element("#assetNumberQuery").modal("show");
        openAssetNumberFindForm(this, false, null, null);
    }

    assetNumberFindFormGridClickOK(selectedRows){
        angular.element('#assetNumberQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.toolNum = selectedRows[0].toolNum;
        }
    }

    openAssetFamilyFindFormModal(){
        angular.element("#assetFamilyQuery").modal("show");
        openAssetFamilyFindForm(this, false);
    }

    assetFamilyFindFormGridClickOK(selectedRows){
        angular.element('#assetFamilyQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.toolFamily = selectedRows[0].toolFamily;
        }
    }

}

export default GageRRAnalysisController;
