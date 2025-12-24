import BaseComponentController from "../../baseComponent.controller";
import { DefaultCalibrationDomain } from './defaultCalibration.domain';
import { DefaultCalibrationService } from './defaultCalibration.service';
import { TipSharedService } from './../../../sharedTools/tipSharedService.service';
import { StateTransitionInfo } from './../../baseComponent.controller';
import { Router } from '@angular/router';

export class DefaultCalibrationCommonController extends BaseComponentController {

    constructor(public name: string, public domain: DefaultCalibrationDomain, 
        public tipSharedService: TipSharedService, public defaultCalibrationService: DefaultCalibrationService, public router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        this.domain.allAttachmentBarSettings = [];
    }

    activate () {
        // TODO: Fix hlog usage - $log.info( "DefaultCalibrationStateController activate" );
        super.activate();
    }

    checkGoingToStateToSaveModifiedData (transitionInfo?: StateTransitionInfo) {
        let goingToState = transitionInfo.goingToState;
        if ( goingToState == "/app/specificcalibration/specificcalibrationdetail"
            || goingToState == "/app/specificcalibration/specificcalibrationreview" ) {
            return false;
        }
        return true;
    }

    updateButtons () {
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }
}