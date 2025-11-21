'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TitleOccupationDetailsService } from './titleOccupationDetails.service';
import { TitleOccupationService } from '../titleOccupation.service';
import { TitleOccupationDomain } from '../titleOccupation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { dateToFrmtDate } from '../../../../utils/dateUtils';

import { TitleOccupationCommonController } from '../titleOccupationCommon.controller';
import { AcPersonnelTitle } from 'src/sm_client/app/common/dataservice/domain/acPersonnelTitle.model';
import { SaveOrUpdateTitleOccupationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateTitleOccupationRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './titleOccupationDetails.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective
    ]
})
export class TitleOccupationDetails extends TitleOccupationCommonController implements OnInit, OnDestroy {
    titleOccupationDetailsService: TitleOccupationDetailsService;
    titleOccupationService: TitleOccupationService;
    angularDataService: AngularDataService;
    domain: TitleOccupationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newTitleOccupationRecord: any;
    record: AcPersonnelTitle;
    vari: any[];
    readOnly: boolean;
    titleOccupationRecord: any;
    originalTitleOccupation: any;
    originalrStatus: string;

    constructor(titleOccupationDetailsService: TitleOccupationDetailsService, angularDataService: AngularDataService,
        titleOccupationDomain: TitleOccupationDomain, titleOccupationService: TitleOccupationService, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {

        super("titleOccupationDetails", angularDataService, navigationService, titleOccupationDomain, tipSharedService, router);
        
        this.titleOccupationDetailsService = titleOccupationDetailsService;
        this.titleOccupationService = titleOccupationService;
        this.domain = titleOccupationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.readOnly = this.setAccess();

        this.titleOccupationRecord = {};
        if (this.domain.currentSelectedTitleOccupationRecord && this.domain.recordEdited == false) {
            this.changeRecordTo(this.domain.currentSelectedTitleOccupationRecord);
        } 

        if(this.domain.isCreatingNewTitleOccupation){
            this.createNewTitleOccupation();
        }

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.saveData();
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_TITLE_OCCUPATION", () => {
            this.createNewTitleOccupation();
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_TITLE_OCCUPATION", () => {
            this.deleteTitleOccupation();
        });
        this.subscribeToEventQueueService(this.domain, "REACTIVATE_TITLE_OCCUPATION", () => {
            this.reactivateTitleOccupation();
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_CHANGES", () => {
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, "TITLE_OCCUPATION_RECORD_CHANGED", () => {
            this.initializeVariables();
        });
    }

    changeRecordTo(record) {
        this.titleOccupationRecord = record ? lodash.cloneDeep(record) : {};
        this.originalTitleOccupation = lodash.cloneDeep(this.titleOccupationRecord);
        this.originalrStatus = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord["rstatus"] : 'A';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateTitleOccupation() {
        this.titleOccupationRecord = lodash.cloneDeep(this.titleOccupationRecord);
        this.titleOccupationRecord.rstatus = "A";
        this.domain.recordEdited = true;
        this.saveData();
    }

    createNewTitleOccupation() {
        this.domain.currentSelectedTitleOccupationRecord = {};
        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord;
        this.titleOccupationRecord.rstatus = "A";
        this.titleOccupationRecord.acPersonnelTitlePk = 0;
        this.titleOccupationRecord.personnelTitle = "";
        this.titleOccupationRecord.personnelTitleDesc = "";
        this.titleOccupationRecord.businessUnit = this.userData.businessUnit;

        this.readOnly = false;
    }

    cancelChanges() {
        this.domain.currentSelectedTitleOccupationRecord = lodash.cloneDeep(this.originalTitleOccupation);
        if (this.domain.isCreatingNewTitleOccupation == true) {
            this.domain.currentSelectedTitleOccupationRecord = this.originalTitleOccupation;
        }
        this.domain.isCreatingNewTitleOccupation = false;
        this.domain.recordEdited = false;
        this.initializeVariables();
    }

    deleteTitleOccupation() {
        this.titleOccupationRecord = lodash.cloneDeep(this.titleOccupationRecord);
        this.titleOccupationRecord.rstatus = "I";
        this.domain.recordEdited = true;
        this.saveData();
    }

    initializeVariables() {
        if (this.domain.isCreatingNewTitleOccupation == false) {
            this.domain.saveDataDisable = true;
            this.domain.isCreatingNewTitleOccupation = false;
        }

        this.titleOccupationRecord = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord : {};
        this.originalTitleOccupation = lodash.cloneDeep(this.titleOccupationRecord);
        this.originalrStatus = this.domain.currentSelectedTitleOccupationRecord ? this.domain.currentSelectedTitleOccupationRecord["rstatus"] : 'A';
        this.checkForEditable();
    }

    checkForEditable() {
        this.readOnly = false;
        if (!this.userData.menuAccessMap.ACfrmAcPersonnelTitle330) {
            this.validateUnAuthorizedAccess("ACfrmAcPersonnelTitle330", "NOT_AUTHORIZED");
        } else {
            this.readOnly = this.titleOccupationRecord.rstatus == "I" ||  this.userData?.menuAccessMap?.ACfrmAcPersonnelTitle330?.accessType == "V";
        }
    }

    saveData() {
        if (this.titleOccupationRecord.personnelTitle) {
            let params: SaveOrUpdateTitleOccupationRequestDTO = {
                "acPersonnelTitlePk": this.titleOccupationRecord.acPersonnelTitlePk,
                "personnelTitle":     this.titleOccupationRecord.personnelTitle,
                "personnelTitleDesc": this.titleOccupationRecord.personnelTitleDesc,
                "rStatus":            this.titleOccupationRecord.rstatus,
                "reactivate":         false
            };
            this.titleOccupationDetailsService.saveOrUpdateTitleOccupationData(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].TITLE_OCCUPATION));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.titleOccupationRecord = data.acPersonnelTitle;
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                    this.originalTitleOccupation = lodash.cloneDeep(this.titleOccupationRecord);
                    this.updateTitleOccupationGridData();
                    this.checkForEditable();
                    this.domain.isCreatingNewTitleOccupation = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].ENTER_PERSONNEL_TITLE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateTitleOccupationGridData() {
        if (this.domain.titleOccupationGridData && this.domain.titleOccupationGridData.length > 0) {
            if (this.domain.currentSelectedTitleOccupationRecord["rstatus"] == "A") {
                if (!this.domain.isCreatingNewTitleOccupation) {
                    this.domain.titleOccupationGridData[this.domain.currentRecordIndex] = this.titleOccupationRecord;
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                } else {
                    this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
                    this.domain.currentRecordIndex = this.domain.titleOccupationGridData.length - 1;
                    this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
                }
            } else {
                this.domain.titleOccupationGridData.splice(this.domain.currentRecordIndex, 1);
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedTitleOccupationRecord = {};
            }
        } else if (this.domain.titleOccupationGridData && this.titleOccupationRecord.rstatus == this.originalrStatus) {
            this.domain.titleOccupationGridData.push(this.titleOccupationRecord);
            this.domain.currentRecordIndex = this.domain.titleOccupationGridData.length - 1;
            this.domain.currentSelectedTitleOccupationRecord = this.titleOccupationRecord;
        }

        if (this.titleOccupationRecord.rstatus == 'I') {
            this.domain.currentSelectedTitleOccupationRecord = {};
            this.titleOccupationRecord = {};
            this.navToListTab();
        }

        this.domain.isCreatingNewTitleOccupation = false;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}// Missing CommonModule export
