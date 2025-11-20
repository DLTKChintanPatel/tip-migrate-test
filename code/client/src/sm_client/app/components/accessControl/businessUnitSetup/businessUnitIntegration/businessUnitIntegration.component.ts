import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitIntegrationService } from "./businessUnitIntegration.service";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'business-unit-integration',
    templateUrl: './businessUnitIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        LoginIdFindFormModule,
        SkillLevelFindFormModule,
        TipAttributeDirectivesModule
    ],    
})
export class BusinessUnitIntegrationComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
    
    screenIsViewOnly: boolean; 
    contractTypeArray: { id: string, name: string}[];
    limitArray: number[];

    loginIdFindForm  = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
            this.loginIdFindForm.componentSetter(element);
    }

    skillLevelFindForm  = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
    this.skillLevelFindForm.componentSetter(element);
    }

    constructor(private businessUnitIntegrationService: BusinessUnitIntegrationService, public domain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService, businessUnitSetpuService: BusinessUnitSetupService, router: Router) {
        super("businessUnitIntegration", domain, tipSharedService, businessUnitSetpuService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED',() => {
            this.loadData();
        } );

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA',() => {
            this.loadData();
        } );

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        super.activate();
        this.loadData();
     
        this.contractTypeArray = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        } ];
        this.limitArray = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }

    loadData(): void {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
           
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess(): void {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    showWarningMessage(): void {
        if (this.domain.currentBuRecord.activateSnSpecialChars == 'T') {
            let warningMessage = this.vari[0].SPECIAL_CHARACTER_CHANGE_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    showSMWarningMessage(): void {
         if (this.domain.currentBuRecord.activateSupplierBySiteCode == 'F') {
            let warningYesNoMessage = this.vari[0].ACTIVATE_SUPPLIER_MANAGEMENT_WARNING;
            this.tipSharedService.messageDialogBoxService.show(warningYesNoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).
            then(res => {
                if(res === this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.warningMessageClickYes();
                } else {
                    this.warningMessageClickNo();
                }
            });

        }
    }

    //Find Form Start
    openLoginIdFind(): void {
        if (!this.screenIsViewOnly) {
            this.loginIdFindForm.loadComponent().then(element => {
                element.showFindForm();
            })
        }
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        if (rows && rows.length > 0) {
            this.domain.currentBuRecord.adminEmailLoginid = rows[0].loginId;
            this.dataModified();
        }
    }

    openSkillLevelFindFormModal(): void {
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    skillLevelFindFormGridClickOK(selectedRowData: SkillLevelFindFormEvent): void {
        if (lodash.size(selectedRowData)>0) {
            this.domain.currentBuRecord.skillLevelWoClose = selectedRowData[0].skillLevel;
            this.dataModified();
        }
    }

    warningMessageClickYes(): void {
        this.dataModified();
    }

    warningMessageClickNo(): void {
        this.domain.currentBuRecord.activateSupplierBySiteCode = 'F';
        this.domain.currentBuRecord.defaultSiteCode = this.domain.originalRecord.defaultSiteCode;
    }

    changePurgeDbRecordsOlderThanValue(): void {
        this.domain.currentBuRecord.purgeDbRecordsOlderThan = 0;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!this.domain.saveDataDisable && transitionInfo.goingToState != transitionInfo.leavingState) {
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
