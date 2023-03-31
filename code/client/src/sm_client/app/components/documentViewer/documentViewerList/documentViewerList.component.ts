// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DocumentViewerListService } from './documentViewerList.service';
import {DocumentViewerDomain, DocumentViewerDomainEventTypes} from '../documentViewer.domain';
import BaseComponentController from '../../baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';

@Component({
	selector: 'document-viewer-list',
	templateUrl: './documentViewerList.html'
  })
export class DocumentViewerList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    documentViewerListService: DocumentViewerListService;
    domain: DocumentViewerDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<DmDocumentResultDTO> = {};
    chartWidth: string = "col-md-12";
    pageWidth: string = "hide";
    showChartView: boolean = true;
    treeView: boolean = true;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(documentViewerListService: DocumentViewerListService, 
            documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService) {
        super("documentViewerList", tipSharedService.dataService, tipSharedService.uiRouter, documentViewerDomain, tipSharedService);

        this.documentViewerListService = documentViewerListService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GENERIC_NAME;

        this.domain = documentViewerDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, DocumentViewerDomainEventTypes>(this.gridInfo, 
            this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.documentViewerListService.getDmViewerListColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));

        if (this.vari) {
            this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, DocumentViewerDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
                this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
                this.documentViewerListService.getDmViewerListColumns(this.vari[0]), 
                this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
            
            if (this.domain.originalGridData) {
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.domain.currentRecordIndex = 0;
            }
        } else {
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, DocumentViewerDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
                    this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
                    this.documentViewerListService.getDmViewerListColumns(this.vari[0]), 
                    this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
                
                if (this.domain.originalGridData) {
                    this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                    this.domain.currentRecordIndex = 0;
                }
            } );
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
