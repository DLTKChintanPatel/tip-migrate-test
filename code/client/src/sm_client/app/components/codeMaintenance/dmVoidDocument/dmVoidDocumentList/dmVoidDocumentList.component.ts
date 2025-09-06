'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmVoidDocumentListService } from './dmVoidDocumentList.service';
import {DmVoidDocumentDomain, DmVoidDocumentDomainEventTypes} from '../dmVoidDocument.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
@Component({
	selector: 'dm-void-document-list',
	templateUrl: './dmVoidDocumentList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceListComponent]
  })
export class DmVoidDocumentList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmVoidDocumentListService: DmVoidDocumentListService;
    domain: DmVoidDocumentDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dmVoidDocumentListService: DmVoidDocumentListService, angularDataService: AngularDataService,
        dmVoidDocumentDomain: DmVoidDocumentDomain, 
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmVoidDocumentList", angularDataService, navigationService, dmVoidDocumentDomain, tipSharedService, router);

        this.dmVoidDocumentListService = dmVoidDocumentListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_VOID_DOCUMENT_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_VOID_DOCUMENT_GRID_GENERIC_NAME;

        this.domain = dmVoidDocumentDomain;
        this.angularDataService = angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, DmVoidDocumentDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.dmVoidDocumentListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
