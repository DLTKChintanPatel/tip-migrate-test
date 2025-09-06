import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";

import { PartCriticalityCodeDomain } from './partCriticalityCode.domain';

export class PartCriticalityCodeCommonController extends BaseComponentController {
    domain: PartCriticalityCodeDomain;
    
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, partCriticalityCodeDomain: PartCriticalityCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, partCriticalityCodeDomain, tipSharedService, router);
        
        this.domain = partCriticalityCodeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmPartCriticalityCode953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmPartCriticalityCode953 && this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
    
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }
}