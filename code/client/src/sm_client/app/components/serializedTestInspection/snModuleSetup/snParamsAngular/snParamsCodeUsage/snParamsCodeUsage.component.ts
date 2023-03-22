import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsService } from '../snParams.service';
import { SnParamsCodeUsageService } from './snParamsCodeUsage.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'sn-params-code-usage',
    templateUrl: './snParamsCodeUsage.html'
  })
export class SnParamsCodeUsage extends SnParamsCommonController implements OnInit, OnDestroy  {
    screenIsViewOnly: boolean;

   constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
    private snParamsCodeUsageService: SnParamsCodeUsageService, snParamsService: SnParamsService) {
        super("snParamsCodeUsageModule", domain, tipSharedService, snParamsService);
    }

    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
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

