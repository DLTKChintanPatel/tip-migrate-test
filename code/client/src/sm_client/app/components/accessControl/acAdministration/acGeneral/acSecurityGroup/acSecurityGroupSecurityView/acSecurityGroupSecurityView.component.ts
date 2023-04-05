// LINT_TAG B399D824F250384367D111A5E6508CE9449BAD4199CA85E3833A1E6EB7567DDA
'use strict';

import { Component, OnDestroy, OnInit } from "@angular/core";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import BaseComponentController from "../../../../../baseComponent.controller";
import { AcSecurityGroupDomain } from "../acSecurityGroup.domain";
import { AcSecurityGroupSecurityViewService } from "./acSecurityGroupSecurityView.service";
import { UIRouter } from '@uirouter/core';
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { AcSecurityGroupComponent } from "../acSecurityGroup.component";
import { GSetupDTO } from "../../../../../../common/dataservice/dto/gSetupDTO.model";
import { map } from "rxjs/operators";

//import $log from 'hlog';

@Component({
    selector: 'ac-security-group-security-view',
    templateUrl: './acSecurityGroupSecurityView.html',
})
export class AcSecurityGroupSecurityViewComponent extends BaseComponentController implements OnInit, OnDestroy {
     angularDataService : AngularDataService;
     domain: AcSecurityGroupDomain;
    acSecurityGroupSecurityViewService: AcSecurityGroupSecurityViewService;
    angularDataService: AngularDataService;
    gSetup: GSetupDTO;
    messageDialogBoxService: MessageDialogBoxService;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    uiRouter: UIRouter

    constructor(acSecurityGroupSecurityViewService : AcSecurityGroupSecurityViewService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent){
        super("acSecurityGroupSecurityView", angularDataService, uiRouter, acSecurityGroupDomain,  tipSharedService);
  
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupSecurityViewService = acSecurityGroupSecurityViewService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.gSetup = this.angularDataService.getGSetup();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.uiRouter = uiRouter;

        if (this.domain.recordEdited) {
            this.createRecord();
        }

        super.activate();

        let self = this;

        // $scope.$on('RECORD_CHANGED', function( event ){
        //     self.record = angular.copy(self.domain.currentSelectedRecord);
        // });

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

        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if ( self.domain.recordEdited ) {
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        
        });

        // $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         let warningMessage = self.vari[0].SAVE_DATA_WARNING;
        //         self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );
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
}
