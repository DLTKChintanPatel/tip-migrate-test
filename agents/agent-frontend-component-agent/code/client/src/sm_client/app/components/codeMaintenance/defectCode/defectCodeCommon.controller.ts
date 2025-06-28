
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {DefectCodeDomain} from './defectCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import { showModal } from '../../../utils/htmlComponentUtils';


export class DefectCodeCommonController extends BaseComponentController {
    domain: DefectCodeDomain;
    uiRouter: UIRouter;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, defectCodeDomain: DefectCodeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, defectCodeDomain, tipSharedService);

        this.domain = defectCodeDomain;
        this.uiRouter = uiRouter;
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
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.defectcode.defectcodeformview');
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
