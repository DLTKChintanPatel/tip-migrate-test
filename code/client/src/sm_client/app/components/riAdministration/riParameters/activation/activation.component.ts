// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ActivationService } from './activation.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiParametersCommonController } from '../riParametersCommon.controller';

@Component({
    selector: 'ri-parameters-form-view',
    templateUrl: './activation.html'
})
export class Activation extends RiParametersCommonController implements OnInit, OnDestroy {
    activationService: ActivationService;
    dataService: DataService;
    domain: RiParametersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    readOnly: boolean;
    checkBoxes: string[];
    dispRiNcBthHstOptions: { option: string; label: string; }[];
    srStatusNotifyOptions: { option: string; label: string; }[];

    constructor(activationService: ActivationService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("activation", activationService, riParametersDomain, tipSharedService);

        this.activationService = activationService;
        this.domain = riParametersDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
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
            'allowLblPrintingStarted',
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
