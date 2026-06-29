import { Component, OnDestroy, OnInit, viewChild, signal, AfterViewInit, ChangeDetectionStrategy } from '@angular/core';
import { DmReleasedDocumentService } from './dmReleasedDocument.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmProcessService } from '../dmProcess.service';
import { DmProcessCommonController } from '../dmProcessCommon.controller';
import { DocumentFamilyTreeView } from 'src/sm_client/app/common/dataservice/dto/documentFamilyTreeView.model';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { DocumentFamilyViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model';
import { DocumentFamilyNodeView } from 'src/sm_client/app/common/dataservice/dto/documentFamilyNodeView.model';
import { CellClickEvent } from 'devextreme/ui/tree_list';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { TipChartNode, TipNodeViewComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component';
import { DmNotificationListRequestDTO } from 'src/sm_client/app/common/dataservice/service/dmNotificationListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
    selector: 'dm-released-document',
    templateUrl: './dmReleasedDocument.html',
    standalone: true,
    imports: [
        TipTreeListComponent,
        FormsModule,
        CommonModule,
        TipNodeViewComponent,
        TipDownloadFileComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmReleasedDocumentComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {

    chartWidth: string = "col-md-12";
    stateName: string;
    treeViewListGridContainer: string = "treeViewListGridContainer";
    showChartView = signal<string>("true");
    treeView: boolean = true;
    releasedRow = signal<DocumentFamilyTreeView>({});
    dmTreeGridList = signal<DocumentFamilyTreeView[]>([]);
    treeListOptions = signal<TipTreeListConfig<DocumentFamilyTreeView>>(null);
    dmNodeViewList = signal<DocumentFamilyNodeView[]>([]);
    treeListComponent = viewChild<TipTreeListComponent>(TipTreeListComponent);
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    tipNodeViewComponent = viewChild<TipNodeViewComponent>(TipNodeViewComponent);
    angularDataService: AngularDataService;
    isDmNodeViewDataUpdated = signal<boolean>(true);
    currentNodeViewRecIndex = signal<number>(0);
    parentDmDocRevList = signal<string[]>([]);
    nodeViewPage = signal<string>("");

    constructor(private dmReleasedDocumentService: DmReleasedDocumentService, dmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, angularDataService: AngularDataService, router: Router) {
        super("dmReleasedDocument", dmProcessDomain, tipSharedService, dmProcessService, notificationService, router);
        this.domain = dmProcessDomain;
        this.notificationService = notificationService;
        this.angularDataService = angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.domain.sName = this.stateName;
        this.disObsoleteBtn(true);
        this.showChartView.set("true");
        this.releasedRow.set({});
        this.dmTreeGridList.set([]);
        this.dmNodeViewList.set([]);
        this.isDmNodeViewDataUpdated.set(true);
        this.currentNodeViewRecIndex.set(0);
        this.parentDmDocRevList.set([""]);
        this.nodeViewPage.set("");

        const dmData = this.domain.dmData();
        this.checkRecordLockStatus(dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.domain.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                        this.showWarningMessage(warningMessage);
                    }
                } else {
                    this.subscribeRecordLockUpdate(dmData.dmRecord);
                }
            }
        });
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
        });
        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.viewDocFamily();
    }

    viewDocFamily(): void {
        const dmData = this.domain.dmData();
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         dmData.dmRecord.dmsn
        };

        this.dmReleasedDocumentService.getDMFamilyViewerListAll(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.dmTreeGridList.set(data.documentFamilyTreeView);
                    this.treeListOptions.set(this.getTreeListGridConfig());
                }
            });
    }

    getTreeListGridConfig(): TipTreeListConfig<DocumentFamilyTreeView> {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['columns'] = this.dmReleasedDocumentService.getIndentureGridColumns(this.lang());
        gridConfig['height'] = 550;
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.releasedRow.set(e.data);
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (e && e.column && e.column.dataField == "parentId") {
                this.validationBeforeDownload(e);
            }
        };
        gridConfig.onCellPrepared = (e) =>{
            //Bug 2478663: keep shading in sync with the DM viewer. Yellow = superseded,
            //red = obsolete only; released and child documents are left uncolored.
            if (e.rowType == "data" && e.column.dataField === 'docRev') {
                if (e.data.docSuperseded == 'T') {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.dmStatus == 'OBS') {
                    e.cellElement.classList.add('tip-red-background');
                }
            }
        };

        return gridConfig;
    }

    viewChanged(): void {
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit":         this.userData.businessUnit,
            "dmsn":                 this.releasedRow().dmsn,
            "fromRelDocScreen":   true
        };
        this.dmReleasedDocumentService.getDMFamilyViewerList(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.dmNodeViewList.set(data.documentFamilyNodeViewList);
                    this.treeListOptions.set(this.getTreeListGridConfig());
                    this.isDmNodeViewDataUpdated.set(false);
                    this.parentDmDocRevList.set(data.parentDmDocRevList);
                    if(this.dmNodeViewList().length > 0) {
                        this.currentNodeViewRecIndex.set(0);
                        this.updateNodeViewData(this.currentNodeViewRecIndex());
                    }
                }
            });
    }

    validationBeforeDownload(e: CellClickEvent): void {
        if (e && e.data) {
            if(e.data.docSuperseded === 'T' && this.domain?.getPwadmin()?.alwSupersededDocPrint !== 'T') {
                this.showWarningMessage(this.getVariMessage("SUPERSEDED_DOCUMENTS_SECURITY_VIEW_WARNING"));
                return;
            }
            if(e.data.dmsn && e.data.docRev && e.data.businessUnit) {
                let dmDocumentDownloadRequestDTO = {
                    "dmsn":         e.data.dmsn,
                    "docRev":       e.data.docRev,
                    "fileName":     e.data.filename,
                    "businessUnit": e.data.businessUnit
                };
                this.downloadFile(dmDocumentDownloadRequestDTO);
            }
        }
    }

    downloadFile(data: any): void {
        let downloadFileParams = {
            "dmsn": data.dmsn,
            "docRev": data.docRev,
            "fileName": data.fileName,
            "businessUnit": data.businessUnit,
            "useDmDocument": true,
            "checkForCustomerRelation":true,
        };
        let params: DmNotificationListRequestDTO = {
            "dmsn":  data.dmsn,
            "businessUnit": data.businessUnit
        }
        let promise1 = this.tipDownloadFileComponent().downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        Promise.all( [ promise1 ] ).then( () => {
            this.angularDataService.getDmNotificationList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }else{
                    this.domain.dmData.update(dmData => {
                        dmData.dmNotoficationsList = data.dmNotifications;
                        return dmData;
                    });
                }
            });
        });

    }

    updateNodeViewData(index: number): void {
        this.nodeViewPage.set(this.lang().REVISION_OF.replace('%1%', this.currentNodeViewRecIndex() + 1).replace('%2%', this.dmNodeViewList().length));
        this.tipNodeViewComponent().updateChart(this.dmNodeViewList()[this.currentNodeViewRecIndex()] as TipChartNode);
    }

    allowPrev(): boolean {
        return this.dmNodeViewList() && this.dmNodeViewList().length > 0 && this.currentNodeViewRecIndex() > 0;
    }

    allowNext(): boolean {
        return this.dmNodeViewList() && this.dmNodeViewList().length > 0 && this.currentNodeViewRecIndex() < (this.dmNodeViewList().length -1);
    }

    prevRecord(): void {
        this.currentNodeViewRecIndex.update(i => i - 1);
        this.updateNodeViewData(this.currentNodeViewRecIndex());
    }

    nextRecord(): void {
        this.currentNodeViewRecIndex.update(i => i + 1);
        this.updateNodeViewData(this.currentNodeViewRecIndex());
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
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
}
