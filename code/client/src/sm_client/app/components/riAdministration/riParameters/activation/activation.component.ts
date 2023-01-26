// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ActivationService } from './activation.service';
import { RiParametersDomain } from '../riParameters.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';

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
    newRiParametersRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    checkBoxes: string[];
    dispRiNcBthHstOptions: { option: string; label: any; }[];
    srStatusNotifyOptions: { option: string; label: any; }[];

    constructor(activationService: ActivationService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("activation", activationService, riParametersDomain, tipSharedService);

        this.activationService = activationService;
        this.domain = riParametersDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        let self = this;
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


    // cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
    //     $log.info("cleanup eventType =" + eventType);
    //     switch (eventType) {
    //         case "stateChange":
    //             super.cleanup()
    //             $log.info("goingtostate=", transitionInfo.goingToState);
    //             if (this.domain.recordIsEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
    //                 return false;
    //             }
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             super.cleanup(eventType);
    //             break;
    //     }
    //     return true;
    // }
}
