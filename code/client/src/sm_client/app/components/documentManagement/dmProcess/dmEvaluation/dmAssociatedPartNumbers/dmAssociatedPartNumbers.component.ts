import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, AfterViewInit, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedPartNumbersService } from './dmAssociatedPartNumbers.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmItemDTO } from 'src/sm_client/app/common/dataservice/dto/dmItemDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { isNullOrEmptyString, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { GDmItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmItemMasterRequestDTO.model';
import { GDmItemMasterRel } from 'src/sm_client/app/common/dataservice/domain/gDmItemMasterRel.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SupplierPartNumberRelDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartNumberRelDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { DxTextBoxModule } from 'devextreme-angular';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
    selector: 'dm-associated-part-numbers',
    templateUrl: './dmAssociatedPartNumbers.html',
    standalone: true,
    imports: [
        DxTextBoxModule,
        CommonModule,
        GridComponent,
        FormsModule,
        PartNumberFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmAssociatedPartNumbers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmItemDTO, DmProcessDomain, DmAssociatedPartNumbersService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedPartNumbersService;

    // Signal properties (internal use)
    private _selectedRelationIndex = signal<number>(0);
    private _selectedRelation = signal<DmItemDTO>({});
    private _selectedRelationOriginalData = signal<DmItemDTO>({});
    private _relationIsScreenReadOnly = signal<boolean>(false);
    private _isCreatingNewRelation = signal<boolean>(false);
    private _disableDeleteButton = signal<boolean>(false);
    private _selectMultipleRelation = signal<boolean>(false);
    private _gridData = signal<DmItemDTO[]>([]);
    private _gridConfig = signal<TipGridConfig<DmItemDTO>>(null);

    // Interface-compatible getters/setters
    get selectedRelationIndex(): number { return this._selectedRelationIndex(); }
    set selectedRelationIndex(value: number) { this._selectedRelationIndex.set(value); }

    get selectedRelation(): DmItemDTO { return this._selectedRelation(); }
    set selectedRelation(value: DmItemDTO) { this._selectedRelation.set(value); }

    get selectedRelationOriginalData(): DmItemDTO { return this._selectedRelationOriginalData(); }
    set selectedRelationOriginalData(value: DmItemDTO) { this._selectedRelationOriginalData.set(value); }

    get relationIsScreenReadOnly(): boolean { return this._relationIsScreenReadOnly(); }
    set relationIsScreenReadOnly(value: boolean) { this._relationIsScreenReadOnly.set(value); }

    get isCreatingNewRelation(): boolean { return this._isCreatingNewRelation(); }
    set isCreatingNewRelation(value: boolean) { this._isCreatingNewRelation.set(value); }

    get disableDeleteButton(): boolean { return this._disableDeleteButton(); }
    set disableDeleteButton(value: boolean) { this._disableDeleteButton.set(value); }

    get selectMultipleRelation(): boolean { return this._selectMultipleRelation(); }
    set selectMultipleRelation(value: boolean) { this._selectMultipleRelation.set(value); }

    get gridData(): DmItemDTO[] { return this._gridData(); }
    set gridData(value: DmItemDTO[]) { this._gridData.set(value); }

    get gridConfig(): TipGridConfig<DmItemDTO> { return this._gridConfig(); }
    set gridConfig(value: TipGridConfig<DmItemDTO>) { this._gridConfig.set(value); }

    gridHelper: GridHelper;
    gridContainer: string = "dmAssociatedPartNumbers";
    gridContainerGenericName: string;
    modifiedList: DmItemDTO[] = [];
    todayDate = signal<Date>(new Date());
    stateName: string;
    supplierPartNumberGridContainer: string;
    supplierPartNumberGridData = signal<SupplierPartNumberRelDTO[]>([]);
    supplierPartNumberGridConfig = signal<TipGridConfig<SupplierPartNumberRelDTO>>(null);
    supplierPartNumberGrid = viewChild<GridComponent>('supplierPartNumberGrid');
    dataGrid = viewChild.required<GridComponent>("dmAssociatedPartNumbersGrid");
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    isDeletingAssociatedPN = signal<boolean>(false);

    constructor(relationService: DmAssociatedPartNumbersService, dmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super("dmAssociatedPartNumbers", dmProcessDomain, tipSharedService, dmProcessService, notificationService, router);
        this.relationService = relationService;
        this.domain = dmProcessDomain;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const partNumberForm = this.partNumberFindFormRef();
        if (partNumberForm) {
            this.partNumberFindForm.componentSetter(partNumberForm);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this._gridData.set([]);
        this._selectedRelation.set({});
        this._selectedRelationIndex.set(0);
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
        this.todayDate.set(new Date());
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.setEditingAccess();
        this.supplierPartNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_SUPPLIER_PART_NUMBER_GRID_CONTAINER
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DM_ASSOCIATED_GRID_SAVE_FIX)) {
            this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_ASSOCIATED_PART_NUMBERS_GRID_GENERIC_NAME;
        }

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this._gridConfig.set(this.getGridConfig());
        });

        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.domain, "DM_SAVE_CHANGES", () => {
            this.saveRelationChanges();
        });

        this.subscribeToEventQueueService(this.domain, "DM_CANCEL_CHANGES", () => {
            this.cancelRelationChanges();
        });

        super.recordLockCheck();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid().getGridInstance());
        this._gridConfig.set(this.getGridConfig());
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        const dmData = this.domain.dmData();
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' && this.domain.dmData &&
            dmData.dmRecord && this.checkStatus() && this.domain.screenViewOnly() == false &&  this.hasTypeEditAccess()) {
            this._relationIsScreenReadOnly.set(false);
        } else {
            this._relationIsScreenReadOnly.set(true);
        }
    }

    checkStatus(){
        const dmData = this.domain.dmData();
        return !(dmData.dmRecord.dmStatus === "WA" || dmData.dmRecord.dmStatus === "OBS" || dmData.dmRecord.dmStatus === "VD");
    }

    loadGridData(): void {
        this._gridConfig.set(this.getGridConfig());
        this._gridData.set(lodash.cloneDeep(this.relationService.getRelationRecordList()));
    }

    getGridConfig(): TipGridConfig<DmItemDTO> {
        let gridColumns = this.relationService.getGridColumns(this.lang());
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmItemDTO,
            DmProcessDomain, DmAssociatedPartNumbersService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this._relationIsScreenReadOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this._disableDeleteButton.set(true);
            } else {
                this._disableDeleteButton.set(false);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this._selectedRelationIndex.set(this._gridData().indexOf(e.data));
                    e.component.selectRowsByIndexes([this._selectedRelationIndex()]);
                }
            }
        };
        return gridConfig;
    }

    getSupplierPartNumberGridConfig(): TipGridConfig<SupplierPartNumberRelDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.supplierPartNumberGridContainer);
        gridConfig.columns = this.relationService.getSupplierPartNumberGridColumns(this.lang(), this.isDeletingAssociatedPN());
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if(this.isDeletingAssociatedPN()) {
                const deselectedRow = e.currentDeselectedRowKeys[0];
                const selectedRows = e.selectedRowsData;

                if(deselectedRow) {
                    const matchingRows = this.supplierPartNumberGridData()
                        .filter(row => row.supplierNumber === deselectedRow.supplierNumber && row.siteCode === deselectedRow.siteCode)
                        .map(row => row.srPartNumberStatusPk);
                    e.component.deselectRows(matchingRows);
                }
                if (selectedRows) {
                    const matchingRowIds = new Set<number>();
                    selectedRows.forEach(selectedRow => {
                        this.supplierPartNumberGridData()
                            .filter(row => row.supplierNumber === selectedRow.supplierNumber && row.siteCode === selectedRow.siteCode)
                            .forEach(row => matchingRowIds.add(row.srPartNumberStatusPk));
                    });
                    e.component.selectRows([...matchingRowIds], true);
                }
            }
        };
        return gridConfig;
    }

    openSupplierPartNumberGrid(params: GDmItemMasterRequestDTO): void {
        this.supplierPartNumberGridData.set([]);
        this.supplierPartNumberGridConfig.set(this.getSupplierPartNumberGridConfig());
        this.relationService.getSupplierPartNumberRelList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.supplierPartNumberGridData.set(data.supplierPartNumberRelList);
                if(this.supplierPartNumberGridData().length > 0) {
                    showModal('#SupplierPartNumberModal');
                } else if(this.isDeletingAssociatedPN()) {
                    this.openDeleteRelationConfirmationForNoRelation();
                }
            }
        });
    }

    associateSupplierSiteCodeWithDM(): void {
        const dmData = this.domain.dmData();
        if (dmData.dmRecord.dmsn > 0) {
            let selectedRows: SupplierPartNumberRelDTO[] = this.supplierPartNumberGrid().getGridInstance().getSelectedRowsData();
            if(this.isDeletingAssociatedPN()) {
                this.deleteDmSmPnRelation(selectedRows);
            } else {
                this.createDmSupplierRelation(selectedRows);
            }
        } else {
            this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
        }
    }

    supplierPartNumberModalClosed(): void {
        if(this.isDeletingAssociatedPN()) {
            this.isDeletingAssociatedPN.set(false);
        }
    }

    createDmSupplierRelation(selectedRows: SupplierPartNumberRelDTO[]): void {
        const dmData = this.domain.dmData();
        let dataToSave = [];
        selectedRows.forEach((row) => {
            let gDmVendorRel: GDmVendorRel = {
                "GDmVendorRelPk":   0,
                "dmsn":             dmData.dmRecord.dmsn,
                "supplier":         row.supplierNumber,
                "siteCode":         row.siteCode,
                "businessUnit":     this.userData.businessUnit,
                "dmsnBusinessUnit": dmData.dmRecord.businessUnit,
                "notification":     'T'
            };
            dataToSave.push(gDmVendorRel);
        });
        if (dataToSave.length > 0) {
            let params: GDmVendorRelRequestDTO = {
                "dmsn":                     dmData.dmRecord.dmsn,
                "dmVendorRelList":          lodash.cloneDeep(dataToSave),
                "businessUnit":             this.userData.businessUnit,
                "dmsnBusinessUnit":         dmData.dmRecord.businessUnit,
                "ignoreDuplicate":          true,
                "autoAssociateSuppliers":   true
            };
            this.relationService.saveSupplierDMRelRecord(params).subscribe(data => {
                if ((data.message != "RECORD_UPDATE") && (data.message != "RECORD_SAVE") && (data.message != "DEFAULT_MESSAGE")) {
                    this.showWarningMessage(data.message);
                } else {
                    if(data.suppliers && data.suppliers.length > 0) {
                        this.domain.dmData.update(dmData => {
                            dmData.suppliers = lodash.cloneDeep(data.suppliers);
                            return dmData;
                        });
                    }
                }
            });
        }
    }

    deleteDmSmPnRelation(selectedRows?: SupplierPartNumberRelDTO[]): void {
        if(isNullOrUndefined(selectedRows) || listNullOrEmpty(selectedRows)) {
            //* no SM-DM relation has been selected for removal. remove SM-DM relation only.
            this.deleteRelation();
        } else {
            let params: GDmVendorRelRequestDTO = {
                "dmVendorRelList":  this.getDmSmRelListToDelete(selectedRows)
            };
            this.relationService.deleteSupplierDmRelationRecords(params).subscribe(response => {
                if(response.success) {
                    //* remove SM-DM relation from domain
                    const dmData = this.domain.dmData();
                    let filteredData = dmData.suppliers.filter(supplier => {
                        return !params.dmVendorRelList.some(vendorRel => vendorRel.GDmVendorRelPk == supplier.GDmVendorRelPk)
                    });
                    this.domain.dmData.update(dmData => {
                        dmData.suppliers = lodash.cloneDeep(filteredData);
                        return dmData;
                    });
                    //* remove PN-DM relation
                    this.deleteRelation();
                } else {
                    this.showWarningMessage(response.message);
                }
            });
        }
    }

    getDmSmRelListToDelete(selectedRows: SupplierPartNumberRelDTO[]): GDmVendorRel[] {
        const dmData = this.domain.dmData();
        let filteredData = dmData.suppliers.filter(supplier => selectedRows.some(row => row.supplierNumber == supplier.supplier && row.siteCode == supplier.siteCode));
        return filteredData;
    }

    showFindFormEllipsis(data: DmItemDTO): boolean {
        return !(this._relationIsScreenReadOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    insertMultipleRelation(): void {
        this._selectMultipleRelation.set(true);
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm(true));
    }

    partNumberFindFormClickCancel(): void {
        this._selectMultipleRelation.set(false);
    }

    openPartNumberFindForm(): void {
        this.partNumberFindForm.loadComponent().then(element => element.showFindForm());
        this._selectMultipleRelation.set(false);
    }

    partNumberFindFormGridClickOK(res: PartNumberFindFormEvent) {
        this.domain.updateRelationDataEditFlag(true);
        if (!this._selectMultipleRelation()) {
            this.showManualPartNumberChangeInGrid(res[0]);
        } else {
            const dmData = this.domain.dmData();
            for (var i = 0;i < res.length;i++) {
                let rec: DmItemDTO = {
                    "partNumber":          res[i].partNumber,
                    "partDesc":            res[i].partDesc,
                    "commRefNum":          res[i].commRefNum,
                    "designAuthority":     res[i].designAuthority,
                    "partGroup":           res[i].partGroup,
                    "partCriticalityCode": res[i].partCriticalityCode,
                    "partBuyer":           res[i].partBuyer,
                    "partPlanner":         res[i].partPlanner,
                    "dmsn":                dmData.dmRecord.dmsn,
                    "businessUnit":        this.userData.businessUnit,
                    "whoModified":         this.userData.loginId,
                    "dateModified":        dateToFrmtDate(this.todayDate()),
                };
                this._gridData.update(grid => {
                    grid.push(rec);
                    return grid;
                });
                this.modifiedList.push(rec);
            }

            this._selectedRelationIndex.set(this._gridData().length - 1);
            this._selectedRelation.set(this._gridData()[this._selectedRelationIndex()]);
            let dataGrid = this.dataGrid().getGridInstance();
            dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
            this._selectMultipleRelation.set(false);
        }
    }

    addRelation(): void {
        this._isCreatingNewRelation.set(true);
        this.domain.updateRelationDataEditFlag(true);
        const dmData = this.domain.dmData();
        let newRelation: DmItemDTO = {
            "dmsn":                dmData.dmRecord.dmsn,
            "whoModified":         null,
            "dateModified":        null,
            "partNumber":          null,
            "partDesc":            null,
            "designAuthority":     null,
            "partCriticalityCode": null,
            "partGroup":           null,
            "partBuyer":           null,
            "partPlanner":         null,
            "commRefNum":          null,
            "businessUnit":        this.userData.businessUnit
        };
        this._gridData.update(grid => {
            grid.push(newRelation);
            return grid;
        });
        this._selectedRelation.set(newRelation);
        this._selectedRelationIndex.set(this._gridData().length - 1);
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
    }

    cancelRelationChanges(): void {
        this._selectedRelationIndex.set(0);
        this._selectedRelation.set({});
        this._gridData.set(lodash.cloneDeep(this.relationService.getRelationRecordList()));
        this._gridConfig.set(this.getGridConfig());
        this.domain.updateRelationDataEditFlag(false);
        this.modifiedList = [];
    }

    prepareGItemMasterRequestDTO(warningsAccepted: boolean = false): GDmItemMasterRequestDTO {
        let records = [];
        let nullOrEmptyPNFound = false;
        if(this.isDeletingAssociatedPN()) {
            records.push(this._gridData()[this._selectedRelationIndex()]);
        } else {
            for (var i = 0; i < this.modifiedList.length; i++) {
                let rec: GDmItemMasterRel = {
                    "GDmItemMasterRelPk": this.modifiedList[i].GDmItemMasterRelPk ? this.modifiedList[i].GDmItemMasterRelPk : 0,
                    "dmsn":               this.modifiedList[i].dmsn,
                    "partNumber":         this.modifiedList[i].partNumber,
                    "businessUnit":       this.modifiedList[i].businessUnit,
                };
                if (isNullOrEmptyString(this.modifiedList[i].partNumber)) {
                    nullOrEmptyPNFound = true;
                    break;
                }
                records.push(rec);
            }
            if (nullOrEmptyPNFound) {
                this.showWarningMessage("PART_CERTIFICATION_BLANK_WARN");
                return;
            }
        }
        const dmData = this.domain.dmData();
        let params: GDmItemMasterRequestDTO = {
            "dmsn":                 dmData.dmRecord.dmsn,
            "businessUnit":         this.userData.businessUnit,
            "dmItemMasterRelList":  records,
            "warningsAccepted":     warningsAccepted,
            "deletingAssociatedPN": this.isDeletingAssociatedPN()
        };

        return params;
    }

    saveRelationChanges(warningsAccepted: boolean = false): void {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.saveEditData().then(() => {
            let params = this.prepareGItemMasterRequestDTO(warningsAccepted);
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    const dmData = this.domain.dmData();
                    if (data.message === "INVALID_PART_NUM" && this.domain.dmData && dmData.dmType && dmData.dmType.pnValidate === 'L') {
                        this.messageDialogBoxService.show(this.getVariMessage("YES_NO_TC_PN"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveRelationChanges(true);
                            }
                        });
                    } else {
                        this.showWarningMessage(data.message);
                    }
                } else {
                    this.domain.updateRelationDataEditFlag(false);
                    this.modifiedList = [];
                    this.domain.dmData.update(dmData => {
                        dmData.items = lodash.cloneDeep(this._gridData());
                        return dmData;
                    });
                    this.domain.makeDmCopy();
                    this.openSupplierPartNumberGrid(params);
                }
            });
        });
    }

    openDeleteRelationConfirmation(): void {
        this.isDeletingAssociatedPN.set(true);
        this.openSupplierPartNumberGrid(this.prepareGItemMasterRequestDTO());
    }

    openDeleteRelationConfirmationForNoRelation(): void {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        // Use appropriate params
        const dmData = this.domain.dmData();
        let params: GDmItemMasterRel = {
            "partNumber":   this._gridData()[this._selectedRelationIndex()].partNumber,
            "dmsn":         dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
            this.isDeletingAssociatedPN.set(false);
        });
    }

    removeFromRelationGrid() {
        if (this._gridData() && this._gridData().length > 0) {
            let index = this._gridData().indexOf(this._selectedRelation());
            if (index != -1) {
                this._gridData.update(grid => {
                    grid.splice(index, 1);
                    return grid;
                });
                if (this._gridData().length > 0) {
                    if (this._gridData().length == index) {
                        this._selectedRelationIndex.update(i => i - 1);
                    }
                    let dataGrid = this.dataGrid().getGridInstance();
                    dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
                    this._selectedRelation.set(this._gridData()[this._selectedRelationIndex()]);
                } else {
                    this._selectedRelationIndex.set(0);
                    this._selectedRelation.set({});
                }
                this.domain.dmData.update(dmData => {
                    dmData.items = lodash.cloneDeep(this._gridData());
                    return dmData;
                });
                this.domain.makeDmCopy();
            }
        }
    }

    valueChanged(e: ValueChangedEvent) {
        this._selectedRelation.update(rel => {
            rel.partNumber = e.value.toUpperCase();
            return rel;
        });
        this.domain.updateRelationDataEditFlag(true);
        if (this._selectedRelation().partNumber) {
            let params: ItemMasterRequestDTO = {
                "partNumber":                  this._selectedRelation().partNumber ? ( this._selectedRelation().partNumber ).toUpperCase() : this._selectedRelation().partNumber,
                "businessUnit":                this.userData.businessUnit,
                "fetchFlowableCustomElements": false
            };
            this.relationService.getItemMaster(params).subscribe(data =>{
                if (data.itemMaster) {
                    this.showManualPartNumberChangeInGrid(data.itemMaster);
                } else {
                    this.showManualPartNumberChangeInGrid({partNumber: this._selectedRelation().partNumber});
                }
            } );
        } else {
            this.showManualPartNumberChangeInGrid({});
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    const dmData = this.domain.dmData();
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.lang().WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable.set(true);
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
        }
        return true;
    }

    showManualPartNumberChangeInGrid( rec: any) {
        const dmData = this.domain.dmData();
        this._gridData.update(grid => {
            grid[this._selectedRelationIndex()].partNumber = rec.partNumber;
            grid[this._selectedRelationIndex()].partDesc = rec.partDesc;
            grid[this._selectedRelationIndex()].designAuthority = rec.designAuthority;
            grid[this._selectedRelationIndex()].partGroup = rec.partGroup;
            grid[this._selectedRelationIndex()].commRefNum = rec.commRefNum;
            grid[this._selectedRelationIndex()].partCriticalityCode = rec.partCriticalityCode;
            grid[this._selectedRelationIndex()].partBuyer = rec.partBuyer;
            grid[this._selectedRelationIndex()].partPlanner = rec.partPlanner;
            grid[this._selectedRelationIndex()].dmsn = dmData.dmRecord.dmsn;
            grid[this._selectedRelationIndex()].businessUnit = this.userData.businessUnit;
            grid[this._selectedRelationIndex()].whoModified = this.userData.loginId;
            grid[this._selectedRelationIndex()].dateModified = dateToFrmtDate(this.todayDate());
            return grid;
        });
        let index =  this.modifiedList.findIndex(row => this._selectedRelation().GDmItemMasterRelPk == row.GDmItemMasterRelPk);
        if(index==-1) {
            this.modifiedList.push(this._gridData()[this._selectedRelationIndex()]);
        } else {
            this.modifiedList[index] = lodash.cloneDeep(this._gridData()[this._selectedRelationIndex()]);
        }
    }
}
