import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {ProjectDomain} from './Project.domain';
import BaseComponentController from '../../baseComponent.controller';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// TODO: Fix hlog import - import $log from "hlog";

export class ProjectCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    projectService: any;
    domain: ProjectDomain;
 
    constructor(name: string, ProjectService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, ProjectDomain: ProjectDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, angularDataService, navigationService, ProjectDomain, tipSharedService);
        this.domain = ProjectDomain;
        this.projectService = ProjectService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    createNewProject() {
        this.domain.newRecord = true;
        this.router.navigate(['app.codemaintenance.project.projectformview']);
        this.domain.dispatchEvent('CREATE_PROJECT_RECORD');
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('PROJECT_RECORD_CHANGED');
    }
    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }
    saveChanges() {
        this.domain.dispatchEvent('SAVE_PROJECT_CHANGES');
    }
    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
    valueChanged() {
        this.recordIsEdited();
    }
}
