// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { DocumentViewerQueryService } from './documentViewerQuery.service';
import {DocumentViewerDomain} from '../documentViewer.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'document-viewer-query',
	templateUrl: './documentViewerQuery.html'
  })
export class DocumentViewerQuery extends BaseComponentController implements OnInit, OnDestroy {
    documentViewerQueryService: DocumentViewerQueryService;
    dataService: DataService;
    vari: any[];
    domain: DocumentViewerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(documentViewerQueryService: DocumentViewerQueryService, 
            documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService) {
        super("documentViewerQuery", tipSharedService.dataService, tipSharedService.uiRouter, documentViewerDomain, tipSharedService);
        
        this.documentViewerQueryService = documentViewerQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = documentViewerDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // Add your query logic here

        // Use following method to navigate to list tab
        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

}
