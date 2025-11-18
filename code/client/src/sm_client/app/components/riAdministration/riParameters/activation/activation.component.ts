import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ActivationService } from './activation.service';
import { RiParametersDomain } from '../riParameters.domain';
import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersService } from '../riParameters.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';

@Component({
    selector: 'ri-parameters-activation',
    templateUrl: './activation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective,
        TipTrimSpaceDirective
    ]
})
export class Activation extends RiParametersCommonController implements OnInit, OnDestroy {
    activationService: ActivationService;
    domain: RiParametersDomain;
    checkBoxes: string[];
    dispRiNcBthHstOptions: { option: string; label: string; }[];
    srStatusNotifyOptions: { option: string; label: string; }[];

    constructor(activationService: ActivationService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("activation", riParametersService, riParametersDomain, tipSharedService, router);

        this.activationService = activationService;
        this.domain = riParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain as any, 'RI_SETUP_LOADED', () => {
            this.loadOptions();
        });
        this.loadOptions();

        this.checkBoxes = [
            'activateSrcInsp',
            'prntNonReqInsp',
            'enableRiCriteriaImport',
            'activateTimeTrac',
            'firstReceipt',
            'forceFiIfFirst',
            'activateFirstArticle',
            'forceFiIfFirstArticle',
            'activateFaiRslt',
            'notifyFai',
            'deactivateFaiForCots',
            'labelPrompt',
            'allowLblPrintingStarted'
    ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadOptions() {
        this.dispRiNcBthHstOptions = [
            { "option": 'N', "label": this.vari[0].NRCB_NONE },
            { "option": 'R', "label": this.vari[0].NRCB_RI },
            { "option": 'C', "label": this.vari[0].NRCB_NC },
            { "option": 'B', "label": this.vari[0].NRCB_BOTH }
        ];
        this.srStatusNotifyOptions = [
            { "option": '', "label": '' },
            { "option": 'A', "label": this.vari[0].AUD_APPROVED },
            { "option": 'U', "label": this.vari[0].AUD_UNAPPROVED },
            { "option": 'D', "label": this.vari[0].AUD_DISAPPROVED }
        ];
    }
}
