import * as lodash from 'lodash';
import * as $ from 'jquery';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmPartStatusService } from "./smPartStatus.service";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, STATUS_CODE_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SelectionConfig, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import dxDataGrid, { CellClickEvent, ContentReadyEvent, InitNewRowEvent, RowInsertedEvent, RowInsertingEvent, RowUpdatedEvent, RowUpdatingEvent } from 'devextreme/ui/data_grid';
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
import { PartStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusResponseDTO.model';
import { PartStatusSaveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusSaveResponseDTO.model';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { DmVendorRelValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmVendorRelValidationRequestDTO.model';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { GDmVendorRelRequestFromSmDTO } from 'src/sm_client/app/common/dataservice/dto/GDmVendorRelRequestFromSmDTO.model';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';

@Component({
    selector: 'sm-part-status',
    templateUrl: './smPartStatus.html',
    standalone: true,
    imports: [
        CommonModule,
        PartNumberFindFormComponent,
        TipInfoDrilldownComponent,
        GridComponent,
        FormsModule
    ],    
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
    dmDocumentGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmDocumentGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    dmDocumentGridConfig: TipGridConfig<DmDocumentResultDTO>;
    dmDocumentGridData: DmDocumentResultDTO[];
    isPartStatusDeleting: boolean;

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    @ViewChild('smPartStatusGrid') smPartStatusGrid: GridComponent;
    @ViewChild('dmDocumentGrid') dmDocumentGrid: GridComponent;

    constructor(public smPartStatusService: SmPartStatusService, domain: SupplierMasterDomainNew, tipSharedService: TipSharedService, notificationService: NotificationService, supplierMasterService: SupplierMasterService, private router: Router) {
        super("smPartStatus", domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.smPartStatusGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_GRID_CONTAINER;
        this.smPartStatusGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_GENERIC_NAME;
        this.dmDocumentGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_DM_DOCUMENT_MODAL_GRID_CONTAINER;
        this.dmDocumentGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_PART_STATUS_DM_DOCUMENT_MODAL_GENERIC_NAME;
        this.srSetup = {};
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.getVariMessage('NOT_AUTHORIZED');
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        // TODO: Fix hlog usage - $log.info("tsPartStatus7: " + this.domain.accessMap.tsPartStatus7);

        this.isSmPartStatusViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmPartStatusViewOnly;
        this.applyMenuItemAccess();

        this.subscribeToEventQueueService(this.domain, 'SITE_CODE_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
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
                    this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
                }
            }
            this.loadSMPartStatusGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SUPPLIER_CHANGED',() => {
            if (this.domain.currentSupplier.businessUnit != this.userData.businessUnit || this.domain.currentSupplier.rStatus != 'A') {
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
                    this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
                }
            }
            this.loadSMPartStatusGrid();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_SAVE', () => {
            this.prepareDataThenValidateThenSave();
        });

        this.subscribeToEventQueueService(this.domain, 'SR_RECORD_CANCEL', () => {
            this.clickCancel();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smPartStatusGridHelper = new GridHelper(this.angularDataService, this.smPartStatusGridContainer, this.smPartStatusGenericName, this.smPartStatusGrid.getGridInstance());
        this.loadData().then(() => {
            this.smPartStatusGridConfig = this.getListGridConfig();
            this.dmDocumentGridConfig = this.getDmDocumentModalListGridConfig();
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

    async loadData(): Promise<void> {
        this.loadSMPartStatusGrid();
        await Promise.all([
            this.loadGVendor(),
            this.loadSupplierStatusList(),
            this.loadHostOrganizationList()
        ]);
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
            // TODO: Fix hlog usage - $log.info('Received: ', data);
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

    async loadGVendor(): Promise<void> {
        let gVendorRequestDto: GVendorRequestDTO = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        const data = await firstValueFrom(this.smPartStatusService.getGVendor(gVendorRequestDto));
        // TODO: Fix hlog usage - $log.info("loadGVendor received: " + data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.srSetup = data.srSetup;
        }
    }

    async loadSupplierStatusList(): Promise<void> {
        this.supplierStatusList = [];
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "statusCodeType": STATUS_CODE_TYPE.PART,
            "appliesToPart":  'T',
            "RStatus":        'A'
        };
        const data = await firstValueFrom(this.smPartStatusService.getSupplierStatusList(codeRequestDTO));
        // TODO: Fix hlog usage - $log.info('Received: ', data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.supplierStatusList = data.supplierStatusCodes;
            this.supplierStatusList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
        }
    }

    async loadHostOrganizationList(): Promise<void> {
        this.hostOrganizationList = [];
        let codeRequestDTO: CodeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        const data = await firstValueFrom(this.smPartStatusService.getHostOrganizationList(codeRequestDTO));
        // TODO: Fix hlog usage - $log.info('Received: ', data);
        if (data.message) {
            this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
        } else {
            this.buRecord = data.buRecord;
            if (this.buRecord.hostOrganizationAslEnabled == 'T' && this.buRecord.hostOrganizationAslList) {
                if (this.buRecord.hostOrganizationAslDefault) {
                    this.hostOrganizationList.push({ "name": this.buRecord.hostOrganizationAslDefault });
                }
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
    }

    isGridEditable(): boolean {
        return this.gridCanEdit;
    }

    getListGridConfig(): TipGridConfig<PartStatusResponseDTO> {
        let gridConfig: TipGridConfig<PartStatusResponseDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smPartStatusService.getListGridColumns(this.vari[0], this);
        gridConfig.selection = { "mode": 'single' };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.isGridEditable.bind(this)
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys: PartStatusResponseDTO[] = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.onCellClick = (e: CellClickEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (e.column && (e.column.dataField == "partNumber" || e.column.dataField == "supplierStatus" || e.column.dataField == "hostOrganization" || e.column.dataField == "effectiveFrom" || e.column.dataField == "effectiveTo")) {
                e.component.selectRows([e.key], false);
            }
        };

        gridConfig.onInitNewRow = (e: InitNewRowEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            // TODO: Fix hlog usage - $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.whoModified = this.userData.loginId;
            e.data.supplierNumber = this.domain.currentSupplierNumber;
            e.data.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            e.component.columnOption("partNumber", "allowEditing", true);
            if (this.userData.businessUnitObj.hostOrganizationAslEnabled == "T" && this.userData.businessUnitObj.hostOrganizationAslDefault) {
                e.data.hostOrganization = this.userData.businessUnitObj.hostOrganizationAslDefault;
            } else if (this.hostOrganizationList.length == 1) {
                e.data.hostOrganization = this.hostOrganizationList[0].name;
                e.component.columnOption("hostOrganization", "allowEditing", false);
            }
        };

        gridConfig.onRowInserting = (e: RowInsertingEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewRow(e, defer);
            e.cancel = defer.promise();
        };

        gridConfig.onRowInserted = (e: RowInsertedEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowInserted', e);
            e.component.columnOption("partNumber", "allowEditing", false);
            this.dataModified();
        };

        gridConfig.onRowUpdating = (e: RowUpdatingEvent<PartStatusResponseDTO, PartStatusResponseDTO>) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
            e.cancel = true;
            if ((e.oldData.partNumber != e.newData.partNumber) && e.newData.partNumber) {
                let params: ValidatePartNumberRequestDTO = {
                    "partNumber":   e.newData.partNumber,
                    "businessUnit": this.domain.currentSupplier.businessUnit,
                };
                this.smPartStatusService.validatePartNumber(params).subscribe(data => {
                    if (data.message) {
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
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            this.domain.dataEdited = true;
        };

        gridConfig.stateStoring = this.smPartStatusGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smPartStatusGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateNewRow(e: RowInsertingEvent<PartStatusResponseDTO, PartStatusResponseDTO>, defer: any): void {
        if (e.data.partNumber) {
            let params: ValidatePartNumberRequestDTO = {
                "partNumber":   e.data.partNumber,
                "businessUnit": this.domain.currentSupplier.businessUnit,
            };
            this.smPartStatusService.validatePartNumber(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    defer.reject(this.warningMessage);
                } else {
                    e.cancel = false;
                    e.data.partDesc = data.gItemMaster.partDesc;
                    defer.resolve();
                }
            });
        } else {
            this.warningMessage = this.getVariMessage('PART_CERTIFICATION_BLANK_WARN');
            defer.reject(this.warningMessage);
        }
    }

    prepareDataThenValidateThenSave(): void {
        this.prepareDataBeforeSave();
        if(!isNullOrUndefined(this.massUpdateRecords) && this.massUpdateRecords.length > 0) {
            this.saveData();
        }
    }

    prepareDataBeforeSave(): void {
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
                    "effectiveTo":          row.effectiveTo,
                    "effectiveFrom":        row.effectiveFrom,
                    "isSmUpdating":         row.srPartNumberStatusPk == 0 ? 'F' : 'T',
                    "isSmCreating":         row.srPartNumberStatusPk == 0 ? 'T' : 'F',
                    "srPartNumberStatusPk": (row.srPartNumberStatusPk && row.srPartNumberStatusPk != 0) ? row.srPartNumberStatusPk : 0,
                    "usesSubTierSuppliers": row.usesSubTierSuppliers
                };
                this.massUpdateRecords.push(massUpdateRecord);
            }
        }
    }

    saveData(): void {
        let params: PartStatusMassUpdateRequestDTO = {
            "partStatusRecords":         this.massUpdateRecords,
            "businessUnit":              this.userData.businessUnit,
            "masterBusinessUnit":        this.userData.masterBusinessUnit,
            "activateOutboundPoRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
            "loginId":                   this.userData.loginId
        };
        this.smPartStatusService.processPartStatusMassUpdate(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.buildFailureMsg(data.partStatusSaveResponseDTOList);
                this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.dataEdited = false;
            }
            this.loadSMPartStatusGrid();
                this.isPartStatusDeleting = false;
                this.validateRelationWithDmAndSmUsingPn(this.massUpdateRecords).then(() => {
                    //* problems found. show modal.
                    this.dmDocumentGridConfig.selection = this.getDmGridSelectionForUpdate();
                    showModal('#dmDocumentModal');
                }).catch(()=>{
                    //* no problems found. continue.
                });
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
        if (!lodash.isEmpty(list)) {
            for (let item of list) {
                if (!item.isSuccess) {
                    textList = textList ? textList + ', ' + item.smRecord.partNumber : item.smRecord.partNumber;
                }
            }
        }
        let message: string = this.getVariMessage('SAVE_FAILED_FOR').replace("%1%", textList);
        return message;
    }

    clickDelete(): void {
        let rowKeys: PartStatusResponseDTO[] = this.getSmPartStatusGridSelectedRowKeys();
        if (rowKeys.length > 0) {
            if(!this.isAdditionalPartStatusExist(rowKeys[0])) {
                this.showDmModalAndDelete(rowKeys);
            } else {
                this.showWarningAndDelete(rowKeys);
            }
        }
    }

    isAdditionalPartStatusExist(selectedPartStatus: PartStatusResponseDTO): boolean {
        let isExist: boolean = this.smPartStatusGridData.some( (row: PartStatusResponseDTO) => 
            row.partNumber === selectedPartStatus.partNumber &&
            row.supplierNumber === selectedPartStatus.supplierNumber &&
            row.siteCode === selectedPartStatus.siteCode &&
            row.businessUnit === selectedPartStatus.businessUnit &&
            row.hostOrganization !== selectedPartStatus.hostOrganization
        );
        return isExist;
    }

    private showDmModalAndDelete(rowKeys: PartStatusResponseDTO[]): void {
        let partStatusRecords: PartStatusSaveRequestDTO [] = rowKeys.map(item => ({...item}));
        this.isPartStatusDeleting = true;
        this.validateRelationWithDmAndSmUsingPn(partStatusRecords)
            .then(() => {
                this.dmDocumentGridConfig.selection = this.getDmGridSelectionForDelete();
                showModal('#dmDocumentModal');
            })
            .catch(() => {
                this.showWarningAndDelete(rowKeys);
            });
    }

    showWarningAndDelete(rowKeys: PartStatusResponseDTO[]): void {
        this.showMessageBox('DELETE_RECORD_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRows(rowKeys);
            }
        });
    }

    deleteRows(rowKeys: PartStatusResponseDTO[]): void {
        rowKeys.forEach(row => {
            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
            let index: number = this.smPartStatusGridData.indexOf(row);
            this.smPartStatusGridData.splice(index, 1);
            this.deleteRow(row);
        });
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
            // TODO: Fix hlog usage - $log.info('Received: ', data);
        });
    }

    clickCancel(): void {
        this.smPartStatusGridData = lodash.cloneDeep(this.originalGridData);
    }

    insertRow(): void {
        if (this.userData?.consolidatedSecurityGroup?.itarAllowFindPartForm == 'T') {
            this.partNumberFindForm.loadComponent().then(element => {
                element.showFindForm(this.multipleSelection ? true : false);
            });
        } else {
            this.clickAdd();
        }
    }

    clickAdd(): void {
        // TODO: Fix hlog usage - $log.info('clickAdd');
        this.smPartStatusGrid.getGridInstance().addRow();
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
                        "hostOrganization": null,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "businessUnit":     this.userData.businessUnit,
                    };
                    if(this.userData.businessUnitObj.hostOrganizationAslEnabled == "T" && this.userData.businessUnitObj.hostOrganizationAslDefault){
                        element.hostOrganization = this.userData.businessUnitObj.hostOrganizationAslDefault;
                    }else if (this.hostOrganizationList.length == 1) {
                        element.hostOrganization = this.hostOrganizationList[0].name;
                    }
                    this.smPartStatusGridData.push(element);
                }
                this.domain.dataEdited = true;
            }
        }
    }

    toggleSelection(): void {
        let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
        if (this.multipleSelection) {
            dataGrid.option('selection.allowSelectAll', true);
            dataGrid.option('selection.mode', 'multiple');      
            dataGrid.option('selection.showCheckBoxesMode', 'always');
        } else {
            dataGrid.option('selection.mode', 'single');
        }
    }

    massUpdatePopup(): void {
        let dataGrid: dxDataGrid = this.smPartStatusGrid.getGridInstance();
        let keys: PartStatusResponseDTO[]= dataGrid.getSelectedRowKeys();
        if (keys.length > 1) {
            showModal('#massUpdate');
        } else {
            this.showMessageBox('MULTIPLE_REQUIRED', MESSAGE_DIALOG_BOX.OK);
        }
    }

    massUpdate(): void {
        this.processMassUpdate();
        if (!isNullOrUndefined(this.massUpdateRecords) && this.massUpdateRecords.length > 0) {
            this.saveDataAfterMassUpdate();
        }
    }

    processMassUpdate(): void {
        this.massUpdateRecords = [];
        let keys: PartStatusResponseDTO[] = this.getSmPartStatusGridSelectedRowKeys();
        if (!isNullOrUndefined(this.multiStatus) && keys.length > 0) {
            for (let key of keys) {
                key.supplierStatus = this.multiStatus;
                let massUpdateRecord: PartStatusSaveRequestDTO = {
                    "supplierNumber":       key.supplierNumber,
                    "siteCode":             key.siteCode,
                    "supplierStatus":       key.supplierStatus,
                    "businessUnit":         key.businessUnit,
                    "partNumber":           key.partNumber,
                    "whoModified":          "",
                    "hostOrganization":     key.hostOrganization,
                    "dateModified":         null,
                    "effectiveTo":          key.effectiveTo,
                    "effectiveFrom":        key.effectiveFrom,
                    "isSmUpdating":         'T',
                    "isSmCreating":         'F',
                    "srPartNumberStatusPk": key.srPartNumberStatusPk && key.srPartNumberStatusPk != 0 ? key.srPartNumberStatusPk : 0
                };
                this.massUpdateRecords.push(massUpdateRecord);
            }
        }
    }

    saveDataAfterMassUpdate(): void {
        this.saveData();
        this.multipleSelection = false;
        this.toggleSelection();
    }

    drilldownRevisedBy(drilldownValue: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, this.getVariMessage('REVISED_BY'), INFO_DRILLDOWN_TYPE.ASSIGNTO)
        });
    }

    getDmDocumentModalListGridConfig(): TipGridConfig<DmDocumentResultDTO> {
        let gridConfig: TipGridConfig<DmDocumentResultDTO> = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.smPartStatusService.getDmDocumentModalListGridColumns(this.vari[0]);
        return gridConfig;
    }

    getDmGridSelectionForUpdate(): SelectionConfig {
        return {
            "mode"                  : 'multiple',
            "allowSelectAll"        : true,
            "showCheckBoxesMode"    : 'always'
        };
    }

    getDmGridSelectionForDelete(): SelectionConfig {
        return {
            "mode"                  : 'none',
            "allowSelectAll"        : false,
            "showCheckBoxesMode"    : 'none'
        };
    }

    validateRelationWithDmAndSmUsingPn(partStatusRecords: PartStatusSaveRequestDTO[]): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            if(this.domain.srSetup.integrateSmPartStatusDm == 'T' && !isNullOrUndefined(partStatusRecords) && partStatusRecords.length > 0) {
                let params: DmVendorRelValidationRequestDTO = {
                    "partStatusRecords": partStatusRecords,
                    "isPartStatusDeleting": this.isPartStatusDeleting
                }
                this.smPartStatusService.validateRelationWithDmAndSmUsingPn(params).subscribe(data => {
                    if(!isNullOrUndefined(data.message)){
                        this.showMessageBox(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else if(!isNullOrUndefined(data.resultList) && data.resultList.length > 0){
                        this.dmDocumentGridData = data.resultList;
                        resolve();
                    } else {
                        reject();
                    }
                });
            } else {
                reject();
            }
        });
    }

    dmDocumentModalOkClicked(): void {
        let dmDocuments: DmDocumentResultDTO[] = this.isPartStatusDeleting 
            ? this.dmDocumentGridData : this.dmDocumentGrid.getGridInstance().getSelectedRowsData();
        if (dmDocuments.length > 0) {
            let dataToSave: GDmVendorRel[] = [];
            dmDocuments.forEach((dmDocument) => { 
                let gDmVendorRel: GDmVendorRel = {
                    "GDmVendorRelPk":   0,
                    "dmsn":             dmDocument.dmsn,
                    "supplier":         this.domain.currentSupplier.supplier,
                    "siteCode":         this.domain.currentSiteCode,
                    "businessUnit":     this.userData.businessUnit,
                    "dmsnBusinessUnit": dmDocument.businessUnit,
                    "notification":     'T'
                };
                dataToSave.push(gDmVendorRel);
            });
            if(this.isPartStatusDeleting) {
                this.deleteAssociateSuplRecord(dataToSave);
            } else {
                this.saveSupplierDMRelRecord(dataToSave);
            }
        }
    }

    deleteAssociateSuplRecord(dataToSave: GDmVendorRel[]): void {
        let params: GDmVendorRelRequestDTO = {
            "dmVendorRelList":          dataToSave,
            "businessUnit":             this.userData.businessUnit,
        };
        this.smPartStatusService.deleteAssociateSuplRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let rowKeys: PartStatusResponseDTO[] = this.getSmPartStatusGridSelectedRowKeys();
                this.deleteRows(rowKeys);
            }
        });
    }
    
    saveSupplierDMRelRecord(dataToSave: GDmVendorRel[]): void {
        let params: GDmVendorRelRequestFromSmDTO = {
            "supplier": this.domain.currentSupplier.supplier,
            "siteCode": this.domain.currentSiteCode,
            "dmVendorRelList": dataToSave,
            "businessUnit": this.userData.businessUnit
        };
        this.smPartStatusService.saveSupplierDMRelRecord(params).subscribe(data => {
            if (data.message != "RECORD_SAVE") {
                this.showMessageBox(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSmPartStatusGridSelectedRowKeys(): PartStatusResponseDTO[] {
        return this.smPartStatusGrid.getGridInstance().getSelectedRowKeys();
    }
}
