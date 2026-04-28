import {ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {LazyLoadedChildHelper} from "../../../../../../sharedTools/LazyLoadedChildHelper";
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import {
    LoginIdFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'GPP-activation',
    templateUrl: './globalProductParametersActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ],    
})
export class GlobalProductParametersActivationComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;
    loginIdFindFormCalledFrm: string;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    constructor(globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService, router: Router,
                private cdr: ChangeDetectorRef) {
        super("globalProductParametersActivation", globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup(() => this.cdr.markForCheck());
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdForm(whereFrm) : void  {
        this.loginIdFindFormCalledFrm = whereFrm;
        this.loginIdFindForm.loadComponent()
            .then( component => {
                component.showFindForm()
            })
    }

    loginIdFindFormGridClickOK(selectedRowsData) : void {
        if (selectedRowsData && selectedRowsData.length > 0) {
            if (this.loginIdFindFormCalledFrm == 'notifyUser') {
                this.domain.currentSelectedRecord.inactiveUserNotify = selectedRowsData[0].loginId;
            } else if (this.loginIdFindFormCalledFrm == 'restrictUser') {
                this.domain.currentSelectedRecord.restrictAccessId = selectedRowsData[0].loginId;
            }
            this.domain.recordIsEdited();
        }
    }

    transactionLogWarning() : void {
        if (this.domain.currentSelectedRecord.enableExternalTransLogging == 'T') {
            this.showWarningMessage(this.lang().ENABLE_TRANSACTION_LOG_WARNING_MESSAGE);
        }
    }

    validateMaxRecordCount () : void {
        if (!this.domain.currentSelectedRecord.maxRecordCount || (this.domain.currentSelectedRecord.maxRecordCount <= 0 && this.domain.currentSelectedRecord.maxRecordCount != -1)) {
            this.showWarningMessage('PLEASE_ENTER_A_VALID_RECORD_COUNT_VALUE_BEFORE_CONTINUING').then(() => {
                this.domain.currentSelectedRecord.maxRecordCount = -1;
                setTimeout(() => {
                    $('#maxRecordCount').focus();
                }, 0);
            });
        }
    }

}
