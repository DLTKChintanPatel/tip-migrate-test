import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from "@angular/core";
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SerialNumAssignmentsFormViewService } from "./serialNumAssignmentsFormView.service";
import { SerialNumAssignmentsDomain } from "../serialNumAssignments.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TraceElementStatusQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/traceElementStatusQueryRequestDTO.model";
import { TraceElementQueryResponseObj } from "src/sm_client/app/common/dataservice/dto/traceElementQueryResponseObj.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GetTraceStatusInternCustSnRelHistRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GSerialAssignAudit } from "src/sm_client/app/common/dataservice/domain/gSerialAssignAudit.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { SerialNumAssignmentsCommonController } from "../serialNumAssignmentsCommon.controller";
import { SerialNumAssignmentsService } from "../serialNumAssignments.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { TipUidFormComponent } from "src/sm_client/app/components/common/uidForm/tipUidForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'serial-num-assignments-form-view',
    templateUrl: './serialNumAssignmentsFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        TipUidFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        TipAttributeDirectivesModule,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent
    ]})
export class SerialNumAssignmentsFormView extends SerialNumAssignmentsCommonController implements OnInit, OnDestroy, AfterViewInit {
    historyListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyList: GSerialAssignAudit[] = [];
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    customerNumberMRUValues: string[];
    itemStatus: TraceElementQueryResponseObj = {};
    snAttachmentSettings: TipAttachmentSettings;
    historyGridHelper: GridHelper;
    serialNumAssignmentsHistoryListGridConfig: TipGridConfig<GSerialAssignAudit>;
    snComments: string;

    @ViewChild("attachmentGrpForSnParams") attachmentGrpForSnParams: TipAttachmentBarComponent;
    @ViewChild("snCommentsTextContainer") snCommentsTextContainer: DxHtmlEditorComponent;
    @ViewChild(GridComponent) historyGrid: GridComponent;
    @ViewChild(TipUidFormComponent) tipUidFormComponent: TipUidFormComponent;
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    constructor(serialNumAssignmentsService: SerialNumAssignmentsService, private serialNumAssignmentsFormViewService: SerialNumAssignmentsFormViewService,
        serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, router: Router) {
        super("serialNumAssignmentsFormView", serialNumAssignmentsService, serialNumAssignmentsDomain, tipSharedService, router);
        
        this.historyListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SN_SERIAL_ASSIGNS_HIST_LIST_GRID_CONTAINER;
        this.historyListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SN_SERIAL_ASSIGNS_HIST_LIST_GENERIC_NAME;

    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.initAttachmentBars();
            this.loadCommentData();
            this.updateItemStatus();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initAttachmentBars();
        this.setEditorConfig();
        this.historyGridHelper = new GridHelper(this.angularDataService, this.historyListGridContainer, this.historyListGenericName, this.historyGrid.getGridInstance());
        this.serialNumAssignmentsHistoryListGridConfig = this.getHistoryListGridConfig();
        setTimeout(() => {
            this.loadCommentData();
            this.updateItemStatus();
        }, 0);
    }

    initAttachmentBars () {
        this.snAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.snAttachmentSettings );
        this.domain.allAttachmentBarComponents = [ this.attachmentGrpForSnParams ];
    }

    loadCommentData() {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? frmtDateToDate(this.domain.selectedListRow.dateModified) : "";
        }
        this.loadCommentsTextData();
    }

    loadCommentsTextData() {
        this.snComments = "";
        this.snAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snAttachmentSettings.attachmentGrp = this.domain.selectedListRow.custSnAttachmentGrp;
            this.snAttachmentSettings.isViewOnly = this.isSerialNumAssignmentsViewOnly();
            let memoTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.custSnMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                this.serialNumAssignmentsFormViewService.getMemoText(memoTextReqDto)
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
        }
    }

    snAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCustSnTextRevised = "T";
        this.dataModified();
    }

    openLocationFindFormModal(): void {
        this.locationFindForm.loadComponent().then(element => element.showFindForm());
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openProjectFindFormModal(): void {
        this.projectFindForm.loadComponent().then(element => element.showFindForm());
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.project = selectedRows[0].project;
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.domain.selectedListRow.priorityRating = selectedRows[0].priorityRating;
            this.dataModified();
        }
    }

    openContractFindFormModal(): void {
        this.contractFindForm.loadComponent().then(element => element.showFindForm());
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.dataModified();
        }
    }

    openCustomerFindFormModal(): void {
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.customerNumber = selectedRows[0].customer;
            this.dataModified();
        }
    }

    openWorkOrderFindFormModal(): void {
        this.domain.selectWorkOrderFind = this.selectWorkOrderFind.bind(this);
        this.domain.workOrderFindForm.loadComponent().then(element => element.showFindForm());
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent): void {
        if (selectedListRow) {
            this.domain.selectedListRow.workOrder = selectedListRow.workOrder;
            this.dataModified();
        }
    }

    openPartNumberFindFormModal(): void {
        this.domain.partNumberFindFormGridClickOK = this.partNumberFindFormGridClickOK.bind(this);
        this.domain.partNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
            this.dataModified();
        }
    }

    openAuditTrail(): void {
        let params: GetTraceStatusInternCustSnRelHistRequestDTO = {
            "partNumber":   this.domain.selectedListRow.partNumber,
            "serialnum":    this.domain.selectedListRow.serialnum,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };
        this.serialNumAssignmentsFormViewService.getGSerialAssignHistList(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                showModal("#serialNumAssignmentsAuditModal");
                this.historyList = data.gSerialAssignAuditList;
                this.historyGrid.getGridInstance().refresh();
            }
        });
    }

    getHistoryListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsFormViewService.getHistoryListGridColumns( this.vari[0] );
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };
        gridConfig.stateStoring = this.historyGridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.historyGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.dataChanged) {
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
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
        setHtmlConfigToComponent(this.snCommentsTextContainer, editorConfig);
    }

    updateItemStatus(): void {
        let params: TraceElementStatusQueryRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "partNumber":    this.domain.queryObject.partNumber,
            "serialNumber":  this.domain.selectedListRow.serialnum,
            "workOrder":     this.domain.queryObject.workOrder,
            "lastOperation": this.domain.queryObject.lastOperation,
            "operator":      this.domain.queryObject.operator,
        };
        this.serialNumAssignmentsFormViewService.getTraceElementStatusQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.itemStatus = data.traceElementStatusList[0] || {};
            }
        });
    }

    openUidForm() {
        let rows = [ {
            "partNumber":      this.domain.selectedListRow.partNumber,
            "serialNumber":    this.domain.selectedListRow.serialnum,
            "storedUid":       this.domain.selectedListRow.storedUid,
            "rawUid":          this.domain.selectedListRow.rawUid,
            "concatenatedUid": this.domain.selectedListRow.concatenatedUid,
            "isViewOnly":      this.isSerialNumAssignmentsViewOnly()
        } ];

        this.tipUidFormComponent.openUidForm(this, rows, true);
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        this.domain.selectedListRow.storedUid = rows[0].storedUid;
        this.domain.selectedListRow.rawUid = rows[0].rawUid;
        this.domain.selectedListRow.concatenatedUid = rows[0].concatenatedUid;
        this.saveDataToDb(false, false);
    }
}
