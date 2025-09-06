'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import * as lodash from 'lodash';
import { ProjectToProgramRelationService } from './projectToProgramRelation.service';
import { ProjectToProgramRelationDomain } from './projectToProgramRelation.domain';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/projectListRequestDTO.model';
import { NcGeneralProjectDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProjectDataDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
 
export class ProjectToProgramRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    projectToProgramRelationService: ProjectToProgramRelationService;
    domain: ProjectToProgramRelationDomain;

    constructor(name: string, projectToProgramRelationService: any, angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, projectToProgramRelationDomain: ProjectToProgramRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, projectToProgramRelationDomain, tipSharedService, router);
        this.domain = projectToProgramRelationDomain;
        this.projectToProgramRelationService = projectToProgramRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getProjectData(projectData: NcGeneralProjectDataDTO) {
        this.fetchProjectToProgramDataFromDb(projectData).then(success => {
            if (success) {
                this.domain.dispatchEvent("PROJECT_CHANGED");
            }
        });
    }

    fetchProjectToProgramDataFromDb(projectData: NcGeneralProjectDataDTO) {
        if (this.objectIsEmpty(projectData)) {
            this.domain.projectProgramData = [];
            return Promise.resolve(false);
        } else {
            let params: ProjectListRequestDTO = {
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? projectData.businessUnit : this.userData.businessUnit,
                "project":      projectData.project,
                "queryLbu":     this.domain.userData.usingChildren
            };
            return firstValueFrom(this.projectToProgramRelationService.getProjectProgramData(params))
                .then(data => {
                    // TODO: Fix hlog usage - $log.info('ProjectProgramData: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        return Promise.resolve(false);
                    } else {
                        this.domain.projectProgramData = lodash.get(data, 'projectProgramData', []);
                        return Promise.resolve(true);
                    }
                });
        }
    }
}
