import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { DmTypeCodeUsageService } from './dmTypeCodeUsage.service';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DmTypeService } from '../dmType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'dm-type-code-usage',
    templateUrl: './dmTypeCodeUsage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],  })
export class DmTypeCodeUsage extends DmTypeCommonController  implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    
    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
        private dmTypeCodeUsageService: DmTypeCodeUsageService, dmTypeService: DmTypeService, router: Router) {
        super("dmTypeCodeUsage", domain, tipSharedService, dmTypeService, router);
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();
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

