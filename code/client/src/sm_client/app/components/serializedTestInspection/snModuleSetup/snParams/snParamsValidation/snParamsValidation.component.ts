import { OnInit, OnDestroy, Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsValidationService } from './snParamsValidation.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { SnParamsService } from '../snParams.service';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'sn-params-validation',
    templateUrl: './snParamsValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ]})
export class SnParamsValidation extends SnParamsCommonController implements OnInit, OnDestroy  {
    validationTypes: string[];
    screenIsViewOnly: boolean;
    cdbOptions: string[];
    validationTypes2: BasicDropdownElement[];
    nmpOptions: BasicDropdownElement[];
    serialPartNumberOptions: BasicDropdownElement[];

    constructor(public domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsValidationService: SnParamsValidationService,  snParamsService: SnParamsService, router: Router) {
        super("snParamsValidation", domain, tipSharedService, snParamsService, router);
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

        this.serialPartNumberOptions = [ {
            "id":   'S',
            "name": "Unique Serial Number"
        }, {
            "id":   'P',
            "name": "Unique Serial/Part Number Combination"
        } ];

        this.manageScreenAccess();
        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
        });
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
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
        let doLogout = true;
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
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "logout" );
                // doLogout = false;
                break;
        }
        return doLogout;
    }
}
