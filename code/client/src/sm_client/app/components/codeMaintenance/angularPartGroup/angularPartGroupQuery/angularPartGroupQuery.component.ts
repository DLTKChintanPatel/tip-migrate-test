// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { AngularPartGroupQueryService } from './angularPartGroupQuery.service';
import {AngularPartGroupDomain} from '../angularPartGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog';
import { PartGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupListRequestDTO.model';

@Component({
	selector: 'angular-part-group-query',
	templateUrl: './angularPartGroupQuery.html'
  })
export class AngularPartGroupQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularPartGroupQueryService: AngularPartGroupQueryService;
    dataService: DataService;
    vari: any[];
    domain: AngularPartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(angularPartGroupQueryService: AngularPartGroupQueryService, 
            angularPartGroupDomain: AngularPartGroupDomain, tipSharedService: TipSharedService) {
        super("angularPartGroupQuery", tipSharedService.dataService, tipSharedService.uiRouter, angularPartGroupDomain, tipSharedService);
        
        this.angularPartGroupQueryService = angularPartGroupQueryService;
        this.dataService = tipSharedService.dataService;
        this.domain = angularPartGroupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            $log.info('recordChanged');
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true,
            usingChildren: false,
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params : PartGroupListRequestDTO = {
            partGroup:     this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            partGroupDesc: this.domain.queryData.partGroupDesc ? this.domain.queryData.partGroupDesc : null,
            clauseCode:    this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            RStatus:       this.domain.queryData.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.angularPartGroupQueryService.listPartGroups( params )
            .subscribe( data => {
                $log.info( 'listPartGroups: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.partGroupList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.domain.gridSettings = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
