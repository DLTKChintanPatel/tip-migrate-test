import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {DefectCodeDomain} from './defectCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class DefectCodeCommonController extends BaseComponentController {
    domain: DefectCodeDomain;
    navigationService: NavigationService;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, defectCodeDomain: DefectCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, defectCodeDomain, tipSharedService, router);
        this.domain = defectCodeDomain;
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
        this.navigate(['/app/codemaintenance/defectcode/defectcodelist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/defectcode/defectcodequery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/defectcode/defectcodeformview']);
    }

    setAccess() {
        if (this.userData.menuAccessMap.MDfrmDefect953 
            && this.userData.menuAccessMap.MDfrmDefect953.accessType == 'E') {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }
}
