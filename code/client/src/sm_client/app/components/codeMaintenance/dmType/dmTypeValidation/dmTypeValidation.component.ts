// LINT_TAG D9A116E799F1A4FA660C5D4EC48DECB255DC041E3FA72708180ED1EB936D97B6
'use strict';
import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeValidationService } from './dmTypeValidation.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmTypeService } from '../dmType.service';

@Component({
	selector: 'dm-type-validation',
    templateUrl: './dmTypeValidation.html'
  })
export class DmTypeValidation extends DmTypeCommonController implements OnInit, OnDestroy  {
    validationTypes: string[];
    partNumTypes: string[];
    priorityRatingTypes: string[];
    codeTypes: string[];
    screenIsViewOnly: boolean;
    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
        private dmTypeValidationService: DmTypeValidationService,  dmTypeService: DmTypeService) {
        super("dmTypeValidation", domain, tipSharedService, dmTypeService);
    }
    ngOnInit(): void {
        super.onInit();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.partNumTypes = [ 'O', 'L', 'V' ];
        this.priorityRatingTypes = [ 'O', 'D',  ];
        this.codeTypes = [ 'O', 'L', 'V', 'N' ];
        this.manageScreenAccess();
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.dataService.returnLanguage();
        });
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });
		this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess(): void {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}