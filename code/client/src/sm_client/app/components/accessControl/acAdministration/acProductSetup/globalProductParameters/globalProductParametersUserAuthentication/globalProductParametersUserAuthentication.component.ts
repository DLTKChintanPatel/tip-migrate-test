import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'GPP-User-Authentication',
    templateUrl: './globalProductParametersUserAuthentication.html',
    styleUrls: ['./globalProductParametersUserAuthentication.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class GlobalProductParametersUserAuthenticationComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
    domain: GlobalProductParametersDomain;

    constructor(globalProductParametersDomain: GlobalProductParametersDomain,
                tipSharedService: TipSharedService, router: Router) {
        super('globalProductParametersUserAuthentication', globalProductParametersDomain, tipSharedService, router);
        this.domain = globalProductParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }
    }

    get pinMinLengthOptions(): number[] {
        return Array.from({length: 36}, (_, i) => i + 5);
    }

    onPinAuthChange(newValue: string, changedField: string): void {
        this.domain.recordIsEdited();
        const usePwTimeout = changedField === 'usePwTimeout' ? newValue : this.domain.currentSelectedRecord.usePwTimeout;
        const enablePinAuthOts = changedField === 'enablePinAuthOts' ? newValue : this.domain.currentSelectedRecord.enablePinAuthOts;
        if (usePwTimeout !== 'T' && enablePinAuthOts !== 'T') {
            this.domain.currentSelectedRecord.dfltPwValidTime = 0;
            this.domain.currentSelectedRecord.pinFrcChange = 0;
            this.domain.currentSelectedRecord.pinMinLength = null;
            this.domain.currentSelectedRecord.enforcePinComplexity = 'F';
            this.domain.currentSelectedRecord.pinNumToRemember = 0;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
