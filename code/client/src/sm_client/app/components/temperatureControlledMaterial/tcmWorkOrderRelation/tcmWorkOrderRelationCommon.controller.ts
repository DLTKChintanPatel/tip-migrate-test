import * as lodash from 'lodash';
import { Router } from '@angular/router';
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TcmWorkOrderRelationDomain } from "./tcmWorkOrderRelation.domain";
import { TcmWorkOrderRelationService } from "./tcmWorkOrderRelation.service";

export class TcmWorkOrderRelationCommonController extends BaseComponentController {
    constructor(public name: string, public domain: TcmWorkOrderRelationDomain, 
        public tipSharedService: TipSharedService, public tcmWorkOrderRelationService: TcmWorkOrderRelationService, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    updateInputField() {
        let tempChildWorkOrder = lodash.cloneDeep(this.domain.currentInputField.childWorkOrder);
        this.domain.currentInputField = lodash.cloneDeep(this.domain.currentSelectedRecord || {});
        this.domain.currentInputField.childWorkOrder = tempChildWorkOrder;
    }

    getUserAccessTypeValue(key: string) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }
}
