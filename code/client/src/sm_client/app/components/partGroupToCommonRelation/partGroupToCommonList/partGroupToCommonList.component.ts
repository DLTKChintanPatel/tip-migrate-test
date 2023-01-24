'use strict';
import $log from 'hlog';
import {PartGroupToCommonRelation} from '../partGroupToCommonRelation.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { PartGroupToCommonListService } from './partGroupToCommonList.service';
import {PartGroupToCommonRelationDomain, PartGroupToCommonRelDomainEventTypes} from '../partGroupToCommonRelation.domain';
import {UIRouter} from '@uirouter/angular';
import {GRID_CONTAINERS_GENERIC_NAMES} from "./../../common/enums-angular";
import DataService from "./../../../common/dataservice/dataService";
import {TipGridConfig} from "./../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "./../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "./../../tipBasicComponents/grid/gridHelper.util";
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import {TipGridDataSource} from "./../../tipBasicComponents/grid/gridDataSource.util";

import {BaseRequestDTO} from "./../../../common/dataservice/dto/baseRequestDTO.model";
import BaseComponentController from './../../baseComponent.controller';
import lodash from "lodash";
import {GPartGroup} from "../../../common/dataservice/domain/gPartGroup.model";
import { CodeMaintenanceGridInfo } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GenericCodeMaintenanceUtils } from './../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';


@Component({
	selector: 'part-group-to-common-list',
	templateUrl: './partGroupToCommonList.html'
  })
export class PartGroupToCommonList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{
   
    partGroupToCommonListService : PartGroupToCommonListService;
    domain : PartGroupToCommonRelationDomain;
    dataService: DataService;
    uiRouter: UIRouter;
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
    constructor ( partGroupToCommonListService: PartGroupToCommonListService, dataService: DataService,
        partGroupToCommonRelationDomain : PartGroupToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        
        super('partGroupToCommonList', dataService, uiRouter, partGroupToCommonRelationDomain, tipSharedService);

        this.partGroupToCommonListService = partGroupToCommonListService;
        this.dataService = dataService;
        this.domain = partGroupToCommonRelationDomain;
       // this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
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
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GPartGroup, PartGroupToCommonRelDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.partGroupToCommonListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

   

    ngOnDestroy(): void {
        super.onDestroy();
    }


}