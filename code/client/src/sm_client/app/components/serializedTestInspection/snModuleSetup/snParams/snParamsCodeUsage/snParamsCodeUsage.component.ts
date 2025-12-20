import { OnInit, OnDestroy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsService } from '../snParams.service';
import { SnParamsCodeUsageService } from './snParamsCodeUsage.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'sn-params-code-usage',
    templateUrl: './snParamsCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective,
        CapitalizeDirective
    ]
})
export class SnParamsCodeUsage extends SnParamsCommonController implements OnInit, OnDestroy  {
    screenIsViewOnly: boolean;

   constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
    private snParamsCodeUsageService: SnParamsCodeUsageService, snParamsService: SnParamsService, router: Router) {
        super("snParamsCodeUsageModule", domain, tipSharedService, snParamsService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if(!this.allowStateChange(transitionInfo.goingToState)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}

