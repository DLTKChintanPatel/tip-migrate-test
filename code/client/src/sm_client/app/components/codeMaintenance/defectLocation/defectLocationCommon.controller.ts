
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {DefectLocationDomain} from './defectLocation.domain';
import BaseComponentController from '../../baseComponent.controller';


export class DefectLocationCommonController extends BaseComponentController {
    domain: DefectLocationDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, defectLocationDomain: DefectLocationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, defectLocationDomain, tipSharedService);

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
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationlist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectlocation.defectlocationformview');
    }
}
