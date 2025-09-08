import { Router } from '@angular/router';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {DefectLocationDomain} from './defectLocation.domain';
import BaseComponentController from '../../baseComponent.controller';

export class DefectLocationCommonController extends BaseComponentController {
    domain: DefectLocationDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, defectLocationDomain: DefectLocationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, defectLocationDomain, tipSharedService, router);

        this.domain = defectLocationDomain;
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
        this.router.navigate(['/app/codemaintenance/defectlocation/defectlocationlist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/defectlocation/defectlocationquery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/defectlocation/defectlocationformview']);
    }
}
