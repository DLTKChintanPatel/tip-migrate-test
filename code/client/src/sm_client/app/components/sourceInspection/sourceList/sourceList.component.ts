import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SourceInspectionDomain } from "../sourceInspection.domain";
import { SourceInspectionService } from "../sourceInspection.service";
import { SourceInspectionCommonController } from "../sourceInspectionCommon.controller";
import { SourceListService } from "./sourceList.service";
 // TODO: Fix hlog import - import $log from "hlog";
import {  GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipPivotGridComponent } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import * as lodash from 'lodash';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PoNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipPivotGridHelper } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridConfig } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { QueryBuilderConfig, QueryParamsType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { RiRecordListDTO } from "src/sm_client/app/common/dataservice/dto/riRecordListDTO.model";
import { SiIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationResponseDTO.model";
import { RiPwadmin } from "src/sm_client/app/common/dataservice/domain/riPwadmin.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
    selector: 'source-list',
	templateUrl: './sourceList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipPivotGridComponent,
        QueryBuilderComponent,
        GridComponent
    ]
})
export class SourceListComponent extends SourceInspectionCommonController implements OnInit, AfterViewInit, OnDestroy {
    sourceListGridContainer: string;
    internalUser: boolean;
    currentPageNumber: number;
    samePage: boolean;
    queryButton: boolean;
    fromState: string;
    pivotGridConfig: TipPivotGridConfig;
    sourceListGenericName: string;
    mapSource: DataSource<any, any>;
    siListGridData: RiRecordListDTO[];
    sourceListGridConfig: TipGridConfig<RiRecordListDTO>;
    sourceListgridCanEdit: boolean;
    gridCanEdit: boolean;
    poNumber: string;
    poLineNumber: string;
    siPoPartNumber: string;
    supplier: string;
    siteCode: string;
    results: any;
    siUserAuth: any;
    queryArg: QueryBuilderConfig;
    siResultData: SiIdentificationResponseDTO;
    siRowData: RiRecordListDTO;
    riPwadmin:  RiPwadmin;
    firstLoad: boolean;
    sourceListGridHelper: GridHelper;
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;

    @ViewChild(GridComponent) sourceListGridComponent: GridComponent; 
    @ViewChild('pivotGrid') pivotGridComponent: TipPivotGridComponent;

    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    pivotGridContainer: string;
    pivotGridGenericName: string;
    ncRowData: any;
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindForm.componentSetter(element);
    }

    constructor(public sourceListService: SourceListService, domain: SourceInspectionDomain, tipSharedService: TipSharedService, sourceInspectionService: SourceInspectionService, private router: Router)  {
        super("sourceList", sourceInspectionService, domain, tipSharedService);
    }
    ngOnInit(): void {
          super.onInit();
          this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP',  () => {
            // TODO: Fix hlog usage - $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent("PREP_QUERYBUILDER", this.queryArg);
        });

        this.subscribeToEventQueueService(this.domain, 'SI_RECORD_CHANGED',  () => {
            this.changeSelectedRow();
        });
    }
    ngAfterViewInit(): void {
       this.sourceListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.sourceListGridContainer, 
        this.sourceListGenericName, this.sourceListGridComponent.getGridInstance());
        this.sourceListGridConfig = this.listGridConfig();

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.buildAdditionalGridColumns();
        this.pivotGridConfig = this.setPivotGridConfig();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
        this.firstLoad = true;
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.sourceListGridContainer = 'sourceListGridContainer';
        this.pivotGridContainer = 'siListPivot';
        this.pivotGridGenericName = 'siListPivotGeneric';
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.currentPageNumber = 0;
        this.samePage = true;
        this.queryButton = false;
        this.sourceListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SOURCE_INSPECTION_LIST_GENERIC_NAME;
        this.mapSource = new DataSource({
            "store":    this.siListGridData,
            "paginate": false
        });
       
        this.sourceListgridCanEdit = this.gridCanEdit;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.supplier = null;
        this.siteCode = null;
        this.results = null;
        this.siListGridData = [];
        if (this.domain.getSIAuth()) {
            this.siUserAuth = this.domain.getSIAuth();
        }

        this.queryArg = {
            "queryType":    'SI',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     true,
        };

        // this.loadSIListGrid();
        super.activate();
    }

    querySIList($event: QueryParamsType) {
        this.loadSIListGrid($event.params, $event.querySource)
    }

    setPivotGridConfig() {
        let columns = this.sourceListService.getListGridColumns(this.vari[0]);
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.siListGridData, columns);

        return pivotGridConfig;
    }

    listGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sourceListService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize":  10,
           
        };

        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            GridHelper.scrollToSelectedListRowAndPage(this.sourceListGridComponent.getGridInstance(), this.domain.currentSiRecordIndex, this.domain.selectedListRow)
        };
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let defer = this.getSiIdentification(e.data, true);
                defer.then(data => {
                    // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.currentSiRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                        this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSiRecordIndex];
                        this.domain.setDomainData(data);
                        this.siResultData = data;
                        this.changeSelectedRow();
                        this.domain.setResultData(this.siResultData);
                        this.setHeaderInfo(this.siResultData.riRecord)
                        this.navigateBasedOnStatus(e.data,);
                    }
                });
            }
        };
        gridConfig.onRowRemoving = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = this.sourceListGridComponent.getGridInstance();
            let filter = dataGrid.getCombinedFilter();
            // TODO: Fix hlog usage - $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null) || lodash.isEqual(lastSelectedRow,{})) {
                e.component.selectRowsByIndexes([0]);
                this.siRowData = e.component.getSelectedRowsData()[0];
                this.domain.setSelectedListRow(this.ncRowData);
                if (this.siRowData) {
                    let defer = this.getSiIdentification(this.siRowData, false);
                    defer.then(data => {
                        // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
                        if (!data.message || data.messageType === 'INFO') {
                            this.domain.setDomainData(data);
                            this.siResultData = data;
                            this.domain.setResultData(this.siResultData);
                            super.setHeaderInfo(this.siResultData.riRecord);
                        }
                    });
                }
            } else if (lastSelectedRow) {
                let idx = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes([idx]);
                this.domain.enablePurchaseDetail = lastSelectedRow.inspStatus === "W" ? false : true;  //W-waiting
                this.setHeaderInfo(lastSelectedRow);
                if(this.firstLoad) {
                    this.firstLoad = false;
                    GridHelper.scrollToSelectedListRowAndPage(this.sourceListGridComponent.getGridInstance(), this.domain.currentSiRecordIndex, this.domain.selectedListRow)
                }
            }

            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);

            this.domain.setCurrentGridResults((this.mapSource.store() as any)._array);

            let this_ = this;
            if (filter || sortOptions) {
                this_.mapSource.load()
                    .then((items) => {
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                        this_.domain.setCurrentGridResults(items);
                        if (this.samePage) {
                            this_.domain.currentSiRecordIndex = 0;
                            // this_.setRecord((this.domain.getCurrentGridResults()[this_.domain.currentSiRecordIndex]));
                            this_.changeSelectedRow();
                        }
                    });
            }
        };

        gridConfig.stateStoring = this.sourceListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.sourceListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }

    buildAdditionalGridColumns(this) {
        let dataGrid = this.sourceListGridComponent.getGridInstance();

        let addon;
        if (this.siListGridData && this.siListGridData[0] && this.siListGridData[0].additionalFields) {
            addon = this.siListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }

        let columns = this.sourceListService.getListGridColumns(this.vari[0]);
        let state = dataGrid.state();

        dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = this.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        dataGrid.endUpdate();
        return columns;
    }

    clearSourceIpList() {
        this.domain.qfQuery = {};
    }

    loadSIListGrid(params?: any, qsource?: any) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if (params) {
            params.businessUnit = this.userData.businessUnit;
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        } else {
            return;
        }
        this.domain.currentSiRecordIndex = 0;
        this.domain.lastQuery = params;

        this.sourceListService.querySIList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
     
                } else {
                    this.siListGridData = data.siRecords;
                    this.riPwadmin = data.riPwadmin;
                    this.domain.setSIAuth(this.riPwadmin);
                    this.domain.setSiConfig(data.riSetup);
                    if (this.siListGridData) {
                        this.domain.setSIList(this.siListGridData);
                    }
                    this.siUserAuth = this.domain.getSIAuth();
                    this.mapSource = new DataSource({
                        "store":    this.siListGridData,
                        "paginate": false
                    });
                    this.firstLoad = true;
                    // TODO: Fix hlog usage - $log.info('RESULTS: ', this.siListGridData, this.riPwadmin);
                }
            });
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadSIListGrid(this.domain.lastQuery);
        }
    }

    //**Get all the data to Initiate SI and store into domain for use in another tabs*/
    getSiIdentification(rowData, lockRecord): Promise<any> {
        if (rowData) {
            return firstValueFrom(this.sourceListService.getSiIdentificationData(rowData, lockRecord));
        }
    }

    setQueryParms(data) {
        return lodash.merge({}, this.getUser().getUserData(), data);
    }

    navigateBasedOnStatus(rowData) {
        var status = rowData.inspStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                // TODO: Fix hlog usage - $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }

    navigateToIdentificationTab(rowData) {
        var params = { "auditDTO": rowData, "fromState": this.fromState };
        // TODO: Fix hlog usage - $log.info('navigateToAuditIdentification', params);
        super.setHeaderInfo(rowData);
        this.navigateToIdentification(params);
    }

    navigateToIdentification(params) {
        this.router.navigate([this.navigationService.getRouteForState('app.sourceinspection.sourceidentification')]), { queryParams: params });
    }

    // PO Number tab

    insertPoNumber() {
        this.poNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    poNumberFindFormGridClickOK(selectedRow) {
        
        this.poNumber = selectedRow[0].poNumber;
    }

    changeSelectedRow() {
        let dataGrid = this.sourceListGridComponent.getGridInstance();
        dataGrid.selectRows(this.domain.selectedListRow, false);
        if (this.currentPageNumber != this.domain.currentSiRecordIndex / 10) {
            this.samePage = false;
        } else {
            this.samePage = true;
        }
        dataGrid.pageIndex(Math.floor(this.domain.currentSiRecordIndex / 10));
        this.currentPageNumber = Math.floor(this.domain.currentSiRecordIndex / 10);
    }

}// Missing CommonModule export
