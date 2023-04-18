import $log from 'hlog';
import BaseComponentController from "../../baseComponent.controller";
import { DefaultCalibrationDomain } from './defaultCalibration.domain';
import { DefaultCalibrationService } from './defaultCalibration.service';
import { TipSharedService } from './../../../sharedTools/tipSharedService.service';
import { StateTransitionInfo } from './../../baseComponent.controller';

export class DefaultCalibrationCommonController extends BaseComponentController {

    constructor(public name: string, public domain: DefaultCalibrationDomain, 
        public tipSharedService: TipSharedService, public defaultCalibrationService: DefaultCalibrationService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);

        this.domain.allAttachmentBarSettings = [];
    }

    activate () {
        $log.info( "DefaultCalibrationStateController activate" );
        super.activate();
    }


    checkGoingToStateToSaveModifiedData (transitionInfo?: StateTransitionInfo) {
        let goingToState = transitionInfo.goingToState;
        if ( goingToState == "app.specificcalibration.specificcalibrationdetail"
            || goingToState == "app.specificcalibration.specificcalibrationreview" ) {
            return false;
        }
        return true;
    }

    updateHeaderInfo ( critRecord?: any ) {
        this.domain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    updateButtons () {
        $( '#createNewCritButton' ).prop( 'disabled', this.domain.createNewDisable );
        $( '#deleteRecordButton' ).prop( 'disabled', this.domain.deleteDisable );
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }
}