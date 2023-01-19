// LINT_TAG 793990A1C1AB1BCE8E8453B13825F69283E04371D9ABDF2898D0524427C69D5B
'use strict';
import $log from 'hlog';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
import BaseComponentController, {CleanUpEvents, StateTransitionInfo} from "../../../../baseComponent.controller";
import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {internalCustSerialNumRelFormViewService} from "./internalCustSerialNumRelFormView.service";
import {LazyLoadedChildHelper} from "../../../../../sharedTools/LazyLoadedChildHelper";
import {LocationFindFormComponent} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.component";
import {ProjectFindFormComponent} from "../../../../common/findFormAngular/projectFindForm/projectFindForm.component";
import {ContractFindFormComponent} from "../../../../common/findFormAngular/contractFindForm/contractFindForm.component";
import {CustomerFindFormComponent} from "../../../../common/findFormAngular/customerFindForm/customerFindForm.component";
import {GridComponent} from "../../../../tipBasicComponents/grid/grid.component";
import {InternalCustSerialNumRelQueryResponseObj} from "../../../../../common/dataservice/dto/internalCustSerialNumRelQueryResponseObj.model";
import {GridHelper} from "../../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "../../../../tipBasicComponents/grid/grid.types";
import {GSerialAssignAudit} from "../../../../../common/dataservice/domain/gSerialAssignAudit.model";
import lodash from "lodash";
import {DxHtmlEditorComponent} from "devextreme-angular";
import {
    TipAttachmentBarComponent,
    TipAttachmentSettings
} from "../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {frmtDateToDate} from "../../../../../utils/dateUtils";
import {getDefaultHtmlEditorConfig, setHtmlConfigToComponent} from "../../../../../utils/dxUtils/dxHtmlUtils";
import {TipZoomMemoFormComponent} from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
@Component({
    selector: 'internal-cust-serial-num-rel-form-view',
    templateUrl: './internalCustSerialNumRelFormView.html'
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
    snAttachmentSettings: TipAttachmentSettings;
    stdTextElement:any;
    snComments:string;
    fromModule:string;
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild("commentsTextEditor") commentsTextEditor: DxHtmlEditorComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild('internalCustSnRelAuditModal', { static: false }) auditTrailElement: ElementRef;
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
    CustomerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.CustomerFindForm.componentSetter(e);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    constructor(internalCustSerialNumRelFormViewService: internalCustSerialNumRelFormViewService, internalcustserialnumreldomain: InternalCustSerialNumRelDomain, public tipSharedService: TipSharedService) {
        super('internalCustSerialNumRelFormView', tipSharedService.tipHelpModalService.dataService, tipSharedService.uiRouter, internalcustserialnumreldomain, tipSharedService);
        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelFormViewService = internalCustSerialNumRelFormViewService;
    }

    ngOnInit(): void {
        super.onInit();
        this.historyListGridContainer = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.fromModule = "SN";
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");

        this.stdTextElement = {
            "id":            "tastdtext",
            "isReadOnly":    false,
            "ngChangeEvent": this.commentChanged,
            "dataSource":    this,
            "bindValue":     "snComments"
        };

        this.subscribeToEventQueueService(this.domain, "PART_GROUP_RECORD_CHANGED", (event) => {
            this.internalCustSerialNumRelViewOnly = this.isInternalCustSerialNumRelViewOnly();
            this.loadCommentData();
        });

        this.initAttachmentBars();
        this.internalCustSerialNumRelViewOnly = this.isInternalCustSerialNumRelViewOnly();
        this.loadCommentData();
    }
    ngAfterViewInit(): void {
        this.setCommentsTextEditor();
        this.initAttachmentBars();
        this.internalCustSnRelHistoryListGridHelper = new GridHelper(this.dataService, this.historyListGridContainer,
            this.historyListGenericName, this.dataGrid.getGridInstance());
        this.internalCustSnRelHistoryListGridConfig = this.getHistoryListGridConfig();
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
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.snAttachmentSettings ];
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
                return this.internalCustSerialNumRelFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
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

    snAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    openZoomMemoForm ( element ) {
        // $log.info( 'this.openZoomMemoForm' );
        // this.zoomElement = element;
        // this.zoomElement.isReadOnly = this.internalCustSerialNumRelViewOnly;
        // angular.element( "#zoomMemo" ).modal( "show" );
        // openZoomMemoForm( this );
        this.stdTextElement = {
            "id":            "tastdtext",
            "isReadOnly":    false,
            "ngChangeEvent": this.commentChanged.bind(this),
            "dataSource":    this,
            "bindValue":     "snComments"
        };

        this.zoomMemoForm.openZoomMemoForm(this.stdTextElement);

    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCustSnTextRevised = "T";
        this.dataModified();
    }

    openLocationFindFormModal() {
        openLocationFindForm(this, { "moduleType": "SN" }, false);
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
        openContractFindForm(this, false);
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
        openCustomerFindForm(this);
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
                //angular.element("#internalCustSnRelAuditModal").modal("show");
                ($(this.auditTrailElement.nativeElement) as any).modal('show');
               // this.internalCustSnRelHistoryListGridConfig = this.getHistoryListGridConfig(this);
                this.historyList = lodash.cloneDeep(data.gSerialAssignAuditList);
                this.dataGrid.getGridInstance().refresh();
            }
        });
    }

    getHistoryListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig<InternalCustSerialNumRelQueryResponseObj>(this.historyListGridContainer);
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
        gridConfig.height = 300;
        gridConfig["pageSize"] = 10;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.internalCustSnRelHistoryListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.internalCustSnRelHistoryListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup(eventType, event);
                if (this.domain.dataChanged ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    //angular.element( '#internalCustSerialNumRelFormViewWarningModal' ).modal( 'show' );
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler", event);
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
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
        };
        setHtmlConfigToComponent(this.commentsTextEditor, editorConfig);
    }


}
