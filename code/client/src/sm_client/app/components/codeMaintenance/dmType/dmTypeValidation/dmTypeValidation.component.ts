import { OnInit, OnDestroy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeValidationService } from './dmTypeValidation.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmTypeService } from '../dmType.service';

@Component({
	selector: 'dm-type-validation',
    templateUrl: './dmTypeValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class DmTypeValidation extends DmTypeCommonController implements OnInit, OnDestroy  {
    validationTypes: string[];
    partNumTypes: string[];
    priorityRatingTypes: string[];
    codeTypes: string[];
    nmpOptions: any[];
    screenIsViewOnly: boolean;
    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
        private dmTypeValidationService: DmTypeValidationService,  dmTypeService: DmTypeService, router: Router) {
        super("dmTypeValidation", domain, tipSharedService, dmTypeService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.partNumTypes = [ 'O', 'L', 'V' ];
        this.priorityRatingTypes = [ 'O', 'D'
    ];
        this.codeTypes = [ 'O', 'L', 'V', 'N' ];
        this.nmpOptions = [
            { id: 'N', name: 'N - None' },
            { id: 'M', name: 'M - Message' },
            { id: 'P', name: 'P - Prevent' }
        ];
        this.manageScreenAccess();
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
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
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}// Missing CommonModule export
