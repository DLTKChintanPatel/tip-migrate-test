import { SnParamsCommonController } from '../snParamsCommon.controller';
import { Router } from '@angular/router';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SnParamsService } from '../snParams.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SnParamsTestInspectionService } from './snParamsTestInspection.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'sn-params-test-inspection',
    templateUrl: './snParamsTestInspection.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ]
})
export class SnParamsTestInspection extends SnParamsCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    templateFindFormDataField: string;
    alreadySelectedTemplateDescription: string;

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsTestInspectionService: SnParamsTestInspectionService, snParamsService: SnParamsService, router: Router) {
        super("snParamsTestInspection", domain, tipSharedService, snParamsService, router);
        
    }
    ngOnInit(): void {
        super.onInit();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    toggleWithPrevious() {
        this.domain.selectedListRow.forceCompDetailsByDefect == 'T' ? this.domain.selectedListRow.useRefdesigCompFromBom = 'F' : this.domain.selectedListRow.useRefdesigCompFromBom = 'T';
    }

    toggleWithNext() {
        this.domain.selectedListRow.useRefdesigCompFromBom == 'T' ? this.domain.selectedListRow.forceCompDetailsByDefect = 'F' : this.domain.selectedListRow.forceCompDetailsByDefect = 'T';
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
