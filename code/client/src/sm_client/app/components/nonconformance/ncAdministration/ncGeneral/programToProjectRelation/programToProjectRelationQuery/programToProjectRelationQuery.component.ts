// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ProgramToProjectRelationQueryService } from './programToProjectRelationQuery.service';
import {ProgramToProjectRelationDomain} from '../programToProjectRelation.domain';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';

import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'program-to-project-relation-query',
	templateUrl: './programToProjectRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, ProgramFindFormComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class ProgramToProjectRelationQuery extends BaseComponentController implements OnInit, OnDestroy {
    programToProjectRelationQueryService: ProgramToProjectRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProgramToProjectRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    @ViewChild(ProgramFindFormComponent) programFindFormComponent : ProgramFindFormComponent;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(programToProjectRelationQueryService: ProgramToProjectRelationQueryService, angularDataService: AngularDataService, 
        programToProjectRelationDomain: ProgramToProjectRelationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("programToProjectRelationQuery", angularDataService, navigationService, programToProjectRelationDomain, tipSharedService);
        
        this.programToProjectRelationQueryService = programToProjectRelationQueryService;
        this.angularDataService = angularDataService;
        this.domain = programToProjectRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if ( this.userData.menuAccessMap.MDfrmProgramToProject953.accessType != "E" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryProgram() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "programCode":       this.domain.queryData.programCode ? this.domain.queryData.programCode.toUpperCase() : "",
            "programDesc":       "",
            "useProgramMrbAppr": null,
            "queryLbu":          this.domain.queryData.usingChildren
        };
        this.programToProjectRelationQueryService.getNCProgramList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('ProgramList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'programList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    //Find Form Start

    openProgramFindForm () {
        this.programFindFormComponent.showFindForm();
    }

    programFindFormGridClickOK ( selectedRow ) {
        this.domain.queryData.programCode = selectedRow[0].programCode;
    }

}
