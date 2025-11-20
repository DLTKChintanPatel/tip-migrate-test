import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmType } from "src/sm_client/app/common/dataservice/domain/dmType.model";
import { DmTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { DmTypeFindFormComponent, dmTypeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/dmTypeFindForm/dmTypeFindForm.component";
import { DocumentManagementController } from "../documentManagement.controller";
import { SessionVariablesService } from "./sessionVariables.service";
import { DmProcessDomain } from "../dmProcess/dmProcess.domain";
import * as lodash from 'lodash';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
	selector: 'session-variables',
    templateUrl: './sessionVariables.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DmTypeFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],  })

export class SessionVariables extends DocumentManagementController implements OnInit, OnDestroy {

    sessionVar: SessionVarType;
    canEdit: boolean;
    domain: DmProcessDomain;

    dmTypeFindForm = new LazyLoadedChildHelper<DmTypeFindFormComponent>();
    @ViewChild(DmTypeFindFormComponent) set dmTypeFindFormComponentInit (e: DmTypeFindFormComponent) {
            this.dmTypeFindForm.componentSetter(e)
    }

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, private sessionVariablesService: SessionVariablesService, 
            tipSharedService: TipSharedService, domain: DmProcessDomain, router: Router) {
        super('sessionVariables', angularDataService, navigationService, tipSharedService, router);
        this.domain = domain;

    }

    ngOnInit() : void {
        super.onInit();

        this.validateUnAuthorizedAccess("DMfrmDMSessionVars646", "NOT_AUTHORIZED");

        this.canEdit = this.userData.menuAccessMap.DMfrmDMSessionVars646.accessType == "E" ? true : false;

        if (this.domain.getSessionVariables()) {
            this.sessionVar = lodash.cloneDeep(this.domain.getSessionVariables());
        } else {
            this.defaultVars();
        }
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

    updateSessionVars() {
        if (this.sessionVar.enableRev == 'T') {
            if (this.validateRevision()) {
                if (this.sessionVar.dmType) {
                    this.validateType();
                } else {
                    this.sessionVar.time = new Date().toLocaleString();
                    this.domain.setSessionVariables(this.sessionVar);
                }
            } else {
                let warningMessage = this.vari[0].DM_REVISION_NOT_FORMATTED_CORRECTLY;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        if (this.sessionVar.dmType) {
            this.validateType();
        } else {
            this.sessionVar.time = new Date().toLocaleString();
            this.domain.setSessionVariables(this.sessionVar);
        }
    }

    validateType() {
        let params : DmTypeRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmType":       this.sessionVar.dmType,
        };
        this.sessionVariablesService.getDmType(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.dmType) {
                    this.sessionVar.time = new Date().toLocaleString();
                    this.sessionVar.type = data.dmType;
                    this.domain.setSessionVariables(this.sessionVar);
                } else {
                    let warningMessage = this.vari[0].ENTER_VALID_DM_TYPE;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    validateRevision() {
        let validRevision = false;
        if (this.sessionVar.initalRev) {
            let fst = this.sessionVar.initalRev.slice(0, 1);
            if (!isNaN(fst)) {
                if (this.sessionVar.initalRev.match(/[a-z]/i)) {
                    validRevision = true;
                }
            } else {
                validRevision = false;
            }
        }

        return validRevision;
    }

    defaultVars() {
        this.sessionVar = {
            "enable":    'F',
            "dmType":    null,
            "enableRev": 'F',
            "initalRev": null,
            "time":      null
        };
    }

    dmTypeFindFormGridClickOK(data:  dmTypeFindFormEvent) {
        this.sessionVar.dmType = data[0].dmTypeCode;
    }

    openDmTypeFindForm() {

        this.dmTypeFindForm.loadComponent()
                .then( component => {
                    component.showFindForm();
                })
    }

}

 interface SessionVarType {
    enable?: string,
    dmType?: string,
    type?: DmType,
    enableRev?: any,
    initalRev?: any,
    time?: string
}// Missing CommonModule export
