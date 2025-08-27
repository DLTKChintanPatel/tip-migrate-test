// LINT_TAG 8DC2ED06BDC7D44DC4796E030BAA71C1E12301ADC00C600E1FC521533CF098DC
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {ComplaintCodeListService} from "./complaintCodeList.service";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ComplaintCodeDomain} from "../complaintCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipGridColumn, TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent, gridDoubleClick} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {ComplaintCodeCommonController} from "../complaintCodeCommon.controller";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'complaint-code-list',
    templateUrl: './complaintCodeList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})

export class ComplaintCodeList extends ComplaintCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    complaintCodeListService: ComplaintCodeListService;
    angularDataService: AngularDataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    complaintCodeGridHelper: GridHelper;
    complaintCodeGridDataSource: TipGridDataSource<any>;

    constructor(complaintCodeListService: ComplaintCodeListService, angularDataService: AngularDataService, complaintCodeDomain: ComplaintCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService,) {
        super("complaintCodeList", angularDataService, navigationService, complaintCodeDomain, messageDialogBoxService, tipSharedService);
        this.complaintCodeListService = complaintCodeListService;
        this.angularDataService = angularDataService;
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_COMPLAINT_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_COMPLAINT_CODE_LIST_GRID_CONTAINER;

    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.complaintCodeGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.complaintCodeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getOriginalGridDataResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setOriginalGridDataResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        );
        this.activate();
    }
    activate() {
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentRecordIndex, this.domain.currentSelectedRecord);

    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.complaintCodeListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        gridConfig.paging = {
            "enabled": true,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            this.complaintCodeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.complaintCodeGridDataSource.applyFilterAndSortingChanges(e.component, {
               changeRecordSelection: this.updateGridRow.bind(this)
            });
            e.component.endUpdate();
            this.complaintCodeGridDataSource.storeState(e.component, this.domain.setComplaintCodeGridState.bind(this.domain));
            this.setAccess();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.complaintCodeGridHelper.initGridStateStoring(this.domain.getComplaintCodeGridState());
        gridConfig.toolbar = this.complaintCodeGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

}
