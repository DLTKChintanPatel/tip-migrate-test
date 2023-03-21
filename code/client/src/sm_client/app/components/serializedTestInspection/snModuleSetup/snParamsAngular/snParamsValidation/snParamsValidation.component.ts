import $log from 'hlog';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsValidationService } from './snParamsValidation.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { SnParamsService } from '../snParams.service';

@Component({
	selector: 'sn-params-validation',
    templateUrl: './snParamsValidation.html'
  })
export class SnParamsValidation extends SnParamsCommonController implements OnInit, OnDestroy  {
    validationTypes: string[];
    screenIsViewOnly: boolean;
    cdbOptions: string[];
    validationTypes2: { id: string; name: string; }[];
    nmpOptions: { id: string; name: string; }[];
    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsValidationService: SnParamsValidationService,  snParamsService: SnParamsService) {
        super("snParamsValidation", domain, tipSharedService, snParamsService);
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

    activateSprEdit(fieldName: string) {
        this.domain.setEditedSnParams(fieldName, this.domain.snParams[fieldName]);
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