import $log from 'hlog';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import angular from 'angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TmSetupDomain } from '../tmSetup.domain';
import { TmSetupCommonController } from '../tmSetupCommon.controller';
import { TmSetupValidationService } from './tmSetupValidation.service';


@Component({
    selector: 'tm-setup-validation',
    templateUrl: './tmSetupValidation.html',
})
export class TmSetupValidation extends TmSetupCommonController implements OnInit, OnDestroy {
    tmSetupValidationService: TmSetupValidationService;
    domain: TmSetupDomain;
    validationTypes: string[];
    testInfoTypes: string[];
    vari: any;
    dataService: any;
    warningMessage: any;
    constructor(tmSetupValidationService: TmSetupValidationService, dataService: DataService, tmSetupDomain: TmSetupDomain,
        messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
    super('tmSetupValidation', dataService, uiRouter, tmSetupDomain, tipSharedService);

        this.tmSetupValidationService = tmSetupValidationService;
        this.domain = tmSetupDomain;
    }
    ngOnInit(): void {
        super.onInit();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.testInfoTypes = [ 'N', 'M', 'P' ];

        if ( !this.vari ) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.vari = this.dataService.returnLanguage();
            });
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.currentSelectedRecord && this.domain.dataChanged && (!transitionInfo.goingToState.includes("tmsetup") || !transitionInfo.goingToState.includes("tmsetuplist"))) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    showModal("#tmParamsListWarningModal");
                    return false;
                }
                break;
            case "tip:download":
                return false;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType); // return false?
                break;
        }
        return true;
    }
}
