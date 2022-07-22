'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { NcGeneralContractDataDTO } from '../../../../../common/dataservice/dto/NcGeneralContractDataDTO.model';
import lodash from 'lodash';
import { ProjectToProgramRelationService } from './projectToProgramRelation.service';
import { ProjectToProgramRelationDomain } from './projectToProgramRelation.domain';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
 
export class ProjectToProgramRelationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    projectToProgramRelationService: ProjectToProgramRelationService;
    domain: ProjectToProgramRelationDomain;

    constructor(name: string, projectToProgramRelationService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, projectToProgramRelationDomain: ProjectToProgramRelationDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, projectToProgramRelationDomain, tipSharedService);
        this.domain = projectToProgramRelationDomain;
        this.projectToProgramRelationService = projectToProgramRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    getProjectData(projectData) {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? projectData.businessUnit : this.userData.businessUnit,
            "project":      projectData.project,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.projectToProgramRelationService.getProjectProgramData(params)
            .subscribe(data => {
                $log.info('ProjectProgramData: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK); 
                } else {
                    this.domain.projectProgramData = lodash.get(data, 'projectProgramData', []);
                    this.domain.dispatchEvent("PROJECT_CHANGED");
                }
            });
    }
}
