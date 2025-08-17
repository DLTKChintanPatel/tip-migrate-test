'use strict';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { DmCategory } from '../../../../common/dataservice/domain/DmCategory.model';
import BaseComponentController from '../../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from '../../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { DmCategoryDomain, DmCategoryDomainEventTypes } from '../dmCategory.domain';
import { DmCategoryListService } from './dmCategoryList.service';

@Component({
	selector: 'dm-category-list',
	templateUrl: './dmCategoryList.html',
    standalone: false
})
export class DmCategoryList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dmCategoryListService: DmCategoryListService;
    domain: DmCategoryDomain;
    angularDataService: AngularDataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<DmCategory> = {};
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(dmCategoryListService: DmCategoryListService, angularDataService: AngularDataService,
        dmCategoryDomain: DmCategoryDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("dmCategoryList", angularDataService, uiRouter, dmCategoryDomain, tipSharedService);

        this.dmCategoryListService = dmCategoryListService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_CATEGORY_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_CATEGORY_GRID_GENERIC_NAME;
        this.domain = dmCategoryDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<DmCategory, DmCategoryDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.dmCategoryListService.getListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
