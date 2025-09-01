import { Component, OnInit, OnDestroy, ViewChild} from "@angular/core";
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
// TODO: Fix hlog import - import $log from "hlog";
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
    ],})
export class DmSecondaryDocumentComponent extends DmProcessCommonController implements OnInit, OnDestroy {
	stateName: string;
	relationIsScreenReadOnly: boolean;
	fileRef: File;
	checkInFileChooser: HTMLElement;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    angularDataService: AngularDataService;

	constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, public dmProcessService: DmProcessService, private dmSecondaryDocumentService: DmSecondaryDocumentService, angularDataService : AngularDataService, notificationService: NotificationService, private router: Router) {
        super("dmParentDocument", domain, tipSharedService, dmProcessService, notificationService);
        this.domain = domain;
        this.angularDataService = angularDataService;
        var self = this;
    }

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus === "WE" &&
            this.domain.dmData.dmType.activateSecdDocManagement === "T" && this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }

        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });

        super.recordLockCheck();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    allowInsert(): boolean {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (!this.domain.dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowUpdate(): boolean {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (this.domain.dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowDelete(): boolean {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (this.domain.dmData.dmRecord.filenameSecondary) {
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
                    let params: DmDocumentSecondaryDocRequestDTO = {};
                    params.filename = uploadResponse.filename;
                    params.dmrsn = uploadResponse.dmrsn;

                    params.dmsn = this.domain.dmData.dmRecord.dmsn;
                    params.businessUnit = this.domain.dmData.dmRecord.businessUnit;
                    params.loginId = this.userData.loginId;
                    this.dmSecondaryDocumentService.updateSecondaryDmDocument(params).subscribe(data => {
                        if (data.message) {
							this.showWarningMessage(data.message);
                        } else if (data.dmDocument) {
                            this.domain.dmData.dmRecord = data.dmDocument;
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
        let warningMessage = this.vari[0].DELETE_SECONDARY_DOC;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: DmDocumentSecondaryDocRequestDTO = {
                        "dmsn":         this.domain.dmData.dmRecord.dmsn,
                        "businessUnit": this.domain.dmData.dmRecord.businessUnit,
                        "loginId":      this.userData.loginId,
                        "isDeleting":   true,
                    };
                    this.dmSecondaryDocumentService.updateSecondaryDmDocument(params).subscribe(data => {
                        if (data.message) {
							this.showWarningMessage(data.message);
                        } else if (data.dmDocument) {
                            this.domain.dmData.dmRecord = data.dmDocument;
                            this.domain.makeDmCopy();
                        }
                    });
                }
            });
    }

    drilldownAssignedTo(): void {
        this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
                drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                drilldownValue:this.domain.dmData.dmRecord.whoModifiedSecondary,
                businessUnit: this.domain.dmData.dmRecord.businessUnit
            });
    }

    downloadImage(): void {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.filenameSecondary) {
            this.downloadFile(this.domain.dmData.dmRecord);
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
        let promise1 = this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        Promise.all( [ promise1 ] ).then( () => {
        this.angularDataService.getDmNotificationList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            }else{
                this.domain.dmData.dmNotoficationsList = data.dmNotifications;
            } 
        });
    });    
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess") || transitionInfo.goingToState.includes("dmprocess.dmlist")) {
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
}// Missing CommonModule export
