import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmStatusUpdateService } from "./smStatusUpdate.svc";
import $log from 'hlog';
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { getGridInstance, GridComponent, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSaveEditData } from "../../tipBasicComponents/grid/grid.component";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { TipPivotGridConfig } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { TipPivotGridHelper } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridComponent } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { STATUS_CODE_TYPE } from "../../common/enums-angular";
import { SrValidStatus } from "src/sm_client/app/common/dataservice/domain/srValidStatus.model";
import { SupplierStatusUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusUpdateRequestDTO.model";
import { SupplierStatusDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusDTO.model";

@Component({
    templateUrl: './smStatusUpdate.html',
    selector: 'sm-status-update'
})
export class SmStatusUpdateComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smSupStatusGridContainer: string;
    smSupStatusGridGenericName: string;
    smSupStatusGridConfig: TipGridConfig<any>;
    smSupStatusGridHelper: GridHelper;
    @ViewChild('smSupStatusGrid') smSupStatusGrid: GridComponent;
    statusCodes: SrValidStatus [];
    smSupplierStatusGridData : SupplierStatusDTO [];
    userCanEdit: boolean;
    isSmStatusUpdateViewOnly: boolean;
    gridCanEdit: boolean;
    suppliermasterSelectedRow: any;
    selectedRowIndex: any;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    navToAddressTab: any;
    performClickOk: any;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public supplierMasterService: SupplierMasterService, public smStatusUpdateService: SmStatusUpdateService) {
		super('smStatusUpdate', domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngAfterViewInit(): void {
        this.smSupStatusGridHelper = new GridHelper(this.tipSharedService.dataService, this.smSupStatusGridContainer, this.smSupStatusGridGenericName, this.smSupStatusGrid.getGridInstance());
        if (this.vari) {
            this.smSupStatusGridConfig = this.getListGridConfig();
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.dataService.returnLanguage();
                this.smSupStatusGridConfig = this.getListGridConfig();
            });
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        
    }

    ngOnDestroy(): void {

    }

    ngOnInit(): void {
        super.onInit();
        this.smSupStatusGridContainer = this.enums.SUPPLIER_STATUS_GRID_CONTAINER;
        this.smSupStatusGridGenericName = this.enums.SUPPLIER_STATUS_GRID_GENERIC_NAME;
        this.statusCodes = [];
        this.smSupplierStatusGridData = [];
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }

        let self = this;
        let promise;

        if ( this.uiRouter.globals.params.amsn ) {
            // get main record
            let supCond = { "columnValue": 2, "operationValue": "1", "criteriaValue": [ this.uiRouter.globals.params.supplier ] };
            let siteCond = { "columnValue": 18, "operationValue": "31", "criteriaValue": [ this.uiRouter.globals.params.siteCode ] };
            let crit = null;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                crit = { "relation": "AND", "conditions": [ supCond, siteCond ] };
            } else {
                crit = { "relation": "AND", "conditions": [ supCond ] };
            }
            let params: any = {};
            params.queryType = "SM";
            params.conditions = JSON.stringify(crit);
            this.userCanEdit = this.userCanEdit && !this.uiRouter.globals.params.readOnly;
            this.domain.fromSn = this.uiRouter.globals.params.amsn;
            this.domain.doneReturn = this.uiRouter.globals.params.returnDest;

            promise = firstValueFrom( this.supplierMasterService.getSupplierListData(params) ).then( result => {
                $log.info("from stateParams result: ", result);
                let data = result;
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        self.goDone();
                    });
                } else {
                    if (data.supplierListResponseDTO && data.supplierListResponseDTO.length > 0) {
                        self.domain.setSupplierList(data.supplierListResponseDTO);
                        self.domain.setCurrentSupplier(self.domain.supplierList[0]);
                        self.domain.setSupplierSelected(true);
                    } else {
                        self.messageDialogBoxService.show("SUPPLIER_NOT_FOUND", self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            self.goDone();
                        });
                    }
                }
            });
        } else {
            promise = new Promise(function(resolve, reject) {
                resolve("");
            });
        }

        promise.then( () => {
            this.isSmStatusUpdateViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
            this.gridCanEdit = !this.isSmStatusUpdateViewOnly;
            this.loadStatusCodeList();

            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.suppliermasterSelectedRow) {
                this.loadSupplierStatus();
            }
            this.applyMenuItemAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            self.suppliermasterSelectedRow = self.domain.getCurrentSupplier();
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmStatusUpdateViewOnly = !self.userCanEdit;
                if ( self.isSmStatusUpdateViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.uiRouter.stateService.go(this.uiRouter.globals.current.name, {}, { "reload": this.uiRouter.globals.current.name });
                }
            }
            if (self.suppliermasterSelectedRow) {
                self.loadSupplierStatus();
            }
            self.applyMenuItemAccess();
        });
        this.subscribeToEventQueueService(this.domain, "SR_RECORD_SAVE", () => {
            self.saveSupplierStatus();
        });

        this.subscribeToEventQueueService(this.domain, "SR_RECORD_CANCEL", () => {
            $log.info("cancel");
            self.cancelEditData();
        });
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.smSupStatusGridContainer, true);
        gridConfig.columns = this.smStatusUpdateService.getSupplierStatusGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            "mode": 'cell'
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierStatus') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.statusCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'supplierStatus',
                        "displayExpr": 'supplierStatus'
                    };
                }
            });
        };
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == "dataRow") {
                e.editorOptions.disabled = !e.row.isNewRow;
            }
            if (e.dataField == "supplierStatus") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    self.onStatusCodeChange(args.value);
                };
            }
        };
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.smSupStatusGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridGetSelectedRowsDataAll(this.smSupStatusGridContainer);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            gridSaveEditData(this.smSupStatusGridContainer);
            this.saveSupplierStatus(true);
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.loginid = this.userData.loginId;
            e.data.businessUnit = this.userData.businessUnit;
            e.data.siteCode = this.suppliermasterSelectedRow.siteCode;
            e.data.CDatetime = dateToFrmtDate(new Date());
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewStatus(e.data, defer);
            e.cancel = defer.promise();
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.saveSupplierStatus(e.data);
        };
        gridConfig.stateStoring = this.smSupStatusGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smSupStatusGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0]));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
       
        return gridConfig;
    }

    loadSupplierStatus() {
        let request: BaseSupplierRequestDTO = {
            "loginId":                     this.userData.loginId,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
            "businessUnit":                this.domain.supplierBusinessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        this.supplierMasterService.getSupplierStatus(request)
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.smSupplierStatusGridData = data.supplierStatusList;
                }
            });
    }

    loadStatusCodeList() {
        let params: CodeRequestDTO = {
            "loginId":           this.userData.loginId,
            "businessUnit":      this.userData.businessUnit,
            "statusCodeType":    STATUS_CODE_TYPE.SUPPLIER,
            "appliesToSupplier": 'T',
            "rStatus":           'A'
        };
        this.supplierMasterService.getSupplierStatusList(params)
            .subscribe(data => {
                $log.info('Received: ', data);
                this.statusCodes = data.supplierStatusCodes;
                this.statusCodes.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            });
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    saveSupplierStatus(rowData?: any) {
        $log.info("rowData: " + rowData);
        let self = this;
        let dataGrid = getGridInstance(self.smSupStatusGridContainer);
        dataGrid.saveEditData().then( () => {
            if (rowData) {
                rowData.VNumber = self.suppliermasterSelectedRow.supplier;
                rowData.siteCode = self.suppliermasterSelectedRow.siteCode;
                let request: SupplierStatusUpdateRequestDTO = {
                    "loginId":                     self.userData.loginId,
                    "businessUnit":                self.userData.businessUnit,
                    "masterBusinessUnit":          self.userData.masterBusinessUnit,
                    "supplierNumber":              self.suppliermasterSelectedRow.supplier,
                    "siteCode":                    self.suppliermasterSelectedRow.siteCode,
                    "manageSupplierBySiteCode":    self.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                    "defaultBusinessUnitSiteCode": self.userData.businessUnitObj.defaultSiteCode,
                    "supplierStatus":              rowData
                };
                return self.smStatusUpdateService.saveSupplierStatus(request, true)
                    .subscribe(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                self.warningMessage = message;
                            } else {
                                self.warningMessage = self.vari[0][message];
                            }
                            this.showWarningMessage(self.warningMessage);
                            if (data.messageType == 'INFO') {
                                self.smSupplierStatusGridData = data.supplierStatusList;
                                self.domain.dataEdited = false;
                            }
                        } else {
                            self.domain.dataEdited = false;
                        }
                    });
            }
        });
    }

    clickAdd(): void {
        $log.info('clickAdd');
        this.gridAddRow(this.smSupStatusGridContainer);
        this.domain.dataEdited = true;
    }

    gridAddRow ( containerName: string ): void {
        $log.info( 'gridAddRow' );
        getGridInstance( containerName ).addRow();
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smSupStatusGridContainer);
        return rows[0];
    }

    onStatusCodeChange(val): void {
        var dataGrid = getGridInstance(this.smSupStatusGridContainer);
        let self = this;
        for (var i = 0; i < self.statusCodes.length; i++) {
            var statusCodeDetails = self.statusCodes[i];
            if (statusCodeDetails.supplierStatus !== val) {
                continue;
            }
            dataGrid.cellValue(0, "supplierStatus", statusCodeDetails.supplierStatus);
            dataGrid.cellValue(0, "newStatus", statusCodeDetails.statusCode);
            dataGrid.cellValue(0, "statusDescription", statusCodeDetails.statusDesc);
            break;
        }
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ||
            this.userData.menuAccessMap.SRtsStatusUpdates7.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.isSmStatusUpdateViewOnly = true;
        this.gridCanEdit = false;
    }

    validateNewStatus(rowData, defer) {
        this.warningMessage = '';
        if (!rowData.supplierStatus) {
            this.warningMessage = this.vari[0].SUPPLIER_STATUS_BLANK_WARN;
        }
        if (!rowData.creason) {
            this.warningMessage = this.vari[0].REASON_STATUS_CHANGED_BLANK_WARN;
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            // defer.resolve();
            // If row data is valid we need to insert the record in first position of the grid. grid doesn't have any inbuild function to do that. In order to do that we need to cancel row insert if all data are valid and Insert the new row manually at 1st position and save it in database.
            defer.reject();
            let dataGrid = getGridInstance(this.smSupStatusGridContainer);
            dataGrid.cancelEditData();
            this.smSupplierStatusGridData.unshift(rowData);
            this.saveSupplierStatus(rowData);
        }
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.smSupStatusGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                //TODO:! Implement this.viewInfoDrilldown(data.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    cancelEditData(): void {
        let dataGrid = getGridInstance(this.smSupStatusGridContainer);
        dataGrid.cancelEditData();
    }

}