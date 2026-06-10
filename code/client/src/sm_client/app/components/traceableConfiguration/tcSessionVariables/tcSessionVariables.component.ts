import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { TcSessionVariablesService } from "./tcSessionVariables.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'tc-session-variables',
    templateUrl: './tcSessionVariables.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        OperationFindFormComponent,
        TipTrueFalseValueDirective,
        CapitalizeDirective
    ],  })
export class TcSessionVariables extends BaseComponentController implements OnInit, OnDestroy {

    localStorage: Storage;
    screenViewOnly: boolean;
    sessionVarObj: SessionVarObjType;
    paramsAppliesTo: any =  {
        "appliesTo": [ "APPLIES_TO_SN", "APPLIES_TO_TC" ]
    };
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();

    @ViewChild(OperationFindFormComponent) set operationdFindFormInit(e: OperationFindFormComponent) {
         this.operationFindForm.componentSetter(e);
    }

     constructor(angularDataService: AngularDataService,private tcSessionVariablesService: TcSessionVariablesService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('tcSessionVariables', angularDataService, navigationService, null, tipSharedService, router);

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

     }

     ngOnInit() : void {
        super.onInit();
        this.validateUnAuthorizedAccess('SNfrmSnSessionVars5', "NOT_AUTHORIZED");
        this.screenViewOnly = this.userData.menuAccessMap.SNfrmSnSessionVars5.accessType == "E" ? false : true;
        this.sessionVarObj = {};
        this.loadDataFromLocalStorage();
     }

     ngOnDestroy() : void {
        super.onDestroy();
     }

     onSessionVarChanged() {
        this.sessionVarObj.tcEnableSessionVar == 'F' ? this.sessionVarObj.tcConfirmSessionVarUse = 'F' : null
     }

     loadDataFromLocalStorage() {
        this.sessionVarObj = {};
        try {
            this.localStorage = window.localStorage;
            this.sessionVarObj.tcEnableSessionVar = this.localStorage.getItem('tcEnableSessionVar') || 'F' ;
            this.sessionVarObj.tcConfirmSessionVarUse = this.localStorage.getItem('tcConfirmSessionVarUse') || 'F';
            this.sessionVarObj.dfltOpCodeForTc = this.localStorage.getItem('dfltOpCodeForTc') || "";
        } catch (e) {
            let warningMessage = this.vari[0].ACCESS_DENIED_BY_BROWSER_TO_LOAD_SESSION_DATA;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.sessionVarObj.tcEnableSessionVar = 'F' ;
            this.sessionVarObj.tcConfirmSessionVarUse = 'F';
            this.sessionVarObj.dfltOpCodeForTc = "";
            this.screenViewOnly = true;
        }
    }

    updateSessionVars() {
        try {
            this.localStorage.setItem('tcEnableSessionVar', (this.sessionVarObj.tcEnableSessionVar && this.sessionVarObj.tcEnableSessionVar == 'T') ? "T" : "F" );
            this.localStorage.setItem('tcConfirmSessionVarUse', (this.sessionVarObj.tcConfirmSessionVarUse && this.sessionVarObj.tcConfirmSessionVarUse == 'T') ? "T" : "F" );
            this.localStorage.setItem('dfltOpCodeForTc', this.sessionVarObj.dfltOpCodeForTc || "");
            let warningMessage = this.vari[0].SESSION_VARIABLES_SUCCESSFULLY_UPDATED;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } catch (e) {
            let warningMessage;
            if (e.code == 22) {
                warningMessage = this.vari[0].UPDATING_SESSION_VARIABLES_FAILED_DUE_TO_INSUFFICIENT_BROWSER_MEMORY;
            } else {
                warningMessage = this.vari[0].UPDATING_SESSION_VARIABLES_FAILED;
            }
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isScreenViewOnly() {
        return this.screenViewOnly;
    }

    openOperationFindFormModal() {
        this.operationFindForm.loadComponent()
        .then( component => {
            component.showFindForm();
        })
    }

    operationFindFormGridClickOk(selectedRows: OperationFindFormEvent) {
         this.sessionVarObj.dfltOpCodeForTc = selectedRows[0].operationCode;
    }
}

type SessionVarObjType = {
    tcEnableSessionVar?: string,
    tcConfirmSessionVarUse?: string,
    dfltOpCodeForTc?: string
}
