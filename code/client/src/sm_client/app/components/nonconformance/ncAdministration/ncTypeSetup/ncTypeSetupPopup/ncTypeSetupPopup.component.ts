// LINT_TAG EB22FC438F18737F8D387E17083822E5823835B0990C9836BFE61DF4271B16EB
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupPopupService } from './ncTypeSetupPopup.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GDllForms } from 'src/sm_client/app/common/dataservice/domain/gDllForms.model';

@Component({
	selector: 'nc-type-setup-popup',
	templateUrl: './ncTypeSetupPopup.html'
  })
export class NcTypeSetupPopup extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    popupListforWD: GDllForms[];
    popupListforWPD: GDllForms[];
    popupListforCLS: GDllForms[];
    popupListforCA: GDllForms[];

    constructor(public ncTypeSetupPopupService: NcTypeSetupPopupService, ncTypeSetupDomain: NcTypeSetupDomain, 
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService) {
        super("ncTypeSetupPopup", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.popupListforWPD = [];
        this.popupListforWD = [];
        this.popupListforCA = [];
        this.popupListforCLS = [];
        this.getPopupListForWPD();
        this.getPopupListForWD();
        this.get5WhyPopupList();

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

    getPopupListForWPD() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSn":    75
        };
        this.ncTypeSetupPopupService.getPopupListData(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popupListforWPD = data.gDllFormsList || [];
                this.popupListforWPD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
            }
        });
    }

    get5WhyPopupList() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSn":    84
        };
        this.ncTypeSetupPopupService.getPopupListData(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popupListforWPD.concat(data.gDllFormsList);
                this.popupListforWPD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                this.popupListforCA.concat(data.gDllFormsList);
                this.popupListforCA.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                this.popupListforWD.concat(data.gDllFormsList);
                this.popupListforWD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                this.popupListforCLS.concat(data.gDllFormsList);
                this.popupListforCLS.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
            }
        });
    }

    getPopupListForWD() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSn":    67
        };
        this.ncTypeSetupPopupService.getPopupListData(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popupListforWD = data.gDllFormsList || [];
                this.popupListforWD.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                this.popupListforCLS = data.gDllFormsList || [];
                this.popupListforCLS.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
            }
        });
    }

    popupModified() {
        if (this.domain.ncType && this.domain.ncType.typePrePopup == 0) {
            this.domain.ncType.frcCmpltPrePop = "F";
            this.domain.ncType.frcDsplyPrePop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeDisPopup == 0) {
            this.domain.ncType.frcCmpltDisPop = "F";
            this.domain.ncType.frcDsplyDisPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeCaPopup == 0) {
            this.domain.ncType.frcCmpltCaPop = "F";
            this.domain.ncType.frcDsplyCaPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeClsPopup == 0) {
            this.domain.ncType.frcCmpltClsPop = "F";
            this.domain.ncType.frcDsplyClsPop = "F";
        }
        this.dataModified();
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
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
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
