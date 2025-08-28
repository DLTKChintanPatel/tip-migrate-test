// LINT_TAG 7AD01FEB9BE5F4EBCC22E3B22AE2AF702347920B8626C86834F6EEB0DF4FEE0E

'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { map } from 'rxjs/operators'; 
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { makeModalResizableAndDraggable, showModal, hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { Enums, GRID_CONTAINERS_GENERIC_NAMES } from '../enums-angular';
import { ReassigneeFindFormComponent, ReassignParams } from '../findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { GApprGroups } from 'src/sm_client/app/common/dataservice/domain/gApprGroup.model';
import { MassReassignCommNcCaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massReassignCommNcCaRequestDTO.model';
import { ValidationReportDTO } from 'src/sm_client/app/common/dataservice/dto/validationReportDTO.model';
import { CellClickEvent, EditingStartEvent, RowUpdatingEvent } from 'devextreme/ui/data_grid';
import { MassReassCommNcCaRequestObj } from 'src/sm_client/app/common/dataservice/dto/massReassCommNcCaRequestObj.model';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';

@Component({
    selector: 'tip-mass-reass-comm-for-nc-ca',
    templateUrl: './massReassCommForNcCa.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        ReassigneeFindFormComponent
    ]
})
export class MassReassCommForNcCaComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<any[]>();
    @Output() onCancelClicked = new EventEmitter<any[]>();
    name: string;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    documentsListContainer: string;
    userData: any;
    vari: any;
    documentsListData: any[];
    documentsListGridConfig: TipGridConfig<any>;
    massCommentHeader: string;
    moduleDescLable : string;
    defaultAllAssignedToLbl: string;
    clearCommentLbl: string;
    actionHistText: string;
    descText: string;
    defaultAssignedTo: string;
    tagType : string;
    moduleType : string;
    isFromDefault: boolean;
    doNotValidate: boolean;
    approvalLoginIdsListGridContainer: string;
    approvalLoginIdsListGridConfig: TipGridConfig<any>;
    approvalLoginIdsListGridData: any[];
    warningMessage: string;
    enums: Enums;
    gridKey: any;
    thisScope: MassReassCommForNcCaComponent;
    fromModuleScreen: string;
    appGroup: GApprGroups;
    assigneeRowData: any;
    massProcessing: boolean;
    massReversing: boolean;
    validationReportGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    validationReportHeader: string;
    validationReporTitle: string;
    validationReportGridConfig: TipGridConfig<ExtendedValidationReportDTO>;
    validationReportGridData: ExtendedValidationReportDTO[];
    updatedNcList: NonconformanceDTO[];
    @ViewChild('validationReport') validationReport: ElementRef;
    @ViewChild('massReassCommModal') massReassCommModal: ElementRef;
    @ViewChild('approvalLoginIds') approvalLoginIds: ElementRef;
    @ViewChild('documentsListGrid') documentsListGrid: GridComponent;
    @ViewChild('approvalLoginIdsListGrid') approvalLoginIdsListGrid: GridComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;
    @ViewChild("descTextEditor") descTextEditorComponent: DxHtmlEditorComponent;
    @ViewChild("actionHistTextEditor") actionHistTextEditorComponent: DxHtmlEditorComponent;

    constructor(public tipSharedService: TipSharedService) {

    }

    ngOnInit(): void {
        this.thisScope = this;
        this.fromModuleScreen = 'MASS_CA_NC_COMM';
        this.name = 'massReassCommForNcCa';
        this.angularDataService = this.tipSharedService.angularDataService;
        this.angularDataService = this.tipSharedService.angularDataService;
        this.documentsListContainer = 'documentsListContainer';
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.documentsListData = [];
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.enums = new Enums();
    }
    
    ngAfterViewInit(): void {
        this.initialize();
        this.setEditorConfigForDesc();
        this.setEditorConfigForHist();
        let ids = [
            this.massReassCommModal.nativeElement,
            this.approvalLoginIds.nativeElement,
            this.validationReport.nativeElement
        ]
        for (let id of ids) {
            makeModalResizableAndDraggable(id);
        }
    }

    initialize() {
        this.documentsListGridConfig = this.getDocumentsListGridConfig();
        this.massCommentHeader = this.moduleType === "NC" ? 
                                    this.massProcessing ? this.lang.NC_MASS_PROCESS_REASSIGN :
                                    this.massReversing ? this.lang.NC_MASS_REVERSE_REASSIGN :
                                    this.lang.NC_MASS_COMMENT_REASSIGN : this.lang.CA_MASS_COMMENT_REASSIGN;
        this.moduleDescLable = this.moduleType === "NC" ? this.lang.NC_DESC : this.lang.CA_DESC;
        this.defaultAllAssignedToLbl = this.lang.DEFAULT_ALL_ASSIGNED_TO;
        this.clearCommentLbl = this.lang.CLEAR_COMMENT;
        this.actionHistText = "";
        this.descText = "";
        this.defaultAssignedTo = "";
        this.tagType = "I";
        this.validationReportHeader = this.massProcessing ? this.lang.MASS_PROCESS_VALIDATION_REPORT : this.lang.MASS_REVERSE_VALIDATION_REPORT;
        this.validationReporTitle = this.massProcessing ? this.lang.MULTIPLE_NC_NOT_PROCESSED : this.lang.MULTIPLE_NC_NOT_REVERSED;
        this.validationReportGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MASS_VALIDATION_REPORT_GRID_CONTAINER;
        this.validationReportGridConfig = this.getValidationReportGridConfig();
        this.validationReportGridData = [];
        this.updatedNcList = [];
    }

    assignDeafultValueToRecords() {
        if (this.defaultAssignedTo) {
            this.documentsListData.forEach((elem) => {
                if (this.moduleType == "NC") {
                    elem.ncWhoResp = this.defaultAssignedTo;
                } else {
                    elem.caWhoResp = this.defaultAssignedTo;
                }
            });
        }
    }

    getDocumentsListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.documentsListContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.getDocumentsListGridColumns(this.lang);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig['height'] = 275;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let keys = this.documentsListGrid.getGridInstance().getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onCellClick = (e) => {
            let recIndex = this.documentsListData.indexOf(e.data);
            e.component.selectRowsByIndexes([recIndex]);
        };
        
        gridConfig.onRowUpdating = (e: RowUpdatingEvent<MassReassCommNcCaRequestObj, MassReassCommNcCaRequestObj>) => {
            // TODO: Fix hlog usage - $log.info( 'onRowUpdating', e );
            if ((this.moduleType == "NC" && isNullOrEmpty(e.newData.ncWhoResp)) || (this.moduleType == "CA" && isNullOrEmpty(e.newData.caWhoResp))) {
                this.warningMessage = this.lang.ENTER_VALID_LOGINID_OR_APPROVAL_GROUP;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                e.cancel = Promise.resolve(true);
            }
            if ( ( this.moduleType == "NC" && ( e.oldData.ncWhoResp != e.newData.ncWhoResp ) && e.newData.ncWhoResp ) ||
                ( this.moduleType == "CA" && ( e.oldData.caWhoResp != e.newData.caWhoResp ) && e.newData.caWhoResp )) {
                let params = {
                    "loginId":      this.moduleType == "NC" ? e.newData.ncWhoResp : e.newData.caWhoResp,
                    "businessUnit": this.userData.businessUnit
                };
                e.cancel = firstValueFrom(this.angularDataService.validateAssignToData( params )).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.lang.ENTER_VALID_LOGINID;
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.message.includes( "INVALID_APPR_GROUP" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.lang.ENTER_VALID_APPROVAL_GROUP;
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        return Promise.resolve(true);
                    } else {
                        if (this.moduleType == "NC") {
                            e.key.ncWhoResp = e.newData.ncWhoResp;
                        } else if (this.moduleType == "CA") {
                            e.key.caWhoResp = e.newData.caWhoResp;
                        }
                        return Promise.resolve(false);
                    }
                } ).catch(() => Promise.resolve(true));
            } else {
                e.cancel = Promise.resolve();
            }
        };
        return gridConfig;
    }

    getDocumentsListGridColumns(lang) {
        let isFromNC = this.moduleType == "NC" ? true : false;
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncNumber' : 'caNumber',
                "caption":      isFromNC ? lang.NC_NUMBER : lang.CA_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncWhoResp' : 'caWhoResp',
                "caption":      lang.ASSIGNED_TO,
                "allowEditing": true,
                "cellTemplate": isFromNC ? 'ncWhoRespViewTemplate': 'caWhoRespViewTemplate',
                "editCellTemplate": isFromNC ? 'ncWhoRespEditTemplate' : 'caWhoRespEditTemplate',
            },
            {
                "alignment":    'center',
                "dataField":    isFromNC ? 'ncStatus' : 'caStatus',
                "caption":      lang.STATUS,
                "allowEditing": false
            }
        ];

        return columns;
    }

    defaultAssignToFfOpen() {
        this.isFromDefault = true;
        this.openPersonApprovalGroupFF();
    }

    //Find Form Start
    openPersonApprovalGroupFF(index?) {
        if (!this.isFromDefault) {
            this.gridKey = this.documentsListGrid.getGridInstance().getKeyByRowIndex(index);
        }
        this.reassigneeFindForm.openReassignModal();
    }

    cancelReassignModal() {
        this.isFromDefault = false;
    }

    reassigneeFindFormClickOk(reassignParams: ReassignParams) {
        this.setAssignToValue(reassignParams?.newWhoResp);
    }

    setAssignToValue(assignedToValue: string) {
        if (!this.isFromDefault) {
            if (this.moduleType == "NC") {
                this.gridKey.ncWhoResp = assignedToValue;
            } else {
                this.gridKey.caWhoResp = assignedToValue;
            }
        } else {
            this.defaultAssignedTo = assignedToValue;
            this.doNotValidate = true;
        }
        this.isFromDefault = false;
    }

    performMassUpdate(recordsToBeUpdated?: MassReassCommNcCaRequestObj[]) {
        let params: MassReassignCommNcCaRequestDTO = {
            "moduleDescText":     this.descText,
            "actionHistText":     this.actionHistText,
            "recordsToBeUpdated": lodash.size(recordsToBeUpdated) ? recordsToBeUpdated : this.documentsListData,
            "moduleType":         this.moduleType,
            "tagType":            this.tagType,
            "businessUnit":       this.userData.businessUnit,
            "massProcessing":     this.massProcessing,
            "massReversing":      this.massReversing
        };

        this.angularDataService.perfromNcMassReassCommUpdate(params)
            .pipe(map(response => response.body))
            .subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.updatedNcList)) {
                    this.updatedNcList = this.updatedNcList.concat(data.updatedNcList);
                }
                if (lodash.size(data.validationReportList)) {
                    this.validationReportGridData = data.validationReportList;
                    this.validationReportGridData.forEach(record => {
                        record.continue = false;
                        record.message = this.lang[record.message] ? this.lang[record.message] : record.message;
                    });
                    showModal(this.validationReport.nativeElement);
                } else {
                    this.closeMassReassCommModal();
                }
            }
        });
    }

    closeMassReassCommModal(): void {
        hideModal(this.massReassCommModal.nativeElement);
        this.onOkClicked.emit(this.updatedNcList);
    }

    cancelMassReassComm() {
        this.onCancelClicked.emit();
    }

    clearComments() {
        this.descText = "";
        this.actionHistText = "";
    }

    defaultReassChanged() {
        this.doNotValidate = false;
    }

    defaultAssignBtnClick() {
        this.validateAssigneeWhenChanged();
    }

    validateAssigneeWhenChanged() {
        if (!this.doNotValidate && this.defaultAssignedTo) {
            let params = {
                "loginId": this.defaultAssignedTo,
            };
            //check for mixed case, which is instant fail without the need for a server call.
            let msg = this.isSingleCaseValid(this.defaultAssignedTo);
            if (msg) {
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.angularDataService.validateAssignToData(params, true).subscribe(data => {
                    if (data.message) {
                        this.warningMessage = this.lang[data.message] || data.message;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        $("#newAssigneeId").css("border-color", "");
                        this.appGroup = data.appGroup;
                        if (this.appGroup && this.appGroup.forceLoginidUse === 'T') {
                            this.getAppLoginIds();
                        } else {
                            this.assignDeafultValueToRecords();
                        }
                    }
                });
            }
        } else {
            this.assignDeafultValueToRecords();
        }
    }

    getAppLoginIds() {
        let params = {
            "approvalGroup": this.appGroup.approvalGroup,
            "businessUnit":  this.userData.businessUnit,
            // "module":        this.getModuleForScreenName(funcModule),
            // "approval":      isApproval
        };
        this.angularDataService.getApprGroupsIds(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.lang[data.message] || data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.approvalGroupRelOverview && data.approvalGroupRelOverview.length > 0) {
                    this.approvalLoginIdsListGridContainer = 'approvalLoginIdsListGridContainer';
                    this.approvalLoginIdsListGridConfig = this.getApprovalLoginIdsListGridConfig();
                    this.approvalLoginIdsListGridData = data.approvalGroupRelOverview;
                    showModal(this.approvalLoginIds.nativeElement);
                } else {
                    this.warningMessage = this.lang["INVALID_APPROVAL_SETUP"] || "INVALID_APPROVAL_SETUP";
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    getApprovalLoginIdsListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.approvalLoginIdsListGridContainer); //Load default config from Grid Component
        gridConfig.columns = [];
        gridConfig.columns = this.getApprovalLoginIdsListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.approvalLoginIdsListGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.assigneeRowData = e.component.getSelectedRowsData()[0];
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.assigneeRowData = e.data;
            }
        };
        return gridConfig;
    }

    getApprovalLoginIdsListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME,
            },
            {
                "alignment": 'center',
                "dataField": 'personnelTitle',
                "caption":   lang.PERSONNEL_TITLE,
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.TELEPHONE_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.TELEPHONE_NUMBER_EXTENSION,
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL,
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            }
    ];

        return columns;
    }

    approvalLoginIdsOkClick() {
        let dataGrid = this.approvalLoginIdsListGrid.getGridInstance();
        let assigneeRowData = dataGrid.getSelectedRowsData()[0];
        if (assigneeRowData) {
            this.defaultAssignedTo = assigneeRowData.loginid;
            this.assignDeafultValueToRecords();
            this.doNotValidate = true;
            hideModal(this.approvalLoginIds.nativeElement);
        }
    }

    isSingleCaseValid(value) {
        if (value == value.toUpperCase()) {
            return null;
        } else if (value == value.toLowerCase()) {
            return null;
        } else {
            return this.lang.INVALID_MIXED;
        }
    }

    setEditorConfigForDesc() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'descText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.descTextEditorComponent, editorConfig);
    }

    setEditorConfigForHist() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'actionHistText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.actionHistTextEditorComponent, editorConfig);
    }

    getValidationReportGridConfig(): TipGridConfig<ExtendedValidationReportDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.validationReportGridContainer);
        gridConfig.columns = this.getValidationReportGridColumns(this.lang);
        gridConfig.editing = {
            "mode":          "cell",
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": "none"
        };
        gridConfig.onEditingStart = (e: EditingStartEvent<ExtendedValidationReportDTO, ExtendedValidationReportDTO>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (!e.data.takeConfirmation) {
                e.cancel = true;
            }
        };
        return gridConfig;
    }

    getValidationReportGridColumns(lang: Map<String, String>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                'alignment':    'center',
                'dataField':    'ncNumber',
                'caption':      lang['NC_NUMBER'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'message',
                "caption":      lang['ERROR_MSG'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'continue',
                "caption":      lang['CONTINUE_QUESTION_MARK'],
                "allowEditing": true,
                "dataType":     'boolean'
            }
        ];
        return columns;
    }

    validationReportOkClicked(): void {
        let recordsToBeUpdated: MassReassCommNcCaRequestObj[] = [];
        this.validationReportGridData.forEach(row => {
            if (row.continue) {
                let index: number = recordsToBeUpdated.findIndex(record => record.ncNumber == row.ncNumber);
                if (index == -1) {
                    let ncRecord: MassReassCommNcCaRequestObj = this.documentsListData.find(record => record.ncNumber == row.ncNumber);
                    if (row.message == this.lang.THIS_NONCONFORMANCE_WILL_BE_AUTOMATICALLY_CLOSED) {
                        ncRecord.autoClose = true;
                    }
                    ncRecord.userAcceptedAllWarnings = true;
                    recordsToBeUpdated.push(ncRecord);
                }
            } else {
                let index: number = recordsToBeUpdated.findIndex(record => record.ncNumber == row.ncNumber);
                if (index != -1) {
                    recordsToBeUpdated.splice(index, 1);
                }
            }
        });
        if (lodash.size(recordsToBeUpdated)) {
            this.performMassUpdate(recordsToBeUpdated);
        } else {
            this.closeMassReassCommModal();
        }
    }

    openMassReassCommForNcCa(moduleType, selectedRecs, additionalAction?: string): void {
        showModal(this.massReassCommModal.nativeElement);
        this.moduleType = moduleType;
        this.documentsListData = selectedRecs || [];
        this.massProcessing = additionalAction == "process";
        this.massReversing = additionalAction == "reverse";
        this.initialize();
    }
}

export interface ExtendedValidationReportDTO extends ValidationReportDTO {
    continue?: boolean;
}

export type MassReassCommForNcCaEvent = NonconformanceDTO[];// Missing CommonModule export
