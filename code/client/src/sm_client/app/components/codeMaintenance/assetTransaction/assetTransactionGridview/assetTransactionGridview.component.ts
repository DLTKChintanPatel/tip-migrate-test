// LINT_TAG A8134E30DB1874ECF43728F23CECEB655F57572EEA27463765F02D76B778B257
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
// MIGRATION: UI-Router removed, using Angular Router
import { ActivatedRoute } from '@angular/router';
import DataSource from 'devextreme/data/data_source';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { frmtDateToDate } from '../../../../utils/dateUtils';
import { showModal, hideModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { AssetTransactionComponent } from '../assetTransaction.component';
import { AssetTransactionDomain } from '../assetTransaction.domain';
import { AssetTransactionService } from '../assetTransaction.service';
import { AssetTransactionGridviewService } from './assetTransactionGridview.service';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
	selector: 'asset-transaction-grid-view',
    templateUrl: './assetTransactionGridview.html',
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent]
})
export class AssetTransactionGridviewComponent extends BaseComponentController implements OnInit, OnDestroy {
    // MIGRATION: StateParams replaced with Angular Router params
    fromState: any;
    assetTransactionGridViewService: AssetTransactionGridviewService;
    assetTransactionservice: AssetTransactionService;
    domain: AssetTransactionDomain;
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<any>;
    queryArg: any;
    routingListGridData: any[];
    angularDataService: AngularDataService;
    assetTransactionComponent: AssetTransactionComponent;
    routingListGridHelper: GridHelper;
    @ViewChild('routingListGridComponent') routingListGridComponent: GridComponent;
   
    constructor(assetTransactionGridviewService: AssetTransactionGridviewService, angularDataService: AngularDataService, assetTransactionDomain: AssetTransactionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, assetTransactionService: AssetTransactionService, assetTransactionComponent: AssetTransactionComponent, private activatedRoute: ActivatedRoute){
        super("assetTransactiongridview", angularDataService, navigationService, assetTransactionDomain,  tipSharedService);
        // MIGRATION: UI-Router StateParams replaced with Angular Router params
        this.fromState = this.activatedRoute.snapshot.queryParams;
        this.assetTransactionGridViewService = assetTransactionGridviewService;
        this.assetTransactionservice = assetTransactionService;
        this.domain = assetTransactionDomain;
        this.angularDataService = angularDataService;
        this.assetTransactionComponent = assetTransactionComponent;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_ASSET_TRANS_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_ASSET_TRANS_GENERIC_NAME;

        this.queryArg = {
            "queryType":    'GT_AT',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadGTAssetTransData,
            "autoLoad":     true,
            "ctx":          this
        };

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            self.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            self.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'SEND_QB_PREP', () => {
            // TODO: Fix hlog usage - $log.info("Broadcast for prep_querybuilder");
            this.domain.dispatchEvent('PREP_QUERYBUILDER', self.queryArg);
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
  
    ngOnInit(): void {
        super.onInit();
    
    }
  
    ngAfterViewInit(): void{
        this.routingListGridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.gridListGenericName, this.routingListGridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfigs(this);
		this.buildAdditionalGridColumns();
    }

    updateGridRow() {
        let dataGrid = this.routingListGridComponent.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex,
                this.domain.currentSelectedRecord);
            });
    }

    getListGridConfigs(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info('filter', e.component);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (keys.length == 0 && objectIsEmpty(self.domain.currentSelectedRecord)) {
                    e.component.selectRowsByIndexes([0]);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    setTimeout(()=> {
                       self.updateGridRow();
                    }, 500)
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = this.routingListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.routingListGridHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;
    }

    loadGTAssetTransData(params?: any, qsource?: any) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if (params && this.userData && this.userData.gtData) {
            params.type = this.userData.gtData.gtype;
            params.skippable = this.userData.gtData.stockRoom;
            //this.assetTransactionGridViewService.queryGtAssetTrans(params).then(data => {
            this.angularDataService.queryGtAssetTrans(params).pipe(map(response => response.body )).subscribe(result => {
                // TODO: Fix hlog usage - $log.info("queryGtAssetTrans result: ", result);
                let data = result;
                if (data.message && data.messageType != "INFO") {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    showModal('#warningAssetTransList');
                } else {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        showModal('#warningAssetTransList');
                    }
                    this.domain.originalGridData = data.records;
                    for (let item of this.domain.originalGridData) {
                        item.outDate = frmtDateToDate(item.outDate);
                        item.inDate = frmtDateToDate(item.inDate);
                        item.dueDate = frmtDateToDate(item.dueDate);
                        item.contractAuthDate = frmtDateToDate(item.contractAuthDate);
                        item.contractDate = frmtDateToDate(item.contractDate);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = {};
                    this.routingListGridData = this.domain.originalGridData;
                    this.domain.currentGridResults = lodash.cloneDeep(this.domain.originalGridData);
                    this.domain.mapSource = new DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });

					this.buildAdditionalGridColumns();
                }
            });
        }
    }

	buildAdditionalGridColumns() {
		if(listNullOrEmpty(this.domain.originalGridData)) {
			return;
		}

        setTimeout(() => {
			let dataGrid = this.routingListGridComponent.getGridInstance();
			let columns = this.getListGridColumns(this.vari[0]);
			GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.originalGridData, columns, []);
		}, 10);
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang["ASSET_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang["ASSET_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang["ASSET_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'inToolType',
                "caption":   lang["IN_ASSET_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'outToolType',
                "caption":   lang["OUT_ASSET_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumStatus',
                "caption":   lang["TRANSACTION_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'outDate',
                "dataType":  'datetime',
                "caption":   lang["DATE_CHECKED_OUT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inDate',
                "dataType":  'datetime',
                "caption":   lang["DATE_CHECKED_IN"]
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang["CUSTODIAN"]
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployee',
                "caption":   lang["IN_EMP"]
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployeeWorkShift',
                "caption":   lang["IN_EMP_WORK_SHIFT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployee',
                "caption":   lang["OUT_EMP"]
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeWorkShift',
                "caption":   lang["OUT_EMP_WORK_SHIFT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeSupervisor',
                "caption":   lang["OUT_EMP_SUPERVISOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang["OUT_STOCK_ROOM"]
            },
            {
                "alignment": 'center',
                "dataField": 'inStockRoom',
                "caption":   lang["IN_STOCK_ROOM"]
            },
            {
                "alignment": 'center',
                "dataField": 'outLocation',
                "caption":   lang["OUT_STOCK_ROOM_LOCATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'inLocation',
                "caption":   lang["IN_STOCK_ROOM_LOCATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang["DATE_OF_EXPECTED_RETURN"]
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang["MANUFACTURER"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'parentToolNum',
                "caption":   lang["PARENT_TOOL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'vNumber',
                "caption":   lang["SUPPLIER"]
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang["SUPPLIER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang["SITE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang["PO_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang["PO_LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang["PO_RELEASE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryLocContact',
                "caption":   lang["IN_PRIMARY_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryLocContact',
                "caption":   lang["IN_SECONDARY_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateLocContact',
                "caption":   lang["IN_ALTERNATE_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryGtLocContact',
                "caption":   lang["IN_PRIMARY_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryGtLocContact',
                "caption":   lang["IN_SECONDARY_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateGtLocContact',
                "caption":   lang["IN_ALTERNATE_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryLocContact',
                "caption":   lang["OUT_PRIMARY_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryLocContact',
                "caption":   lang["OUT_SECONDARY_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateLocContact',
                "caption":   lang["OUT_ALTERNATE_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryGtLocContact',
                "caption":   lang["OUT_PRIMARY_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryGtLocContact',
                "caption":   lang["OUT_SECONDARY_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateGtLocContact',
                "caption":   lang["OUT_ALTERNATE_STOCK_ROOM_LOC_CONTACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang["CUSTOMER_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang["OWNING_CONTRACT"]
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDoc',
                "caption":   lang["AUTHORIZING_DOCUMENT_NO"]
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDate',
                "dataType":  'date',
                "caption":   lang["DATE_OF_AUTHORIZING_DOCUMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'contractDate',
                "dataType":  'date',
                "caption":   lang["DATE_CONTRACT_POSTED"]
            },
            {
                "alignment": 'center',
                "dataField": 'receivingDocument',
                "caption":   lang["RECEIVING_DOCUMENT"]
            }
        ];
        return columns;
    }

    queryData(queryParams: QueryParamsType) {
        this.loadGTAssetTransData(queryParams.params);
    }

    listAssetTransaction( params ) {
        return this.angularDataService.listAssetTransaction(params).pipe(map(response => response.body ));
    }
}

