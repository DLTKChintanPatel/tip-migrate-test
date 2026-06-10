'use strict';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../../../../baseComponent.controller";
import { AcSecurityGroupDomain } from "../acSecurityGroup.domain";
import { AcSecurityGroupSecurityViewService } from "./acSecurityGroupSecurityView.service";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AcSecurityGroupComponent } from "../acSecurityGroup.component";
import { GSetupDTO } from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'ac-security-group-security-view',
    templateUrl: './acSecurityGroupSecurityView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],    
})
export class AcSecurityGroupSecurityViewComponent extends BaseComponentController implements OnInit, OnDestroy {
     angularDataService : AngularDataService;
     domain: AcSecurityGroupDomain;
    acSecurityGroupSecurityViewService: AcSecurityGroupSecurityViewService;
    gSetup: GSetupDTO;
    messageDialogBoxService: MessageDialogBoxService;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    navigationService: NavigationService

    constructor(acSecurityGroupSecurityViewService : AcSecurityGroupSecurityViewService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService,  acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupSecurityView", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
  
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupSecurityViewService = acSecurityGroupSecurityViewService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.gSetup = this.angularDataService.getGSetup();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.navigationService = navigationService;

        if (this.domain.recordEdited) {
            this.createRecord();
        }

        super.activate();

        let self = this;

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            self.createRecord();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup && self.domain.currentSelectedRecord.securityGroup != "") {
                self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    createRecord() {
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedRecord = {
            "securityGroup":               "",
            "securityDesc":                "",
            "itarAllowFindPartForm":       "T",
            "itarAllowFindProcessForm":    "T",
            "allowDashboardConfig":        "F",
            "allowProprietaryAttachments": "F",
            "allowEnterpriseIdChange":     "F",
            "allowToReprintSerialnum":     "F",
            "enablePartControl":           "F",
            "allowPartHoldRelease":        "F",
            "allowCombAccessToTooltypes":  "F",
            "allowWoCloseVerification":    "T",
            "allowAmUseCriteriaStatus":    "F",
            "allowGtUseCriteriaStatus":    "F",
            "allowIpUseCriteriaStatus":    "F",
            "allowRiUseCriteriaStatus":    "F",
            "allowViewArchive":            "F",
            "allowQueryLbuCodeMaint":      "F",
            "allowModifyAltOperation":     "T",
            "limitUserToCurrOp":           "T",
            "allowDenyCaType":             "D",
            "allowDenyChType":             "D",
            "allowDenyDmType":             "D",
            "allowDenyNcType":             "D",
            "allowDenyAmType":             "D",
            "allowDenySprType":            "D",
            "RStatus":                     "A",
            "performSkillOverride":        "F",
            "allowAcAuditTrail":           "T",
            "allowAcLabelPrint":           "T",
            "viewOnlySecurityGroup":       "F",
            "businessUnit":                this.userData.businessUnit,
            "allowFreeformToUser":         "F",
            "allowDenyApqType":            "D",
            "allowDenyCmType":             "D",
            "denyAppAccess":               "F",
            "allowShowSqlForReport":       "F",
            "allowDenyRskType":            "D"
        };
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType == "stateChange" && this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        }
        return true;
    }
}
