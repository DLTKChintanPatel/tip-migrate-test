// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// TODO: Fix hlog import - import $log from "hlog";
import { NavigationService } from '../../services/navigation.service';
import {DocumentViewerService} from './documentViewer.service';
import {DocumentViewerDomain} from './documentViewer.domain';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';

@Component({
	selector: 'document-viewer',
    templateUrl: './documentViewer.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule
    ],
    
  })
export class DocumentViewer extends BaseComponentController implements OnInit, OnDestroy{
    documentViewerService: DocumentViewerService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DocumentViewerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(documentViewerService: DocumentViewerService,
        documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService) {
        super("documentViewer", tipSharedService.angularDataService, tipSharedService.navigationService, documentViewerDomain, tipSharedService);

        this.domain = documentViewerDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.documentViewerService = documentViewerService;
        if(lodash.isEmpty(this.vari)) {
            this.initLanguage();
        }
        // Removed UI-Router reference - replaced with NavigationService

    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        if(!lodash.isEmpty(this.userData)) {
            this.domain.onBusinessUnitUpdated(this.userData);
        }
        this.getPwadmin();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });
        if (!lodash.isEmpty(this.userData) && this.userData.dmViewerOnly) {
            $("#stickySidebar").hide();
            $('#pageContent').addClass("no-margin");
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getPwadmin(): void {
        if (!lodash.isEmpty(this.userData)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "forDmViewerQuery": true,
            };

            this.documentViewerService.getDmPwAdmin(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.setDmPwadmin(data.dmPwadmin);
                    }
                });
        }
    }
}
