// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DocumentViewerListService } from './documentViewerList.service';
import {DocumentViewerDomain, DocumentViewerDomainEventTypes} from '../documentViewer.domain';
import BaseComponentController from '../../baseComponent.controller';
import { Subscription } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { frmtDateToDate } from '../../../utils/dateUtils';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { DocumentFamilyViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model';
import { DocumentFamilyTreeView } from "src/sm_client/app/common/dataservice/dto/documentFamilyTreeView.model";
import { TipTreeListConfig } from '../../tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { DocumentFamilyNodeView } from 'src/sm_client/app/common/dataservice/dto/documentFamilyNodeView.model';
import { TipChartNode, TipNodeViewComponent } from '../../tipBasicComponents/tip-node-view/tip-node-view.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipTreeListComponent } from '../../tipBasicComponents/tip-tree-list/tip-tree-list.component';

type DmDocumentDownloadRequestDTO = {
    dmsn: number,
    docRev: string,
    fileName: string,
    businessUnit: string
}
@Component({
	selector: 'document-viewer-list',
	templateUrl: './documentViewerList.html'
  })
export class DocumentViewerList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    documentViewerListService: DocumentViewerListService;
    domain: DocumentViewerDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<DmDocumentResultDTO> = {};
    chartWidth: string = "col-md-12";
    pageWidth: string = "hide";
    showChartView: string = "T";
    treeView: boolean = true;
    dmType: DmType;
    dmDocumentDownloadRequestDTO: DmDocumentDownloadRequestDTO;
    dmTreeGridList: DocumentFamilyTreeView[];
    treeListOptions: TipTreeListConfig<DocumentFamilyTreeView>;
    dmNodeView: DocumentFamilyNodeView;
    treeViewListGridContainer: string = "treeViewListGridContainer";
    isUnauthorizedDmViewer: boolean = false;
    dmViewerGridConfigString: string;
    
    // MEMORY LEAK FIX: Track HTTP subscriptions for cleanup
    private httpSubscriptions: Subscription[] = [];

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipNodeViewComponent) tipNodeViewComponent: TipNodeViewComponent;

    constructor(documentViewerListService: DocumentViewerListService, 
            documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService) {
        super("documentViewerList", tipSharedService.angularDataService, tipSharedService.uiRouter, documentViewerDomain, tipSharedService);

        this.documentViewerListService = documentViewerListService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GENERIC_NAME;

        this.domain = documentViewerDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('unauthorizeddocumentviewer')) {
            this.isUnauthorizedDmViewer = true;
        }
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        if (this.vari) {
            this.initiateGrid();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.initiateGrid();
            });
        }
        if (this.isUnauthorizedDmViewer) {
            this.setGridConfigForUnauthorizedUser();
        }
    }

    initiateGrid() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<DmDocumentResultDTO, DocumentViewerDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.documentViewerListService.getDmViewerListColumns(this.vari[0]), 
            this.validationBeforeDownload.bind(this));

            this.gridInfo.gridConfig['onCellPrepared'] = (e) => {
                $log.info('onCellPrepared', e);
                if (e.rowType == "data" && e.column.dataField == "documentRevision") {
                    if (e.data.docSuperseded == 'T') {
                        e.cellElement.classList.add('tip-yellow-background');
                    } else if (e.data.dmStatus == 'OBS') {
                        e.cellElement.classList.add('tip-red-background');
                    }
                }
            };
        
        if (this.isUnauthorizedDmViewer) {
            this.gridInfo.gridConfig.toolbar = null;
            this.gridInfo.gridConfig.stateStoring = null;
            this.gridInfo.gridConfig.export = {
                "enabled": false
            };
        }
        
        if (this.domain.originalGridData) {
            this.domain.currentSelectedRecord = this.domain.originalGridData[0];
            this.domain.currentRecordIndex = 0;
        }

    }

    setGridConfigForUnauthorizedUser() {
        let params = {};
        // MEMORY LEAK FIX: Track HTTP subscription for cleanup
        const subscription = this.documentViewerListService.getDmViewerGridConfigFromGSetup(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmViewerGridConfigString = data.dmViewerGridConfigString;   
                if (this.dmViewerGridConfigString) {
                    let dataGrid = this.domain.getDataGrid().getGridInstance();
                    dataGrid.state(JSON.parse(this.dmViewerGridConfigString));
                    dataGrid.refresh();
                }
            }
        });
        // Add to tracking array for proper cleanup
        this.httpSubscriptions.push(subscription);
        
    }

    ngOnDestroy(): void {
        // MEMORY LEAK FIX: Clean up HTTP subscriptions
        if (this.httpSubscriptions && this.httpSubscriptions.length > 0) {
            this.httpSubscriptions.forEach(subscription => {
                if (subscription && typeof subscription.unsubscribe === 'function') {
                    subscription.unsubscribe();
                }
            });
            this.httpSubscriptions = [];
        }
        
        // Call super for event queue subscription cleanup
        super.onDestroy();
    }

    validationBeforeDownload(placeHolderParam: string = ""): void {
        let params: DmTypeRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "dmType":       this.domain.currentSelectedRecord.dmTypeCode,
            "unAuthorizedDmViewer": true,
        };
        // MEMORY LEAK FIX: Track HTTP subscription for cleanup
        const subscription = this.documentViewerListService.getDmType(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmType = data.dmType;
                let dmDocumentDownloadRequestDTO: DmDocumentDownloadRequestDTO = {
                    "dmsn":         this.domain.currentSelectedRecord.dmsn,
                    "docRev":       this.domain.currentSelectedRecord.docRev,
                    "fileName":     this.domain.currentSelectedRecord.filename,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.dmDocumentDownloadRequestDTO = dmDocumentDownloadRequestDTO;
                let currDate = new Date();
                if ((this.domain.currentSelectedRecord.docSuperseded == "T") && (this.dmType.alwViewSupersededDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if ((this.domain.currentSelectedRecord.docSuperseded == "T") && (this.dmType.alwViewSupersededDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_SUPERSED_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if ((this.domain.currentSelectedRecord.dmStatus == "OBS") && (this.dmType.alwViewObsDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if ((this.domain.currentSelectedRecord.dmStatus == "OBS") && (this.dmType.alwViewObsDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_OBS_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (this.domain.currentSelectedRecord.docReviewDate && (frmtDateToDate(this.domain.currentSelectedRecord.docReviewDate).getTime() < currDate.getTime()) && (this.dmType.alwViewExpReviewDateDoc == "M")) {
                    this.warningMessage = this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if (this.domain.currentSelectedRecord.docReviewDate && (frmtDateToDate(this.domain.currentSelectedRecord.docReviewDate).getTime() < currDate.getTime()) && (this.dmType.alwViewExpReviewDateDoc == "P")) {
                    this.warningMessage =  this.vari[0].DM_PERIODIC_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if ((this.domain.currentSelectedRecord.dmStatus == "REL")) {
                    let rptHeader = this.dmType.rptHeader;
                    this.showDocument(dmDocumentDownloadRequestDTO, rptHeader);
                } else if ((this.domain.currentSelectedRecord.docSuperseded == "T") || (this.domain.currentSelectedRecord.dmStatus == "OBS")) {
                    this.modalContinue();
                }
            }
        });
        // Add to tracking array for proper cleanup
        this.httpSubscriptions.push(subscription);
    }

    showDownloadWarning(): void {
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.modalContinue();
                    }
                });
    }

    showDocument(data: DmDocumentDownloadRequestDTO, rptHeader: string): void {
        if (!rptHeader) {
            this.downloadFile(data);
        } else {
            let params: any = {
                "dmsn":         data.dmsn,
                "pageHeader":   rptHeader,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                "unAuthorizedDmViewer": this.isUnauthorizedDmViewer
            };
            this.tipDownloadFileComponent.downloadFileFromServer(
                {method: "PUT", name: 'dm/printReportHeader', fields: params}).then(() => this.downloadFile(data));
        }
    }

    downloadFile(data: DmDocumentDownloadRequestDTO): void {
        let downloadFileParams: any = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.fileName;
        downloadFileParams.businessUnit = data.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams.checkForCustomerRelation = true;
        this.tipDownloadFileComponent.downloadFileFromServer(
            {method: "POST", name: 'downloadDMDocument', fields: downloadFileParams});
        
    }

    modalContinue(): void {
        let rptHeader = this.dmType.rptHeader;
        this.showDocument(this.dmDocumentDownloadRequestDTO, rptHeader);
    }

    viewDocFamily(): void {
        let params: DocumentFamilyViewRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "dmsn":         this.domain.currentSelectedRecord.dmsn,
            "unAuthorizedDmViewer": objectIsEmpty(this.userData)
        };

        // MEMORY LEAK FIX: Track HTTP subscription for cleanup
        const subscription = this.documentViewerListService.getDMFamilyViewerList(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.dmTreeGridList = data.documentFamilyTreeView;
                    this.dmNodeView = data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    this.showChartView = 'T';
                    showModal('#viewDocumentFamily');
                }
            });
        // Add to tracking array for proper cleanup
        this.httpSubscriptions.push(subscription);
    }
    
    showNodeView() {
        this.tipNodeViewComponent.updateChart(this.dmNodeView as TipChartNode);
    }

    getTreeListGridConfig(): TipTreeListConfig<DocumentFamilyTreeView> {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['columns'] = this.documentViewerListService.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onCellPrepared'] = (e) => {
            $log.info('onCellPrepared', e);
            if (e.rowType == "data" && e.column.dataField == "docRev") {
                if (e.data.docSuperseded == 'T') {
                    e.cellElement.classList.add('tip-yellow-background');
                } else if (e.data.dmStatus == 'OBS') {
                    e.cellElement.classList.add('tip-red-background');
                }
            }
        };

        return gridConfig;
    }

    printReportHeader(): void {
        if (!objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.validationBeforeDownload();
        }
    }
}
