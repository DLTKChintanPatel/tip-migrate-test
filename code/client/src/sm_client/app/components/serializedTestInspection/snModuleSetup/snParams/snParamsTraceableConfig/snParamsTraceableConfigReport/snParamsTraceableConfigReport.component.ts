'use strict';
import { OnInit, OnDestroy, AfterViewInit, Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SnParamsTraceableConfigReportService } from './snParamsTraceableConfigReport.service';
import { SnParamsDomain } from '../../snParams.domain';
import { SnParamsService } from '../../snParams.service';
import { SnParamsCommonController } from "../../snParamsCommon.controller";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
	selector: 'sn-params-traceable-config-report',
    templateUrl: './snParamsTraceableConfigReport.html',
    standalone: true,
    imports: [CommonModule,
        FormsModule,
        GridComponent]
})
export class SnParamsTraceableConfigReport extends SnParamsCommonController implements OnInit, OnDestroy, AfterViewInit {
	snTraceTemplateContainer: string;
	snTraceTemplateGridGenericName: string;
    snTraceTemplateConfig: TipGridConfig<any>;
	@ViewChild(GridComponent) dataGrid: GridComponent;
	firstLoad: boolean;

    constructor(public domain: SnParamsDomain, public snParamsService: SnParamsService, public tipSharedService: TipSharedService, 
        private snParamsTraceableConfigReportService: SnParamsTraceableConfigReportService, router: Router) {
		super("snParamsTraceableConfigReport", domain, tipSharedService, snParamsService, router); 
		this.snTraceTemplateContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_TRACEABLE_REPORT_GRID_CONTAINER;
        this.snTraceTemplateGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_PARAMS_TRACEABLE_REPORT_GRID_GENERIC_NAME;       
        this.snTraceTemplateConfig = this.getListGridConfigs();
    }

	ngOnInit(): void {
		super.onInit();
        this.firstLoad = true;

		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.setGridLayout();
        });
	}
    
	ngAfterViewInit(): void {
        this.setGridLayout();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    setGridLayout() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.traceReportConfigString) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.state(JSON.parse(this.domain.selectedListRow.traceReportConfigString));
        }
    }

    saveGridState() {
        let dataGrid = this.dataGrid.getGridInstance();
        this.dataChanged();
        dataGrid.refresh();
        this.domain.selectedListRow.traceReportConfigString = JSON.stringify(dataGrid.state());
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.snTraceTemplateContainer); //Load default config from Grid Component
        gridConfig.columns = this.snParamsTraceableConfigReportService.getIndentureGridColumns(this.vari[0]);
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
        gridConfig.allowColumnReordering = this.domain.setScreenAccess();
        gridConfig.columnChooser = {
            "enabled":        this.domain.setScreenAccess(),
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        };

        gridConfig.onOptionChanged = (e) => {
            if (e.name === "columns") {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    return;
                }
                if (e.previousValue != null) {
                    this.saveGridState();
                }
            }
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };

        return gridConfig;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=",  transitionInfo.goingToState );
                if (this.domain.selectedListRow) {
                    if(!this.allowStateChange(transitionInfo.goingToState)) {
                        doLogout = false;
                        let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}// Missing CommonModule export
