import { OnInit, OnDestroy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtTypeIntegrationService } from './gtTypeIntegration.service';
import { GtTypeService } from '../gtType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-type-integration',
    templateUrl: './gtTypeIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],  })
export class GtTypeIntegration extends GtTypeCommonController implements OnInit, OnDestroy  {
    screenIsViewOnly: boolean;

   constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
    private gtTypeIntegrationService: GtTypeIntegrationService, gtTypeService: GtTypeService, router: Router) {
        super("gtTypeIntegrationModule", domain, tipSharedService, gtTypeService, router);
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
}

