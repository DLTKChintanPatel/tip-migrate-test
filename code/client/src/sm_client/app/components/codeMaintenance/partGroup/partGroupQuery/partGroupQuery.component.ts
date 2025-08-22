// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { PartGroupQueryService } from './partGroupQuery.service';
import {PartGroupDomain} from '../partGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { PartGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupListRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'part-group-query',
	templateUrl: './partGroupQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class PartGroupQuery extends BaseComponentController implements OnInit, OnDestroy {
    partGroupQueryService: PartGroupQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(partGroupQueryService: PartGroupQueryService, 
            partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService) {
        super("partGroupQuery", tipSharedService.angularDataService, tipSharedService.navigationService, partGroupDomain, tipSharedService);
        
        this.partGroupQueryService = partGroupQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = partGroupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            // TODO: Fix hlog usage - $log.info('recordChanged');
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true,
            usingChildren: false,
            partGroup: null,
            partGroupDesc: null,
            clauseCode: null,
        };
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : PartGroupListRequestDTO = {
            partGroup:     this.domain.queryData.partGroup ? this.domain.queryData.partGroup : null,
            partGroupDesc: this.domain.queryData.partGroupDesc ? this.domain.queryData.partGroupDesc : null,
            clauseCode:    this.domain.queryData.clauseCode ? this.domain.queryData.clauseCode : null,
            RStatus:       this.domain.queryData.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.partGroupQueryService.listPartGroups( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listPartGroups: ', data );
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
