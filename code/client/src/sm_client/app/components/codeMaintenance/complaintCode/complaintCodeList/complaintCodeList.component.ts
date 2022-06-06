// LINT_TAG 8DC2ED06BDC7D44DC4796E030BAA71C1E12301ADC00C600E1FC521533CF098DC
'use strict';
import $log from 'hlog';
import { gridDoubleClick } from './../../../grid/grid.controller';
import {ComplaintCodeListService} from "./complaintCodeList.service";
import DataService from "../../../../common/dataservice/dataService";
import {ComplaintCodeDomain} from "../complaintCode.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import DataSource from "devextreme/data/data_source";
import {TipGridColumn, TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {ComplaintCodeCommonController} from "../complaintCodeCommon.controller";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {ComplaintCodeService} from "../complaintCode.service";

@Component({
    selector: 'complaint-code-list',
    templateUrl: './complaintCodeList.html'
})

export class ComplaintCodeList extends ComplaintCodeCommonController implements OnInit, OnDestroy, AfterViewInit {
    complaintCodeListService: ComplaintCodeListService;
    dataService: DataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[]

    gridListConfig: TipGridConfig<any>;
    gridListContainer: string;
    gridListGenericName: string;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    complaintCodeGridHelper: GridHelper;
    complaintCodeGridDataSource: TipGridDataSource<any>;

    constructor(complaintCodeService: ComplaintCodeService, complaintCodeListService: ComplaintCodeListService, dataService: DataService, complaintCodeDomain: ComplaintCodeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any,) {
        super( complaintCodeService, dataService, uiRouter, complaintCodeDomain,rootScope , messageDialogBoxService);
        this.complaintCodeListService = complaintCodeListService;
        this.dataService = dataService;
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.MD_COMPLAINT_CODE_LIST_GENERIC_NAME;
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.MD_COMPLAINT_CODE_LIST_GRID_CONTAINER;


    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.createMapSource();
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.dataGrid = this.dataGrid;
        this.complaintCodeGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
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
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = (this.domain.mapSource.store() as any)._array.slice();
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
        GridHelper.scrollToSelectedListRowStandard(dataGrid);

    }

    getListGridConfigs (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer) //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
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
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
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

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   lang['COMPLAINT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'complaintDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}
