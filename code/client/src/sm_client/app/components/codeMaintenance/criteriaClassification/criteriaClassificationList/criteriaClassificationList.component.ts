'use strict';
import { CriteriaClassificationCommonController } from '../criteriaClassificationCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CriteriaClassificationListService } from './criteriaClassificationList.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaClassificationDomain } from '../criteriaClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'criteria-classification-list',
	templateUrl: './criteriaClassificationList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class CriteriaClassificationList extends CriteriaClassificationCommonController implements OnInit, OnDestroy {
    criteriaClassificationListService: CriteriaClassificationListService;
    criteriaClassificationGridContainer: string;
    criteriaClassificationListGridGenericName: string;
    criteriaClassificationListGridData: GClassCode[];
    @ViewChild(GridComponent) dataGrid: GridComponent;
    criteriaClassificationGridConfig: TipGridConfig<any>;
    criteriaClassificationGridHelper: GridHelper;
    domain: CriteriaClassificationDomain;
    criteriaClassificationGridDataSource: any;
    firstLoad: boolean;

    constructor(criteriaClassificationListService: CriteriaClassificationListService, angularDataService: AngularDataService, criteriaClassificationdomain: CriteriaClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('criteriaClassificationList', angularDataService, navigationService, criteriaClassificationdomain, tipSharedService, router);
        this.criteriaClassificationListService = criteriaClassificationListService;
        this.criteriaClassificationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CRITERIA_CLASSIFICATION_GRID_CONTAINER;
        this.criteriaClassificationListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CRITERIA_CLASSIFICATION_GRID_GENERIC_NAME;
        this.criteriaClassificationListGridData = [];
        this.domain.createMapSource();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "CRITERIA_CLASSIFICATION_RECORD_CHANGED", () => {
            this.changeSelectedRow();
       });
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.criteriaClassificationGridHelper = new GridHelper(this.angularDataService, this.criteriaClassificationGridContainer, this.criteriaClassificationListGridGenericName, this.dataGrid.getGridInstance());
        this.criteriaClassificationGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.criteriaClassificationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);
    }

    getListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.criteriaClassificationGridContainer);
        gridConfig.columns = self.criteriaClassificationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            this.criteriaClassificationGridDataSource.initializeSelectionOnContentReady(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
                forceSelection: true
            });
            this.criteriaClassificationGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.criteriaClassificationGridDataSource.storeState(e.component, this.domain.setCriterialClassificationGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormView();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        gridConfig.stateStoring = this.criteriaClassificationGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.criteriaClassificationGridHelper.getToolBarConfig(gridConfig.columns)

        return gridConfig;
    }
}

