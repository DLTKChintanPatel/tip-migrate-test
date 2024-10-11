'use strict';
import $log from 'hlog';
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersDmViewerListService} from "./globalProductParametersDmViewerList.service";
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';

@Component({
    selector: 'GPP-dm-viewer-list',
    templateUrl: './globalProductParametersDmViewerList.html'
})
export class GlobalProductParametersDmViewerListComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: GlobalProductParametersDomain;
    globalProductParametersDmViewerListService: GlobalProductParametersDmViewerListService;
    dmViewerGridContainer: string;
	dmViewerGridGridGenericName: string;
    dmViewerGridConfig: TipGridConfig<any>;
	@ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(globalProductParametersDmViewerListService: GlobalProductParametersDmViewerListService,
                globalProductParametersDomain: GlobalProductParametersDomain, tipSharedService: TipSharedService) {
        super("globalProductParametersDmViewerList", globalProductParametersDomain, tipSharedService);

        this.globalProductParametersDmViewerListService = globalProductParametersDmViewerListService;
        this.domain = globalProductParametersDomain;

        this.dmViewerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GLOBAL_PRODUCT_PARAMETERS_DM_VIEWER_GRID_CONTAINER;
        this.dmViewerGridGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GLOBAL_PRODUCT_PARAMETERS_DM_VIEWER_GRID_GENERIC_NAME;       
        this.dmViewerGridConfig = this.getListGridConfigs();
    }

    ngOnInit(): void {
		super.onInit();
        this.subscribeToEventQueueService(this.domain, "RESET_COMMENT_ATTACHMENT", () => {
            this.setDmViewerGridLayout();
        });
	}
    
	ngAfterViewInit(): void {
        this.setDmViewerGridLayout();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    setDmViewerGridLayout() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.dmViewerGridConfigString) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.state(JSON.parse(this.domain.currentSelectedRecord.dmViewerGridConfigString));
        }
    }

    saveGridState() {
        let dataGrid = this.dataGrid.getGridInstance();
        this.domain.recordIsEdited();
        dataGrid.refresh();
        setTimeout(() => {
            this.domain.currentSelectedRecord.dmViewerGridConfigString = JSON.stringify(dataGrid.state());
        }, 100);
        
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmViewerGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.globalProductParametersDmViewerListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.allowColumnReordering = !this.domain.isViewOnly();
        gridConfig.columnChooser = {
            "enabled":        !this.domain.isViewOnly(),
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        };

        gridConfig.onOptionChanged = (e) => {
            if (e.name === "columns") {
                if (e.previousValue != null) {
                    this.saveGridState();
                }
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };

        return gridConfig;
    }
}
