import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmCommodityService } from "./smCommodity.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/srValidStatus.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { SrCommodityStatusSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusSaveRequestDTO.model';
import { SrCommodityStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusRequestDTO.model';
import { ValidationCallbackData } from 'devextreme/ui/validation_rules';
import { SrCommodityStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusResponseDTO.model';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, InitNewRowEvent, RowClickEvent, RowInsertedEvent, RowInsertingEvent, RowRemovedEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';

@Component({
    selector: 'sm-commodity',
    templateUrl: './smCommodity.html'
})
export class SmCommodityComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smCommodityGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGridConfig: TipGridConfig<SrCommodityStatusResponseDTO>;
    smCommodityGridHelper: GridHelper;
    smCommodityGridData: SrCommodityStatusResponseDTO[];
    originalCommodityGridData: SrCommodityStatusResponseDTO[];
    currentIndex: number;
    comodityCodeList: GCommCode[];
    supplierStatusCodeList: SrValidStatus[];
    suppliermasterSelectedRow: any;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmCommodityViewOnly: boolean;
    gridCancelDisable: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild('smCommodityGrid') smCommodityGrid: GridComponent;
    
    constructor(public smCommodityService: SmCommodityService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smCommodity", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smCommodityGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_COMMODITY_GRID_CONTAINER;
        this.smCommodityGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_COMMODITY_GENERIC_NAME;
        if (!this.domain.accessMap.tsCommCodeStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsCommCodeStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmCommodityViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmCommodityViewOnly;
        this.gridCancelDisable = true;
        this.comodityCodeList = [];
        this.supplierStatusCodeList = [];
        this.smCommodityGridData = [];
        this.currentIndex = 0;
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.checkPrerequisites();
        this.loadSMCommodityGrid();
        this.loadSupplierStatusList();
        this.loadCommCodeList();
        this.activate();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmCommodityViewOnly = !this.userCanEdit;
                if (this.isSmCommodityViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMCommodityGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmCommodityViewOnly = !this.userCanEdit;
                if (this.isSmCommodityViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMCommodityGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE',() => {
            this.gridCancelDisable = true;
            // this.saveCommodityStatus();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL',() => {
            this.gridCancelDisable = true;
            $log.info("cancel");
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smCommodityGridHelper = new GridHelper(this.dataService, this.smCommodityGridContainer, this.smCommodityGenericName, this.smCommodityGrid.getGridInstance());
        this.smCommodityGridConfig = this.getListGridConfig();
    }

    activate(): void {
        super.activate();
        this.applyMenuItemAccess();
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType: string = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmCommodityViewOnly = true;
        this.gridCanEdit = false;
    }

    checkPrerequisites(): void {
        if (lodash.isObject(this.domain.currentSiteCode)) {
            this.uiRouter.stateService.go('error', { "data": "SITE_CODE not set" });
            // angular.element('#warnMess').modal('show');
        }
        if (lodash.isObject(this.domain.currentSupplierNumber)) {
            this.uiRouter.stateService.go('error', { "data": "SUPPLIER not set" });
            // angular.element('#warnMess').modal('show');
        }
    }

    loadSMCommodityGrid(): void {
        let commodityRequestDTO: SrCommodityStatusRequestDTO = {
            "businessUnit":             this.domain.supplierBusinessUnit,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
        };
        
        this.smCommodityService.getCommodityStatusList(commodityRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smCommodityGridData = data.commodityStatusResponseDTO;
                $log.info("smCommodityGridData len = " + this.smCommodityGridData.length);
                this.originalCommodityGridData = lodash.cloneDeep(this.smCommodityGridData);
            }
        });
    }

    loadSupplierStatusList(): void {
        let baseSupplierRequestDTO: CodeRequestDTO = {
            "loginId":            this.userData.loginId,
            "statusCodeType":     STATUS_CODE_TYPE.SUPPLIER,
            "businessUnit":       this.userData.businessUnit,
            "appliesToCommodity": 'T',
            "rStatus":            'A'
        };
        this.smCommodityService.getSupplierStatusList(baseSupplierRequestDTO).subscribe(data => {
                $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.supplierStatusCodeList = data.supplierStatusCodes;
                this.supplierStatusCodeList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            }
        });
    }

    loadCommCodeList(): void {
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.smCommodityService.getCommCodeList(codeRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.comodityCodeList = data.commCodeList;
                this.comodityCodeList.sort((a, b) => (a.commRefNum > b.commRefNum) ? 1 : -1);
            }
        });
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<SrCommodityStatusResponseDTO> {
        let gridConfig: TipGridConfig<SrCommodityStatusResponseDTO> = GridComponent.getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig.columns = this.smCommodityService.getListGridColumns(this.vari[0], this);
        gridConfig.selection =  { "mode": 'multiple' };
        gridConfig.editing =  { "mode": 'cell' };
        gridConfig.editing = {
            "mode":        'cell',
            "allowAdding": this.isGridEditable.bind(this)
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: SrCommodityStatusResponseDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.currentIndex = this.smCommodityGridData.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = (e: RowClickEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onCellClick = (e: CellClickEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onCellClick', e);
            if (e.column && (e.column.dataField == "commRefNum" || e.column.dataField == "supplierStatus")) {
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowUpdating: ', e);
            e.cancel = true;
            if (e.newData && e.newData.commRefNum) {
                let isPartNumExist: boolean = false;
                for (let row of this.smCommodityGridData) {
                    if (row.commRefNum == e.newData.commRefNum) {
                        e.component.cancelEditData();
                        this.showMessageBox('COMMODITY_CODE_ALREADY_EXIST', MESSAGE_DIALOG_BOX.OK);
                        isPartNumExist = true;
                        break;
                    }
                }
                if (!isPartNumExist) {
                    for (let commodityCode of this.comodityCodeList) {
                        if (commodityCode.commRefNum == e.newData.commRefNum) {
                            e.key.commDesc = commodityCode.commDesc;
                            e.cancel = false;
                            break;
                        }
                    }
                }
            } else {
                e.cancel = false;
            }
        };
        gridConfig.onRowInserting = (e: RowInsertingEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowInserting', e);
            let defer: any = $.Deferred();
            this.validateNewCommodity(e.data, defer);
            e.cancel = defer.promise();
        };
        gridConfig.onRowRemoved = (e: RowRemovedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowRemoved', e);
            e.component.saveEditData();
            this.saveCommodityStatus(e.data);
        };
        gridConfig.onInitNewRow = (e: InitNewRowEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("businessUnit", "allowEditing", false);
            e.data.whoModified = this.userData.loginId;
            e.component.columnOption("whoModified", "allowEditing", false);
            e.component.columnOption("dateModified", "allowEditing", false);

            // this.newRow = e.data;
            // this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            // this.newRow.siteCode = this.domain.currentSiteCode;
            // this.newRow.isSmCreating = 'T';
            // this.newRow.isSmUpdating = 'F';
            // this.newRow.srCommodityStatusPk = null;
            // this.newRow.dateModified = this.newRow.dateModified ? dateToFrmtDateDetailedWithoutAmPm(this.newRow.dateModified, true) : null;
        };
        gridConfig.onRowInserted = (e: RowInsertedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowInserted', e);
            this.saveCommodityStatus(e.data);
        };
        gridConfig.onRowUpdated = (e: RowUpdatedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            $log.info('onRowUpdated', e);
            this.saveCommodityStatus(e.data);
        };
        gridConfig.stateStoring = this.smCommodityGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smCommodityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    checkDupCommCode(options: ValidationCallbackData): boolean {
        $log.info("checkDupCommCode: " + options.value);
        if (!options.value) {
            return true;
        }
        // options.validator._validationGroup.key.srCommodityStatusPk ???
        let hasVal: boolean = this.smCommodityGridData.some((element) => {
            return element.commRefNum == options.value && element.srCommodityStatusPk != options.validator._validationGroup.key.srCommodityStatusPk;
        });
        if (hasVal) {
            options.rule.message = this.getVariMessage('DUPLICATE_COMM_CODE');
            return false;
        } else {
            return true;
        }
    }

    validateNewCommodity(rowData: SrCommodityStatusResponseDTO, defer: any) {
        this.warningMessage = '';
        if (!rowData.commRefNum) {
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
        }
        if (!rowData.supplierStatus) {
            this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            // If row data is valid we need to insert the record in first position of the grid. grid doesn't have any inbuild function to do that. In order to do that we need to cancel row insert if all data are valid and Insert the new row manually at 1st position and save it in database.
            defer.reject();
            let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
            dataGrid.cancelEditData();
            this.smCommodityGridData.unshift(rowData);
            this.saveCommodityStatus(rowData);
        }
    }

    clickAdd(): void {
        $log.info('clickAdd');
        let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
        dataGrid.addRow();
        this.domain.dataEdited = true;
        this.gridCancelDisable = false;
    }

    clickDelete(): void {
        let rowKeys: SrCommodityStatusResponseDTO[] = this.smCommodityGrid.getGridInstance().getSelectedRowKeys();
        if (rowKeys.length > 0) {
            this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    rowKeys.forEach(row => {
                        $log.info('clickDelete row', row);
                        let index: number = this.smCommodityGridData.indexOf(row);
                        this.smCommodityGridData.splice(index, 1);
                        let orignalIndex: number = this.originalCommodityGridData.indexOf(row);
                        this.originalCommodityGridData.splice(orignalIndex, 1);
                        this.deleteGridRows(row);
                    });
                }
            });
        }
    }

    deleteGridRows(rowToDelete: SrCommodityStatusResponseDTO): void {
        let commodityDeleteRequestDTO: SrCommodityStatusSaveRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "commRefNum":     rowToDelete.commRefNum,
            "siteCode":       rowToDelete.siteCode,
            "supplierNumber": rowToDelete.supplierNumber
        };
        this.smCommodityService.deleteCommodityStatus(commodityDeleteRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            // if (data.message) {
            //     this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            // }
            $log.info('row deleted');
        });
    }

    clickCancel(): void {
        let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
        dataGrid.cancelEditData();
        this.smCommodityGridData = lodash.cloneDeep(this.originalCommodityGridData);
        this.gridCancelDisable = true;
    }

    saveCommodityStatus(rowData: SrCommodityStatusResponseDTO): void {
        $log.info("saveCommodityStatus->rowData:" + rowData);
        let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (rowData) {
                // rowData.VNumber = this.suppliermasterSelectedRow.supplier;
                rowData.siteCode = this.suppliermasterSelectedRow.siteCode;
                let request: SrCommodityStatusSaveRequestDTO = {
                    "srCommodityStatusPk":      rowData.srCommodityStatusPk,
                    "supplierNumber":           this.suppliermasterSelectedRow.supplier,
                    "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                    "businessUnit":             this.userData.businessUnit,
                    // "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                    "commRefNum":               rowData.commRefNum,
                    "supplierStatus":           rowData.supplierStatus,
                    "dateModified":             rowData.dateModified ? dateToFrmtDateDetailedWithoutAmPm(rowData.dateModified) : null,
                    "whoModified":              rowData.whoModified,
                    "isSmUpdating":             'T',
                    "isSmCreating":             'F'
                };
                return this.smCommodityService.saveCommodityStatus(request).subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        // if (data.messageType == 'INFO') {
                        //     this.smCommodityGridData = data.smRecord;
                        //     this.originalCommodityGridData = this.smCommodityGridData;
                        //     this.domain.dataEdited = false;
                        // }
                    } else {
                        this.smCommodityGridData[this.currentIndex] = data.smRecord;
                        this.originalCommodityGridData = this.smCommodityGridData;
                        this.domain.dataEdited = false;
                    }
                });
            }
        });
    }

    drilldownRevisedBy(drilldownValue: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }

    disableDeleteButton(): boolean {
        return !(this.smCommodityGridData && this.smCommodityGridData.length > 0);
    }
}
