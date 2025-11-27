import { Router, RouterModule } from '@angular/router';
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuItemAccessCommonController } from './menuItemAccessCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MenuItemAccessService } from './menuItemAccess.service';
import { MenuItemAccessDomain } from './menuItemAccess.domain';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { AcSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/acSecurityGroupDTO.model';

@Component({
	selector: 'menu-item-access',
    templateUrl: './menuItemAccess.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class MenuItemAccess extends MenuItemAccessCommonController implements OnInit, OnDestroy {
    constructor(public menuItemAccessService: MenuItemAccessService, public domain: MenuItemAccessDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super("menuItemAccess", domain, tipSharedService, router);
        
        this.menuItemAccessService = menuItemAccessService;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.populateGtToolSetup();

        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.validateUnAuthorizedAccess("ACfrmAcAccessSetup318", "NOT_AUTHORIZED");
        this.loadAllowedModules();
        if (!this.vari) {
            this.initLanguage();
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.accesscontrol.menuitemaccess")) {
            this.domain.clear();
        }
        this.activate();

        this.subscribeToEventQueueService(this.domain, "SEC_GROUP_CHANGED", () => {
            this.moduleTypeChanged(this.domain.currentSelectedModule);
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    broadCastModuleType() {
        this.domain.dispatchEvent('MODULE_TYPE_CHANGED');
    }

    loadGtToolData() {
        const params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedSecurityGroupRecord?.securityGroup
        };

        return this.menuItemAccessService
            .getMenuGtAccessList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.domain.gtTool.init(data, this);
            });
    }
    gtToolFirstRecord() {
        this.domain.gtTool.currentRecordIndex = 0;
        this.domain.gtTool.updateGTModuleState(this);
    }
    gtToolPrevRecord() {
        this.domain.gtTool.currentRecordIndex--;
        this.domain.gtTool.updateGTModuleState(this);
    }
    gtToolNextRecord() {
        this.domain.gtTool.currentRecordIndex++;
        this.domain.gtTool.updateGTModuleState(this);
    }
    gtToolLastRecord() {
        this.domain.gtTool.currentRecordIndex =
            this.domain.gtTool.menuGtAccessList.length - 1;
        this.domain.gtTool.updateGTModuleState(this);
    }

    loadAllowedModules() {
        this.menuItemAccessService
            .getAllowedModules({ "businessUnit": this.userData.businessUnit })
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.moduleList) {
                        this.domain.moduleList = data.moduleList;
                    } else {
                        this.domain.moduleList = [];
                    }
                }
            });
    }

    switchTabs(tab) {
        if (tab == "SECURITY_GROUP_LIST") {
            if (this.domain.accessTypeChanged) {
                this.showWarningForSaveOrCancel(true);
            } else {
                this.router.navigate([this.convertStateToRoute('app.accesscontrol.menuitemaccess.securitygrouplist')]);
            }
        } else if (tab == "MENU_ITEM_ACCESS") {
            if (!this.domain.currentSelectedModule) {
                this.showWarningForModuleSelect();
            } else {
                this.router.navigate([this.convertStateToRoute('app.accesscontrol.menuitemaccess.menuitemaccessdetails')]);
            }
        }
    }

    moduleTypeChanged(previousModule) {
        if (this.domain.accessTypeChanged) {
            this.domain.currentSelectedModule = previousModule;
            this.showWarningForSaveOrCancel();
            return;
        }

        if (this.domain.currentSelectedModule == 'GT') {
            setTimeout(() => {
                this.loadGtToolData();
            }, 0);
        } else {
            this.broadCastModuleType();
            this.domain.gtTool.reset();
        }
    }

    setRecord(record: AcSecurityGroupDTO) {
        this.domain.currentSelectedSecurityGroupRecord = record;
        this.domain.dispatchEvent('SECURITY_GROUP_RECORD_CHANGED');
    }

    showWarningForSaveOrCancel(switchTab = false) {
        let warningMessage;
        if (switchTab) {
            warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_LEAVING_THIS_TAB;
        } else {
            warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
        }
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showWarningForModuleSelect() {
        let warningMessage = this.vari[0].PREVENT_UM_0007;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    prevRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentSecurityGroupGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.accessTypeChanged) {
            this.showWarningForSaveOrCancel();
            return;
        }
        if (this.domain.currentSecurityGroupGridResults && this.domain.currentSecurityGroupGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.length - 1;
            this.setRecord(this.domain.currentSecurityGroupGridResults[this.domain.currentRecordIndex]);
        }
    }

    isFirstRecordDisabled(): boolean {
        return !this.domain.currentSecurityGroupGridResults ||
               this.domain.currentSecurityGroupGridResults.length <= 1 ||
               this.domain.currentRecordIndex === 0;
    }

    isLastRecordDisabled(): boolean {
        return !this.domain.currentSecurityGroupGridResults ||
               this.domain.currentSecurityGroupGridResults.length <= 1 ||
               this.domain.currentRecordIndex === this.domain.currentSecurityGroupGridResults.length - 1;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            // case "messageHandler":
            //     super.cleanup();
            //     doLogout = false;
            //     break;
            case "stateChange":
                if (transitionInfo.goingToState.includes("menuitemaccessdetails") && !this.domain.currentSelectedModule) {
                    return false;
                }
                if (transitionInfo.goingToState.includes("securitygrouplist") && this.domain.accessTypeChanged) {
                    return false;
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                break;
        }

        return doLogout;
    }

    downloadReportClicked() {
        this.domain.dispatchEvent('DOWNLOAD_REPORT_CLICKED');
    }
}// Missing CommonModule export
