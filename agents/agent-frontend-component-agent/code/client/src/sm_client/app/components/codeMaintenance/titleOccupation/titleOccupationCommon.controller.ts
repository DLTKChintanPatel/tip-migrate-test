
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import { UIRouter } from '@uirouter/angular';
import { TitleOccupationDomain } from './titleOccupation.domain';
import BaseComponentController from '../../baseComponent.controller';

export class TitleOccupationCommonController extends BaseComponentController {
    domain: TitleOccupationDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, titleOccupationDomain: TitleOccupationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, titleOccupationDomain, tipSharedService);

        this.domain = titleOccupationDomain;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.isCreatingNewTitleOccupation = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedTitleOccupationRecord = record;
        this.domain.dispatchEvent('TITLE_OCCUPATION_RECORD_CHANGED');
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.titleoccupation.titleoccupationlist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.titleoccupation.titleoccupationquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.titleoccupation.titleoccupationdetails');
    }

    setAccess() {
        let accessType = this.userData.menuAccessMap.ACfrmAcPersonnelTitle330.accessType;
        if (accessType == 'E') {
            return false;
        } else {
            return true;
        }
    }
    
}
