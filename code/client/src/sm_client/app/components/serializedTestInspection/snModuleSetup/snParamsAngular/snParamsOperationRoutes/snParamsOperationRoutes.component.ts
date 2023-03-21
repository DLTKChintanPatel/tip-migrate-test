import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { SnParamsIntegrationService } from './snParamsIntegration.service';
import { SnParamsService } from '../snParams.service';


@Component({
	selector: 'sn-params-integration',
    templateUrl: './snParamsIntegration.html'
  })
export class SnParamsIntegration extends SnParamsCommonController implements OnInit, OnDestroy  {
    screenIsViewOnly: boolean;

   constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
    private snParamsIntegrationService: SnParamsIntegrationService, snParamsService: SnParamsService) {
        super("snParamsIntegrationModule", domain, tipSharedService, snParamsService);
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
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

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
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

