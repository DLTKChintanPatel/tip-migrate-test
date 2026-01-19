import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, OnDestroy, OnInit, signal, viewChild } from "@angular/core";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TcSessionVariables extends BaseComponentController implements OnInit, OnDestroy {

    localStorage: Storage;
    screenViewOnly = signal<boolean>(false);
    sessionVarObj = signal<SessionVarObjType>({});
    paramsAppliesTo: any =  {
        "appliesTo": [ "APPLIES_TO_SN", "APPLIES_TO_TC" ]
    };
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormComponent = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

     constructor(angularDataService: AngularDataService,private tcSessionVariablesService: TcSessionVariablesService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('tcSessionVariables', angularDataService, navigationService, null, tipSharedService, router);

        effect(() => {
            const component = this.operationFindFormComponent();
            if (component) {
                this.operationFindForm.componentSetter(component);
            }
        });

        

     }

     ngOnInit() : void {
        super.onInit();
        this.validateUnAuthorizedAccess('SNfrmSnSessionVars5', "NOT_AUTHORIZED");
        this.screenViewOnly.set(this.userData.menuAccessMap.SNfrmSnSessionVars5.accessType == "E" ? false : true);
        this.sessionVarObj.set({});
        this.loadDataFromLocalStorage();
     }

     ngOnDestroy() : void {
        super.onDestroy();
     }

     onSessionVarChanged() {
        if (this.sessionVarObj().tcEnableSessionVar == 'F') {
            this.sessionVarObj.update(obj => ({ ...obj, tcConfirmSessionVarUse: 'F' }));
        }
     }

     loadDataFromLocalStorage() {
        this.sessionVarObj.set({});
        try {
            this.localStorage = window.localStorage;
            this.sessionVarObj.set({
                tcEnableSessionVar: this.localStorage.getItem('tcEnableSessionVar') || 'F',
                tcConfirmSessionVarUse: this.localStorage.getItem('tcConfirmSessionVarUse') || 'F',
                dfltOpCodeForTc: this.localStorage.getItem('dfltOpCodeForTc') || ""
            });
        } catch (e) {
            let warningMessage = this.lang().ACCESS_DENIED_BY_BROWSER_TO_LOAD_SESSION_DATA;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.sessionVarObj.set({
                tcEnableSessionVar: 'F',
                tcConfirmSessionVarUse: 'F',
                dfltOpCodeForTc: ""
            });
            this.screenViewOnly.set(true);
        }
    }

    updateSessionVars() {
        try {
            const sessionVar = this.sessionVarObj();
            this.localStorage.setItem('tcEnableSessionVar', (sessionVar.tcEnableSessionVar && sessionVar.tcEnableSessionVar == 'T') ? "T" : "F" );
            this.localStorage.setItem('tcConfirmSessionVarUse', (sessionVar.tcConfirmSessionVarUse && sessionVar.tcConfirmSessionVarUse == 'T') ? "T" : "F" );
            this.localStorage.setItem('dfltOpCodeForTc', sessionVar.dfltOpCodeForTc || "");
            let warningMessage = this.lang().SESSION_VARIABLES_SUCCESSFULLY_UPDATED;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } catch (e) {
            let warningMessage;
            if (e.code == 22) {
                warningMessage = this.lang().UPDATING_SESSION_VARIABLES_FAILED_DUE_TO_INSUFFICIENT_BROWSER_MEMORY;
            } else {
                warningMessage = this.lang().UPDATING_SESSION_VARIABLES_FAILED;
            }
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    isScreenViewOnly() {
        return this.screenViewOnly();
    }

    openOperationFindFormModal() {
        this.operationFindForm.loadComponent()
        .then( component => {
            component.showFindForm();
        })
    }

    operationFindFormGridClickOk(selectedRows: OperationFindFormEvent) {
         this.sessionVarObj.update(obj => ({ ...obj, dfltOpCodeForTc: selectedRows[0].operationCode }));
    }

    updateTcEnableSessionVar(value: string) {
        this.sessionVarObj.update(obj => ({ ...obj, tcEnableSessionVar: value }));
    }

    updateTcConfirmSessionVarUse(value: string) {
        this.sessionVarObj.update(obj => ({ ...obj, tcConfirmSessionVarUse: value }));
    }

    updateDfltOpCodeForTc(value: string) {
        this.sessionVarObj.update(obj => ({ ...obj, dfltOpCodeForTc: value }));
    }
}

type SessionVarObjType = {
    tcEnableSessionVar?: string,
    tcConfirmSessionVarUse?: string,
    dfltOpCodeForTc?: string
}
