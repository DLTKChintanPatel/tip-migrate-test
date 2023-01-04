// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { KeyWordListService } from './keyWordList.service';
import {KeyWordDomain, KeyWordDomainEventTypes} from '../keyWord.domain';
import {UIRouter} from '@uirouter/angular';

import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GKeyword } from 'src/sm_client/app/common/dataservice/domain/GKeyword.model';

@Component({
	selector: 'key-word-list',
	templateUrl: './keyWordList.html'
  })
export class KeyWordList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    keyWordListService: KeyWordListService;
    domain: KeyWordDomain;
    dataService: DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<GKeyword> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(keyWordListService: KeyWordListService, dataService: DataService,
        keyWordDomain: KeyWordDomain, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("keyWordList", dataService, uiRouter, keyWordDomain, tipSharedService);

        this.keyWordListService = keyWordListService;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.KEY_WORD_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.KEY_WORD_GRID_GENERIC_NAME;

        this.domain = keyWordDomain;
        this.dataService = dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GKeyword, KeyWordDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.keyWordListService.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
