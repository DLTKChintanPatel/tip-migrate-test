import { OnInit, OnDestroy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmTypeIntegrationService } from './dmTypeIntegration.service';
import { DmTypeService } from '../dmType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'dm-type-integration',
    templateUrl: './dmTypeIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],  })
export class DmTypeIntegration extends DmTypeCommonController implements OnInit, OnDestroy  {
    nmpOptions: string[];
    screenIsViewOnly: boolean;

   constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
    private dmTypeIntegrationService: DmTypeIntegrationService, dmTypeService: DmTypeService, router: Router) {
        super("dmTypeIntegrationModule", domain, tipSharedService, dmTypeService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.nmpOptions = [ 'O', 'A', 'R', 'P' ];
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
}

