import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from '../../baseComponent.controller';

import { MachineCodeDomain } from './machineCode.domain'

export class MachineCodeCommonController extends BaseComponentController {
    domain: MachineCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, machineCodeDomain: MachineCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, machineCodeDomain, tipSharedService, router);

        this.domain = machineCodeDomain;
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmMachineCode953", "NOT_AUTHORIZED");
        if (this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmMachineCode953 && this.userData.menuAccessMap.MDfrmMachineCode953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }
}