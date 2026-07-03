import { Component, OnInit, OnDestroy, viewChild, signal, effect, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "../../dmProcess.domain";
import { DmProcessService } from "../../dmProcess.service";
import { DmProcessCommonController } from "../../dmProcessCommon.controller";
import { DmDocumentSecondaryDocRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentSecondaryDocRequestDTO.model";
import { DmSecondaryDocumentService } from "./dmSecondaryDocument.service";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmNotificationListRequestDTO } from "src/sm_client/app/common/dataservice/service/dmNotificationListRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";

@Component({
    selector: 'dm-secondary-document',
    templateUrl: './dmSecondaryDocument.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmSecondaryDocumentComponent extends DmProcessCommonController implements OnInit, OnDestroy {
	stateName: string;
	relationIsScreenReadOnly = signal<boolean>(false);
	fileRef: File;
	checkInFileChooser: HTMLElement;
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    angularDataService: AngularDataService;

	constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, public dmProcessService: DmProcessService, private dmSecondaryDocumentService: DmSecondaryDocumentService, angularDataService : AngularDataService, notificationService: NotificationService, protected router: Router) {
        super("dmParentDocument", domain, tipSharedService, dmProcessService, notificationService, router);
        this.domain = domain;
        this.angularDataService = angularDataService;

        // Recompute read-only state reactively: dmData is a signal, so reading it once in
        // ngOnInit left the Insert/Delete buttons stale when the record loaded/changed later.
        effect(() => {
            const dmData = this.domain.dmData();
            // DM_STATUS is CHAR(3) so Oracle returns padded values ("WE " instead of "WE") while SQL Server returns "WE".
            // Strict === "WE" was failing on Oracle and disabling the Insert button. Trim before comparing.
            if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
                dmData && dmData.dmRecord && dmData.dmRecord.dmStatus?.trim() === "WE" &&
                dmData.dmType && dmData.dmType.activateSecdDocManagement === "T" && this.domain.screenViewOnly() == false && this.hasTypeEditAccess()) {
                this.relationIsScreenReadOnly.set(false);
            } else {
                this.relationIsScreenReadOnly.set(true);
            }
        });
    }

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        super.recordLockCheck();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    allowInsert(): boolean {
        if (this.relationIsScreenReadOnly()) {
            return true;
        }
        const dmData = this.domain.dmData();
        if (!dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowUpdate(): boolean {
        if (this.relationIsScreenReadOnly()) {
            return true;
        }
        const dmData = this.domain.dmData();
        if (dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowDelete(): boolean {
        if (this.relationIsScreenReadOnly()) {
            return true;
        }
        const dmData = this.domain.dmData();
        if (dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    insertSecondary(fileSelected: boolean): void {
        if (fileSelected) {
            let uploadPromise = this.uploadDmDocumentFileAndGetUploadedFileInfo(this.fileRef, "S");
            uploadPromise.then(uploadResponse => {
                if (uploadResponse.message) {
                    this.showWarningMessage(uploadResponse.message);
                } else {
                    const dmData = this.domain.dmData();
                    let params: DmDocumentSecondaryDocRequestDTO = {};
                    params.filename = uploadResponse.filename;
                    params.dmrsn = uploadResponse.dmrsn;

                    params.dmsn = dmData.dmRecord.dmsn;
                    params.businessUnit = dmData.dmRecord.businessUnit;
                    params.loginId = this.userData.loginId;
                    this.dmSecondaryDocumentService.updateSecondaryDmDocument(params).subscribe(data => {
                        if (data.message) {
							this.showWarningMessage(data.message);
                        } else if (data.dmDocument) {
                            // OnPush + signals: must return a NEW object reference so the signal fires.
                            // The old mutation pattern (return same ref) left the UI showing stale fields
                            // until another click triggered change detection.
                            this.domain.dmData.update(dmData => ({
                                ...dmData,
                                dmRecord: data.dmDocument
                            }));
                            this.domain.makeDmCopy();
                        }
                    });
                }
            });
        } else {
            this.selectFilesForInsert();
        }
    }

    selectFilesForInsert(): void {
        this.checkInFileChooser = document.createElement("INPUT");
        this.checkInFileChooser.setAttribute("type", "file");
        this.checkInFileChooser.setAttribute("ng-model", "file");
        this.checkInFileChooser.addEventListener('change', evt =>  {
			let selectedFiles: FileList = (evt.target as HTMLInputElement).files;
            if (selectedFiles != null) {
                this.fileRef = selectedFiles[0];
                if (this.fileRef != null) {
                    this.insertSecondary(true);
                }
            }
			(evt.target as HTMLInputElement).value = null;
        }, false);
        this.checkInFileChooser.click();
    }

    deleteSecondary(): void {
        let warningMessage = this.lang().DELETE_SECONDARY_DOC;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const dmData = this.domain.dmData();
                    let params: DmDocumentSecondaryDocRequestDTO = {
                        "dmsn":         dmData.dmRecord.dmsn,
                        "businessUnit": dmData.dmRecord.businessUnit,
                        "loginId":      this.userData.loginId,
                        "isDeleting":   true,
                    };
                    this.dmSecondaryDocumentService.updateSecondaryDmDocument(params).subscribe(data => {
                        if (data.message) {
							this.showWarningMessage(data.message);
                        } else if (data.dmDocument) {
                            this.domain.dmData.update(dmData => ({
                                ...dmData,
                                dmRecord: data.dmDocument
                            }));
                            this.domain.makeDmCopy();
                        }
                    });
                }
            });
    }

    drilldownAssignedTo(): void {
        const dmData = this.domain.dmData();
        this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue:dmData.dmRecord.whoModifiedSecondary,
                businessUnit: dmData.dmRecord.businessUnit
            });
    }

    downloadImage(): void {
        const dmData = this.domain.dmData();
        if (this.domain.dmData && dmData.dmRecord && dmData.dmRecord.filenameSecondary) {
            this.downloadFile(dmData.dmRecord);
        }
    }

    downloadFile(data: DmDocument) {
        let downloadFileParams = {
            "dmsn":  data.dmsn,
            "docRev":  data.docRev,
            "fileName":  data.filenameSecondary,
            "businessUnit":  data.businessUnit,
            "useDmDocument":  true,
            "checkForCustomerRelation": true,
            "documentStoredAs": 'S'
        };
        let params: DmNotificationListRequestDTO = {
            "dmsn":  data.dmsn,
            "businessUnit": data.businessUnit
        }
        let promise1 = this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        Promise.all( [ promise1 ] ).then( () => {
        this.angularDataService.getDmNotificationList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            }else{
                this.domain.dmData.update(dmData => {
                    dmData.dmNotoficationsList = data.dmNotifications;
                    return dmData;
                });
            }
        });
    });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    const dmData = this.domain.dmData();
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.lang().WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable.set(true);
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
        }
        return true;
    }
}
