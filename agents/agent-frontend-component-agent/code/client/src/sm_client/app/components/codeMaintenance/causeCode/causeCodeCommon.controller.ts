
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {CauseCodeDomain} from './causeCode.domain';
import BaseComponentController from '../../baseComponent.controller';


export class CauseCodeCommonController extends BaseComponentController {
    domain: CauseCodeDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, causeCodeDomain: CauseCodeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, causeCodeDomain, tipSharedService);

        this.domain = causeCodeDomain;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.causecode.causecodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.causecode.causecodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.causecode.causecodeformview');
    }

    setAccess() {
        if (this.userData.menuAccessMap.MDfrmCause953 
            && this.userData.menuAccessMap.MDfrmCause953.accessType == 'E') {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }
}
