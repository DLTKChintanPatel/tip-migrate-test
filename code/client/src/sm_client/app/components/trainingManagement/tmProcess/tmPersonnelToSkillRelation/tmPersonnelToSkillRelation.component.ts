import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TmPersonnelToSkillRelationCommonController } from "./tmPersonnelToSkillRelationCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ExtendedPersonnelToSkillRelationObject, TmPersonnelToSkillRelationDomain } from "./tmPersonnelToSkillRelation.domain";
import { TmPersonnelToSkillRelationService } from "./tmPersonnelToSkillRelation.service";
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

@Component({
    selector: 'tm-personnel-to-skill-relation',
    templateUrl: './tmPersonnelToSkillRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class TmPersonnelToSkillRelationComponent extends TmPersonnelToSkillRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    warningYesNoMessage: string;
    softWarningMessageClickYes: Function;

    constructor(public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService, 
        public domain: TmPersonnelToSkillRelationDomain, 
        public tipSharedService: TipSharedService, router: Router) {
        super('tmpersonneltoskillrelation', tmPersonnelToSkillRelationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];

        if (!this.vari) {
            this.initLanguage();
        }
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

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
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.tmPersonnelToSkillRelationService.getTmPwadmin(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#tmPersonnelToSkillRelParentWarningModal");
                } else {
                    this.domain.tmPwadmin = data.tmPwadmin;
                }
            });
        }
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord(record: ExtendedPersonnelToSkillRelationObject) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = lodash.cloneDeep(record);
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
        // TODO: Fix hlog usage - $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex > 0 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    nextRecord () {
        // TODO: Fix hlog usage - $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmPersonalToSkillRelationRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    firstRecord () {
        // TODO: Fix hlog usage - $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex] );
            }
        }
    }

    lastRecord () {
        // TODO: Fix hlog usage - $log.info( 'lastRecord' );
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
}// Missing CommonModule export
