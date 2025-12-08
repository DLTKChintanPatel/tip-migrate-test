import { OnInit, OnDestroy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeValidationService } from './gtTypeValidation.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtTypeService } from '../gtType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-type-validation',
    templateUrl: './gtTypeValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],  })
export class GtTypeValidation extends GtTypeCommonController implements OnInit, OnDestroy  {
    validationTypes: string[];
    screenIsViewOnly: boolean;
    cdbOptions: string[];
    validationTypes2: { id: string; name: string; }[];
    nmpOptions: { id: string; name: string; }[];
    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeValidationService: GtTypeValidationService,  gtTypeService: GtTypeService, router: Router) {
        super("gtTypeValidation", domain, tipSharedService, gtTypeService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.cdbOptions = [ 'C', 'D', 'B' ];
        this.validationTypes2 = [ {
            "id":   'O',
            "name": this.vari[0]['O_TO_TURN_VALIDATIONS_OFF']
        }, {
            "id":   'L',
            "name": this.vari[0]['L_TO_TURN_LOOKUPS_ON']
        }, {
            "id":   'V',
            "name": this.vari[0]['V_TO_TURN_VALIDATIONS_ON']
        }, {
            "id":   'N',
            "name": this.vari[0]['N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES']
        } ];
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0]['NMP_NO_MESSAGE']
        }, {
            "id":   'M',
            "name": this.vari[0]['NMP_MESSAGE']
        }, {
            "id":   'P',
            "name": this.vari[0]['NMP_PREVENT']
        } ];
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

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }

    activateSprEdit(fieldName: string) {
        this.domain.setEditedGTType(fieldName, this.domain.gtType[fieldName]);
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
