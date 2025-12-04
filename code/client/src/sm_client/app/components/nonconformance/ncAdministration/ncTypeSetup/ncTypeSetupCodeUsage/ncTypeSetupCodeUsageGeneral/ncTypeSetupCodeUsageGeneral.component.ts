'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { NcTypeSetupCodeUsageGeneralService } from './ncTypeSetupCodeUsageGeneral.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { StandardDispositionFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.component';
import { DispositionCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'nc-type-setup-code-usage-general',
	templateUrl: './ncTypeSetupCodeUsageGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DispositionCodeFindFormComponent,
        StandardDispositionFindFormComponent,
        TipAttributeDirectivesModule
    ],    
  })
export class NcTypeSetupCodeUsageGeneral extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    discrepancyDescFindFormActive: boolean;
    dispositionDescFindFormActive: boolean;
    oldDiscrepancyDesc: string;
    oldDispositionDesc: string;
    isChangeValid: boolean;
    preventDispUseIfReworkArray: string[];
    dispositionFindFormActive: boolean;
    @ViewChild(StandardDispositionFindFormComponent) standardDispositionFindFormComponent: StandardDispositionFindFormComponent;
    @ViewChild(DispositionCodeFindFormComponent) dispositionCodeFindFormComponent: DispositionCodeFindFormComponent;

    constructor(public ncTypeSetupCodeUsageGeneralService: NcTypeSetupCodeUsageGeneralService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupCodeUsageGeneral", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.discrepancyDescFindFormActive = false;
        this.dispositionDescFindFormActive = false;
        this.dispositionFindFormActive = false;
        this.oldDiscrepancyDesc = this.domain.ncType.discrepancyDesc;
        this.oldDispositionDesc = this.domain.ncType.dispositionDesc;
        this.isChangeValid = false;

        this.preventDispUseIfReworkArray = [ "N", "M", "P" ];
        this.manageScreenAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openDiscrepancyDescFindForm() {
        this.discrepancyDescFindFormActive = true;
        this.openStandardDispositionFindForm();
    }

    openDispositionDescFindForm() {
        this.dispositionFindFormActive = true;
        this.openStandardDispositionFindForm();
    }

    openStandardDispositionFindForm() {
        this.standardDispositionFindFormComponent.showFindForm(false);
    }

    standardDispositionFindFormGridClickOK(data) {
        if (this.discrepancyDescFindFormActive) {
            this.domain.ncType.discrepancyDesc = data[0].shortDesc;
            this.oldDiscrepancyDesc = data[0] = data[0].shortDesc;
            this.dataModified();
            this.discrepancyDescFindFormActive = false;
        }

        if (this.dispositionFindFormActive) {
            this.domain.ncType.dispositionDesc = data[0].shortDesc;
            this.oldDispositionDesc = data[0] = data[0].shortDesc;
            this.dataModified();
            this.dispositionFindFormActive = false;
        }
    }

    validateDiscrepancyDescOnBlur() {
        if (this.domain.ncType.discrepancyDesc != this.oldDiscrepancyDesc) {
            let discrepancyDesc = this.domain.ncType.discrepancyDesc;
            this.validateStandardDisposition(discrepancyDesc);
            if (this.isChangeValid) {
                this.oldDiscrepancyDesc = this.domain.ncType.discrepancyDesc;
                this.isChangeValid = false;
            } else {
                this.domain.ncType.discrepancyDesc = this.oldDiscrepancyDesc;
            }
        }
    }

    validateDispositionDescOnBlur() {
        if (this.domain.ncType.dispositionDesc != this.oldDispositionDesc) {
            let dispositionDesc = this.domain.ncType.dispositionDesc;
            this.validateStandardDisposition(dispositionDesc);
            if (this.isChangeValid) {
                this.oldDispositionDesc = this.domain.ncType.dispositionDesc;
                this.isChangeValid = false;
            } else {
                this.domain.ncType.dispositionDesc = this.oldDispositionDesc;
            }
        }
    }

    validateStandardDisposition(standDisp) {
        // TODO: Fix hlog usage - $log.info( "validating standard disposition = " + standDisp );
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "shortDesc":    standDisp
        };

        this.ncTypeSetupCodeUsageGeneralService.getStandardDispositionList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let dispositionRecordList = data.dispositionRecordList;
                if (dispositionRecordList.length == 0) {
                    this.messageDialogBoxService.show("INVALID_STANDARD_DISPOSITION_DESCRIPTION", 
                        this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isChangeValid = true;
                }
            }
        });
    }

    openDispositionCodeFindForm() {
        this.dispositionCodeFindFormComponent.showFindForm(false);
    }

    dispositionCodeFindFormGridClickOK(dispositionCodeRowData) {
        if (dispositionCodeRowData?.length > 0) {
            this.domain.ncType.dfltDispMngDispCode = dispositionCodeRowData[0].disCode;
            this.dataModified();
        }
    }
}
