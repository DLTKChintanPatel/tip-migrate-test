import { Router } from '@angular/router';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { TitleOccupationDomain } from './titleOccupation.domain';
import BaseComponentController from '../../baseComponent.controller';

export class TitleOccupationCommonController extends BaseComponentController {
    domain: TitleOccupationDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, titleOccupationDomain: TitleOccupationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, titleOccupationDomain, tipSharedService, router);

        this.domain = titleOccupationDomain;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.isCreatingNewTitleOccupation = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedTitleOccupationRecord = record;
        this.domain.dispatchEvent('TITLE_OCCUPATION_RECORD_CHANGED');
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/titleoccupation/titleoccupationlist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/titleoccupation/titleoccupationquery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/titleoccupation/titleoccupationdetails']);
    }

    setAccess() {
        let accessType = this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType;
        if (accessType == 'E') {
            return false;
        } else {
            return true;
        }
    }
    
}
