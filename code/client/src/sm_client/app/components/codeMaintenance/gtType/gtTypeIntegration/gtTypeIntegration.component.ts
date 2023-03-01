import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtTypeIntegrationService } from './gtTypeIntegration.service';
import { GtTypeService } from '../gtType.service';


@Component({
	selector: 'gt-type-integration',
    templateUrl: './gtTypeIntegration.html'
  })
export class GtTypeIntegration extends GtTypeCommonController implements OnInit, OnDestroy  {
    // nmpOptions: string[];
    screenIsViewOnly: boolean;

   constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
    private gtTypeIntegrationService: GtTypeIntegrationService, gtTypeService: GtTypeService) {
        super("gtTypeIntegrationModule", domain, tipSharedService, gtTypeService);
    }

    ngOnInit(): void {
        super.onInit();
        // this.nmpOptions = [ 'N', 'M', 'P' ];
        // this.statusOptions = [ 'NEW', 'SPR', 'WCA', 'WPD', 'WD', 'WA', 'WCL' ];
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

