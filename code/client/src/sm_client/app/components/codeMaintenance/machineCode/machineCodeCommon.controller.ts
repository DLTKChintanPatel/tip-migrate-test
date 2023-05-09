import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import BaseComponentController from '../../baseComponent.controller';

import { UIRouter } from "@uirouter/core";
import { MachineCodeDomain } from './machineCode.domain'

export class MachineCodeCommonController extends BaseComponentController {
    domain: MachineCodeDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, machineCodeDomain: MachineCodeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, machineCodeDomain, tipSharedService);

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