import {Component, OnDestroy, OnInit, viewChild, effect, ChangeDetectionStrategy, signal} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SpcParametersDomain} from '../spcParameters.domain';
import {SpcParametersCommonController} from "../spcParametersCommon.controller";
import {LazyLoadedChildHelper} from "../../../../../../sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import {
    LoginIdFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'spc-parameters-control',
    templateUrl: './spcParametersControl.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class SpcParametersControl extends SpcParametersCommonController implements OnInit, OnDestroy {
    domain: SpcParametersDomain;
    loginIdFor: string;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormComponent = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    constructor(spcParametersDomain: SpcParametersDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("spcParametersControl", spcParametersDomain, tipSharedService, router);
        this.domain = spcParametersDomain;

        // Set up effect to call componentSetter when viewChild is available
        effect(() => {
            const component = this.loginIdFindFormComponent();
            if (component) {
                this.loginIdFindForm.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdForm(loginIdFor) {
        if (this.domain.recordEdited && this.domain.currentSelectedRecord.activateControlRules == "T") {
            this.loginIdFor = loginIdFor;
            this.loginIdFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    loginIdFindFormGridClickOK(selectedRoW) {
        if (selectedRoW && selectedRoW[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFor] = selectedRoW[0].loginId;
        }
    }

    isActiveControlRulesFieldDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.activateControlRules == "F";
    }

    // Helper functions for signal-based updates
    updateControlProperty(property: string, value: any): void {
        this.domain.currentSelectedRecord[property] = value;
        this.domain.recordEdited = true;
    }

    onCheckboxChange(property: string, event: any): void {
        this.updateControlProperty(property, event);
    }

    onTextInputChange(property: string, event: any): void {
        this.updateControlProperty(property, event);
    }
}
