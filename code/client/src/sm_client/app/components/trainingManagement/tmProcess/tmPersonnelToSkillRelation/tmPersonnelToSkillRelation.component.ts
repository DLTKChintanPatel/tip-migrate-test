import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { TmPersonnelToSkillRelationCommonController } from "./tmPersonnelToSkillRelationCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TmPersonnelToSkillRelationDomain } from "./tmPersonnelToSkillRelation.domain";
import { TmPersonnelToSkillRelationService } from "./tmPersonnelToSkillRelation.service";
import { MessageDialogBoxAngularService } from '../../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

@Component({
    selector: 'tm-personnel-to-skill-relation',
    templateUrl: './tmPersonnelToSkillRelation.html'
})
export class TmPersonnelToSkillRelationComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxAngularService;
    warningYesNoMessage: any;
    softWarningMessageClickYes: () => void;

    constructor(public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService, 
        public domain: TmPersonnelToSkillRelationDomain, 
        public tipSharedService: TipSharedService) {
        super('tmpersonneltoskillrelation', tmPersonnelToSkillRelationService, domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxAngularService;
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if (!this.vari) {
            this.initLanguage();
        }
        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });
        // $scope.$on('tip:logout', ( ) => {
        //     $log.info("TmClassSchedulingController tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if ( angular.isUndefined(doLogout) ) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });

        this.loadTmPwAdmin();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
    }

    
    loadTmPwAdmin() {
        if (!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getTmPwadmin(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    showModal("#tmPersonnelToSkillRelParentWarningModal");
                } else {
                    this.domain.tmPwadmin = data.data.tmPwadmin;
                }
            });
        }
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord (record) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex > 0 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        showModal( "#tmSkillLevelYesNoParentWarningModal" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    deleteRecord() {
        // this.saveDataToDb(true, false); TODO:
    }

    allowPrev () {
        return ( !this.domain.dataChanged && this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmPersonalToSkillRelationRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( !this.domain.dataChanged && this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmPersonalToSkillRelationRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    isTmSkillRelationByPersonnelViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    validateData() {
        let isValid = true;
        this.warningMessage = "";
        if (!this.domain.selectedListRow.skillLevel) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_LEVEL;
        } else if (!this.domain.selectedListRow.trainingType) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_TRAINING_TYPE;
        } else if (!this.domain.selectedListRow.skillClass) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_CLASSIFICATION;
        }

        if (this.warningMessage) {
            isValid = false;
            showModal( "#tmPersonnelToSkillRelParentWarningModal" );
        }
        return isValid;
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }
}