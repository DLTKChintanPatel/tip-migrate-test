import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { GridViewService } from "./gridView.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { PurchasingDetailService } from "../purchasingDetail.service";
import DataSource from "devextreme/data/data_source";
import * as lodash from 'lodash';
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GRouteCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/gRouteCodeResponseDTO.model";
import { PurchasingDetailListResponseDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailListResponseDTO.model";
import { LazyLoadedChildHelper } from "../../../../sharedTools/LazyLoadedChildHelper";
import { RouteCodeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";

@Component({
    selector: 'grid-view',
    templateUrl: './gridView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class GridView extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    gridViewService: GridViewService;
    angularDataService: AngularDataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;
    fromName: string;
    selectMode : 'single' | 'multiple' | 'none';
    routeCode: string;
    inspectionRequired: any;
    gridContainer: string;
    purchaseGridGenericName: string;
    massUpdateRecords: any[];
    gridConfig: TipGridConfig<PurchasingDetailListResponseDTO>;
    routeCodeList: GRouteCodeResponseDTO[];
    mapSource: any;
    filter: any;
    sortOptions: any;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('massUpdate', { static: false }) massUpdate: ElementRef;
    planningStatus: string;
    massUpdateDisabled: boolean;

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    constructor(gridViewService: GridViewService, angularDataService: AngularDataService, purchasingDetailDomain: PurchasingDetailDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, purchasingDetailService: PurchasingDetailService, private router: Router) {
        super("gridView", angularDataService, navigationService, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.gridViewService = gridViewService;
        this.angularDataService = angularDataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.purchasingDetailService = purchasingDetailService;
        this.fromName = tipSharedService.stateInfoService.getPreviousState();
        // TODO: Fix hlog usage - $log.info("previous state: " + this.fromName);
        this.selectMode = 'single';
        this.routeCode = "";
        this.inspectionRequired = null;
        this.gridContainer = 'gridViewContainer';
        this.purchaseGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_PURCHASE_GRID_GENERIC_NAME;
        let self = this;
        this.massUpdateRecords = [];
        this.routeCodeList = this.purchasingDetailService.routeCodeList;
        this.purchasingDetailService.multipleSelection = false;
        this.massUpdateDisabled = true;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'RECORD_DELETED', () => {
            self.createMapSource();
        });
        console.log('gvc:poLineList-' + this.purchasingDetailService.poLineList.length);
        
        this.createMapSource();
        this.purchasingDetailService.firstLoad = true;
        this.purchasingDetailService.shipFirst = false;
        this.purchasingDetailService.shipPrev = false;
        this.purchasingDetailService.shipNext = false;
        this.purchasingDetailService.shipLast = false;
    }

    ngOnInit(): void {
        super.onInit();
        console.log('test: ',this.purchasingDetailService.canDelete, this.purchasingDetailService.canSave, this.purchasingDetailService.userCanEdit);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.purchaseGridGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.angularDataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.purchasingDetailService.poLineList.slice(),
            "paginate": false
        });
    }

    listGridConfig(vari) {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig['columns'] = this.gridViewService.getGridViewGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.selection.mode = this.selectMode;
        gridConfig.selection.showCheckBoxesMode = "none";
        gridConfig.selection.allowSelectAll = false;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.purchasingDetailService.poLineList && self.purchasingDetailService.poLineList.length > 0) {
                if (self.purchasingDetailService.firstLoad) {
                    self.purchasingDetailService.firstLoad = false;
                    self.purchasingDetailService.sortedFilteredGpoLineList = self.mapSource.store() ? (self.mapSource.store() as any)._array : [];
                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (!self.purchasingDetailService.origPoLine || lodash.isEqual(self.purchasingDetailService.origPoLine, {}))) { 
                        self.purchasingDetailService.opLineIndex = 0;
                        self.purchasingDetailService.origPoLine = self.purchasingDetailService.sortedFilteredGpoLineList[0];
                        e.component.selectRowsByIndexes([0]);
                        self.selectPOLine(self.purchasingDetailService.origPoLine);
                    } else {
                        self.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => self.purchasingDetailService.origPoLine && row.riPoLineItemPk == self.purchasingDetailService.origPoLine.riPoLineItemPk);
                        self.changeSelectedRow();
                    }
                }
                self.purchasingDetailService.anyPurchaseOrders = true;
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.purchasingDetailService.sortedFilteredGpoLineList = self.mapSource.store() ? (self.mapSource.store() as any)._array : [];
                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            self.purchasingDetailService.sortedFilteredGpoLineList = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            } else {
                self.purchasingDetailService.anyPurchaseOrders = false;
            }
            e.component.endUpdate();
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && self.selectMode == 'single') {
                // this.gridViewService.currentRecordIndex = this.gridViewService.poLineList.indexOf(e.selectedRowsData[0]);
                if (gridDoubleClick(e)) {
                    // TODO: Fix hlog usage - $log.info("onRowClick gridDoubleClick: ", e);
                    this.purchasingDetailService.updateHeaderSection(e.data);
                    this.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.getPurchaseLineData(e.data);
                    this.router.navigate([this.navigationService.getRouteForState('app.suppliermanagement.purchasingdetail.poline')]));
                } else {
                    setTimeout(() => {
                        this.getPurchaseLineData(e.data);
                    }, 350);
                    this.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            if (e.selectedRowsData.length > 0) {
                this.massUpdateDisabled = e.selectedRowsData.length > 1 ? false : true;
                self.purchasingDetailService.origPoLine = e.selectedRowsData[0];
                self.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => row.riPoLineItemPk == e.selectedRowsData[0].riPoLineItemPk);
            } else {
                this.massUpdateDisabled = true;
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    refreshData() {
        // TODO: Fix hlog usage - $log.info('refresh Data');
        if ( !this.purchasingDetailService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.purchasingdetail") ) {
            // TODO: Fix hlog usage - $log.info("suppliers: " + this.angularDataService.getUser().getUserData().suppliers.length);
            this.purchasingDetailService.getDefaultPurchaseData(this.angularDataService.getUser().getUserData());
        } else {
            this.purchasingDetailService.getPurchaseData();
        }
    }

    toggleSelection() {
        let multipleSelectCheckBox = "always";
        if (this.purchasingDetailService.multipleSelection) {
            this.selectMode = 'multiple';
            multipleSelectCheckBox = "always";
            this.dataGrid.getGridInstance().option('selection.allowSelectAll', 'true');
        } else {
            this.selectMode = 'single';
            multipleSelectCheckBox = "none";
            this.dataGrid.getGridInstance().option('selection.allowSelectAll', 'false');
        }
        this.dataGrid.getGridInstance().option('selection.mode', this.selectMode);
        this.dataGrid.getGridInstance().option('selection.showCheckBoxesMode', multipleSelectCheckBox); 
        this.dataGrid.getGridInstance().refresh();
    }

    updatePOLines() {
        this.massUpdateRecords = [];
        if (!(this.inspectionRequired == null && this.routeCode == "")) {
            var dataGrid = this.dataGrid.getGridInstance();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    var massUpdateRecord =
                    {
                        "poNumber":         keys[dataIndex].poNumber,
                        "poLine":           keys[dataIndex].poLine,
                        "releaseNumber":    keys[dataIndex].releaseNumber,
                        "businessUnit":     keys[dataIndex].businessUnit,
                        "routeCode":        keys[dataIndex].routeCode,
                        "inspRequired":     keys[dataIndex].inspRequired,
                        "poLineStatus":     keys[dataIndex].poLineStatus,
                        "hostOrganization": keys[dataIndex].hostOrganization,
                        "revision":         keys[dataIndex].revision
                    };
                    this.massUpdateRecords.push(massUpdateRecord);
                }

                var inspectionRequiredString = "";
                if (!(this.inspectionRequired == null)) {
                    if (this.inspectionRequired) {
                        inspectionRequiredString = "T";
                    } else if (!this.inspectionRequired) {
                        inspectionRequiredString = "F";
                    }
                }
                var queryBuilderParams = this.purchasingDetailService.mapToQueryFields();
                var params =
                {
                    "purchasingDetailRecords": this.massUpdateRecords,
                    "businessUnit":            this.userData.businessUnit,
                    "masterBusinessUnit":      this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "newRouteCode":            this.routeCode,
                    "newPlanningStatus":       this.planningStatus, 
                    "newInspRequired":         inspectionRequiredString,
                    "loginId":                 this.userData.loginId,
                    "queryBuilderRequest":     queryBuilderParams
                };
                this.purchasingDetailService.processMassUpdate(params).subscribe(data => {
                    dataGrid.refresh();
                });
            }
        }
        ($(this.massUpdate.nativeElement) as any).modal('hide');
    }
    
    massUpdatePopup() {
        this.routeCode = "";
        this.inspectionRequired = null;
        if (this.routeCodeList.length == 0) {
            var params =
            {
                "businessUnit": this.userData.businessUnit
            };
            this.purchasingDetailService.getRouteCodeList(params).subscribe(data => {
                this.routeCodeList = this.purchasingDetailService.routeCodeList;
                //TODO: add auto complete text box.  The autocomplete results do not display very well in the modal window.
                //$("#routeCode").autocomplete({
                //    source: this.routeCodeList
                //})
                ($(this.massUpdate.nativeElement) as any).modal('show');
            });
        } else {
            //$("#routeCode").autocomplete({
            //    source: this.routeCodeList
            //})
            ($(this.massUpdate.nativeElement) as any).modal('show');
        }
    }

    changeSelectedRow(){
        let dataGrid = this.dataGrid.getGridInstance();
        this.purchasingDetailService.origPoLine = this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex];
        if (this.purchasingDetailService.origPoLine) {
            this.purchasingDetailService.updateHeaderSection(this.purchasingDetailService.origPoLine);
            setTimeout(() => {
                dataGrid.selectRows([this.purchasingDetailService.origPoLine],false);
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.purchasingDetailService.opLineIndex, this.purchasingDetailService.origPoLine);
            }, 200);
        }
    }

    clearGridSelection() {
        this.purchasingDetailService.opLineIndex = -1;
        this.purchasingDetailService.origPoLine = {};
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.purchasingDetailService.opLineIndex = this.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => this.purchasingDetailService.origPoLine && row.riPoLineItemPk == this.purchasingDetailService.origPoLine.riPoLineItemPk);
        if (this.purchasingDetailService.opLineIndex == -1) {
            if (this.purchasingDetailService.sortedFilteredGpoLineList.length > 0) {
                this.purchasingDetailService.opLineIndex = 0;
                this.purchasingDetailService.origPoLine = this.purchasingDetailService.sortedFilteredGpoLineList[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    } 
    
    findRouteCode(){
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    routeCodeFindFormGridClickOK(selectedRow){
        if (selectedRow && selectedRow.length > 0){
            this.routeCode =  selectedRow[0].routeCode;
        }  
    }
}// Missing CommonModule export
