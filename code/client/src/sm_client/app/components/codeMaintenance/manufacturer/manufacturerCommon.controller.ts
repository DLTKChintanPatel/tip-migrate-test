import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import { UIRouter } from '@uirouter/angular';
import { ManufacturerDomain } from './manufacturer.domain';
import BaseComponentController from '../../baseComponent.controller';

export class ManufacturerCommonController extends BaseComponentController {
    manufacturerDomain: ManufacturerDomain;
    issuingAgencyCodeOptions: string[];
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter,
        manufacturerDomain: ManufacturerDomain, tipSharedService: TipSharedService) {
            super(name, angularDataService, uiRouter, manufacturerDomain, tipSharedService);

            this.manufacturerDomain = manufacturerDomain;
            this.issuingAgencyCodeOptions = [ '', 'D', 'LB', 'LD', 'LH', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.manufacturer.manufacturerlist');
    }

    navToFormView() {
        this.uiRouter.stateService.go('app.codemaintenance.manufacturer.manufacturerformview');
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
                    && (!this.manufacturerDomain.currentSelectedRecord
                        || this.manufacturerDomain.currentSelectedRecord.RStatus != 'A'
                        || this.manufacturerDomain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                    )
                );
    }
}