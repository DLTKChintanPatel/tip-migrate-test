import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { ManufacturerDomain } from './manufacturer.domain';
import BaseComponentController from '../../baseComponent.controller';

export class ManufacturerCommonController extends BaseComponentController {
    manufacturerDomain: ManufacturerDomain;
    issuingAgencyCodeOptions: string[];
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, manufacturerDomain: ManufacturerDomain, tipSharedService: TipSharedService, router: Router) {
            super(name, angularDataService, navigationService, manufacturerDomain, tipSharedService, router);

            this.manufacturerDomain = manufacturerDomain;
            this.issuingAgencyCodeOptions = [ '', 'D', 'LB', 'LD', 'LH', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/manufacturer/manufacturerlist']);
    }

    navToFormView() {
        this.router.navigate(['/app/codemaintenance/manufacturer/manufacturerformview']);
    }

    recordIsEdited() {
        this.manufacturerDomain.recordEdited = true;
        this.manufacturerDomain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.manufacturerDomain.recordEdited = false;
        this.manufacturerDomain.newRecord = false;
        this.manufacturerDomain.saveDataDisable = true;
    }

    isFieldReadOnly() {
        return this.manufacturerDomain.screenReadOnly
                || (this.manufacturerDomain.newRecord == false
                    && ((!this.manufacturerDomain.currentSelectedRecord)
                        || this.manufacturerDomain.currentSelectedRecord.RStatus != 'A'
                        || this.manufacturerDomain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                    ));
    }
}
