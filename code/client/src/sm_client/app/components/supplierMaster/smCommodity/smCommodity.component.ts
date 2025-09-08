import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmCommodityService } from "./smCommodity.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GCommCode } from 'src/sm_client/app/common/dataservice/domain/gCommCode.model';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/srValidStatus.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { SrCommodityStatusSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusSaveRequestDTO.model';
import { SrCommodityStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusRequestDTO.model';
import { SrCommodityStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusResponseDTO.model';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, InitNewRowEvent, RowInsertedEvent, RowInsertingEvent, RowRemovedEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
    selector: 'sm-commodity',
    templateUrl: './smCommodity.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class SmCommodityComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smCommodityGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smCommodityGridConfig: TipGridConfig<SrCommodityStatusResponseDTO>;
    smCommodityGridHelper: GridHelper;
    smCommodityGridData: SrCommodityStatusResponseDTO[];
    originalCommodityGridData: SrCommodityStatusResponseDTO[];
    commodityCodeList: GCommCode[];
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
    
    constructor(public smCommodityService: SmCommodityService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, router: Router) {
        super("smCommodity", domain, tipSharedService, notificationService, supplierMasterService, router);
    }

    protected convertStateToRoute(stateName: string): string {
        // Convert UI-Router state format to Angular Router paths
        // app.suppliermaster.smcommodity -> /app/suppliermaster/smcommodity
        return stateName ? '/' + stateName.replace(/\./g, '/') : '';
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
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        } else if (this.domain.accessMap.tsCommCodeStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmCommodityViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmCommodityViewOnly;
        this.gridCancelDisable = true;
        this.commodityCodeList = [];
        this.supplierStatusCodeList = [];
        this.smCommodityGridData = [];
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        this.loadSMCommodityGrid();
        this.loadSupplierStatusList();
        this.loadCommCodeList();
        this.activate();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.router.navigate([this.convertStateToRoute(this.stateName)], { queryParams: {}, skipLocationChange: false }).then(() => window.location.reload());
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
                    this.router.navigate([this.convertStateToRoute(this.stateName)], { queryParams: {}, skipLocationChange: false }).then(() => window.location.reload());
                }
            }
            this.loadSMCommodityGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
                if (this.domain.rwChange) {
                    this.router.navigate([this.convertStateToRoute(this.stateName)], { queryParams: {}, skipLocationChange: false }).then(() => window.location.reload());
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
                    this.router.navigate([this.convertStateToRoute(this.stateName)], { queryParams: {}, skipLocationChange: false }).then(() => window.location.reload());
                }
            }
            this.loadSMCommodityGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.gridCancelDisable = true;
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            // TODO: Fix hlog usage - $log.info("cancel");
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smCommodityGridHelper = new GridHelper(this.angularDataService, this.smCommodityGridContainer, this.smCommodityGenericName, this.smCommodityGrid.getGridInstance());
        this.loadData().then(() => {
            this.smCommodityGridConfig = this.getListGridConfig();
        });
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

    async loadData(): Promise<void> {
        this.loadSMCommodityGrid();
        await Promise.all([
            this.loadSupplierStatusList(),
            this.loadCommCodeList()
        ]);
    }

    loadSMCommodityGrid(): void {
        let commodityRequestDTO: SrCommodityStatusRequestDTO = {
            "businessUnit":             this.domain.supplierBusinessUnit,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
        };
        
        this.smCommodityService.getCommodityStatusList(commodityRequestDTO).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smCommodityGridData = data.commodityStatusResponseDTO;
                // TODO: Fix hlog usage - $log.info("smCommodityGridData len = " + this.smCommodityGridData.length);
                this.originalCommodityGridData = lodash.cloneDeep(this.smCommodityGridData);
            }
        });
    }

    async loadSupplierStatusList(): Promise<void> {
        let baseSupplierRequestDTO: CodeRequestDTO = {
            "loginId":            this.userData.loginId,
            "statusCodeType":     STATUS_CODE_TYPE.SUPPLIER,
            "businessUnit":       this.userData.businessUnit,
            "appliesToCommodity": 'T',
            "RStatus":            'A'
        };
        const data = await firstValueFrom(this.smCommodityService.getSupplierStatusList(baseSupplierRequestDTO));
         // TODO: Fix hlog usage - $log.info('Received: ', data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.supplierStatusCodeList = data.supplierStatusCodes;
            this.supplierStatusCodeList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
        }
    }

    async loadCommCodeList(): Promise<void> {
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        const data = await firstValueFrom(this.smCommodityService.getCommCodeList(codeRequestDTO));
        // TODO: Fix hlog usage - $log.info('Received: ', data);
        if (data.message) {
            this.router.navigate(['error'], { queryParams: { "data": data.message } });
        } else {
            this.commodityCodeList = data.commCodeList;
            this.commodityCodeList.sort((a, b) => (a.commRefNum > b.commRefNum) ? 1 : -1);
        }
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<SrCommodityStatusResponseDTO> {
        let gridConfig: TipGridConfig<SrCommodityStatusResponseDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smCommodityService.getListGridColumns(this.vari[0], this);
        gridConfig.selection =  { "mode": 'multiple' };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: SrCommodityStatusResponseDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onCellClick = (e: CellClickEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (e.column) {
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onInitNewRow = (e: InitNewRowEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.whoModified = this.userData.loginId;
            e.data.supplierNumber = this.domain.currentSupplierNumber;
            e.data.siteCode = this.domain.currentSiteCode;
        };
        gridConfig.onRowInserting = (e: RowInsertingEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            let defer: any = $.Deferred();
            this.validateNewCommodity(e.data, defer);
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = (e: RowInsertedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            this.domain.dataEdited = true;
            this.saveCommodityStatus(e.data);
        };
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating: ', e);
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
                    for (let commodityCode of this.commodityCodeList) {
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
        gridConfig.onRowUpdated = (e: RowUpdatedEvent<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.domain.dataEdited = true;
            this.saveCommodityStatus(e.data);
        };
        gridConfig.stateStoring = this.smCommodityGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smCommodityGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    checkDupCommCode = (options) => {
        // TODO: Fix hlog usage - $log.info("checkDupCommCode: " + options.value);
        if (!options.value) {
            return true;
        }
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
            this.warningMessage = this.getVariMessage('ENTER_COMM_CODE');
        }
        if (!rowData.supplierStatus) {
            this.warningMessage = this.getVariMessage('ENTER_SUPPLIER_STATUS');
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            defer.resolve();
        }
    }

    clickAdd(): void {
        // TODO: Fix hlog usage - $log.info('clickAdd');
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
                        // TODO: Fix hlog usage - $log.info('clickDelete row', row);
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
            // TODO: Fix hlog usage - $log.info('Received: ', data);
        });
    }

    clickCancel(): void {
        let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
        dataGrid.cancelEditData();
        this.smCommodityGridData = lodash.cloneDeep(this.originalCommodityGridData);
        this.gridCancelDisable = true;
    }

    saveCommodityStatus(rowData: SrCommodityStatusResponseDTO): void {
        // TODO: Fix hlog usage - $log.info("saveCommodityStatus->rowData:" + rowData);
        let dataGrid: dxDataGrid = this.smCommodityGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (rowData) {
                rowData.siteCode = this.suppliermasterSelectedRow.siteCode;
                let request: SrCommodityStatusSaveRequestDTO = {
                    "srCommodityStatusPk":      rowData.srCommodityStatusPk,
                    "supplierNumber":           this.suppliermasterSelectedRow.supplier,
                    "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                    "businessUnit":             this.userData.businessUnit,
                    "commRefNum":               rowData.commRefNum,
                    "supplierStatus":           rowData.supplierStatus,
                    "dateModified":             rowData.dateModified,
                    "whoModified":              rowData.whoModified,
                    "isSmUpdating":             'T',
                    "isSmCreating":             'F'
                };
                return this.smCommodityService.saveCommodityStatus(request).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index: number = this.smCommodityGridData.indexOf(rowData);
                        this.smCommodityGridData[index] = data.smRecord;
                        this.originalCommodityGridData = lodash.cloneDeep(this.smCommodityGridData);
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
