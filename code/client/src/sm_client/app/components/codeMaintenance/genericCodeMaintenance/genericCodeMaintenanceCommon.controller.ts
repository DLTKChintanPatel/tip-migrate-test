import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { TabInfo } from './genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';

export class GenericCodeMaintenanceCommonController extends BaseComponentController {
    domain: CodeMaintenanceDomainInterface<any, any>;
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, null, tipSharedService, router);
    }

    onInit(domain?: CodeMaintenanceDomainInterface<any, any>) {
        this.domain = domain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()]?.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    navToTab(tabName: string): Promise<boolean> {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            return this.navigate([tab.url], { skipUnsavedChangesGuard: true });
        }
        return Promise.resolve(false);
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.setRecordEdited(true);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_EDITED);
    }
}
