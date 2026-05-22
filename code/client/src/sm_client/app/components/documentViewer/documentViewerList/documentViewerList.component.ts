'use strict';

import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DocumentViewerListService } from './documentViewerList.service';
import {DocumentViewerDomain, DocumentViewerDomainEventTypes} from '../documentViewer.domain';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { CodeMaintenanceGridInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { frmtDateToDate } from '../../../utils/dateUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { DocumentFamilyViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model';
import { DocumentFamilyTreeView } from "src/sm_client/app/common/dataservice/dto/documentFamilyTreeView.model";
import { TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { DocumentFamilyNodeView } from 'src/sm_client/app/common/dataservice/dto/documentFamilyNodeView.model';
import { TipChartNode, TipNodeViewComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-node-view/tip-node-view.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { FormsModule } from '@angular/forms';
type DmDocumentDownloadRequestDTO = {
    dmsn: number,
    docRev: string,
    fileName: string,
    businessUnit: string
}
@Component({
	selector: 'document-viewer-list',
	templateUrl: './documentViewerList.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceListComponent,
        TipTreeListComponent,
        FormsModule,
        RouterModule,
        TipNodeViewComponent,
        TipDownloadFileComponent
    ]
})
export class DocumentViewerList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    documentViewerListService: DocumentViewerListService;
    domain: DocumentViewerDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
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
    previewTreeVisible = signal<boolean>(false);

    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(TipNodeViewComponent) tipNodeViewComponent: TipNodeViewComponent;

    constructor(documentViewerListService: DocumentViewerListService, 
            documentViewerDomain: DocumentViewerDomain, tipSharedService: TipSharedService, router: Router) {
        super("documentViewerList", tipSharedService.angularDataService, tipSharedService.navigationService, documentViewerDomain, tipSharedService, router);

        this.documentViewerListService = documentViewerListService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        // Add your grid container and generic name.
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DV_LIST_GENERIC_NAME;

        this.domain = documentViewerDomain;
        this.angularDataService = tipSharedService.angularDataService;
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('unauthorizeddocumentviewer')) {
            this.isUnauthorizedDmViewer = true;
        }
    }
    
    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.initiateGrid();
            });
        } else {
            this.initiateGrid();
        }
        if (this.isUnauthorizedDmViewer) {
            this.setGridConfigForUnauthorizedUser();
        }
    }

    initiateGrid() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<DmDocumentResultDTO, DocumentViewerDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.documentViewerListService.getDmViewerListColumns(this.lang()), 
            this.validationBeforeDownload.bind(this));

            this.gridInfo.gridConfig['onCellPrepared'] = (e) => {
                // TODO: Fix hlog usage - $log.info('onCellPrepared', e);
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
        this.documentViewerListService.getDmViewerGridConfigFromGSetup(params).subscribe(data => {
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
        
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationBeforeDownload(placeHolderParam: string = ""): void {
        let params: DmTypeRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "dmType":       this.domain.currentSelectedRecord.dmTypeCode,
            "unAuthorizedDmViewer": true,
        };
        this.documentViewerListService.getDmType(params).subscribe(data => {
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
                    this.warningMessage = this.lang().DM_SUPERSED_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if ((this.domain.currentSelectedRecord.docSuperseded == "T") && (this.dmType.alwViewSupersededDoc == "P")) {
                    this.warningMessage =  this.lang().DM_SUPERSED_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if ((this.domain.currentSelectedRecord.dmStatus == "OBS") && (this.dmType.alwViewObsDoc == "M")) {
                    this.warningMessage = this.lang().DM_OBS_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if ((this.domain.currentSelectedRecord.dmStatus == "OBS") && (this.dmType.alwViewObsDoc == "P")) {
                    this.warningMessage =  this.lang().DM_OBS_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (this.domain.currentSelectedRecord.docReviewDate && (frmtDateToDate(this.domain.currentSelectedRecord.docReviewDate).getTime() < currDate.getTime()) && (this.dmType.alwViewExpReviewDateDoc == "M")) {
                    this.warningMessage = this.lang().DM_PERIODIC_DOCUMENT_DOWNLOAD_YES_NO;
                    this.showDownloadWarning();
                } else if (this.domain.currentSelectedRecord.docReviewDate && (frmtDateToDate(this.domain.currentSelectedRecord.docReviewDate).getTime() < currDate.getTime()) && (this.dmType.alwViewExpReviewDateDoc == "P")) {
                    this.warningMessage =  this.lang().DM_PERIODIC_DOCUMENT_DOWNLOAD_OK;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if ((this.domain.currentSelectedRecord.dmStatus == "REL")) {
                    let rptHeader = this.dmType.rptHeader;
                    this.showDocument(dmDocumentDownloadRequestDTO, rptHeader);
                } else if ((this.domain.currentSelectedRecord.docSuperseded == "T") || (this.domain.currentSelectedRecord.dmStatus == "OBS")) {
                    this.modalContinue();
                }
            }
        });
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

        this.documentViewerListService.getDMFamilyViewerList(params)
            .subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.dmTreeGridList = data.documentFamilyTreeView;
                    this.dmNodeView = data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    this.showChartView = 'T';
                    // Destroy any previous tree-list instance so the next one initializes inside a visible modal.
                    this.previewTreeVisible.set(false);
                    // Create the tree-list only after the modal has finished its show transition so DxTreeList
                    // computes its layout against a visible parent. Using a signal triggers CD even outside
                    // Angular zone, which is needed because jQuery event callbacks run outside zone.
                    $('#viewDocumentFamily').one('shown.bs.modal', () => {
                        this.previewTreeVisible.set(true);
                    });
                    showModal('#viewDocumentFamily');
                }
            });
    }
    
    showNodeView() {
        this.tipNodeViewComponent.updateChart(this.dmNodeView as TipChartNode);
    }

    getTreeListGridConfig(): TipTreeListConfig<DocumentFamilyTreeView> {
        let gridConfig = TipTreeListComponent.getTreeListDefaultConfig();
        gridConfig['columns'] = this.documentViewerListService.getIndentureGridColumns(this.lang());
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
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };
        gridConfig['onCellPrepared'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellPrepared', e);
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
