import $log from 'hlog';
import lodash from "lodash";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmPartStatusService } from "./smPartStatus.service";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from '../../common/enums-angular';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, InitNewRowEvent, RowClickEvent, RowInsertedEvent, RowInsertingEvent, RowRemovingEvent, RowUpdatedEvent, RowUpdatingEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GVendorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { PartStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusRequestDTO.model';
import { PartStatusMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusMassUpdateRequestDTO.model';
import { PartStatusSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusSaveRequestDTO.model';
import { ValidatePartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GBusinessUnit } from 'src/sm_client/app/common/dataservice/domain/gBusinessUnit.model';
import { SrSetup } from 'src/sm_client/app/common/dataservice/domain/srSetup.model';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/srValidStatus.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GVendorResultDTO } from 'src/sm_client/app/common/dataservice/dto/gVendorResultDTO.model';
import { PartStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusResponseDTO.model';
import { PartStatusSaveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusSaveResponseDTO.model';

@Component({
    selector: 'sm-part-status',
    templateUrl: './smPartStatus.html'
})
export class SmPartStatusComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    smPartStatusGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    smPartStatusGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    smPartStatusGridConfig: TipGridConfig<PartStatusResponseDTO>;
    smPartStatusGridHelper: GridHelper;
    smPartStatusGridData: PartStatusResponseDTO[];
    originalGridData: PartStatusResponseDTO[];
    srSetup: SrSetup;
    massUpdateRecords: PartStatusSaveRequestDTO[];
    buRecord: GBusinessUnit;
    hostOrganizationList: any[];
    supplierStatusList: SrValidStatus[];
    multiStatus: string;
    stateName: string;
    gridCanEdit: boolean;
    userCanEdit: boolean;
    isSmPartStatusViewOnly: boolean;
    multipleSelection: boolean;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild('smPartStatusGrid') smPartStatusGrid: GridComponent;

    constructor(public smPartStatusService: SmPartStatusService, domain: SupplierMasterDomainNew,
        tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService) {
        super("smPartStatus", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smPartStatusGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_GRID_CONTAINER;
        this.smPartStatusGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_GENERIC_NAME;
        this.srSetup = {};
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("tsPartStatus7: " + this.domain.accessMap.tsPartStatus7);

        this.isSmPartStatusViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmPartStatusViewOnly;
        // this.newRow = {};
        this.applyMenuItemAccess();
        this.loadSupplierStatusList();
        this.loadHostOrganizationList();
        this.loadSMPartStatusGrid();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmPartStatusViewOnly = !this.userCanEdit;
                if (this.isSmPartStatusViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMPartStatusGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            //this variable is a workaround to access scope variable in events
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rstatus != 'A') {
                this.domain.setSupplierReadOnly(true);
                this.setScreenViewOnly();
            } else {
                this.domain.setSupplierReadOnly(false);
                this.isSmPartStatusViewOnly = !this.userCanEdit;
                if (this.isSmPartStatusViewOnly) {
                    this.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if (this.domain.rwChange) {
                    this.uiRouter.stateService.go(this.stateName, {}, { "reload": this.stateName });
                }
            }
            this.loadSMPartStatusGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE',() => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL',() => {
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smPartStatusGridHelper = new GridHelper(this.dataService, this.smPartStatusGridContainer, this.smPartStatusGenericName, this.smPartStatusGrid.getGridInstance());
        this.loadGVendor().then(() => {
            this.smPartStatusGridConfig = this.getListGridConfig();
        });
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmPartStatusViewOnly = true;
        this.gridCanEdit = false;
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<PartStatusResponseDTO> {
        let gridConfig: TipGridConfig<PartStatusResponseDTO> = GridComponent.getGridDefaultConfig();    //Load default config from Grid Component
        gridConfig.columns = this.smPartStatusService.getListGridColumns(this.vari[0], this);
        gridConfig.selection = { "mode": 'single' };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: PartStatusResponseDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e: RowClickEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onCellClick = (e: CellClickEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onCellClick', e);
            if (e.column.dataField == "partNumber" || e.column.dataField == "supplierStatus" || e.column.dataField == "hostOrganization" || e.column.dataField == "effectiveFrom" || e.column.dataField == "effectiveTo") {
                let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
                e.component.selectRows([e.key], false);
            }
        };
        gridConfig.onRowRemoving = (e: RowRemovingEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowRemoving', e);
            let partStatusDeleteRequestDTO: PartStatusSaveRequestDTO = {
                "businessUnit":     this.userData.businessUnit,
                "siteCode":         e.data.siteCode,
                "supplierNumber":   e.data.supplierNumber,
                "supplierStatus":   e.data.supplierStatus,
                "effectiveFrom":    e.data.effectiveFrom,
                "effectiveTo":      e.data.effectiveTo,
                "partNumber":       e.data.partNumber,
                "hostOrganization": e.data.hostOrganization
            };
            this.smPartStatusService.deletePartStatus(partStatusDeleteRequestDTO).subscribe(data => {
                $log.info('Received: ', data);
                // if (data.message) {
                //     this.uiRouter.stateService.go('error', { "data": data.message });
                // }
                $log.info('row deleted');
            });
        };
        gridConfig.onInitNewRow = (e: InitNewRowEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onInitNewRow', e);
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.whoModified = this.userData.loginId;
            // e.data.dateModified = new Date();
            e.component.columnOption("partNumber", "allowEditing", true);
            if (this.hostOrganizationList.length == 1) {
                e.data.hostOrganization = this.hostOrganizationList[0].name;
                e.component.columnOption("hostOrganization", "allowEditing", false);
            }

            // this.newRow = e.data;
            // this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            // this.newRow.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            // this.newRow.isSmCreating = 'T';
            // this.newRow.isSmUpdating = 'F';
            // this.newRow.srPartNumberStatusPk = 0;

            // this.newRow.dateModified = this.newRow.dateModified ? dateToFrmtDate(this.newRow.dateModified) : null;
            // this.newRow.effectiveTo = this.newRow.effectiveTo ? dateToFrmtDate(this.newRow.effectiveTo) : null;
            // this.newRow.effectiveFrom = this.newRow.effectiveFrom ? dateToFrmtDate(this.newRow.effectiveFrom) : null;
        };
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if ((e.oldData.partNumber != e.newData.partNumber) && e.newData.partNumber) {
                let params: ValidatePartNumberRequestDTO = {
                    "partNumber":   e.newData.partNumber,
                    "businessUnit": this.domain.currentSupplier.businessUnit,
                };

                this.smPartStatusService.validatePartNumber(params).subscribe(data =>{
                    if (data.message == "INVALID_PART_NUM") {
                        e.component.cancelEditData();
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message) {
                        e.component.cancelEditData();
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        e.cancel = false;
                        e.key.partNumber = e.newData.partNumber;
                        e.key.partDesc = data.gItemMaster.partDesc;
                        if (this.buRecord.hostOrganizationAslEnabled == 'F') {
                            e.key.hostOrganization = data.gItemMaster.hostOrganization;
                        }
                    }
                });
            } else {
                e.cancel = false;
            }
        };

        gridConfig.onRowUpdated = (e: RowUpdatedEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowUpdated', e);
            this.domain.dataEdited = true;
            // this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            // this.newRow.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            // this.newRow.supplierStatus = e.key.supplierStatus;
            // this.newRow.businessUnit = e.key.businessUnit;
            // this.newRow.partNumber = e.key.partNumber;
            // this.newRow.whoModified = e.key.whoModified;
            // this.newRow.hostOrganization = e.key.hostOrganization;
            // this.newRow.dateModified = e.key.dateModified ? dateToFrmtDate(e.key.dateModified) : null;
            // this.newRow.effectiveTo = e.key.effectiveTo ? dateToFrmtDate(e.key.effectiveTo) : null;
            // this.newRow.effectiveFrom = e.key.effectiveFrom ? dateToFrmtDate(e.key.effectiveFrom) : null;
            // this.newRow.isSmUpdating = 'T';
            // this.newRow.isSmCreating = 'F';
            // this.newRow.srPartNumberStatusPk = e.key.srPartNumberStatusPk;
        };

        gridConfig.onRowInserting = (e: RowInsertingEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowInserting', e);
            let defer: any = $.Deferred();
            this.validateNewRow(e, defer);
            e.cancel = defer.promise();
        };

        gridConfig.onRowInserted = (e: RowInsertedEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("partNumber", "allowEditing", false);
        };

        gridConfig.stateStoring = this.smPartStatusGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.smPartStatusGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateNewRow(e: RowInsertingEvent<PartStatusResponseDTO, PartStatusResponseDTO>, defer: any): void {
        this.warningMessage = '';
        if (e.data.partNumber) {
            let params: ValidatePartNumberRequestDTO = {
                "partNumber":   e.data.partNumber,
                "businessUnit": this.domain.currentSupplier.businessUnit,
            };
            this.smPartStatusService.validatePartNumber(params).subscribe(data =>{
                if (data.message == "INVALID_PART_NUM") {
                    e.component.cancelEditData();
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    defer.reject();
                } else if (data.message) {
                    e.component.cancelEditData();
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    defer.reject();
                } else {
                    // this.newRow.partNumber = e.data.partNumber;
                    // this.newRow.hostOrganization = e.data.hostOrganization;
                    // this.newRow.supplierStatus = e.data.supplierStatus;
                    e.cancel = false;
                    defer.resolve();
                }
            });
        } else {
            this.showMessageBox('PART_CERTIFICATION_BLANK_WARN', MESSAGE_DIALOG_BOX.OK);
            e.component.cancelEditData();
            defer.reject();
        }
    }

    async loadGVendor(): Promise<GVendorResultDTO> {
        let gVendorRequestDto: GVendorRequestDTO = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        const data = await firstValueFrom(this.smPartStatusService.getGVendor(gVendorRequestDto));
        $log.info("loadGVendor received: " + data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.srSetup = data.srSetup;
        }
        return this.srSetup;
    }

    loadSupplierStatusList(): void {
        this.supplierStatusList = [];
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "statusCodeType": STATUS_CODE_TYPE.PART,
            "appliesToPart":  'T',
            "rStatus":        'A'
        };
        this.smPartStatusService.getSupplierStatusList(codeRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.supplierStatusList = data.supplierStatusCodes;
                this.supplierStatusList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            }
        });
    }

    loadHostOrganizationList(): void {
        this.hostOrganizationList = [];
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.smPartStatusService.getHostOrganizationList(codeRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.buRecord = data.buRecord;
                if (this.buRecord.hostOrganizationAslDefault) {
                    this.hostOrganizationList.push({ "name": this.buRecord.hostOrganizationAslDefault });
                }
                if (this.buRecord.hostOrganizationAslEnabled == 'T' && this.buRecord.hostOrganizationAslList) {
                    let secondary: string[] = this.buRecord.hostOrganizationAslList.split(";");
                    let new_arr: any[] = [];
                    for (let name of secondary) {
                        let isExistInHostOrganizationList: any[] = this.hostOrganizationList.filter(obj => obj.name === name);
                        if (isExistInHostOrganizationList.length == 0) {
                            new_arr.push({ "name": name });
                        }
                    }
                    this.hostOrganizationList = this.hostOrganizationList.concat(new_arr);
                }
                this.hostOrganizationList.sort((a, b) => (a.name > b.name) ? 1 : -1);
            }
        });
    }

    loadSMPartStatusGrid(): void {
        let partStatusRequestDTO: PartStatusRequestDTO = {
            "srCategory":               this.domain.currentSupplier.srCategory,
            "businessUnit":             this.domain.currentSupplier.businessUnit,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        
        this.smPartStatusService.getPartStatusList(partStatusRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.navToAddressTab();
                    }
                });
            } else {
                this.smPartStatusGridData = data.partStatusResponseDTO;
                this.originalGridData = lodash.cloneDeep(this.smPartStatusGridData);
            }
        });
    }

    saveData(): void {
        this.smPartStatusGrid.getGridInstance().saveEditData();
        this.massUpdateRecords = [];
        for (let row of this.smPartStatusGridData) {
            if (!this.originalGridData.some(orig => {
                return lodash.isEqual(orig, row);
            })) {
                if (!this.validateRequiredFields(row)) {
                    return;
                }
                let massUpdateRecord: PartStatusSaveRequestDTO = {
                    "supplierNumber":       this.domain.currentSupplierNumber,
                    "siteCode":             this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                    "supplierStatus":       row.supplierStatus,
                    "businessUnit":         row.businessUnit,
                    "partNumber":           row.partNumber,
                    "whoModified":          "",
                    "hostOrganization":     row.hostOrganization,
                    "dateModified":         null,
                    "effectiveTo":          row.effectiveTo ? dateToFrmtDate(row.effectiveTo) : null,
                    "effectiveFrom":        row.effectiveFrom ? dateToFrmtDate(row.effectiveFrom) : null,
                    "isSmUpdating":         row.srPartNumberStatusPk == 0 ? 'F' : 'T',
                    "isSmCreating":         row.srPartNumberStatusPk == 0 ? 'T' : 'F',
                    "srPartNumberStatusPk": (row.srPartNumberStatusPk && row.srPartNumberStatusPk != 0) ? row.srPartNumberStatusPk : 0,
                    "usesSubTierSuppliers": row.usesSubTierSuppliers
                };
                this.massUpdateRecords.push(massUpdateRecord);
            }
        }

        if (this.massUpdateRecords.length > 0) {
            let params: PartStatusMassUpdateRequestDTO = {
                "partStatusRecords":         this.massUpdateRecords,
                "businessUnit":              this.userData.businessUnit,
                "masterBusinessUnit":        this.userData.masterBusinessUnit,
                "activateOutboundPoRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                "loginId":                   this.userData.loginId
            };
            this.smPartStatusService.processPartStatusMassUpdate(params).subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = this.buildFailureMsg(data.partStatusSaveResponseDTOList);
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.dataEdited = false;
                }
                this.loadSMPartStatusGrid();
            });
        }
    }

    clickDelete(): void {
        let rowKeys: PartStatusResponseDTO[] = this.smPartStatusGrid.getGridInstance().getSelectedRowKeys();
        if (rowKeys.length > 0) {
            this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    rowKeys.forEach(row => {
                        $log.info('clickDelete row', row);
                        let index: number = this.smPartStatusGridData.indexOf(row);
                        this.smPartStatusGridData.splice(index, 1);
                        this.deleteRow(row);
                    });
                }
            });
        }
    }

    deleteRow(row: PartStatusResponseDTO): void {
        let partStatusDeleteRequestDTO: PartStatusSaveRequestDTO = {
            "businessUnit":     this.userData.businessUnit,
            "siteCode":         row.siteCode,
            "supplierNumber":   row.supplierNumber,
            "supplierStatus":   row.supplierStatus,
            "effectiveFrom":    row.effectiveFrom,
            "effectiveTo":      row.effectiveTo,
            "partNumber":       row.partNumber,
            "hostOrganization": row.hostOrganization
        };
        this.smPartStatusService.deletePartStatus(partStatusDeleteRequestDTO).subscribe(data => {
            $log.info('Received: ', data);
            // if (data.message) {
            //     this.uiRouter.stateService.go('error', { "data": data.message });
            // }
            $log.info('row deleted');
        });
    }

    validateRequiredFields(smRecord: PartStatusResponseDTO): boolean {
        if (smRecord.partNumber === undefined) {
            this.showMessageBox('PART_CERTIFICATION_BLANK_WARN', MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (smRecord.supplierStatus === undefined) {
            this.showMessageBox('SUPPLIER_STATUS_BLANK_WARN', MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        if (this.buRecord && this.buRecord.hostOrganizationAslEnabled == 'T' && !smRecord.hostOrganization) {
            this.showMessageBox('HOST_ORGANIZATION_BLANK_WARN', MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    buildFailureMsg(list: PartStatusSaveResponseDTO[]): string {
        let textList: string = "";
        for (let item of list) {
            if (!item.isSuccess) {
                textList = textList ? textList + ', ' + item.smRecord.partNumber : item.smRecord.partNumber;
            }
        }
        let message: string = this.getVariMessage('SAVE_FAILED_FOR').replace("%1%", textList);
        return message;
    }

    massUpdatePopup(): void {
        ////
        let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
        let keys: PartStatusResponseDTO[]= dataGrid.getSelectedRowKeys();
        if (keys.length > 1) {
            showModal('#massUpdate');
        } else {
            this.showMessageBox('MULTIPLE_REQUIRED', MESSAGE_DIALOG_BOX.OK);
        }
    }

    massUpdate(): void {
        //// TODO update rows values
        this.massUpdateRecords = [];
        if (this.multiStatus) {
            let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
            let keys: PartStatusResponseDTO[]= dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (let key of keys) {
                    $log.info("supplierStatus: " + key.supplierStatus);
                    key.supplierStatus = this.multiStatus;
                }
            }
            //// save records
            this.processMassUpdate();
            this.multipleSelection = false;
            this.toggleSelection();
        }
    }

    processMassUpdate(): void {
        this.massUpdateRecords = [];
        let keys: PartStatusResponseDTO[]= this.smPartStatusGrid.getGridInstance().getSelectedRowKeys();
        if (keys.length > 0) {
            for (let key of keys) {
                let massUpdateRecord: PartStatusSaveRequestDTO = {
                    "supplierNumber":       key.supplierNumber,
                    "siteCode":             key.siteCode,
                    "supplierStatus":       key.supplierStatus,
                    "businessUnit":         key.businessUnit,
                    "partNumber":           key.partNumber,
                    "whoModified":          "",
                    "hostOrganization":     key.hostOrganization,
                    "dateModified":         null,
                    "effectiveTo":          key.effectiveTo ? dateToFrmtDate(key.effectiveTo) : null,
                    "effectiveFrom":        key.effectiveFrom ? dateToFrmtDate(key.effectiveFrom) : null,
                    "isSmUpdating":         'T',
                    "isSmCreating":         'F',
                    "srPartNumberStatusPk": key.srPartNumberStatusPk && key.srPartNumberStatusPk != 0 ? key.srPartNumberStatusPk : 0
                };
                this.massUpdateRecords.push(massUpdateRecord);
            }

            let params: PartStatusMassUpdateRequestDTO = {
                "partStatusRecords":         this.massUpdateRecords,
                "businessUnit":              this.userData.businessUnit,
                "masterBusinessUnit":        this.userData.masterBusinessUnit,
                "activateOutboundPoRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                "loginId":                   this.userData.loginId
            };
            this.smPartStatusService.processPartStatusMassUpdate(params).subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = this.buildFailureMsg(data.partStatusSaveResponseDTOList);
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                }
                this.loadSMPartStatusGrid();
            });
        }
        hideModal('#massUpdate');
    }

    clickCancel(): void {
        this.smPartStatusGridData = lodash.cloneDeep(this.originalGridData);
    }

    toggleSelection(): void {
        let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
        if (this.multipleSelection) {
            dataGrid.option('selection.mode', 'multiple');
        } else {
            dataGrid.option('selection.mode', 'single');
        }
    }

    clickAdd(): void {
        $log.info('clickAdd');
        this.smPartStatusGrid.getGridInstance().addRow();
    }

    insertRow(): void {
        if (this.userData?.consolidatedSecurityGroup?.itarAllowFindPartForm == 'T') {
            this.partNumberFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        } else {
            this.clickAdd();
        }
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows) {
            let isPartNumberExist: boolean = selectedRows.some(item => this.smPartStatusGridData.some(item2 => item2.partNumber == item.partNumber));
            if (isPartNumberExist) {
                this.warningMessage = "A duplicate Part Number already exist in the database. Please re-enter.";
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                for (let row of selectedRows) {
                    let element: PartStatusResponseDTO = {
                        "supplierNumber":   this.domain.currentSupplierNumber,
                        "siteCode":         this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                        "partNumber":       row.partNumber,
                        "partDesc":         row.partDesc,
                        "commRefNum":       row.commRefNum,
                        "hostOrganization": this.hostOrganizationList.length == 0 ? row.hostOrganization : null,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "businessUnit":     this.userData.businessUnit,
                    };
                    if (this.hostOrganizationList.length == 1) {
                        element.hostOrganization = this.hostOrganizationList[0].name;
                    }
                    this.smPartStatusGridData.push(element);
                }
                this.domain.dataEdited = true;
            }
        }
    }

    drilldownRevisedBy(drilldownValue: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }
}