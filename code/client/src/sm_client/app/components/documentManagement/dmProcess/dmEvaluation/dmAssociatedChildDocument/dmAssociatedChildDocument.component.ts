import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, AfterViewInit, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedChildDocumentService } from './dmAssociatedChildDocument.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmChildDocsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dmChildDocsResponseDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmProcessCommonController } from '../../dmProcessCommon.controller';
import { DmNumberFindFormComponent, DmNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dmNumberFindForm/dmNumberFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { DmChildDocsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmChildDocsRequestDTO.model';
import { DmChildDocs } from 'src/sm_client/app/common/dataservice/domain/dmChildDocs.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TipAuditTrailComponent } from 'src/sm_client/app/components/tipProcessComponents/tip-audit-trail/tip-audit-trail.component';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { copyProperties, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { DxTextBoxModule } from 'devextreme-angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
    selector: 'dm-associated-child-document',
    templateUrl: './dmAssociatedChildDocument.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DmNumberFindFormComponent,
        TipAuditTrailComponent,
        DxTextBoxModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmAssociatedChildDocument extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmChildDocsResponseDTO, DmProcessDomain, DmAssociatedChildDocumentService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedChildDocumentService;

    // Signal properties (internal use)
    private _selectedRelationIndex = signal<number>(0);
    private _selectedRelation = signal<DmChildDocsResponseDTO>({});
    private _selectedRelationOriginalData = signal<DmChildDocsResponseDTO>({});
    _relationIsScreenReadOnly = signal<boolean>(false);
    _isCreatingNewRelation = signal<boolean>(false);
    _disableDeleteButton = signal<boolean>(false);
    _selectMultipleRelation = signal<boolean>(false);
    _gridData = signal<DmChildDocsResponseDTO[]>([]);
    _gridConfig = signal<TipGridConfig<DmChildDocsResponseDTO>>(null);

    // Interface-compatible getters/setters
    get selectedRelationIndex(): number { return this._selectedRelationIndex(); }
    set selectedRelationIndex(value: number) { this._selectedRelationIndex.set(value); }

    get selectedRelation(): DmChildDocsResponseDTO { return this._selectedRelation(); }
    set selectedRelation(value: DmChildDocsResponseDTO) { this._selectedRelation.set(value); }

    get selectedRelationOriginalData(): DmChildDocsResponseDTO { return this._selectedRelationOriginalData(); }
    set selectedRelationOriginalData(value: DmChildDocsResponseDTO) { this._selectedRelationOriginalData.set(value); }

    get relationIsScreenReadOnly(): boolean { return this._relationIsScreenReadOnly(); }
    set relationIsScreenReadOnly(value: boolean) { this._relationIsScreenReadOnly.set(value); }

    get isCreatingNewRelation(): boolean { return this._isCreatingNewRelation(); }
    set isCreatingNewRelation(value: boolean) { this._isCreatingNewRelation.set(value); }

    get disableDeleteButton(): boolean { return this._disableDeleteButton(); }
    set disableDeleteButton(value: boolean) { this._disableDeleteButton.set(value); }

    get selectMultipleRelation(): boolean { return this._selectMultipleRelation(); }
    set selectMultipleRelation(value: boolean) { this._selectMultipleRelation.set(value); }

    get gridData(): DmChildDocsResponseDTO[] { return this._gridData(); }
    set gridData(value: DmChildDocsResponseDTO[]) { this._gridData.set(value); }

    get gridConfig(): TipGridConfig<DmChildDocsResponseDTO> { return this._gridConfig(); }
    set gridConfig(value: TipGridConfig<DmChildDocsResponseDTO>) { this._gridConfig.set(value); }

    gridHelper: GridHelper;
    gridContainer: string;
    gridContainerGenericName: string;

    parentDocument = signal<string>('');
    stateName: string;
    todayDate = signal<Date>(new Date());
    dataGrid = viewChild.required<GridComponent>("dmAssociatedChildDocumentGrid");
    dmNumberFindForm = new LazyLoadedChildHelper<DmNumberFindFormComponent>();
    dmNumberFindFormRef = viewChild<DmNumberFindFormComponent>(DmNumberFindFormComponent);
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    auditTrailComponentRef = viewChild<TipAuditTrailComponent>(TipAuditTrailComponent);

    constructor(relationService: DmAssociatedChildDocumentService, DmProcessDomain: DmProcessDomain, DmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, protected router: Router, private featureFlagService: FeatureFlagService) {
        super("dmAssociatedChildDocument", DmProcessDomain, tipSharedService, DmProcessService, notificationService, router);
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
        const dmNumberForm = this.dmNumberFindFormRef();
        if (dmNumberForm) {
            this.dmNumberFindForm.componentSetter(dmNumberForm);
        }

        const auditTrail = this.auditTrailComponentRef();
        if (auditTrail) {
            this.auditTrailComponent.componentSetter(auditTrail);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this._gridData.set([]);
        this._selectedRelation.set({});
        this.gridContainer = "dmAssociatedChildDocument";
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.DM_ASSOCIATED_GRID_SAVE_FIX)) {
            this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.DM_EVALUATION_ASSOCIATED_CHILD_DOC_GRID_GENERIC_NAME;
        }
        this._selectedRelationIndex.set(0);
        this._isCreatingNewRelation.set(false);
        this.domain.updateRelationDataEditFlag(false);
        this.todayDate.set(new Date());
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.updateParentDocument();
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this._gridConfig.set(this.getGridConfig());
        });

        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.selectedRecordChanged();
        });
        this.subscribeToEventQueueService(this.domain, "DM_SAVE_CHANGES", () => {
            this.saveData();
        });
        this.subscribeToEventQueueService(this.domain, "DM_CANCEL_CHANGES", () => {
            this.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, "DM_PROCESS_SAVE", () => {
            this.process();
        });

        super.recordLockCheck();
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid().getGridInstance());
        this._gridConfig.set(this.getGridConfig());
        this.loadGridData();
        this.auditTrailComponent.loadComponent();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    selectedRecordChanged(): void {
        this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        this.updateParentDocument();
    }

    updateParentDocument(): void {
        const dmData = this.domain.dmData();
        this.parentDocument.set(dmData.dmRecord.parentDocument);
    }

    dataUpdated(): void {
        this.domain.saveDataDisable.set(false);
        this.updateParentDocument();
    }

    setEditingAccess(): void {
        const dmData = this.domain.dmData();
        const accessType = lodash.get(this.userData, 'menuAccessMap.DMtsEvaluation659.accessType');
        const dmStatus = dmData.dmRecord.dmStatus;
        const dmDocBu = dmData.dmRecord.businessUnit;

        const isEditable = accessType === 'E'
            && !this.domain.screenViewOnly()
            && this.hasTypeEditAccess()
            && dmDocBu === this.userData.businessUnit
            && (dmStatus === "WE" || this.isEditableForDmDocWhereStatusIsNotWE(dmStatus));

        this._relationIsScreenReadOnly.set(!isEditable);
    }

    isEditableForDmDocWhereStatusIsNotWE(dmStatus: string): boolean {
        const dmData = this.domain.dmData();
        const pwAdmin = this.domain.pwAdmin();
        return [ "WA", "WR", "REL" ].includes(dmStatus) && pwAdmin.alwEditWoRev == 'T'
            && lodash.get(dmData, 'dmType.editParentdocWoReverse') == 'T'
            && lodash.get(dmData, 'dmType.useAsFillInTemplate') == 'F';
    }

    loadGridData(): void {
        this._gridConfig.set(this.getGridConfig());
        const dmData = this.domain.dmData();
        if (this.domain.dmData && dmData.childDocs && dmData.childDocs.length > 0) {
            this._gridData.set(dmData.childDocs);
        } else {
            this._gridData.set([]);
        }
    }

    process(): void {
        const dmData = this.domain.dmData();
        let params: DmDocumentRequestDTO = {
            'dmsn':         dmData.dmRecord.dmsn,
            'businessUnit': dmData.dmRecord.businessUnit,
            'dmStatus':     dmData.dmRecord.dmStatus
        };
        this.dmProcessService.documentProcessToNextStatus(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.update(dmData => ({
                        ...dmData,
                        dmRecord: data.dmDocument
                    }));
                    const updatedDmData = this.domain.dmData();
                    if (updatedDmData.dmRecord.dmStatus === 'WA') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmapprovals'], {});
                    } else if (updatedDmData.dmRecord.dmStatus === 'WR') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease'], {});
                    } else if (updatedDmData.dmRecord.dmStatus === 'REL') {
                        this.navigate(['/app/documentmanagement/dmprocess/dmrelease'], {});
                    }
                }
            });
    }

    getGridConfig(): TipGridConfig<DmChildDocsResponseDTO> {
        let gridColumns = this.relationService.getGridColumns(this.lang());
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmChildDocsResponseDTO,
            DmProcessDomain, DmAssociatedChildDocumentService>(this, gridColumns, this.domain);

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

        gridConfig.onRowUpdating = (e) => {
            if ( ( e.oldData.childDmsn != e.newData.childDmsn ) && e.newData.childDmsn ) {
                e.cancel = firstValueFrom(this.getDmDocument(e.newData.childDmsn)).then(docTitle => {
                    e.key.childTitile = docTitle;
                    return Promise.resolve(false);
                }).catch(() => Promise.resolve(true));
            } else {
                e.cancel = Promise.resolve(false);
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: DmChildDocsResponseDTO): boolean {
        return !(this._relationIsScreenReadOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    openDmNumberFindForm(): void {
        this.dmNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    dmNumberFindFormGridClickOK(data: DmNumberFindFormEvent): void {
        const gridInstance = this.dataGrid().getGridInstance();
        const currentIndex = this._selectedRelationIndex();

        // Update cells directly in DevExtreme
        gridInstance.cellValue(currentIndex, 'childDmsn', data[0].dmsn);
        gridInstance.cellValue(currentIndex, 'childDocRev', data[0].docRev);
        gridInstance.cellValue(currentIndex, 'childTitile', data[0].docTitle);

        // Update _selectedRelation for validation
        const updatedRow = {
            ...this._selectedRelation(),
            childDmsn: data[0].dmsn,
            childDocRev: data[0].docRev,
            childTitile: data[0].docTitle
        };

        this._selectedRelation.set(updatedRow);
        this.domain.updateRelationDataEditFlag(true);
    }

    clickAddRelation(): void {
        this.messageDialogBoxService.show("PARENT_OWN_CHILD", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.addRelation("T");
            } else {
                this.addRelation("F");
            }
        });
    }

    addRelation(ownedByParent: string): void {
        this._isCreatingNewRelation.set(true);
        this.domain.updateRelationDataEditFlag(true);
        const dmData = this.domain.dmData();
        let newRelation: DmChildDocsResponseDTO = {
            "dmChildDocsPk":  0,
            "dmsn":           dmData.dmRecord.dmsn,
            "childDmsn":      null,
            "docRev":         dmData.dmRecord.docRev,
            "childDocRev":    null,
            "dateModified":   dateToFrmtDate(this.todayDate()),
            "whoModified":    this.userData.loginId,
            "reasonModified": null,
            "childUseGroup":  23,
            "ownedByParent":  ownedByParent,
            "dmStatus":       dmData.dmRecord.dmStatus,
            "businessUnit":   this.userData.businessUnit
        };
        this._gridData.update(grid => [...grid, newRelation]);
        this._selectedRelation.set(newRelation);
        this._selectedRelationIndex.set(this._gridData().length - 1);
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.selectRowsByIndexes([this._selectedRelationIndex()]);
    }

    cancelRelationChanges() {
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
        this.updateParentDocument();
    }

    saveRelationChanges(): void {
        if (!this.domain.saveDataDisable()) {
            this.saveData();
        } else {
            const dmData = this.domain.dmData();
            let selectedRecord: DmChildDocsResponseDTO = lodash.cloneDeep(this._selectedRelation());
            delete selectedRecord.dmStatus;
            
            if (selectedRecord.childDmsn) {
                let params: DmChildDocsRequestDTO = {
                    "dmsn":            dmData.dmRecord.dmsn,
                    "businessUnit":    dmData.dmRecord.businessUnit,
                    "dmChildDocsList": [selectedRecord]
                };
                this.tipSharedService.angularDataService.saveOrUpdateDmChildDocument(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this._isCreatingNewRelation.set(false);
                        this.domain.updateRelationDataEditFlag(false);
                        this.domain.dmData.update(dmData => ({
                            ...dmData,
                            childDocs: data.childDocs
                        }));
                        this.loadGridData();
                    }
                });
            } else {
                this.showWarningMessage("ENTER_VALID_DM_NUMBER");
            }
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
        let params: DmChildDocs = lodash.cloneDeep(this._selectedRelation());
        params.whoModified = this.userData.loginId;
        params.reasonModified = "D";
        this.tipSharedService.angularDataService.deleteDmChildDocument(params).subscribe(data => {
            if (!data.success) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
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
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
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

    dmNumberUpdated(options, event): void {
        // Let DevExtreme handle the grid cell update
        options.setValue(event.value);

        // Update _selectedRelation for validation
        const updatedRow = {
            ...this._selectedRelation(),
            childDmsn: event.value
        };

        this._selectedRelation.set(updatedRow);
        this.domain.updateRelationDataEditFlag(true);
    }

    cancelChanges(): void {
        const dmData = this.domain.dmData();
        const copyDmData = this.domain.copyDmData();
        if (this.domain.copyDmData && copyDmData.dmRecord && dmData.dmRecord.dmsn == copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable.set(true);
            this.domain.resetDmData();
        } else {
            this.domain.saveDataDisable.set(true);
        }
        this.cancelRelationChanges();
    }

    saveData(): void {
        const copyDmData = this.domain.copyDmData();
        if (this.domain.copyDmData && copyDmData.dmRecord && copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        const dmData = this.domain.dmData();
        let params: DmDocumentManagementRequestDTO = {};
        copyProperties(dmData.dmRecord, params);
        params.keywordsUpdated = false;
        if (this.domain.dmData && dmData.attachedDocuments && dmData.attachedDocuments.length > 0) {
            params.filename = dmData.attachedDocuments[0].filename;
        }
        params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
        this.relationService.saveOrUpdateDmDocument(params).subscribe(data => {
            if (data.message && data.message != "AUTO_PROCESS") {
                this.handleValidationErrors(data.message);
            } else if (data.dmDocument) {
                const currentDmData = this.domain.dmData();
                if (!currentDmData.dmRecord.dmsn) {
                    this.domain.dmResults.update(results => [...results, data.dmDocument]);
                    this.domain.getCurrentGridResults().push(data.dmDocument);
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    this.domain.selectedListRow.set(data.dmDocument);
                }
                this.domain.dmData.update(dmData => ({
                    ...dmData,
                    dmRecord: data.dmDocument
                }));
                //Original copy for use
                this.domain.createNewDisable.set(false);
                this.domain.deleteDisable.set(false);
                this.domain.saveDataDisable.set(true);
                this.domain.makeDmCopy();
                if (this.domain.relationDataEdited) {
                    this.saveRelationChanges();
                }
            }
        });
    }

    showAuditTrail(): void {
        const dmData = this.domain.dmData();
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("DM", dmData.dmRecord.dmsn, dmData.dmRecord.businessUnit)
            })

    }

    getDmDocument(childDmsn: number) {
        let params: DmDocumentRequestDTO = {
            "dmsn":         childDmsn,
            "businessUnit": this.userData.businessUnit
        };
        return this.relationService.getDmDocument(params).pipe(map(data => data.docTitle));
    }

    disableAddRelation(): boolean {
        return this.domain.relationDataEdited || this.relationIsScreenReadOnly || this.parentDocument() == 'F' || isNullOrUndefined(this.parentDocument());
    }
}
