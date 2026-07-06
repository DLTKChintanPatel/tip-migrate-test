import { Component, OnDestroy, OnInit, AfterViewInit, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedSuppliersService } from './dmAssociatedSuppliers.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmSupplierDTO } from 'src/sm_client/app/common/dataservice/dto/dmSupplierDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { FindSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findSupplierRequestDTO.model';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { DxTextBoxModule } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
    selector: 'dm-associated-suppliers',
    templateUrl: './dmAssociatedSuppliers.html',
    standalone: true,
    imports: [
        DxTextBoxModule,
        CommonModule,
        GridComponent,
        FormsModule,
        SupplierFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmAssociatedSuppliers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmSupplierDTO, DmProcessDomain, DmAssociatedSuppliersService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedSuppliersService;

    // Signal properties (internal use)
    protected _selectedRelationIndex = signal<number>(0);
    protected _selectedRelation = signal<DmSupplierDTO>({});
    protected _selectedRelationOriginalData = signal<DmSupplierDTO>({});
    protected _relationIsScreenReadOnly = signal<boolean>(false);
    protected _isCreatingNewRelation = signal<boolean>(false);
    protected _disableDeleteButton = signal<boolean>(false);
    protected _selectMultipleRelation = signal<boolean>(false);
    protected _gridData = signal<DmSupplierDTO[]>([]);
    protected _gridConfig = signal<TipGridConfig<DmSupplierDTO>>(null);

    // Interface-compatible getters/setters
    get selectedRelationIndex(): number { return this._selectedRelationIndex(); }
    set selectedRelationIndex(value: number) { this._selectedRelationIndex.set(value); }

    get selectedRelation(): DmSupplierDTO { return this._selectedRelation(); }
    set selectedRelation(value: DmSupplierDTO) { this._selectedRelation.set(value); }

    get selectedRelationOriginalData(): DmSupplierDTO { return this._selectedRelationOriginalData(); }
    set selectedRelationOriginalData(value: DmSupplierDTO) { this._selectedRelationOriginalData.set(value); }

    get relationIsScreenReadOnly(): boolean { return this._relationIsScreenReadOnly(); }
    set relationIsScreenReadOnly(value: boolean) { this._relationIsScreenReadOnly.set(value); }

    get isCreatingNewRelation(): boolean { return this._isCreatingNewRelation(); }
    set isCreatingNewRelation(value: boolean) { this._isCreatingNewRelation.set(value); }

    get disableDeleteButton(): boolean { return this._disableDeleteButton(); }
    set disableDeleteButton(value: boolean) { this._disableDeleteButton.set(value); }

    get selectMultipleRelation(): boolean { return this._selectMultipleRelation(); }
    set selectMultipleRelation(value: boolean) { this._selectMultipleRelation.set(value); }

    get gridData(): DmSupplierDTO[] { return this._gridData(); }
    set gridData(value: DmSupplierDTO[]) { this._gridData.set(value); }

    get gridConfig(): TipGridConfig<DmSupplierDTO> { return this._gridConfig(); }
    set gridConfig(value: TipGridConfig<DmSupplierDTO>) { this._gridConfig.set(value); }

    gridHelper: GridHelper;
    gridContainer: string;
    gridContainerGenericName: string;
    stateName: string;
    dataGrid = viewChild.required<GridComponent>("dmAssociatedSuppliersGrid");
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    supplierFindFormRef = viewChild<SupplierFindFormComponent>(SupplierFindFormComponent);
    userData: any;
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, relationService: DmAssociatedSuppliersService, DmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super("dmAssociatedSuppliers", DmProcessDomain, tipSharedService, dmProcessService, notificationService, router);
        this.relationService = relationService;
        this.domain = DmProcessDomain;
        this.angularDataService = angularDataService;
        this.userData = angularDataService.getUser().getUserData();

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
        const supplierForm = this.supplierFindFormRef();
        if (supplierForm) {
            this.supplierFindForm.componentSetter(supplierForm);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this._gridData.set([]);
        this._selectedRelation.set({});
        this.gridContainer = "dmAssociatedSuppliers";
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DM_ASSOCIATED_GRID_SAVE_FIX)) {
            this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_ASSOCIATED_SUPPLIERS_GRID_GENERIC_NAME;
        }
        this._selectedRelationIndex.set(0);
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
        this.setEditingAccess();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();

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

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid().getGridInstance());
        this._gridConfig.set(this.getGridConfig());
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        const dmData = this.domain.dmData();
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            dmData && dmData.dmRecord && this.checkStatus() &&
            this.domain.screenViewOnly() == false && this.hasTypeEditAccess()) {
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
        const suppliers = this.relationService.getRelationRecordList();
        this._gridData.set(suppliers);
    }

    getGridConfig(): TipGridConfig<DmSupplierDTO> {
        let gridColumns = this.getGridColumns(this.lang());
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmSupplierDTO,
            DmProcessDomain, DmAssociatedSuppliersService>(this, gridColumns, this.domain);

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
                this._selectedRelationOriginalData.set({...this._selectedRelation()});
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'supplier') {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.supplier = args.value;
                    this.domain.updateRelationDataEditFlag(true);
                };
            }else if(e.dataField == 'notification'){
                e.editorOptions.onValueChanged = (args) => {
                    if(args.value == true){
                        e.row.data.notification = 'T';
                    }else{
                        e.row.data.notification = 'F';
                    }
                    this.domain.updateRelationDataEditFlag(true);
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: DmSupplierDTO): boolean {
        return !(this._relationIsScreenReadOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this._isCreatingNewRelation.set(true);
        this.domain.updateRelationDataEditFlag(true);
        const dmData = this.domain.dmData();
        let newRelation: DmSupplierDTO = {
            "GDmVendorRelPk": 0,
            "dmsn":           dmData.dmRecord.dmsn,
            "supplier":       null,
            "siteCode":       null,
            "whoModified":    null,
            "dateModified":   null,
            "businessUnit":   this.userData.businessUnit,
            "notification":   "T",
        };
        this._gridData.update(grid => [...grid, newRelation]);
        this._selectedRelation.set(newRelation);
        this._selectedRelationIndex.set(this._gridData().length - 1);
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
    }

    cancelRelationChanges(): void {
        if (this._isCreatingNewRelation()) {
            this._gridData.update(grid => grid.slice(0, -1));
            if (this._gridData().length > 0) {
                this._selectedRelationIndex.set(0);
                this._selectedRelation.set(this._gridData()[this._selectedRelationIndex()]);
                let dataGrid = this.dataGrid().getGridInstance();
                dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
            }
        } else {
            this._selectedRelation.set(this._selectedRelationOriginalData());
            this._gridData.update(grid => {
                const newGrid = [...grid];
                newGrid[this._selectedRelationIndex()] = this._selectedRelationOriginalData();
                return newGrid;
            });
        }
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
    }

    isDuplicateAssociatedSupplier(selectedRelationIndex: number): boolean {
        /**
         ** this function was added here to handle the case when
         ** user tries to modify an existing record into duplicate of another existing relation
         */
        let nRelation = this._gridData().length;
        for(let idx=0; idx<nRelation; idx++){
            if(idx==selectedRelationIndex){
                continue;
            }
            if(this._gridData()[idx].supplier==this._gridData()[selectedRelationIndex].supplier && this._gridData()[idx].siteCode==this._gridData()[selectedRelationIndex].siteCode){
                return true;
            }
        }
        return false;
    }

    saveRelationChanges(): void {
        if(this.isDuplicateAssociatedSupplier(this._selectedRelationIndex())){
            this.showWarningMessage("DUPLICATE_SUPPLIER");
            return;
        }

        let dataToSave = [];
        if (this._gridData().length > 0) {
            let param_A: GDmVendorRel = {
                "GDmVendorRelPk":   this._gridData()[this._selectedRelationIndex()].GDmVendorRelPk ? this._gridData()[this._selectedRelationIndex()].GDmVendorRelPk : 0,
                "dmsn":             this._gridData()[this._selectedRelationIndex()].dmsn ? this._gridData()[this._selectedRelationIndex()].dmsn : 0,
                "supplier":         this._gridData()[this._selectedRelationIndex()].supplier,
                "siteCode":         this._gridData()[this._selectedRelationIndex()].siteCode,
                "businessUnit":     this.userData.businessUnit,
                "dmsnBusinessUnit": this._gridData()[this._selectedRelationIndex()].businessUnit,
                "notification":     this._gridData()[this._selectedRelationIndex()].notification
            };
            dataToSave.push(param_A);
        }
        if (dataToSave.length > 0) {
            const dmData = this.domain.dmData();
            let params: GDmVendorRelRequestDTO = {
                "dmsn":            dmData.dmRecord.dmsn,
                "dmVendorRelList": [...dataToSave],
                "businessUnit":    this.userData.businessUnit
            };
            if (params.dmsn > 0) {
                this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                    if ((data.message != "RECORD_UPDATE") && (data.message != "RECORD_SAVE")) {
                        this.showWarningMessage(data.message);
                    } else {
                        this._isCreatingNewRelation.set(false);
                        this.domain.updateRelationDataEditFlag(false);
                        const savedIndex = this._selectedRelationIndex();
                        this._gridData.update(grid => {
                            const newGrid = [...grid];
                            newGrid[savedIndex] = {
                                ...newGrid[savedIndex],
                                GDmVendorRelPk: data.dmVendorRel.GDmVendorRelPk,
                                whoModified: data.dmVendorRel.whoModified,
                                dateModified: data.dmVendorRel.dateModified,
                                siteCode: data.dmVendorRel.siteCode,
                                notification: data.dmVendorRel.notification
                            };
                            return newGrid;
                        });
                        this._selectedRelation.set(this._gridData()[savedIndex]);
                        this.domain.dmData.update(dmData => ({
                            ...dmData,
                            suppliers: [...this._gridData()],
                            dmNotoficationsList: data.dmNotifications
                        }));
                        this.domain.makeDmCopy();
                    }
                });
            } else {
                this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
            }
        } else {
            this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
        }
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        const dmData = this.domain.dmData();
        let vendorRelToSave: GDmVendorRel = {
            "supplier":     this._gridData()[this._selectedRelationIndex()].supplier,
            "siteCode":     this._gridData()[this._selectedRelationIndex()].siteCode,
            "dmsn":         dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };
        let params: GDmVendorRelRequestDTO = {
            "dmsn":                     dmData.dmRecord.dmsn,
            "dmVendorRelList":          [vendorRelToSave],
            "businessUnit":             this.userData.businessUnit,
            "dmsnBusinessUnit":         dmData.dmRecord.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.dmNotifications){
                    this.domain.dmData.update(dmData => ({
                        ...dmData,
                        dmNotoficationsList: data.dmNotifications
                    }));
                }
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
        if (this._gridData() && this._gridData().length > 0) {
            let index = this._gridData().indexOf(this._selectedRelation());
            if (index != -1) {
                this._gridData.update(grid => grid.filter((_, i) => i !== index));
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
            }
        }
        this.domain.updateRelationDataEditFlag(false);
        this.domain.dmData.update(dmData => ({
            ...dmData,
            suppliers: [...this._gridData()]
        }));
        this.domain.makeDmCopy();
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'dmAssociatedSuppliersGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"],
                "cellTemplate": "supplierViewTemplate",
                "editCellTemplate": "supplierEditTemplate",
            },
            {
				"id":	'dmAssociatedSuppliersGrid2',
                "alignment":    'center',
                "dataField":    'vname',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid3',
                "alignment":    'center',
                "dataField":    'siteCode',
                "dataType":     'string',
                "caption":      lang["SITE_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly',
                "visible":      this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'? true : false,
            },
            {
				"id":	'dmAssociatedSuppliersGrid4',
                "alignment":    'center',
                "dataField":    'srCategory',
                "dataType":     'string',
                "caption":      lang["SR_CATEGORY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid5',
                "alignment":    'center',
                "dataField":    'vtype',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid6',
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid7',
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid8',
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang["NOTIFICATION"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": (rowData, value) => {
                    var newValue = (value == true ? 'T' : 'F');
                    rowData.notification = newValue;
                }
            }
            
        ];
        return columns;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    const dmData = this.domain.dmData();
                    //Need to show warning when user wants to navigate to different screen without creating a DM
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
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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

    supplierChanged(e: ValueChangedEvent): void {
        let supplierCode = e.value.toUpperCase();
        let params: FindSupplierRequestDTO = {
            "supplier":     supplierCode,
            "businessUnit": this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.findSupplierList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.gVendorDataList && data.gVendorDataList.length > 0) {
                this.supplierFindFormGridClickOK(data.gVendorDataList);
            }
        });
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(element => element.showFindForm());
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        this._gridData.update(grid => {
            const newGrid = [...grid];
            newGrid[this._selectedRelationIndex()] = {
                ...newGrid[this._selectedRelationIndex()],
                supplier: selectedRow[0].supplierNumber,
                siteCode: selectedRow[0].siteCode,
                srCategory: selectedRow[0].srCategory,
                vname: selectedRow[0].vName,
                vtype: selectedRow[0].vType
            };
            return newGrid;
        });
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.refresh();
        this.domain.updateRelationDataEditFlag(true);
    }
}
