'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {PartGroupToCommonRelation} from '../partGroupToCommonRelation.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { PartGroupToCommonListService } from './partGroupToCommonList.service';
import {PartGroupToCommonRelationDomain, PartGroupToCommonRelDomainEventTypes} from '../partGroupToCommonRelation.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GRID_CONTAINERS_GENERIC_NAMES} from "./src/sm_client/app/components/common/enums-angular";
import { AngularDataService } from "./src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridConfig} from "./src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "./src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "./src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {TipGridDataSource} from "./src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";

import {BaseRequestDTO} from "./src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import BaseComponentController from './../../baseComponent.controller';
import * as lodash from 'lodash';
import {GPartGroup} from "src/sm_client/app/common/dataservice/domain/gPartGroup.model";
import { CodeMaintenanceGridInfo } from './src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from './src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from './src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
	selector: 'part-group-to-common-list',
	templateUrl: './partGroupToCommonList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
  })
export class PartGroupToCommonList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
   
    partGroupToCommonListService : PartGroupToCommonListService;
    domain : PartGroupToCommonRelationDomain;
    angularDataService: AngularDataService;
    navigationService: NavigationService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GPartGroup> = {};

    partGroupToCommonListGridConfig: TipGridConfig<any>;
    partGroupToCommonListGridContainer: string;
    partGroupToCommonListGenericName: string;
    partGroupToCommonListGridCanEdit : boolean;
    partGroupToCommonListGridData : (GPartGroup)[];
    partGroupToCommonListDataSource : TipGridDataSource<any>;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    partGroupToCommonListGridHelper : GridHelper;
    constructor ( partGroupToCommonListService: PartGroupToCommonListService, angularDataService: AngularDataService,
        partGroupToCommonRelationDomain : PartGroupToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        
        super('partGroupToCommonList', angularDataService, navigationService, partGroupToCommonRelationDomain, tipSharedService);

        this.partGroupToCommonListService = partGroupToCommonListService;
        this.angularDataService = angularDataService;
        this.domain = partGroupToCommonRelationDomain;
       // this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
       // this.queryButton = false;
       this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_PART_GROUP_TO_COMMON_LIST_GRID_CONTAINER;
       this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_PART_GROUP_TO_COMMON_LIST_GENERIC_NAME;
      
       // this.partGroupToCommonListGridCanEdit = false;
        // this.partGroupToCommonListGridData = [];

    }

    ngOnInit(): void {
        super.onInit();
        
    }

    ngAfterViewInit() {
        // This prepares and return all necessary info needed for the code maintenance grid, check the method for parameters and return infos.
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GPartGroup, PartGroupToCommonRelDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.partGroupToCommonListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}// Missing CommonModule export
