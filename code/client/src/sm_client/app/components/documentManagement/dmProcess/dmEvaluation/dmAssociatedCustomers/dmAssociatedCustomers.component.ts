import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, AfterViewInit, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmAssociatedCustomerService } from './dmAssociatedCustomers.service';
import { DmCustomersDTO } from 'src/sm_client/app/common/dataservice/dto/dmCustomersDTO.model';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { FindFormCustomerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FindFormCustomerResponseDTO } from 'src/sm_client/app/common/dataservice/dto/FindFormCustomerResponseDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GDmCustomerRelRequestDTO } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRelRequestDTO.model';
import { GDmCustomerRel } from 'src/sm_client/app/common/dataservice/domain/gDmCustomerRel.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { DxTextBoxModule } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
    selector: 'dm-associated-customers',
    templateUrl: './dmAssociatedCustomers.html',
    standalone: true,
    imports: [
        DxTextBoxModule,
        CommonModule,
        GridComponent,
        FormsModule,
        CustomerFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmAssociatedCustomers extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmCustomersDTO, DmProcessDomain, DmAssociatedCustomerService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedCustomerService;

    // Signal properties (internal use)
    protected _selectedRelationIndex = signal<number>(0);
    protected _selectedRelation = signal<DmCustomersDTO>({});
    protected _selectedRelationOriginalData = signal<DmCustomersDTO>({});
    protected _relationIsScreenReadOnly = signal<boolean>(false);
    protected _isCreatingNewRelation = signal<boolean>(false);
    protected _disableDeleteButton = signal<boolean>(false);
    protected _selectMultipleRelation = signal<boolean>(false);
    protected _gridData = signal<DmCustomersDTO[]>([]);
    protected _gridConfig = signal<TipGridConfig<DmCustomersDTO>>(null);

    // Interface-compatible getters/setters
    get selectedRelationIndex(): number { return this._selectedRelationIndex(); }
    set selectedRelationIndex(value: number) { this._selectedRelationIndex.set(value); }

    get selectedRelation(): DmCustomersDTO { return this._selectedRelation(); }
    set selectedRelation(value: DmCustomersDTO) { this._selectedRelation.set(value); }

    get selectedRelationOriginalData(): DmCustomersDTO { return this._selectedRelationOriginalData(); }
    set selectedRelationOriginalData(value: DmCustomersDTO) { this._selectedRelationOriginalData.set(value); }

    get relationIsScreenReadOnly(): boolean { return this._relationIsScreenReadOnly(); }
    set relationIsScreenReadOnly(value: boolean) { this._relationIsScreenReadOnly.set(value); }

    get isCreatingNewRelation(): boolean { return this._isCreatingNewRelation(); }
    set isCreatingNewRelation(value: boolean) { this._isCreatingNewRelation.set(value); }

    get disableDeleteButton(): boolean { return this._disableDeleteButton(); }
    set disableDeleteButton(value: boolean) { this._disableDeleteButton.set(value); }

    get selectMultipleRelation(): boolean { return this._selectMultipleRelation(); }
    set selectMultipleRelation(value: boolean) { this._selectMultipleRelation.set(value); }

    get gridData(): DmCustomersDTO[] { return this._gridData(); }
    set gridData(value: DmCustomersDTO[]) { this._gridData.set(value); }

    get gridConfig(): TipGridConfig<DmCustomersDTO> { return this._gridConfig(); }
    set gridConfig(value: TipGridConfig<DmCustomersDTO>) { this._gridConfig.set(value); }

    gridHelper: GridHelper;
    gridContainer: string;
    gridContainerGenericName: string;
    stateName: string;
    todayDate = signal<Date>(new Date());
    dataGrid = viewChild.required<GridComponent>("dmAssociatedCustomerGrid");
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormRef = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);

    constructor(relationService: DmAssociatedCustomerService, DmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super("dmAssociatedCustomers", DmProcessDomain, tipSharedService, dmProcessService, notificationService, router);
        this.relationService = relationService;
        this.domain = DmProcessDomain;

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
        const customerForm = this.customerFindFormRef();
        if (customerForm) {
            this.customerFindForm.componentSetter(customerForm);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this._gridData.set([]);
        this._selectedRelation.set({});
        this.gridContainer = "dmAssociatedCustomers";
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DM_ASSOCIATED_GRID_SAVE_FIX)) {
            this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_ASSOCIATED_CUSTOMERS_GRID_GENERIC_NAME;
        }
        this._selectedRelationIndex.set(0);
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
        this.todayDate.set(new Date());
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
        this._gridData.set(this.relationService.getRelationRecordList());
    }

    getGridConfig(): TipGridConfig<DmCustomersDTO> {
        let gridColumns = this.relationService.getGridColumns(this.lang());
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmCustomersDTO,
            DmProcessDomain, DmAssociatedCustomerService>(this, gridColumns, this.domain);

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
                this._selectedRelationOriginalData.set(lodash.cloneDeep(this._selectedRelation()));
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'siteId') {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.siteId = args.value;
                    this.domain.updateRelationDataEditFlag(true);
                    let customerNumber = e.row.data.customerNumber;
                    let siteId = e.row.data.siteId;
                    this.getCustomerAndSite(customerNumber, siteId).then(customer => {
                        this.setAssociateFieldsFromCustomer(e.row.data, customer, !siteId);
                    });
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

    getCustomerAndSite(customerNumber: string, siteId: number): Promise<FindFormCustomerResponseDTO> {
        if (!customerNumber) {
            return Promise.resolve(null);
        }

        let params: FindFormCustomerRequestDTO = {
            "customer":           customerNumber,
            "siteId":             siteId,
            "businessUnit":       this.userData.businessUnit,
            "siteIdSpecificSite": true
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getCustomerList(params))
            .then(data => {
                return (data.customerList && data.customerList.length > 0) ? data.customerList[0] : null;
            });
    }

    setAssociateFieldsFromCustomer(row: DmCustomersDTO, customer: FindFormCustomerResponseDTO, ignoreAssociatedSiteFields: boolean): void {
        if (customer) {
            row.customerName = customer.customerName;
            if (!ignoreAssociatedSiteFields) {
                row.institution = customer.institution;
                row.state = customer.state;
                row.address1 = customer.address1;
                row.address2 = customer.address2;
                row.address3 = customer.address3;
                row.address4 = customer.address4;
            } else {
                row.institution = null;
                row.state = null;
                row.address1 = null;
                row.address2 = null;
                row.address3 = null;
                row.address4 = null;
            }
            row.dateModified = dateToFrmtDate(this.todayDate());
            row.whoModified = this.userData.loginId;
        } else {
            row.customerName = null;
            row.customerPk = null;
            row.institution = null;
            row.state = null;
            row.address1 = null;
            row.address2 = null;
            row.address3 = null;
            row.address4 = null;
            row.dateModified = dateToFrmtDate(this.todayDate());
            row.whoModified = this.userData.loginId;
        }
    }

    showFindFormEllipsis(data: DmCustomersDTO): boolean {
        return !(this._relationIsScreenReadOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this._isCreatingNewRelation.set(true);
        this.domain.updateRelationDataEditFlag(true);
        let newRelation: DmCustomersDTO = {
            "dmDocumentPk":   null,
            "customerNumber": null,
            "customerPk":     null,
            "customerName":   null,
            "whoModified":    null,
            "dateModified":   null,
            "siteId":         null,
            "institution":    null,
            "state":          null,
            "address1":       null,
            "address2":       null,
            "address3":       null,
            "address4":       null,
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
            this._gridData.update(grid => {
                const newGrid = [...grid];
                newGrid[this._selectedRelationIndex()] = this._selectedRelationOriginalData();
                return newGrid;
            });
            this._selectedRelation.set(this._selectedRelationOriginalData());
        }
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
    }

    saveRelationChanges(): void {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.saveEditData().then(() => {
            let dataToSave = [];
            let list: GDmCustomerRel = {
                "dmDocumentPk": this._gridData()[this._selectedRelationIndex()].dmDocumentPk,
                "siteId":       this._gridData()[this._selectedRelationIndex()].siteId,
                "businessUnit": this.userData.businessUnit,
                "customer":     this._gridData()[this._selectedRelationIndex()].customerNumber,
                "notification": this._gridData()[this._selectedRelationIndex()].notification,
            };
            dataToSave.push(list);
            if (dataToSave.length > 0) {
                const dmData = this.domain.dmData();
                let params: GDmCustomerRelRequestDTO = {
                    "dmDocumentPk":      dmData.dmRecord.dmDocumentPk,
                    "dmCustomerRelList": lodash.cloneDeep(dataToSave),
                    "businessUnit":     this.userData.businessUnit,
                    "dmsn":            dmData.dmRecord.dmsn,
                };
                if (params.dmDocumentPk > 0) {
                    this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message);
                        } else {
                            // let index = this.gridData.indexOf(this.selectedRelation);
                            // if(index != -1) {
                            //     this.gridData[index] = data.caTypeTaskPlanTempRelRecord;
                            // }
                            this._gridData.update(grid => {
                                const newGrid = [...grid];
                                newGrid[this._selectedRelationIndex()] = {
                                    ...newGrid[this._selectedRelationIndex()],
                                    whoModified: this.userData.loginId,
                                    dateModified: dateToFrmtDate(this.todayDate())
                                };
                                return newGrid;
                            });
                            this._selectedRelation.set(this._gridData()[this._selectedRelationIndex()]);
                            this._isCreatingNewRelation.set(false);
                            this.domain.updateRelationDataEditFlag(false);
                            this.domain.dmData.update(dmData => {
                                dmData.customers = lodash.cloneDeep(this._gridData());
                                dmData.dmNotoficationsList = data.dmNotifications;
                                return dmData;
                            });
                            this.domain.makeDmCopy();
                        }
                    });
                } else {
                    this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
                }
            } else {
                this.showWarningMessage("ENTER_VALID_DOCUMENT_NUMBER");
            }
        });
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
        const row = this._gridData()[this._selectedRelationIndex()] as any;
        let params: GDmCustomerRel = {
            "dmDocumentPk":     dmData.dmRecord.dmDocumentPk,
            "gCustomerPk":      row.gCustomerPk ?? row.gcustomerPk ?? row.GCustomerPk,
            "customer":         row.customerNumber,
            "siteId":           row.siteId,
            "businessUnit":     this.userData.businessUnit,
            "whoModified":      this.userData.loginId,
            "dateModified":     dateToFrmtDate(this.todayDate()),
            "dmsn":            dmData.dmRecord.dmsn,
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if(data.dmNotifications){
                    this.domain.dmData.update(dmData => {
                        dmData.dmNotoficationsList = data.dmNotifications;
                        return dmData;
                    });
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
            customers: lodash.cloneDeep(this._gridData())
        }));
        this.domain.makeDmCopy();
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

    customerChanged(e: ValueChangedEvent): void {
        this._selectedRelation.update(rel => {
            rel.customerNumber = e.value.toUpperCase();
            return rel;
        });
        this.domain.updateRelationDataEditFlag(true);
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(res: CustomerFindFormEvent) {
        this._gridData.update(grid => {
            grid[this._selectedRelationIndex()].customerNumber = res[0].customer;
            grid[this._selectedRelationIndex()].customerName = res[0].customerName;
            grid[this._selectedRelationIndex()].siteId = res[0].siteId;
            grid[this._selectedRelationIndex()].institution = res[0].institution;
            grid[this._selectedRelationIndex()].state = res[0].state;
            grid[this._selectedRelationIndex()].address1 = res[0].address1;
            grid[this._selectedRelationIndex()].address2 = res[0].address2;
            grid[this._selectedRelationIndex()].address3 = res[0].address3;
            grid[this._selectedRelationIndex()].address4 = res[0].address4;
            grid[this._selectedRelationIndex()].dateModified = dateToFrmtDate(this.todayDate());
            grid[this._selectedRelationIndex()].whoModified = this.userData.loginId;
            return grid;
        });
        this.domain.updateRelationDataEditFlag(true);
    }
}
