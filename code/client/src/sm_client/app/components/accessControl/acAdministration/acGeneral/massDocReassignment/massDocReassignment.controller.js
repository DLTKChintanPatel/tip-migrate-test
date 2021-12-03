// LINT_TAG 8E3FFA7CFDC750F43262FDFDDFBFD6C589B6107E33A860B845F0B2F00AAF7C7F
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import GridController from '../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class MassDocReassignmentController extends ComponentController {
    constructor ( name, dataService, massdocreassignmentdomain, massdocreassignmentservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope, massdocreassignmentdomain );
        this.domain = massdocreassignmentdomain;
        this.Scope = $scope.vm;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.massdocreassignmentservice = massdocreassignmentservice;
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("MassDocReassignmentController tip:logout");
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

        // this.loadTmPwAdmin();
    }

    // loadTmPwAdmin(){
    //     if(!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit){
    //         let params = {
    //             businessUnit: this.userData.businessUnit
    //         }
    //         this.dataService.getTmPwadmin(params).then(data =>{
    //             if(data.data.message){
    //                 this.warningMessage = data.data.message;
    //                 angular.element("#tmPersonnelToSkillRelParentWarningModal").modal("show");
    //             }
    //             else{
    //                 this.domain.tmPwadmin = data.data.tmPwadmin
    //             }
    //         })
    //     }
    // }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentMassDocReassignmentRecordIndex > 0 ) {
                this.domain.currentMassDocReassignmentRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentMassDocReassignmentRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentMassDocReassignmentRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentMassDocReassignmentRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentMassDocReassignmentRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentMassDocReassignmentRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentMassDocReassignmentRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentMassDocReassignmentRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentMassDocReassignmentRecordIndex], this.Scope );
            }
        }
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentMassDocReassignmentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentMassDocReassignmentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    isMassDocViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectionValidationFail || this.$state.current.name.includes("massdocreassignmentquery")) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#massDocReassignmentParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    reassignSelectedPrompt() {
        this.parentScope.$broadcast( 'UPDATE_CALL' );
    }

    openLoginIdFindFormModal() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.newAuthor = selectedRowData[0].loginId;
        }
    }

    openAssignedToFindForm() {
        openPersonApprovalGroupModal(this, "MASS_DOC_REASSIGNMENT", false, false);
    }

    approvalGroupFindFormGridClickOK(assignedToValue) {
        if (assignedToValue) {
            this.domain.newAssignedTo = assignedToValue;
        }
    }
}

export default MassDocReassignmentController;
