
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {DefectLocationDomain} from './defectLocation.domain';
import BaseComponentController from '../../baseComponent.controller';

export class DefectLocationCommonController extends BaseComponentController {
    domain: DefectLocationDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, defectLocationDomain: DefectLocationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, defectLocationDomain, tipSharedService);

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
        this.navigationService.goToState('app.codemaintenance.defectlocation.defectlocationlist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.defectlocation.defectlocationquery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.defectlocation.defectlocationformview');
    }
}
