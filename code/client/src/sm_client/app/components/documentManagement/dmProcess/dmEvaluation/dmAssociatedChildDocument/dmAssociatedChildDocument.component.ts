// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmAssociatedChildDocumentService } from './dmAssociatedChildDocument.service';
import { DmProcessService } from '../../dmProcess.service';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { DmChildDocsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/DmChildDocsResponseDTO.model';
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

@Component({
    selector: 'dm-associated-child-document',
    templateUrl: './dmAssociatedChildDocument.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class DmAssociatedChildDocument extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmChildDocsResponseDTO, DmProcessDomain, DmAssociatedChildDocumentService> {

    domain: DmProcessDomain;
    relationService: DmAssociatedChildDocumentService;
    selectedRelationIndex: number;
    selectedRelation: DmChildDocsResponseDTO;
    selectedRelationOriginalData: DmChildDocsResponseDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmChildDocsResponseDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmChildDocsResponseDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    parentDocument: string;
    stateName: string;
    todayDate: Date;
    @ViewChild("dmAssociatedChildDocumentGrid") dataGrid: GridComponent;
    dmNumberFindForm = new LazyLoadedChildHelper<DmNumberFindFormComponent>();
    @ViewChild(DmNumberFindFormComponent) set dmNumberFindFormInit(element: DmNumberFindFormComponent) {
        this.dmNumberFindForm.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }

    constructor(relationService: DmAssociatedChildDocumentService, DmProcessDomain: DmProcessDomain, DmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, private router: Router) {
        super("dmAssociatedChildDocument", DmProcessDomain, tipSharedService, DmProcessService, notificationService);
        this.relationService = relationService;
        this.domain = DmProcessDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = "dmAssociatedChildDocument";
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.todayDate = new Date();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.updateParentDocument();
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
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
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    selectedRecordChanged(): void {
        this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        this.updateParentDocument();
    }

    updateParentDocument(): void {
        this.parentDocument = this.domain.dmData.dmRecord.parentDocument;
    }

    dataUpdated(): void {
        this.domain.saveDataDisable = false;
        this.updateParentDocument();
    }

    setEditingAccess(): void {
        let accessType = lodash.get(this.userData, 'menuAccessMap.DMtsEvaluation659.accessType');
        let dmStatus = lodash.get(this.domain, 'dmData.dmRecord.dmStatus');
        let dmDocBu = lodash.get(this.domain, 'dmData.dmRecord.businessUnit');
        this.relationIsScreenReadOnly = !(accessType == 'E' && this.domain.screenViewOnly == false
            && this.hasTypeEditAccess() && dmDocBu == this.userData.businessUnit
            && (dmStatus == "WE" || this.isEditableForDmDocWhereStatusIsNotWE(dmStatus)));
    }

    isEditableForDmDocWhereStatusIsNotWE(dmStatus: string): boolean {
        return [ "WA", "WR", "REL" ].includes(dmStatus) && this.domain.pwAdmin.alwEditWoRev == 'T'
            && lodash.get(this.domain, 'dmData.dmType.editParentdocWoReverse') == 'T'
            && lodash.get(this.domain, 'dmData.dmType.useAsFillInTemplate') == 'F';
    }

    loadGridData(): void {
        this.gridConfig = this.getGridConfig();
        if (this.domain.dmData && this.domain.dmData.childDocs && this.domain.dmData.childDocs.length > 0) {
            this.gridData = this.domain.dmData.childDocs;
        } else {
            this.gridData = [];
        }
    }

    process(): void {
        let params: DmDocumentRequestDTO = {
            'dmsn':         this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus':     this.domain.dmData.dmRecord.dmStatus
        };
        this.dmProcessService.documentProcessToNextStatus(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.setProcessEnabled(true);
                    this.domain.dmData.dmRecord = data.dmDocument;
                    if (this.domain.dmData.dmRecord.dmStatus === 'WA') {
                        this.router.navigate([this.navigationService.getRouteForState('app.documentmanagement.dmapprovals')]));
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'WR') {
                        this.router.navigate([this.navigationService.getRouteForState('app.documentmanagement.dmrelease')]));
                    } else if (this.domain.dmData.dmRecord.dmStatus === 'REL') {
                        this.router.navigate([this.navigationService.getRouteForState('app.documentmanagement.dmrelease')]));
                    }
                }
            });
    }

    getGridConfig(): TipGridConfig<DmChildDocsResponseDTO> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmChildDocsResponseDTO,
            DmProcessDomain, DmAssociatedChildDocumentService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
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
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    openDmNumberFindForm(): void {
        this.dmNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    dmNumberFindFormGridClickOK(data: DmNumberFindFormEvent): void {
        this.gridData[this.selectedRelationIndex].childDmsn = data[0].dmsn;
        this.gridData[this.selectedRelationIndex].childDocRev = data[0].docRev;
        this.gridData[this.selectedRelationIndex].childTitile = data[0].docTitle;
        this.domain.relationDataEdited = true;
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
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmChildDocsResponseDTO = {
            "dmChildDocsPk":  0,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "childDmsn":      null,
            "docRev":         this.domain.dmData.dmRecord.docRev,
            "childDocRev":    null,
            "dateModified":   dateToFrmtDate(this.todayDate),
            "whoModified":    this.userData.loginId,
            "reasonModified": null,
            "childUseGroup":  23,
            "ownedByParent":  ownedByParent,
            "dmStatus":       this.domain.dmData.dmRecord.dmStatus,
            "businessUnit":   this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.updateParentDocument();
    }

    saveRelationChanges(): void {
        if (!this.domain.saveDataDisable) {
            this.saveData();
        } else {
            let subObject: DmChildDocsResponseDTO[] = [];
            let selectedRecord: DmChildDocsResponseDTO = {};
            selectedRecord = lodash.cloneDeep(this.selectedRelation);
            delete selectedRecord.dmStatus;
            subObject.push(selectedRecord);
            let params: DmChildDocsRequestDTO = {
                "dmsn":            this.domain.dmData.dmRecord.dmsn,
                "businessUnit":    this.domain.dmData.dmRecord.businessUnit,
                "dmChildDocsList": subObject
            };

            if (selectedRecord.childDmsn) {
                this.tipSharedService.angularDataService.saveOrUpdateDmChildDocument(params).subscribe(data => {
                    // TODO: Fix hlog usage - $log.info("saveOrUpdateDmChildDocument: ", data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                        this.domain.dmData.childDocs = data.childDocs;
                        this.loadGridData();
                    }
                });
            } else {
                this.showWarningMessage("ENTER_VALID_GROUP_ID");
            }
        }
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: DmChildDocs = lodash.cloneDeep(this.selectedRelation);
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
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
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
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                    }
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (!transitionInfo.goingToState.includes("dmprocess") || transitionInfo.goingToState.includes("dmprocess.dmlist")) {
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
        options.setValue(event.value);
        this.domain.relationDataEdited = true;
    }

    cancelChanges(): void {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.dmData.dmRecord.dmsn == this.domain.copyDmData.dmRecord.dmsn) {
            this.domain.saveDataDisable = true;
            this.domain.resetDmData();
        } else {
            this.domain.saveDataDisable = true;
        }
        this.cancelRelationChanges();
    }

    saveData(): void {
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn) {
            this.unlockDocument();
        }
        let params: DmDocumentManagementRequestDTO = {};
        copyProperties(this.domain.dmData.dmRecord, params);
        params.keywordsUpdated = false;
        if (this.domain.dmData && this.domain.dmData.attachedDocuments && this.domain.dmData.attachedDocuments.length > 0) {
            params.filename = this.domain.dmData.attachedDocuments[0].filename;
        }
        params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
        this.relationService.saveOrUpdateDmDocument(params).subscribe(data => {
            if (data.message && data.message != "AUTO_PROCESS") {
                this.handleValidationErrors(data.message);
            } else if (data.dmDocument) {
                if (!this.domain.dmData.dmRecord.dmsn) {
                    this.domain.dmResults.push(data.dmDocument);
                    this.domain.getCurrentGridResults().push(data.dmDocument);
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                    this.domain.selectedListRow = data.dmDocument;
                }
                this.domain.dmData.dmRecord = data.dmDocument;
                //Original copy for use
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.makeDmCopy();
                if (this.domain.relationDataEdited) {
                    this.saveRelationChanges();
                }
            }
        });
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("DM", this.domain.dmData.dmRecord.dmsn, this.domain.dmData.dmRecord.businessUnit)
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
        return this.domain.relationDataEdited || this.relationIsScreenReadOnly || this.parentDocument == 'F' || isNullOrUndefined(this.parentDocument);
    }
}
