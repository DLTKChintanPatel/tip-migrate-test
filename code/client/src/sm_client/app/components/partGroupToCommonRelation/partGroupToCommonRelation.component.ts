'use strict';

import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../common/dataservice/dataService';
import lodash from 'lodash';
import {UIRouter} from '@uirouter/angular';
import {PartGroupToCommonRelationService} from './partGroupToCommonRelation.service';
import {PartGroupToCommonRelationDomain} from './partGroupToCommonRelation.domain';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';

import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../common/enums-angular';


@Component({
	selector: 'part-group-to-common-relation',
    templateUrl: './partGroupToCommonRelation.html'
  })

export class PartGroupToCommonRelation extends BaseComponentController implements OnInit, OnDestroy{

    partGroupToCommonRelationService: PartGroupToCommonRelationService;
    dataService: DataService;
    vari: any[];
    domain: PartGroupToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(partGroupToCommonRelationService: PartGroupToCommonRelationService, dataService: DataService,
        partGroupToCommonRelationDomain: PartGroupToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("partGroupToCommonRelation", dataService, uiRouter, partGroupToCommonRelationDomain, tipSharedService);

        this.domain = partGroupToCommonRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.partGroupToCommonRelationService = partGroupToCommonRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccess(){
        this.validateUnAuthorizedAccess("IPfrmIpPgrpToCrit121");
    }

}