// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { DocumentViewerListService } from './documentViewerList.service';
import {DocumentViewerDomain, DocumentViewerDomainEventTypes} from '../documentViewer.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';

@Component({
	selector: 'document-viewer-list',
	templateUrl: './documentViewerList.html'
  })
export class DocumentViewerList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    documentViewerListService: DocumentViewerListService;
    domain: DocumentViewerDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(documentViewerListService: DocumentViewerListService, 
            documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService) {
        super("documentViewerList", tipSharedService.dataService, tipSharedService.uiRouter, documentViewerDomain, tipSharedService);

        this.documentViewerListService = documentViewerListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DOCUMENT_VIEWER_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DOCUMENT_VIEWER_GRID_GENERIC_NAME;

        this.domain = documentViewerDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, DocumentViewerDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.documentViewerListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
