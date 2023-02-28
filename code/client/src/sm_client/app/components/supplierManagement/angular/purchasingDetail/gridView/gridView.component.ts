import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { PurchasingDetailCommonController } from "../purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "../purchasingDetail.domain";
import { GridViewService } from "./gridView.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { PurchasingDetailService } from "../purchasingDetail.service";
import DataSource from "devextreme/data/data_source";
import lodash from "lodash";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GRouteCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/gRouteCodeResponseDTO.model";
import { PurchasingDetailListResponseDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailListResponseDTO.model";

@Component({
    selector: 'grid-view',
    templateUrl: './gridView.html',
})

export class GridView extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    gridViewService: GridViewService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    purchasingDetailService: PurchasingDetailService;

    fromName: string;
    selectMode : string;
    routeCode: string;
    inspectionRequired: any; //TODO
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

    constructor(gridViewService: GridViewService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService,
                purchasingDetailService: PurchasingDetailService) {
        super("gridView", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        this.gridViewService = gridViewService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        this.purchasingDetailService = purchasingDetailService;

        this.fromName = tipSharedService.rootScope.previousState;
        $log.info("previous state: " + this.fromName);
        this.selectMode = 'single';

        this.routeCode = "";
        this.inspectionRequired = null;
        this.gridContainer = 'gridViewContainer';
        this.purchaseGridGenericName = this.enums.SUPPLIER_PURCHASE_GRID_GENERIC_NAME;
        let self = this;
        this.massUpdateRecords = [];
        this.routeCodeList = this.purchasingDetailService.routeCodeList;
        this.purchasingDetailService.multipleSelection = false;

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_DELETED', () => {
            self.createMapSource();
        });

        $log.info('gvc:poLineList-' + this.purchasingDetailService.poLineList.length);
        if ( !this.purchasingDetailService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.angularpurchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.purchasingDetailService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        }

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
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.purchaseGridGenericName, this.dataGrid.getGridInstance());
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }

        this.subscribeToEventQueueService(this.domain, 'PO_RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });
    }

    createMapSource() {
        this.mapSource = new DataSource({
            "store":    this.purchasingDetailService.poLineList,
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
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.selection.mode = this.selectMode;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            //superOnContentReady(e, true);
            superOnContentReady(e); //TODO


            if (self.purchasingDetailService.poLineList && self.purchasingDetailService.poLineList.length > 0) {
                if (self.purchasingDetailService.firstLoad) {
                    self.purchasingDetailService.firstLoad = false;
                    self.purchasingDetailService.sortedFilteredGpoLineList = self.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (!self.purchasingDetailService.origPoLine || lodash.isEqual(self.purchasingDetailService.origPoLine, {}))) {
                        self.purchasingDetailService.opLineIndex = 0;
                        self.purchasingDetailService.origPoLine = self.purchasingDetailService.sortedFilteredGpoLineList[0];
                        self.selectPOLine(self.purchasingDetailService.origPoLine);
                    } else {
                        self.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => self.purchasingDetailService.origPoLine && row.riPoLineItemPk == self.purchasingDetailService.origPoLine.riPoLineItemPk);
                    }

                    self.changeSelectedRow();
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

                    self.purchasingDetailService.sortedFilteredGpoLineList = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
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
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && self.selectMode == 'single') {
                // this.gridViewService.currentRecordIndex = this.gridViewService.poLineList.indexOf(e.selectedRowsData[0]);
                if (gridDoubleClick(e)) {
                    $log.info("onRowClick gridDoubleClick: ", e);
                    this.updateHeaderSection(e.data);
                    this.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.getPurchaseLineData(e.data);
                    this.uiRouter.stateService.go('app.suppliermanagement.angularpurchasingdetail.poline', {});
                } else {
                    // this.timeout(() => {
                    //     this.getPurchaseLineData(e.data);
                    // }, 350);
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

        // let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.purchasingDetailService.origPoLine = e.selectedRowsData[0];
                self.purchasingDetailService.opLineIndex = self.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => row.riPoLineItemPk == e.selectedRowsData[0].riPoLineItemPk);
            } else {
                self.clearGridSelection();
            }
            //superOnRowScroll(e);
        };

        // gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchaseGridGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => {
        //     getToolBarConfig(e, this, this.gridContainer, this.purchaseGridGenericName, this.gridConfigList, this.vari[0]);
        //     let mr = {
        //         "location": "after",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    self.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": function (evt) {
        //                 self.refreshData();
        //             }
        //         }
        //     };
        //     e.toolbarOptions.items.push(mr);
        // };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        
        return gridConfig;
    }

    refreshData() {
        $log.info('refresh Data');
        if ( !this.purchasingDetailService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.purchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.purchasingDetailService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        } else {
            this.purchasingDetailService.getPurchaseData();
        }
    }

    toggleSelection() {
        let multipleSelectCheckBox = "always";

        if (this.purchasingDetailService.multipleSelection) {
            this.selectMode = 'multiple';
            multipleSelectCheckBox = "always";
        } else {
            this.selectMode = 'single';
            multipleSelectCheckBox = "none";
        }
        
        //$('#gridViewContainer').dxDataGrid('instance').option('selection.mode', this.selectMode);
        this.dataGrid.getGridInstance().option('selection.mode', this.selectMode);
        this.dataGrid.getGridInstance().option('selection.showCheckBoxesMode', multipleSelectCheckBox);
        
    }

    updateHeaderSection(rowData) {
        if(rowData) {
            this.purchasingDetailService.opLineIndex = this.purchasingDetailService.sortedFilteredGpoLineList.findIndex((row) => rowData && row.riPoLineItemPk == rowData.riPoLineItemPk);
            this.purchasingDetailService.purchaseData.poNumber = rowData.poNumber;
            this.purchasingDetailService.purchaseData.releaseNumber = rowData.releaseNumber;
            this.purchasingDetailService.purchaseData.poLine = rowData.poLine;
            //this.gridViewService.purchaseData.shipmentNumber = rowData.shipmentNumber;
            this.purchasingDetailService.purchaseData.businessUnit = rowData.businessUnit;
        }
    }

    // scrollToSelectedListRow(a, beginUpdate) {

    // }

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
                    "newPlanningStatus":       this.planningStatus, //TODO
                    "newInspRequired":         inspectionRequiredString,
                    "loginId":                 this.userData.loginId,
                    "queryBuilderRequest":     queryBuilderParams
                };
                this.purchasingDetailService.processMassUpdate(params).subscribe(data => {
                    dataGrid.refresh();
                });
            }
        }
        //angular.element('#massUpdate').modal('hide');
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

                //angular.element('#massUpdate').modal('show'); TODO
                ($(this.massUpdate.nativeElement) as any).modal('show');
            });
        } else {
            //$("#routeCode").autocomplete({
            //    source: this.routeCodeList
            //})

            //angular.element('#massUpdate').modal('show'); TODO
            ($(this.massUpdate.nativeElement) as any).modal('hide');
        }
    }

    changeSelectedRow(){
        let dataGrid = this.dataGrid.getGridInstance();
        this.purchasingDetailService.origPoLine = this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex];
        dataGrid.selectRows(this.purchasingDetailService.origPoLine, false);
        this.updateHeaderSection(this.purchasingDetailService.origPoLine);

        // this.timeout(()=> {
        //     this.scrollToSelectedListRow(dataGrid, this.purchasingDetailService.opLineIndex);
        // }, 800);

        setTimeout(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.purchasingDetailService.opLineIndex, this.purchasingDetailService.origPoLine);
        }, 800);
    }

    clearGridSelection() {
        this.purchasingDetailService.opLineIndex = -1;
        this.purchasingDetailService.origPoLine = {}; //null TODO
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
        this.selectPOLine(this.purchasingDetailService.origPoLine);
    }
}