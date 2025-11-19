'use strict';
import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {internalCustSerialNumRelFormViewService} from "./internalCustSerialNumRelFormView.service";
import {LazyLoadedChildHelper} from "../../../../../sharedTools/LazyLoadedChildHelper";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {ProjectFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import {ContractFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import {CustomerFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {InternalCustSerialNumRelQueryResponseObj} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryResponseObj.model";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GSerialAssignAudit} from "src/sm_client/app/common/dataservice/domain/gSerialAssignAudit.model";
import * as lodash from 'lodash';
import {DxHtmlEditorComponent} from "devextreme-angular";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {frmtDateToDate} from "../../../../../utils/dateUtils";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml} from "../../../../../utils/dxUtils/dxHtmlUtils";
import {TipZoomMemoFormComponent} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
import {firstValueFrom} from "../../../../../utils/observableUtils";
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'internal-cust-serial-num-rel-form-view',
    templateUrl: './internalCustSerialNumRelFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipTrimSpaceDirective,
        CapitalizeDirective,
        ValidateNumber,
        TipAttachmentBarComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        TipZoomMemoFormComponent
    ]
})
export class InternalCustSerialNumRelFormView extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy,AfterViewInit {
    domain: InternalCustSerialNumRelDomain;
    internalCustSerialNumRelFormViewService: internalCustSerialNumRelFormViewService;
    historyListGenericName: string;
    historyListGridContainer:string;
    LocationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    internalCustSerialNumRelViewOnly: boolean;
    findFormParams = "SN";
    customerNumberMRUValues: any;
    internalCustSnRelHistoryListGridHelper: GridHelper;
    internalCustSnRelHistoryListGridConfig: TipGridConfig<GSerialAssignAudit>;
    historyList: GSerialAssignAudit[];
    currentAuditTrailSelectedRow: any;
    snAttachmentSettings: TipAttachmentSettings;
    snAuditTrailAttachmentSettings: TipAttachmentSettings;
    stdTextElement:any;
    stdAuditTrailTextElement: any;
    snComments:string;
    snAuditTrailComments: string;
    fromModule:string;

    @ViewChild("commentsAttachment") internalCustRelAttachments: TipAttachmentBarComponent;
    @ViewChild("auditTrailcommentsAttachment") internalCustRelAuditTrailAttachments: TipAttachmentBarComponent;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild("commentsTextEditor") commentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("AuditCommentsTextEditor") auditCommentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("TipAttachmentBarComponent") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild('internalCustSnRelAuditModal', { static: false }) auditTrailElement: ElementRef;

    CustomerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.CustomerFindForm.componentSetter(e);
    }
    @ViewChild(LocationFindFormComponent) set LocationFindFormInit(e: LocationFindFormComponent) {
        this.LocationFindForm.componentSetter(e);
    }

    ProjectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set ProjectFindFormInit(e: ProjectFindFormComponent) {
        this.ProjectFindForm.componentSetter(e);
    }

    ContractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set ContractFindFormInit(e: ContractFindFormComponent) {
        this.ContractFindForm.componentSetter(e);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(internalCustSerialNumRelFormViewService: internalCustSerialNumRelFormViewService, internalcustserialnumreldomain: InternalCustSerialNumRelDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super('internalCustSerialNumRelFormView', internalcustserialnumreldomain, tipSharedService, router);
        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelFormViewService = internalCustSerialNumRelFormViewService;
    }

    ngOnInit(): void {
        super.onInit();
        this.historyListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.fromModule = "SN";
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");

        this.stdTextElement = {
            "id":            "tastdtext",
            "isReadOnly":    false,
            "ngChangeEvent": this.commentChanged,
            "dataSource":    this,
            "bindValue":     "snComments"
        };

        this.stdAuditTrailTextElement = {
            "id":            "tastdaudittrailtext",
            "isReadOnly":    true,
            "dataSource":    this,
            "bindValue":     "snAuditTrailComments"
        };

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", (event) => {
            this.internalCustSerialNumRelViewOnly = this.isInternalCustSerialNumRelViewOnly();
            this.loadCommentData();
            this.initAttachmentBars();
        });
        
        this.internalCustSerialNumRelViewOnly = this.isInternalCustSerialNumRelViewOnly();
    }
    ngAfterViewInit(): void {
        this.setCommentsTextEditor();
        this.setAuditCommentsTextEditor();
        this.initAttachmentBars();
        this.domain.internalCustRelAttachmentBarComponent = this.internalCustRelAttachments;
        this.internalCustSnRelHistoryListGridHelper = new GridHelper(this.angularDataService, this.historyListGridContainer,
            this.historyListGenericName, this.dataGrid.getGridInstance());
        this.loadCommentData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initAttachmentBars () {
        this.snAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedListRow.businessUnit,
            "attachmentGrp":       this.domain.selectedListRow.custSnAttachmentGrp,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.snAttachmentSettings ];
    }

    initAuditTrailAttachmentBars () {
        this.snAuditTrailAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.domain.selectedListRow.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snAuditTrailAttachmentSettings );
    }

    loadCommentData() {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? frmtDateToDate(this.domain.selectedListRow.dateModified) : "";
        }
        this.loadCommentsTextData();
    }

    loadCommentsTextData() {
        this.snAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snAttachmentSettings.attachmentGrp = this.domain.selectedListRow.custSnAttachmentGrp;
            this.snAttachmentSettings.isViewOnly = this.isInternalCustSerialNumRelViewOnly();
            let memoTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.custSnMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return firstValueFrom(this.internalCustSerialNumRelFormViewService.getMemoText(memoTextReqDto))
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.domain.selectedListRow.commentsText = this.snComments;
                        } else {
                            this.snComments = "";
                        }
                    });
            } else {
                this.snComments = "";
            }
        } else {
            this.snComments = "";
        }
    }

    loadAuditTrailCommentsTextData() {
        if (this.currentAuditTrailSelectedRow) {
            this.snAuditTrailAttachmentSettings.attachmentGrp = this.currentAuditTrailSelectedRow.custSnAttachmentGrp;
            let memoTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.currentAuditTrailSelectedRow.custSnMtsn,
                "businessUnit": this.currentAuditTrailSelectedRow.businessUnit
            };

            if (this.currentAuditTrailSelectedRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return firstValueFrom(this.internalCustSerialNumRelFormViewService.getMemoText(memoTextReqDto))
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snAuditTrailComments = data.memoHtml;
                        } else {
                            this.snAuditTrailComments = "";
                        }
                    });
            } else {
                this.snAuditTrailComments = "";
            }
        } else {
            this.snAuditTrailComments = "";
            this.snAuditTrailAttachmentSettings.attachmentGrp = 0;
        }
    }

    snAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    openZoomMemoForm ( element ) {
        this.stdTextElement = {
            "id":            "tastdtext",
            "isReadOnly":    false,
            "ngChangeEvent": this.commentChanged.bind(this),
            "dataSource":    this,
            "bindValue":     "snComments"
        };

        this.zoomMemoForm.openZoomMemoForm(this.stdTextElement);

    }

    openAuditTrailZoomMemoForm ( element ) {
        this.stdAuditTrailTextElement = {
            "id":            "tastdaudittrailtext",
            "isReadOnly":    true,
            "dataSource":    this,
            "bindValue":     "snAuditTrailComments"
        };

        this.zoomMemoForm.openZoomMemoForm(this.stdAuditTrailTextElement);
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCustSnTextRevised = "T";
        this.dataModified();
    }

    openLocationFindFormModal() {
        this.LocationFindForm.loadComponent()
            .then(element => {
                element.showFindForm({ "moduleType": "SN" },false);
            });
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openProjectFindFormModal() {
        this.ProjectFindForm.loadComponent()
            .then(element => {
                element.showFindForm({},false);
            });
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.project = selectedRows[0].project;
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.domain.selectedListRow.priorityRating = selectedRows[0].priorityRating;
            this.dataModified();
        }
    }

    openContractFindFormModal() {
        this.ContractFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    contractFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.dataModified();
        }
    }

    openCustomerFindFormModal() {
        this.CustomerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.customerNumber = selectedRows[0].customer;
            this.dataModified();
        }
    }

    openAuditTrail() {
        let params = {
            "partNumber":   this.domain.selectedListRow.partNumber,
            "serialnum":    this.domain.selectedListRow.serialnum,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };
        this.internalCustSerialNumRelFormViewService.getGSerialAssignHistList(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
            } else {

                ($(this.auditTrailElement.nativeElement) as any).modal('show');
                this.historyList = lodash.cloneDeep(data.gSerialAssignAuditList);
                this.internalCustSnRelHistoryListGridConfig = this.getHistoryListGridConfig();
                this.dataGrid.getGridInstance().refresh();
                this.dataGrid.getGridInstance().repaint();
            }
        });
    }

    getHistoryListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig<GSerialAssignAudit>(this.historyListGridContainer);
        gridConfig.columns = this.internalCustSerialNumRelFormViewService.getHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.currentAuditTrailSelectedRow = e.selectedRowsData[0];  
            this.loadAuditTrailCommentsTextData();
        };
        gridConfig.height = 300;
        gridConfig["pageSize"] = 10;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);

            this.initAuditTrailAttachmentBars(); 
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.stateStoring = this.internalCustSnRelHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.internalCustSnRelHistoryListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.dataChanged  && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.tipSharedService.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setCommentsTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentChanged();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsTextEditor, editorConfig);
    }

    setAuditCommentsTextEditor() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.commentChanged();
                }
            });
        };
        setHtmlConfigToComponent(this.auditCommentsTextEditor, editorConfig);
    }

}
