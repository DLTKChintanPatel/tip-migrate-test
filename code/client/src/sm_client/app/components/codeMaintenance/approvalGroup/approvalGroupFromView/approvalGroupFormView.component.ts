import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApprovalGroupDomain } from "../approvalGroup.domain";
import { ApprovalGroupService } from "../approvalGroup.service";
import { ApprovalGroupCommonController } from "../approvalGroupCommon.controller";
import { ApprovalGroupFormViewService } from "./approvalGroupFormView.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GApprGroups } from "src/sm_client/app/common/dataservice/domain/gApprGroup.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'approval-group-form-view',
	templateUrl: './approvalGroupFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class ApprovalGroupFormViewComponent extends ApprovalGroupCommonController implements OnInit, OnDestroy {
    
    segmentRecord: GApprGroups;
    currentSelectedRecordBackup: GApprGroups;
    dataChanged: boolean;
    
    constructor(public approvalGroupFormViewService: ApprovalGroupFormViewService,public domain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService) {
        super("approvalgroupformview", approvalGroupService, domain,tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        })

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadData();
            this.setUserAccess();
        })

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.saveFormData();
            console.log('save: ' + 'approvalGroupFormView');
        })

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.cancelChanges();
        })

        this.subscribeToEventQueueService(this.domain, "CREATE_RECORD", () => {
            this.initNew();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        super.activate();
        if (this.domain.isNew) {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
        this.checkIfAppGroupSupplierExists();
    }

    setUserAccess() {
        this.domain.screenIsViewOnly = false;
        if (this.segmentRecord && !lodash.isEqual(this.segmentRecord, {})) {
            this.domain.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.domain.screenIsViewOnly ? true : false;
        } else {
            // empty record
            this.domain.deleteDisable = true;
            if (this.domain.isNew) {
                this.domain.screenIsViewOnly = false;
                this.domain.createNewDisable = true;
            } else {
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = false;
            }
        }
        if (this.domain.viewOnly) {
            this.domain.screenIsViewOnly = true;
        }
    }

    loadData () {
        // TODO: Fix hlog usage - $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.currentSelectedRecordBackup = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
        this.domain.recordEdited = false;
    }

    initNew () {
        // TODO: Fix hlog usage - $log.info("initNew");
        this.currentSelectedRecordBackup = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.domain.currentSelectedRecord = {};
        this.segmentRecord = {};
        this.segmentRecord.approvalGroup = "";
        this.segmentRecord.groupName = "";
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.forceLoginidUse = "F";
        this.segmentRecord.sendReminderEmail = "F";
        this.segmentRecord.rstatus = "A";

        this.domain.isNew = true;
        this.setUserAccess();
        this.dataModified();
    }

    saveFormData() {
        if (!this.segmentRecord.approvalGroup || isNullOrEmpty(this.segmentRecord.approvalGroup)) {
            // TODO: Fix hlog usage - $log.info( "Approval Group name cannot be null, blank or numeric" );
            let warningMessage = this.vari[0].INCORRECTLY_NAMED_APPR_GROUP;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                if (this.domain.isNew) {
                    this.domain.isNew = false;
                    this.tipSharedService.navigationService.goToState( 'app.approvalgroup.approvalgroupformview.amloginidrelation', {}, { "reload": 'app.approvalgroup.approvalgroupformview.amloginidrelation' } );
                }
                this.setUserAccess();
            });
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.recordEdited = true;
    }

    cancelChanges () {
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.currentSelectedRecordBackup);
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
        if (this.domain.isNew) {
            this.domain.isNew = false;
            this.tipSharedService.navigationService.goToState( 'app.approvalgroup.approvalgroupformview.amloginidrelation', {}, { "reload": 'app.approvalgroup.approvalgroupformview.amloginidrelation' } );
        }
    }

    checkIfAppGroupSupplierExists() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.approvalGroup) {
            let params = {
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "businessUnit":  this.userData.businessUnit
            };

            return this.approvalGroupFormViewService.getApprovalGroupSupplierAccessList(params)
                .subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.approvalGroupSupplierAccessList.length > 0) {
                            this.domain.approvalGroupHasSupplier = true;
                            this.segmentRecord.forceLoginidUse = "F";
                        } else {
                            this.domain.approvalGroupHasSupplier = false;
                        }
                    }
                });
        }
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((!this.domain.saveDataDisable || this.domain.relationDataEdited) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
