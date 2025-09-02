
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {CauseCodeDomain} from './causeCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CauseCodeCommonController extends BaseComponentController {
    domain: CauseCodeDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, causeCodeDomain: CauseCodeDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, angularDataService, navigationService, causeCodeDomain, tipSharedService);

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
        this.router.navigate(['app.codemaintenance.causecode.causecodelist']);
    }

    navToQueryTab() {
        this.router.navigate(['app.codemaintenance.causecode.causecodequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['app.codemaintenance.causecode.causecodeformview']);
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
