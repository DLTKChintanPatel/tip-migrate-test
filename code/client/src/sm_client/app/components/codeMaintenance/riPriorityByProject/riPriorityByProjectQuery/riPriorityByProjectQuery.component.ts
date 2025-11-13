'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { RiPriorityByProjectQueryService } from './riPriorityByProjectQuery.service';
import {RiPriorityByProjectDomain} from '../riPriorityByProject.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'ri-priority-by-project-query',
	templateUrl: './riPriorityByProjectQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        ProjectFindFormComponent,
        CapitalizeDirective
    ]
  })
export class RiPriorityByProjectQuery extends BaseComponentController implements OnInit, OnDestroy {
    riPriorityByProjectQueryService: RiPriorityByProjectQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: RiPriorityByProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    projectMRUValues: string[];

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;

    constructor(riPriorityByProjectQueryService: RiPriorityByProjectQueryService, angularDataService: AngularDataService, 
        riPriorityByProjectDomain: RiPriorityByProjectDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("riPriorityByProjectQuery", angularDataService, navigationService, riPriorityByProjectDomain, tipSharedService, router);
        
        this.riPriorityByProjectQueryService = riPriorityByProjectQueryService;
        this.angularDataService = angularDataService;
        this.domain = riPriorityByProjectDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.projectMRUValues = this.angularDataService.getMRUList('projectMRU');

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    convertDataForUI(item) {
        item.clearDateText = dateToFrmtDateYyyyMmDd(item.clearDate);
    }

    updateMRUs () {
        if (this.domain.queryData.project) {
            this.angularDataService.addMRUEntry('projectMRU', this.domain.queryData.project);
        }
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'query' );
        let params = {
            "project":         this.domain.queryData.project,
            "inspPriority":    this.domain.queryData.inspPriority,
            "businessUnit":    this.userData.businessUnit,
            "onlyWithProject": true
        };
        this.updateMRUs();
        this.riPriorityByProjectQueryService.getRiPriorityList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'riPriorityList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = data.riPriorityList.map(row => {
                        this.convertDataForUI(row);
                        return row;
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.setOriginalGridData(modifiedData);
                    this.domain.setCurrentGridResults(modifiedData);
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    openProjectFindForm() {
       this.projectFindFormComponent.showFindForm();
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.queryData.project = selectedRows[0].project;
            this.domain.queryData.contract = selectedRows[0].contract;
            this.domain.queryData.priority = selectedRows[0].priorityRating;
        }
       
    }

}
