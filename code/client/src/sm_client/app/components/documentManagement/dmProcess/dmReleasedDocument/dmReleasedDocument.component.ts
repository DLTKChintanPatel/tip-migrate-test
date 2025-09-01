import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ViewChildren, QueryList, AfterViewChecked } from '@angular/core';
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
// TODO: Fix hlog import - import $log from "hlog";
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
  ]
})
export class DmReleasedDocumentComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {

    chartWidth: string = "col-md-12";
    stateName: string;
    treeViewListGridContainer: string = "treeViewListGridContainer";
    showChartView: string = "true";
    treeView: boolean = true;
    releasedRow: DocumentFamilyTreeView = {};
    dmTreeGridList: DocumentFamilyTreeView[];
    treeListOptions: TipTreeListConfig<DocumentFamilyTreeView>;
    dmNodeViewList: DocumentFamilyNodeView[] = [];
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipNodeViewComponent) tipNodeViewComponent: TipNodeViewComponent;
    angularDataService: AngularDataService;
    isDmNodeViewDataUpdated: boolean = true;
    currentNodeViewRecIndex: number = 0;
    parentDmDocRevList: string[] = [];
    nodeViewPage: string = "";

    constructor(private dmReleasedDocumentService: DmReleasedDocumentService, dmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, angularDataService: AngularDataService, private router: Router) {
        super("dmReleasedDocument", dmProcessDomain, tipSharedService, dmProcessService, notificationService);
        this.domain = dmProcessDomain;
        this.notificationService = notificationService;
        this.angularDataService = angularDataService;
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.domain.sName = this.stateName;
        this.disObsoleteBtn(true);
        this.checkRecordLockStatus(this.domain.dmData.dmRecord.dmsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && this.domain.lockedByOther ) {
                    this.domain.setScreenViewOnly(true);
                    if (data.lockedBy != this.userData.loginId) {
                        let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                        this.showWarningMessage(warningMessage);
                    }
                } else {
                    this.subscribeRecordLockUpdate(this.domain.dmData.dmRecord);
                }
            }
        });
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED", () => {
            this.router.navigate([this.navigationService.getRouteForState(this.stateName)], { queryParams: {}, { "reload": this.stateName } }).then(() => window.location.reload());
        });
        this.parentDmDocRevList = [""];
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.viewDocFamily();
    }

    viewDocFamily(): void {
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.domain.dmData.dmRecord.dmsn
        };

        this.dmReleasedDocumentService.getDMFamilyViewerListAll(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.dmTreeGridList = data.documentFamilyTreeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                }
            });
    }

    getTreeListGridConfig(): TipTreeListConfig<DocumentFamilyTreeView> {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['columns'] = this.dmReleasedDocumentService.getIndentureGridColumns(this.vari[0]);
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
                this.releasedRow = e.data;
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (e && e.column && e.column.dataField == "parentId") {
                this.validationBeforeDownload(e);
            }
        };
        gridConfig.onCellPrepared = (e) =>{
            if (e.rowType == "data" && e.column.dataField === 'docRev') {
                e.cellElement.classList.add(e.data.docSuperseded == 'T' ? 'tip-yellow-background' : 'tip-red-background');
            }
        };

        return gridConfig;
    }

    viewChanged(): void {
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit":         this.userData.businessUnit,
            "dmsn":                 this.releasedRow.dmsn,
            "fromRelDocScreen":   true
        };
        this.dmReleasedDocumentService.getDMFamilyViewerList(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.dmNodeViewList = data.documentFamilyNodeViewList;
                    this.treeListOptions = this.getTreeListGridConfig();
                    this.isDmNodeViewDataUpdated = false;
                    this.parentDmDocRevList = data.parentDmDocRevList;
                    if(this.dmNodeViewList.length > 0) {
                        this.currentNodeViewRecIndex = 0;
                        this.updateNodeViewData(this.currentNodeViewRecIndex);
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
        let promise1 = this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        Promise.all( [ promise1 ] ).then( () => {
            this.angularDataService.getDmNotificationList(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }else{
                    this.domain.dmData.dmNotoficationsList = data.dmNotifications;
                } 
            });
        });
        
    }

    updateNodeViewData(index: number): void {
        this.nodeViewPage = this.vari[0].REVISION_OF.replace('%1%', this.currentNodeViewRecIndex + 1).replace('%2%', this.dmNodeViewList.length);
        this.tipNodeViewComponent.updateChart(this.dmNodeViewList[this.currentNodeViewRecIndex] as TipChartNode);
    }

    allowPrev(): boolean {
        return this.dmNodeViewList && this.dmNodeViewList.length > 0 && this.currentNodeViewRecIndex > 0;
    }

    allowNext(): boolean {
        return this.dmNodeViewList && this.dmNodeViewList.length > 0 && this.currentNodeViewRecIndex < (this.dmNodeViewList.length -1);
    }

    prevRecord(): void {
        this.currentNodeViewRecIndex--;
        this.updateNodeViewData(this.currentNodeViewRecIndex);
    }

    nextRecord(): void {
        this.currentNodeViewRecIndex++;
        this.updateNodeViewData(this.currentNodeViewRecIndex);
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
}
