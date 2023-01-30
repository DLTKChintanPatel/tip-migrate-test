import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { DmProcessCommonController } from "./dmProcessCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmProcessDomain } from "./dmProcess.domain";
import { DmProcessService } from "./dmProcess.service";
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { AuditFindFormComponent, AuditFindFormEvent } from "../../common/findFormAngular/auditFindForm/auditFindForm.component";
import { LocationFindFormComponent } from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import { LoginIdFindFormComponent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from "../../common/findFormAngular/receiverFindForm/receiverFindForm.component";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "../../common/enums-angular";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { copyProperties, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import $log from 'hlog';
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { DmTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model";
import { DmType } from "src/sm_client/app/common/dataservice/domain/dmType.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { DmDocumentManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import lodash from "lodash";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { DmDocumentToKeyword } from "src/sm_client/app/common/dataservice/domain/dmDocumentToKeyword.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";

@Component({
    selector: 'dmProcess',
    templateUrl: './dmProcess.html'
})
export class DmProcessComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    @ViewChild('dmTypeListGrid') dmTypeListGrid: GridComponent;
    @ViewChild('dmAttachGrid') dmAttachGrid: GridComponent;
    @ViewChild('loginIdGrid') loginIdGrid: GridComponent;
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.domain.reassignFindForm.componentSetter(element);
    }
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.domain.loginIdFindForm.componentSetter(element);
    }
    @ViewChild(AuditFindFormComponent) set auditFindFormInit(element: AuditFindFormComponent) {
        this.domain.auditFindForm.componentSetter(element);
    }
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormInit(element: ReceiverFindFormComponent) {
        this.domain.receiverFindForm.componentSetter(element);
    }
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.domain.poNumberFindForm.componentSetter(element);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.domain.locationFindForm.componentSetter(element);
    }

    focusId: string = null;
    dmProcessValid: any = {};
    dmTypeListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    dmTypeListGridConfig: TipGridConfig<DmType>;
    dmTypeListGridData: DmType[] = [];
    inputElem: any = null;
    messageDialogBoxService: MessageDialogBoxService;
    pwAdmin: DmPwadmin;
    isObsoleteFlag: boolean;
    dmDocumentToKeywordList: DmDocumentToKeyword[];
    documentObsoleteCommentModel: string;
    createDm: any;
    useSession: boolean;
    attachedDocuments: any[];
    documentNames: string[];
    fileRef: any;
    disableSubmitBtn: boolean;
    

    constructor(domain: DmProcessDomain, tipSharedService: TipSharedService, 
        public dmProcessService: DmProcessService, private notificationService: NotificationService) {
        super("dmProcess", domain, tipSharedService, dmProcessService);
        this.domain = domain;
        this.dmProcessService = dmProcessService;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.allAttachmentBarComponents = [];
        this.dmTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DM_TYPE_LIST_GRID_CONTAINER;
        let isReadOnlyScreen = (this.userData.menuAccessMap.DMfrmDmProcess646 && this.userData.menuAccessMap.DMfrmDmProcess646.accessType == "E" ? false : true );
        if (!isReadOnlyScreen && this.domain.saveDataDisable && this.domain.selectedListRow) {
            isReadOnlyScreen = ( this.domain.selectedListRow.businessUnit === this.userData.businessUnit ? false : true );
        }
        this.domain.setScreenViewOnly(isReadOnlyScreen);
        if (!this.domain.getPwadmin() || !this.tipSharedService.stateInfoService.getPreviousState().includes("app.documentmanagement.dmprocess")) {
            this.getPwadmin();
        } else {
            this.pwAdmin = this.domain.getPwadmin();
        }
        this.domain.userHasViewAccessDmType = this.getUserHasViewAccess();
        this.domain.obsoleteDis = this.pwAdmin && this.pwAdmin.allowMarkObs == 'F' ? true : false;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.dmTypeListGridConfig = this.getDmTypeListGridConfig();
    }

    getPwadmin(): void {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dmProcessService.getDmPwAdmin(params)
            .subscribe( data => {
                $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setPwadmin(data.dmPwadmin);
                    this.pwAdmin = this.domain.getPwadmin();
                }
            } );
    }

    getUserHasViewAccess(): boolean {
        return (!objectIsEmpty(this.userData.menuAccessMap.DMfrmDmType651) && this.userData.menuAccessMap.DMfrmDmType651.accessType == 'V');
    }

    findDmTypeCodes(): void {
        this.domain.dmCreating = true;
        this.dmTypeListGridData = [];
        let params: DmTypeListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
        };

        this.dmProcessService.getDmTypeDocumentList(params).subscribe(data =>{
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.dmTypeListGridData = data.dmTypeList;
                this.toggleCreate();
            }
        });
    }

    getDmTypeListGridConfig(): TipGridConfig<DmType> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmTypeListGridContainer);
        gridConfig['columns'] = this.getDmTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.dmTypeSelectOkClick();
                }
            }
        };
        return gridConfig;
    }

    getDmTypeListGridColumns(lang: Map<string, string>): TipGridColumn[]  {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang['FIND_FORM_DM_TYPE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }

    showDmObsolete(): void {
        this.isObsoleteFlag = true;
        this.messageDialogBoxService.show("MARK_DOC_OBSOLETE_YES_NO", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.lockDm(this.domain.dmData.dmRecord.dmsn).then(data => {
                    if (this.domain.lockedDmsn == this.domain.dmData.dmRecord.dmsn && !this.domain.lockedByOther) {
                        if (this.domain.dmData.dmType.promptForCommentsStatus === "T") {
                            showModal('#obsoleteCommentsModal');
                        } else {
                            this.setDmObsolete("");
                        }
                    } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", MESSAGE_DIALOG_BOX.OK);
                    }
                });
            }
        });
    }

    setDmObsolete(comments: string): void {
        let params: DmDocumentManagementRequestDTO;
        copyProperties(this.domain.dmData.dmRecord, params);
        params.comments = comments;
        params.dmStatus = 'OBS';
        params.docReviewDate = params.docReviewDate ? dateToFrmtDate(params.docReviewDate) : null;
        this.dmProcessService.saveOrUpdateDmDocument(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else if (data.dmDocument) {
                this.domain.dmData.dmRecord = data.dmDocument;
                this.dmDocumentToKeywordList = data.dmDocument.dmDocumentToKeywordList;
                this.domain.createNewDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.obsoleteDis = this.domain.dmData.dmRecord.dmStatus == 'OBS' ? true : false;
                this.documentObsoletedClickRestore();
                if (this.domain.getPwadmin().alwObsoleteDocPrint != "T") {
                    this.firstRecord();
                    let data = {
                        "params": this.domain.lastQuery
                    };
                    this.uiRouter.stateService.go('app.documentmanagement.dmprocess.dmlist', { "data": data });
                }
            }
            this.isObsoleteFlag = false;
            this.unlockDm();
        });
    }

    documentObsoletedClickRestore(): void {
        this.documentObsoleteCommentModel = "";
    }

    documentObsoletedCancel(): void {
        this.unlockDm();
    }

    documentObsoletedClickOk(): void {
        let comments = this.documentObsoleteCommentModel;
        hideModal('#obsoleteCommentsModal');
        this.setDmObsolete(comments);
    }

    openDmTypeListGrid(): void {
        showModal('#DmTypeSelect');
    }

    dmTypeSelectOkClick(): void {
        this.domain.dmData.dmRecord = {};
        hideModal('#DmTypeSelect');
        let dataGrid = this.dmTypeListGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        this.createDm.dmTypeCode = selectedRows[0].dmTypeCode;
        this.createDm.type = selectedRows[0];
        if (this.createDm.type.autoLinkDoc != "O") {
            this.selectAutoLink();
        } else {
            this.createDocRevision();
        }
    }

    createDocRevision(): void {
        let sessionVar = this.domain.getSessionVariables();
        if (this.useSession && sessionVar.enableRev === "T") {
            this.createDm.docRev = sessionVar.enableRev;
            this.selectFiles();
        } else {
            if (!this.createDm.docRev || this.createDm.docRev == '') {
                this.createDm.docRev = '1A';
            }
            showModal('#DmRevisionSelect');
        }
    }

    selectAutoLink(): void {
        if (this.createDm.type.autoLinkDoc === "A") {
            this.openAuditFindForm();
        } else if (this.createDm.type.autoLinkDoc === "R") {
            this.openReceiverFindForm();
        } else if (this.createDm.type.autoLinkDoc === "P") {
            this.openPoNumberFindForm();
        }
    }

    openAuditFindForm(): void {
        this.domain.auditFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    auditFindFormGridClickOK(rows: AuditFindFormEvent): void {
        if (!listNullOrEmpty(rows)) {
            this.createDm.docLinkSn = rows[0].amsn;
            this.createDm.programCode = rows[0].programCode ? rows[0].programCode : null;
            this.createDm.factoryCode = rows[0].factoryCode ? rows[0].factoryCode : null;
            this.createDm.location = rows[0].location ? rows[0].location : null;
            this.createDocRevision();
        }
    }

    openReceiverFindForm(): void {
        this.domain.receiverFindForm.loadComponent().then(element => element.showFindForm(this));
    }

    receiverFindFormGridClickOK(row: ReceiverFindFormEvent): void {
        if (!listNullOrEmpty(row)) {
            this.createDm.docLinkSn = row[0].risn;
            this.createDm.programCode = row[0].programCode ? row[0].programCode : null;
            this.createDm.factoryCode = row[0].factoryCode ? row[0].factoryCode : null;
            this.createDm.location = row[0].location ? row[0].location : null;
            this.createDm.risn = row[0].risn ? row[0].risn : null;
            this.createDm.poNumber = row[0].poNumber ? row[0].poNumber : null;
            this.createDm.poLine = row[0].lineNumber ? row[0].lineNumber : null;
            this.createDm.releaseNum = row[0].releaseNum ? row[0].releaseNum : 0;
            this.createDocRevision();
        }
    }

    openPoNumberFindForm(): void {
        this.domain.poNumberFindForm.loadComponent().then(element => element.showFindForm(this));
    }

    poNumberFindFormGridClickOK(rows: PoNumberFindFormEvent): void {
        if (!listNullOrEmpty(rows)) {
            this.createDm.poNumber = rows[0].poNumber;
            this.createDm.poLine = rows[0].poLine;
            this.createDm.releaseNum = rows[0].releaseNum;
            this.createDocRevision();
        }
    }

    revisionOk(): void {
        if (this.validateRevision(this.createDm.docRev)) {
            this.createDm.docRev = this.createDm.docRev.toUpperCase();
            hideModal('#DmRevisionSelect');
            this.selectFiles();
            this.domain.dmCreating = false;
        } else {
            this.warningMessage = this.vari[0].DM_REVISION_NOT_FORMATTED_CORRECTLY;
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DM_REVISION_NOT_FORMATTED_CORRECTLY"), MESSAGE_DIALOG_BOX.OK).then(() => {
                hideModal('#warningMessDm');
            });
        }
    }

    validateRevision(rev: string): boolean {
        let validRevision = false;
        if (rev != null && rev != "" && rev.match(/^\d{1,3}[A-Za-z]{1,2}$/)) {
            validRevision = true;
        }
        return rev != null && rev != "" && rev.match(/^\d{1,3}[A-Za-z]{1,2}$/).length > 0;
    }

    cancelClick(): void {
        hideModal('#DmattachmentSelect');
    }

    allowCreate(): boolean {
        let disable = true;
        if (this.pwAdmin) {
            if (this.pwAdmin.allowDocumentCreation === "T" && this.userData.menuAccessMap.DMfrmDmProcess646.accessType === "E" && this.domain.saveDataDisable) {
                disable = false;
            }
        }
        return disable;
    }

    toggleCreate(): void {
        this.createDm = {
            "dmTypeCode":       "",
            "docRev":           "",
            "documentRevision": ""
        };
        this.useSession = false;
        let sessionVar = this.domain.getSessionVariables();
        if (sessionVar != null && sessionVar.enable === "T") {
            this.warningMessage = this.vari[0].USE_SESSION_VARIABLES;
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("USE_SESSION_VARIABLES"), MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    if (sessionVar.dmType != null && sessionVar.dmType != "") {
                        this.createDm.dmTypeCode = sessionVar.dmType;
                        this.createDm.type = sessionVar.type;
                        if (sessionVar.enableRev === "T") {
                            this.createDm.docRev = sessionVar.initalRev;
                            this.selectFiles();
                        } else {
                            this.useSession = true;
                            showModal('#DmRevisionSelect');
                        }
                    } else {
                        this.useSession = true;
                        this.openDmTypeListGrid();
                    }
                    this.clickWarningYes();
                } else {
                    this.openDmTypeListGrid();
                }
            });
        } else {
            this.openDmTypeListGrid();
        }
    }

    clickWarningYes(): void {
        if (this.isObsoleteFlag) {
            if (this.domain.dmData.dmType.promptForCommentsStatus === "T") {
                showModal('#obsoleteCommentsModal');
            } else {
                this.setDmObsolete("");
            }
        }
    }

    selectFiles(): void {
        this.attachedDocuments = [];
        this.documentNames = [];
        if ( this.inputElem == null ) {
            this.inputElem = document.createElement( "INPUT" );
            this.inputElem.setAttribute( "type", "file" );
            this.inputElem.setAttribute( "ng-model", "file" );
            this.inputElem.setAttribute( "multiple", "true" );
            this.inputElem.addEventListener( 'change', (evt) => {
                var selectedFiles = evt.target.files;
                this.fileRef = selectedFiles;
                this.loadFileNames();
                this.validateDocument();
                evt.target.value = null; 
            }, false );
        }
        this.inputElem.click();
    }

    loadFileNames(): void {
        this.documentNames = [];
        if (!this.fileRef) {
            return;
        }
        this.attachedDocuments = [];
        this.fileRef.forEach(fileObj => {
            this.documentNames.push(fileObj.name);
            this.attachedDocuments.push({
                "file":             fileObj,
                "filename":         fileObj.name,
                "documentStoredAs": "P",
                "businessUnit":     this.userData.businessUnit,
            });
        });
    }

    uploadFileChecks (): void {
        if ( !this.fileRef ) {
            return;
        }
        if ( this.fileRef.length > 0 ) {
            this.disableSubmitBtn = false;
            let preparedFilePromises = [];
            this.fileRef.forEach(fileObj => {
                let preparedFilePromise = this.preparedFile( fileObj );
                preparedFilePromises.push(preparedFilePromise);
            });
            Promise.all(preparedFilePromises).then(() => {
                this.validateDocument();
            });
        }
    }

    preparedFile(fileInfo) {
        let attachmentUploadDTO = {};

        attachmentUploadDTO.filename = fileInfo.name;
        attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        attachmentUploadDTO.documentStoredAs = "P";

        var item = fileInfo; // item is a file
        var BYTES_PER_CHUNK = 1000 * 1024;
        var start = 0;
        var temp_end = start + BYTES_PER_CHUNK;
        var end = parseInt(item.size);
        if (temp_end > end) {
            temp_end = end;
        }
        var content = ''; // to be filled by the content of the file
        var uploading_file = item;
        let self = this;
        let defer = $.Deferred();
        let promise = defer.promise();
        let uploadDefer = $.Deferred();

        self.upload(start, end, temp_end, content, uploading_file, uploadDefer).then(content => {
            //function(content) {
            attachmentUploadDTO.document = window.btoa( content );
            self.attachedDocuments.push( attachmentUploadDTO );
            self.documentNames.push(attachmentUploadDTO.filename);
            defer.resolve(true);
        /*}).catch(function() {
            console.log('File Not Loaded - Error');
            defer.resolve(false);
        }*/
        });

        /*function upload() {
            if (start < end) {
                return new Promise(function (resolve, reject) {
                    var chunk = uploading_file.slice(start, temp_end);
                    var reader = new FileReader();
                    reader.readAsArrayBuffer(chunk);
                    reader.onload = function(e) {
                        if (e.target.readyState == 2) {
                            //content += new TextDecoder("utf-8").decode(e.target.result);
                            var bytes = new Uint8Array( e.target.result );
                            var len = bytes.byteLength;
                            for ( var i = 0; i < len; i++ ) {
                                content += String.fromCharCode( bytes[i] );
                            }
                            start = temp_end;
                            temp_end = start + BYTES_PER_CHUNK;
                            if (temp_end > end) {
                                temp_end = end;
                            }
                            resolve(upload());
                        }
                    };
                });
            } else {
                uploading_file = null;
                return Promise.resolve(content); //All done
            }
        } */
        return promise;
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs = 'P') {
        let businessUnit = this.domain.dmData.dmRecord.businessUnit;
        return this.dataService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs, businessUnit).then(res => res.data);
    }

    validateDocument() {
        let params = {
            "attachedDocuments": this.documentNames,
            "typeCode":          this.createDm.dmTypeCode,
            "businessUnit":      this.userData.businessUnit
        };
        this.dataService.validateDocumentAttachment(params).then(data => {
            $log.info("validateDocumentAttachment result: ", data);
            if (data.data.message) {
                //this.warningMessage = this.vari[0].ALREADY_EXISTING_DOCUMENT_TYPE + "\n" + this.getVariMessage(data.data.message);
                this.warningMessage = this.getVariMessage(data.data.message);
                this.okAction = () => {
                    this.selectFiles();
                };
                showModal("#warningMessDm").modal("show");
            } else {
                if (this.documentNames.length == 1) {
                    this.createDm.filename = this.documentNames[0];
                    this.createDmDocument();
                } else {
                    this.dmAttachGridContainer = 'dmAttachGridContainer';
                    this.dmAttachGridConfig = this.getDmAttachGridConfig();
                    this.dmAttachGridData = this.attachedDocuments;
                    if (this.createDm.type.autoAssignDocAuthor === "T") {
                        this.createDm.docAuthor = angular.copy(this.userData.loginId);
                    } else {
                        this.createDm.docAuthor = "";
                    }
                    if (this.createDm.type.autoAssignDocOwner != null) {
                        this.createDm.owner = angular.copy(this.createDm.type.autoAssignDocOwner);
                    } else {
                        this.createDm.owner = "";
                    }
                    this.createDm.autoFillTitle = angular.copy(this.createDm.type.autoFillTitle);
                    this.createDm.autoSaveDoc = angular.copy(this.createDm.type.autoSaveDoc);
                    this.createDm.autoProcessFromWe = angular.copy(this.createDm.type.autoProcessFromWe);
                    this.createDm.autoReleaseDoc = angular.copy(this.createDm.type.autoReleaseDoc);
                    this.createDm.docLinkFrom = this.getDocLinkFromValue(this.createDm);
                    this.updateMultipleDm();
                    this.createUpdated = false;
                    showModal('#dmCreateMultiple').modal('show');
                }
            }
        });
    }

    getDocLinkFromValue(dmRecord) {
        switch (dmRecord.type.autoLinkDoc) {
            case "A":
                return "AM";
            case "R":
                return "RI";
            case "P":
                return "PO";
            default:
                return null;
        }
    }

    createMultipleModified() {
        this.createUpdated = true;
    }

    updateMultipleDm() {
        for (var i = 0;i < this.attachedDocuments.length;i++) {
            this.attachedDocuments[i].docAuthor = angular.copy(this.createDm.docAuthor);
            this.attachedDocuments[i].owner = angular.copy(this.createDm.owner);
            this.attachedDocuments[i].autoFillTitle = angular.copy(this.createDm.autoFillTitle);
            this.attachedDocuments[i].autoSaveDoc = angular.copy(this.createDm.autoSaveDoc);
            this.attachedDocuments[i].autoProcessFromWe = angular.copy(this.createDm.autoProcessFromWe);
            this.attachedDocuments[i].autoReleaseDoc = angular.copy(this.createDm.autoReleaseDoc);
        }
        this.createUpdated = false;
    }

    uploadMultipleFilesAndGetAttachObjectWithDmrsn(attachedDocuments) {
        return new Promise((resolve, reject) => {
            let uploadedAttachmentList = [];
            let errorUploadingFiles = [];
            let promiseList = [];
            if (attachedDocuments && attachedDocuments.length) {
                attachedDocuments.forEach(attachment => {
                    let  promise = Promise.resolve(attachment);
                    if (!attachment.dmrsn) {
                        promise = this.uploadDmDocumentFileAndGetUploadedFileInfo(attachment.file).then(data => {
                            if (data.message) {
                                errorUploadingFiles.push(attachment.filename);
                            } else {
                                attachment.dmrsn = data.dmrsn;
                                delete attachment.file;
                                uploadedAttachmentList.push(attachment);
                            }
                        });
                    } else {
                        uploadedAttachmentList.push(attachment);
                    }
                    promiseList.push(promise);
                });
            }
            Promise.all(promiseList).then(() => {
                resolve({ uploadedAttachmentList, errorUploadingFiles });
            });
        });
    }

    linkDmAttachmentsToRI(attachedDocuments, index) {
        if (index < attachedDocuments.length) {
            let params = {
                'risn':         this.createDm.risn,
                'businessUnit': this.userData.businessUnit,
                "dmDocument":   attachedDocuments[index]
            };
            this.dataService.linkDmAttachmentToRi(params)
                .then(data => {
                    index++;
                    this.linkDmAttachmentsToRI(attachedDocuments, index);
                });
        }
    }

    validateDmRecord() {
        let errorMessage = "";
        let isValid = true;
        if (!this.createDm.owner) {
            let str = this.vari[0].ENTER_VALID_VARIABLE;
            errorMessage += str.replace("%1%", 'OWNER') + '\n';
            isValid = false;
        }
        if (!this.createDm.docAuthor) {
            let str = this.vari[0].ENTER_VALID_VARIABLE;
            errorMessage += str.replace("%1%", 'AUTHOR') + '\n';
            isValid = false;
        }
        if (!isValid) {
            this.okAction = () => {
                showModal('#warningMessDm').modal('hide');
            };
            this.warningMessage = errorMessage;
            showModal("#warningMessDm").modal("show");
        }
        return isValid;
    }

    submitMultipleRecords() {
        if (this.validateDmRecord()) {
            showModal("#dmCreateMultiple").modal("hide");
            let attachedDocuments = this.attachedDocuments.map(attachment => attachment.file);
            this.uploadMultipleFilesAndGetAttachObjectWithDmrsn(this.attachedDocuments).then(({ uploadedAttachmentList, errorUploadingFiles }) => {
                if (uploadedAttachmentList.length) {
                    this.attachedDocuments = uploadedAttachmentList;
                    let params = {
                        "uploadedAttachmentList": this.attachedDocuments,
                        "dmType":                 this.createDm.dmTypeCode,
                        "docRev":                 this.createDm.docRev,
                        "documentRevision":       this.createDm.documentRevision,
                        "businessUnit":           this.userData.businessUnit,
                        "dmDocument":             this.createDm,
                    };
                    this.dataService.saveMultipleDmDocuments(params).then(data => {
                        if (data.data.message) {
                            this.warningMessage = data.data.message;
                            showModal("#warningMessDm").modal("show");
                        } else {
                            if (this.createDm.risn) {
                                this.linkDmAttachmentsToRI(data.data.documentList, 0);
                            }
                            if (data.data.documentList.length > 0) {
                                for (var i = 0; i < data.data.documentList.length; i++) {
                                    this.domain.dmResults.push(data.data.documentList[i]);
                                }
                                for (let i = 0; i < data.data.documentList.length; i++) {
                                    this.domain.getCurrentGridResults().push(data.data.documentList[i]);
                                }
                                this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                                this.domain.selectedListRow = this.domain.getCurrentGridResults()[this.domain.currentDmRecordIndex];
                                this.domain.dmData.dmRecord = this.domain.selectedListRow;
                                this.domain.dmData.keyword = [];
                                this.domain.createNewDisable = false;
                                this.domain.deleteDisable = false;
                                this.domain.saveDataDisable = true;
                                this.domain.makeDmCopy();
                                if (this.$state.current.name.includes("dmparentdocument")) {
                                    //this.Scope.$broadcast("SELECTED_ROW_CHANGED");
                                    this.listGridSelect(this.domain.selectedListRow, false, true);
                                } else {
                                    this.listGridSelect(this.domain.selectedListRow, true, true);
                                    //this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                                }
                            }
                        }
                    });
                } else {
                    this.showUploadErrorMessage(errorUploadingFiles);
                }
            });
        }
    }

    createDmDocument() {
        this.unlockDm();
        $log.info("createDmDocument: ", this.documentNames[0]);
        this.domain.setDefaults(this.userData, this.createDm, this.documentNames[0]);
        this.domain.saveDataDisable = false;
        if (this.createDm.type.autoSaveDoc === "T") {
            let params = angular.copy(this.domain.dmData.dmRecord);
            let uploadPromise = Promise.resolve(true);
            if (this.attachedDocuments && this.attachedDocuments.length > 0) {
                uploadPromise = this.uploadMultipleFilesAndGetAttachObjectWithDmrsn(this.attachedDocuments.slice(0, 1)).then(({ uploadedAttachmentList, errorUploadingFiles }) => {
                    if (uploadedAttachmentList && uploadedAttachmentList.length) {
                        this.attachedDocuments = uploadedAttachmentList;
                        params.uploadedAttachment = this.attachedDocuments[0];
                        params.filename = this.attachedDocuments[0].filename;
                        return true;
                    } else {
                        this.showUploadErrorMessage(errorUploadingFiles);
                        return false;
                    }
                });
            }
            uploadPromise.then(uploadSuccessful => {
                if (uploadSuccessful) {
                    params.docReviewDate = params.docReviewDate ? this.dateToFrmtDate(params.docReviewDate) : null;
                    this.dataService.saveOrUpdateDmDocument(params).then(data => {
                        $log.info("saveOrUpdateDmDocument response: ", data);
                        if (data.data.message && data.data.message != "AUTO_PROCESS") {
                            this.warningMessage = data.data.message;
                            showModal("#warningMessDm").modal("show");
                        } else if (data.data.dmDocument) {
                            if (!this.domain.dmData.dmRecord.dmsn) {
                                this.domain.dmResults.push(data.data.dmDocument);
                                this.domain.getCurrentGridResults().push(data.data.dmDocument);
                                this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
                                this.domain.selectedListRow = data.data.dmDocument;
                            }
                            this.domain.dmData.dmRecord = data.data.dmDocument;
                            this.domain.dmData.keyword = data.data.dmDocumentToKeywordList ;
                            this.domain.createNewDisable = false;
                            this.domain.deleteDisable = false;
                            this.domain.saveDataDisable = true;
                            this.domain.makeDmCopy();
                            if (this.$state.current.name.includes("dmparentdocument")) {
                                this.Scope.$broadcast("SELECTED_ROW_CHANGED");
                            } else {
                                this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                            }
                            if (data.data.message && data.data.message === "AUTO_PROCESS") {
                                this.processDm();
                            }
                        }
                    });
                } else {
                    // TODO: show prevent warn
                }
            });
        } else {
            this.domain.dmData.attachedDocuments = this.attachedDocuments;
            if (this.$state.current.name.includes("dmparentdocument")) {
                this.Scope.$broadcast("SELECTED_ROW_CHANGED");
            } else {
                this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
            }
        }
    }

    getDmAttachGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.gettDmAttachGridGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    gettDmAttachGridGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'filename',
                "caption":   lang.FILE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'docAuthor',
                "caption":   lang.AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'owner',
                "caption":   lang.OWNER
            },
            {
                "alignment":          'center',
                "dataField":          'autoFillTitle',
                "caption":            lang.AUTO_FILL_TITLE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoFillTitle == 'T' || data.autoFillTitle == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'autoSaveDoc',
                "caption":            lang.AUTO_SAVE_EVALUATION_TAB,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoSaveDoc == 'T' || data.autoSaveDoc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'autoProcessFromWe',
                "caption":            lang.AUTO_PROCESS_FROM_WE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoProcessFromWe == 'T' || data.autoProcessFromWe == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'autoReleaseDoc',
                "caption":            lang.AUTO_RELEASE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoReleaseDoc == 'T' || data.autoReleaseDoc == true) ? true : false;
                    return cellvalue;
                },
            },
        ];
        return columns;
    }

    openAuthorFindForm() {
        if (this.createDm.type.autoAssignDocAuthor != "T") {
            this.domain.findFormLoaded.tiploginidfindform = true;
            this.timeout(() => {
                openLoginIdFindForm(this, false);
                showModal( '#loginIdQuery' ).modal( 'show' );
                this.loginIdFindForm = "author";
            }, 0);
        }
    }

    loginIdFindFormGridClickOK(rows) {
        showModal( '#loginIdQuery' ).modal( 'hide' );
        if (this.loginIdFindForm == "author") {
            this.createDm.docAuthor = rows[0].loginId;
            this.createMultipleModified();
        } else if ( this.loginIdFindForm == "owner" ) {
            this.createDm.owner = rows[0].loginId;
            this.createMultipleModified();
        } else if (this.loginIdFindForm == "email") {
            this.reassign.emailId = rows[0].loginId;
        } else if (this.loginIdFindForm == "sub") {
            this.dmSubscriptionGridData[this.subIndex].loginId = rows[0].loginId;
            this.dmSubscriptionGridData[this.subIndex].departmentNumber = rows[0].deptNum;
            this.dmSubscriptionGridData[this.subIndex].firstName = rows[0].firstName;
            this.dmSubscriptionGridData[this.subIndex].lastName = rows[0].lastName;
            this.dmSubscriptionGridData[this.subIndex].phone = rows[0].phone;
            this.dmSubscriptionGridData[this.subIndex].email = rows[0].email;
            let dataGrid = getGridInstance(this.dmSubscriptionGridContainer);
            dataGrid.selectRowsByIndexes(this.subIndex);
            this.subEdited = true;
        }
    }

    openAutoFillOwnerFindForm() {
        if (this.createDm.type.autoAssignDocOwner == null) {
            this.domain.findFormLoaded.tiploginidfindform = true;
            this.timeout(() => {
                openLoginIdFindForm(this, false);
                showModal( '#loginIdQuery' ).modal( 'show' );
                this.loginIdFindForm = "owner";
            }, 0);
        }
    }

    processDm(loginId, isUpdateButtonClicked) {
        if (isUpdateButtonClicked) {
            this.dmProcessValid.childCheckConfirmed = true;
        }
        let params = {
            "businessUnit":            this.userData.businessUnit,
            "dmsn":                    this.domain.dmData.dmRecord.dmsn,
            "dmStatus":                this.domain.dmData.dmRecord.dmStatus,
            "byPassSecondary":         this.dmProcessValid.byPassSecondary,
            "byPassParent":            this.dmProcessValid.byPassParent,
            "byPassUpdateChild":       this.dmProcessValid.byPassUpdateChild,
            "useSystemCalculatedDate": this.dmProcessValid.useSystemCalculatedDate,
            "childCheckConfirmed":     this.dmProcessValid.childCheckConfirmed,
            "assignTo":                loginId
        };
        this.dataService.documentProcessToNextStatus(params).then(data => {
            if (data.data.message) {
                if (data.data.message == "NO_SECONDARY_DOCUMENT_ASSOICATED_PRVT") {
                    this.warningMessage = this.vari[0].NO_SECONDARY_DOCUMENT_ASSOICATED_PRVT;
                    showModal("#warningMessDm").modal("show");
                } else if (data.data.message == "NO_SECONDARY_DOCUMENT_ASSOICATED_WARN") {
                    this.messageDialogBoxService.show("NO_SECONDARY_DOCUMENT_ASSOICATED_WARN", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            //bypass secondary warning and reprocess
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.byPassSecondary = true;
                            this.processDm();
                        } else {
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid = {};
                        }
                    });
                } else if (data.data.message == "ONE_OR_MORE_CHILD_DOC_REQ_PROCESS_WARN") {
                    this.messageDialogBoxService.show("ONE_OR_MORE_CHILD_DOC_REQ_PROCESS_WARN", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            //bypass secondary warning and reprocess
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.childCheckConfirmed = true;
                            this.processDm();
                        } else {
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid = {};
                        }
                    });
                } else if (data.data.message == "ALL_RECORDS_MUST_BE_APPROVED") {
                    this.warningMessage = this.vari[0].ALL_RECORDS_MUST_BE_APPROVED;
                    showModal("#warningMessDm").modal("show");
                } else if (data.data.message == "CHILD_DOCS_NOT_READY_FOR_RELEASE") {
                    this.warningMessage = this.vari[0].CHILD_DOCS_NOT_READY_FOR_RELEASE;
                    //fill in child docs
                    let childDocsFailureList = [];
                    for (var i = 0;i < data.data.childDocsFailures.length;i++) {
                        childDocsFailureList.push(data.data.childDocsFailures[i].childDmsn);
                    }
                    this.warningMessage = this.warningMessage.replace("%1%", childDocsFailureList);
                    showModal("#warningMessDm").modal("show");
                } else if (data.data.message == "UPDATE_OWNED_CHILD_DOCUMENTS_WARN") {
                    this.messageDialogBoxService.show("UPDATE_OWNED_CHILD_DOCUMENTS_WARN", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            //bypass secondary warning and reprocess
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.byPassUpdateChild = "F";
                            this.processDm();
                        } else {
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.byPassUpdateChild = "T";
                            this.processDm();
                        }
                    });
                } else if (data.data.message == "DATE_PERIODIC_DOCUMENT_REVIEW_WARN") {
                    this.messageDialogBoxService.show("DATE_PERIODIC_DOCUMENT_REVIEW_WARN", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            //bypass secondary warning and reprocess
                            //Use system calculated date
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.useSystemCalculatedDate = "T";
                            this.processDm();
                        } else {
                            //Use the date entered by user
                            showModal('#warningMessYesNoDm').modal('hide');
                            this.dmProcessValid.useSystemCalculatedDate = "F";
                            this.processDm();
                        }
                    });
                } else if (data.data.message == "DATE_PERIODIC_DOCUMENT_REVIEW_ERROR") {
                    this.warningMessage = this.vari[0].DATE_PERIODIC_DOCUMENT_REVIEW_ERROR;
                    showModal("#warningMessDm").modal("show");
                } else if (data.data.message == "ASSIGN_LOGIN") {
                    this.forceLoginIdOpen(data.data.loginIdList).then(loginId => {
                        this.processDm(loginId);
                    });
                } else {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    showModal("#warningMessDm").modal("show");
                }
            } else {
                this.dmProcessValid = {};
                //set approvals if processing to WA
                if (data.data.dmApprGroup && data.data.dmApprGroup.length > 0) {
                    this.domain.dmData.approvals = data.data.dmApprGroup;
                }
                if (data.data.dmNotifications && data.data.dmNotifications.length > 0) {
                    this.domain.dmData.dmNotoficationsList = data.data.dmNotifications;
                }
                //set new dmRecord
                this.domain.dmData.dmRecord = angular.copy(data.data.dmDocument);
                if (this.domain.dmData.dmRecord) {
                    this.domain.dmData.childDocs = data.data.childDocs;
                    //reset domain copy
                    this.domain.makeDmCopy();

                    //show the failed children processed
                    if (data.data.childDocsFailures != null && data.data.childDocsFailures.length > 0) {
                        let childDocsFailureList = [];
                        // eslint-disable-next-line no-redeclare
                        for (var i = 0;i < data.data.childDocsFailures.length; i++) {
                            childDocsFailureList.push("\n" + data.data.childDocsFailures[i].childDmsn + " - " + this.getVariMessage(data.data.childDocsFailures[i].childErrMsg));
                        }
                        this.warningMessage = this.vari[0].FAILED_TO_PROCESS_CHILD_DOCS;
                        this.warningMessage = this.warningMessage.replace("%1%", childDocsFailureList.toString());
                        showModal("#warningMessDm").modal("show");
                    }

                    // updating dmList grid
                    let index = this.domain.dmResults.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        this.domain.dmResults[index] = lodash.merge(this.domain.dmResults[index], this.domain.dmData.dmRecord);
                    }
                    let currentGridResult = this.domain.getCurrentGridResults();
                    index = currentGridResult.findIndex(obj => obj.dmsn === this.domain.dmData.dmRecord.dmsn);
                    if (index >= 0) {
                        currentGridResult[index] = lodash.merge(currentGridResult[index], this.domain.dmData.dmRecord);
                        this.domain.currentDmRecordIndex = index;
                        this.domain.selectedListRow = currentGridResult[index];
                    }

                    // updating dmList child data
                    if (this.domain.dmData.dmRecord.parentDocument === "T") {
                        if (this.domain.dmData.childDocs && this.domain.dmData.childDocs.length > 0) {
                            let childDocSns = this.domain.dmData.childDocs.map(childDoc => childDoc.childDmsn);
                            let params = {
                                'childDocSns':  childDocSns,
                                "businessUnit": this.userData.businessUnit,
                            };
                            this.dataService.documentLoadProcessedChildDocuments(params).then((data) => {
                                if (data.data.message) {
                                    this.warningMessage = data.message;
                                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    if (data.data.childDocs) {
                                        let childDocs = data.data.childDocs;
                                        for (var i = 0; i < childDocs.length; i++) {
                                            let index = this.domain.dmResults.findIndex(obj => obj.dmsn === childDocs[i].dmsn);
                                            if (index >= 0 ) {
                                                this.domain.dmResults[index] = lodash.merge(this.domain.dmResults[index], childDocs[i]);
                                            }

                                            let currentGridResults = this.domain.getCurrentGridResults();
                                            index = currentGridResults.findIndex(obj => obj.dmsn === childDocs[i].dmsn);
                                            if (index >= 0) {
                                                currentGridResults[index] = lodash.merge(currentGridResult[index], childDocs[i]);
                                            }
                                        }
                                    }
                                }
                            });
                        }
                    }

                    if (this.domain.dmData.dmRecord.dmStatus == "WE") {
                        this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                    } else if (this.domain.dmData.dmRecord.dmStatus == "WA") {
                        this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmapprovals', {} );
                    } else if (this.domain.dmData.dmRecord.dmStatus == "WR") {
                        this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmrelease', {} );
                    } else if (this.domain.dmData.dmRecord.dmStatus == "REL") {
                        this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmreleaseddocument', {} );
                    }
                } else {
                    this.warningMessage = this.vari[0].UNABLE_TO_PROCESS_DM_DUE_TO_UNKNOWN_ERROR;
                    showModal("#warningMessDm").modal("show");
                }
            }
        });
    }

    forceLoginIdOpen(loginList) {
        this.domain.loginIdDefer = this.$q.defer();
        this.loginIdContainer = 'dmProcessLoginIdContainer';
        if (!this.loginIdGridConfig) {
            this.loginIdGridConfig = this.getLoginIdGridConfig();
        }
        this.domain.loginIdGridData = loginList;
        showModal( '#forceLoginIdModal' ).modal( 'show' );
        return this.domain.loginIdDefer.promise;
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (this.domain.loginIdGridData.length > 0) {
                $log.info( 'onContentReady', e );
                superOnContentReady(e);
                let dataGrid = getGridInstance( this.loginIdContainer );
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.setData( e.component.getSelectedRowsData( 0 )[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData( 0 ) );
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getLoginIdGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    forceLoginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        showModal( '#forceLoginIdModal' ).modal( 'hide' );
    }

    forceLoginIdModalClickOk() {
        let dataGrid = getGridInstance( this.loginIdContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.assignToTemp = selectedRows[0].loginid;
        showModal( '#forceLoginIdModal' ).modal( 'hide' );
        console.log("parent", this.assignToTemp);
        this.domain.loginIdDefer.resolve(this.assignToTemp);
    }

    processDisable() {
        let disable = false;
        if ( this.domain.lockedByOther ) {
            disable = true;
        } else if (this.domain.sName.indexOf('.dmlist') > -1) {
            disable = true;
        } else if (this.$state.current.name.includes("dmreleaseddocument")) {
            disable = true;
        } else if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.saveDataDisable && !this.domain.screenViewOnly && this.hasTypeEditAccess())  {
            if (this.domain.dmData.dmRecord.dmStatus == "WE") {
                if (!this.$state.current.name.includes("dmevaluation") || this.domain.dmData.dmRecord.dateCheckedout) { //Disable process when document is checked out
                    disable = true;
                }
            } else if (this.domain.dmData.dmRecord.dmStatus == "WA") {
                if (!this.$state.current.name.includes("dmapprovals")) {
                    disable = true;
                }
                if (this.domain.dmData.approvals) {
                    for (var i = 0;i < this.domain.dmData.approvals.length;i++) {
                        if ((this.domain.dmData.approvals[i].approvalStatus == null || this.domain.dmData.approvals[i].approvalStatus == "") && this.domain.dmData.approvals[i].docRev == this.domain.dmData.dmRecord.docRev) {
                            disable = true;
                        }
                    }
                }
            } else if (this.domain.dmData.dmRecord.dmStatus == "WR") {
                if (!this.$state.current.name.includes("dmrelease")) {
                    disable = true;
                }
            } else {
                disable = true;
            }
        } else {
            disable = true;
        }

        return disable;
    }

    updateDisable() {
        let disable = false;
        if (this.$state.current.name.includes("dmreleaseddocument")) {
            disable = true;
        } else if (this.domain.lockedByOther) {
            disable = true;
        } else if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.saveDataDisable && !this.domain.screenViewOnly && this.hasTypeEditAccess()) {
            if (!this.$state.current.name.includes("dmrelease")) {
                disable = true;
            }
            if (this.domain.dmData.dmRecord.dmStatus != "REL") {
                disable = true;
            }
        } else {
            disable = true;
        }
        return disable;
    }

    disObsoleteBtn(disFlag) {
        if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'F') || disFlag) {
            this.domain.obsoleteDis = true;
        } else if ( (this.pwAdmin && this.pwAdmin.allowMarkObs == 'T') && !disFlag) {
            this.domain.obsoleteDis = false;
        }
    }

    hasTypeEditAccess() {
        return this.domain.dmData.dmType && this.userData.allowDenyMap.DMTypesEdit.includes(this.domain.dmData.dmType.dmTypeCode);
    }

    // isEditingRecord () {
    //     return ( this.domain.dmResults && ( this.domain.dmCreating ) );
    // }

    allowPrev () {
        return ( this.domain.dmResults && this.domain.saveDataDisable && this.domain.currentDmRecordIndex > 0 );
    }

    allowNext () {
        return ( this.domain.dmResults && this.domain.saveDataDisable && this.domain.currentDmRecordIndex < ( this.domain.getCurrentGridResults().length - 1 ) );
    }

    prevRecord () {
        this.domain.currentDmRecordIndex--;
        this.selectDMGridRow(this.domain.currentDmRecordIndex);
    }

    nextRecord () {
        this.domain.currentDmRecordIndex++;
        this.selectDMGridRow(this.domain.currentDmRecordIndex);
    }

    firstRecord () {
        this.domain.currentDmRecordIndex = 0;
        this.selectDMGridRow(this.domain.currentDmRecordIndex);
    }

    lastRecord () {
        this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().length - 1;
        this.selectDMGridRow(this.domain.currentDmRecordIndex);
    }

    selectDMGridRow ( index ) {
        this.domain.currentDmRecordIndex = index;
        this.listGridSelect(this.domain.getCurrentGridResults()[this.domain.currentDmRecordIndex], false, true);
    }

    listGridSelect(rowData, nav, override, ignoreRowDataUse = false) {
        $log.info('listGridSelect', rowData);
        // let defer = $.Deferred();
        // let promise = defer.promise();
        if (rowData && (this.domain.dmData.dmRecord == null || rowData.dmsn != this.domain.dmData.dmRecord.dmsn || override)) {
            this.unlockDm();
            let self = this;
            if (!ignoreRowDataUse) {
                if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
                    this.domain.currentDmRecordIndex = this.domain.getCurrentGridResults().indexOf(rowData);
                }
                self.domain.setSelectedListRow(rowData);
            }
            self.domain.clearDmData();

            let request = {
                "dmsn":         rowData.dmsn,
                "rowBu":        rowData.businessUnit,
                "businessUnit": self.userData.businessUnit,
                "loginId":      self.userData.loginId,
                "lockRecord":   self.userData.menuAccessMap.DMfrmDmProcess646.accessType === "E" ? true : false
            };
            this.dataService.getDmRecord(request)
                .then(data => {
                    if (data.data.message && data.data.messageType === 'WARNING' && ignoreRowDataUse) {
                        this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.uiRouter.stateService.go( 'app.dashboard');
                        return;
                    } else if (!data.data.message || data.data.messageType === 'INFO' || data.data.messageType === 'WARNING') {
                        if (data.data.messageType === 'INFO') {
                            this.domain.screenViewOnly = true;
                            // this.okAction = () => { showModal('#warningMessDm').modal('hide'); };
                            // this.warningMessage = data.data.message;
                            // showModal('#warningMessDm').modal('show');
                            let warningMessage = data.data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.domain.setScreenViewOnly( this.userData.menuAccessMap.DMfrmDmProcess646 && this.userData.menuAccessMap.DMfrmDmProcess646.accessType == "E" ? false : true );
                        }
                        self.domain.setDmData(data.data);
                        // defer.resolve();
                        if (nav) {
                            // if (data.data.dmRecord.dmStatus == "WE") {
                            this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                            // } else if (data.data.dmRecord.dmStatus == "WA") {
                            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmapprovals', {} );
                            // } else if (data.data.dmRecord.dmStatus == "WR") {
                            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmrelease', {} );
                            // } else if (data.data.dmRecord.dmStatus == "REL") {
                            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmreleaseddocument', {} );
                            // } else {
                            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                            // }
                        }
                        if (this.goToApprovals) {
                            this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmapprovals', {} );
                        } else {
                            this.Scope.$broadcast("SELECTED_ROW_CHANGED");
                        }
                    }
                });
        } else if (rowData && nav && this.domain.dmData.dmRecord) {
            // defer.resolve();
            // if (this.domain.dmData.dmRecord.dmStatus == "WE") {
            this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
            // } else if (this.domain.dmData.dmRecord.dmStatus == "WA") {
            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmapprovals', {} );
            // } else if (this.domain.dmData.dmRecord.dmStatus == "WR") {
            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmrelease', {} );
            // } else if (this.domain.dmData.dmRecord.dmStatus == "REL") {
            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmreleaseddocument', {} );
            // } else {
            //     this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
            // }
        }
        // return promise;
    }

    unlockDm() {
        //use copy data to ensure that the old record gets unlocked when creating new
        if (this.domain.copyDmData && this.domain.copyDmData.dmRecord && this.domain.copyDmData.dmRecord.dmsn && !this.domain.screenViewOnly) {
            let request = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         this.domain.copyDmData.dmRecord.dmsn
            };
            this.dataService.unlockDocument(request)
                .then(data => {
                    if (data.data.message && data.data.message != 'Lock has been removed') {
                        let warningMessage = data.data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
            this.domain.lockedDmsn = 0;
        }
    }

    unlockDocument(cleanup, hideLoadPanel) {
        if (this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "dmsn":         this.domain.dmData.dmRecord.dmsn
            };
            $log.info('params: ' + params);
            this.dataService.unlockDocument(params, cleanup, hideLoadPanel);
            this.updateLockStatus(0, false);
        }
    }

    lockDm(lockSn) {
        if (lockSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "lockSN":       lockSn,
                "moduleCode":   "DM"
            };
            return this.dataService.lockRecord(params).then( result => {
                if (result && result.data && result.data.lockStatus) {
                    if (result.data.lockStatus.lockedBy == this.userData.loginId) {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        if (result.data.lockStatus.lockedInOtherSession === 'T') {
                            return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    return this.updateRecordLockWithNewSession("DM", lockSn).then(() => {
                                        return result.data.lockStatus;
                                    });
                                } else {
                                    this.updateLockStatus(0, true);
                                }
                                return result.data.lockStatus;
                            });
                        } else {
                            this.updateLockStatus(lockSn, false);
                        }
                    } else {
                        this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data.lockStatus);
                        this.updateLockStatus(0, true);
                    }
                    return result.data.lockStatus;
                }

                return null;
            });
        }
    }

    checkRecordLockStatus(dmsn) {
        this.domain.lockedByOther = false;
        this.domain.recordLockStatusMessage = "";
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       dmsn,
            "moduleCode":   "DM"
        };
        return this.dataService.recordLockStatus(params).then( result => {
            if (result && result.data) {
                if ( result.data.isLocked && result.data.lockedBy != this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    this.updateLockStatus(0, true);
                } else if ( result.data.isLocked && result.data.lockedBy == this.userData.loginId) {
                    this.domain.recordLockStatusMessage = this.generateRecordLockInfoMessage(result.data);
                    if (result.data.lockedInOtherSession === 'T') {
                        return this.messageDialogBoxService.show("LOCKED_BY_SAME_USER_IN_OTHER_SESSION_DO_YOU_WANT_TO_CONTINUE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                return this.updateRecordLockWithNewSession("DM", dmsn).then(() => {
                                    return result.data;
                                });
                            } else {
                                this.updateLockStatus(0, true);
                            }
                            return result.data;
                        });
                    } else {
                        this.updateLockStatus(dmsn, false);
                    }
                } else {
                    this.domain.recordLockStatusMessage = '';
                    this.updateLockStatus(0, false);
                }
                return result.data;
            }

            return null;
        });
    }

    onNotificationArrived(data) {
        if ( data.isLocked && data.lockedBy != this.userData.loginId) {
            this.domain.screenViewOnly = true;
            this.screenIsViewOnly = true;
            if (this.setScreenViewOnly) {
                this.setScreenViewOnly();
            }
            let message = this.generateRecordLockInfoMessage(data);
            this.domain.recordLockStatusMessage = angular.copy(message);
            this.domain.lockedByOther = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            });
        } else if (data.isLocked && data.lockedBy == this.userData.loginId) {
            this.handleRecordLockForSameUserOnNotificationArrived(data, "DM", {
                "showPromptIfLockedInOtherSession": true,
                "messageDialogBoxService":          this.messageDialogBoxService,
                "handleLockInSameSession":          () => {
                    this.updateLockStatus(data.lockSn, false);
                },
                "handleLockInOtherSession": () => {
                    this.domain.screenViewOnly = true;
                    this.screenIsViewOnly = true;
                    this.setScreenViewOnly(true);
                    this.updateLockStatus(0, true);
                },
                "onClickOkInPrompt": () => this.resetEditFlags()
            });
        }
    }

    subscribeRecordLockUpdate(record) {
        if (this.notificationService) {
            if (record && record.dmsn > 0) {
                //First unsubscribe existing topics so we don't have user subscribed to duplicate topic.
                this.notificationService.unsubscribe("DM" + record.dmsn + this.userData.businessUnit, this);
            }
            this.notificationService.subscribe("DM" + record.dmsn + this.userData.businessUnit, this);
        }
    }

    disallowReverse() {
        //defaults no record or record edited
        if ( this.domain.lockedByOther ) {
            return true;
        }
        if (this.domain.sName.indexOf('.dmlist') > -1) {
            return true;
        }
        if (!this.domain.dmData.dmRecord || !this.domain.saveDataDisable || !this.pwAdmin || this.domain.screenViewOnly) {
            return true;
        }
        if (!this.domain.dmData.dmType || !this.hasTypeEditAccess()) {
            return true;
        }
        if (this.$state.current.name.includes("dmreleaseddocument")) {
            return true;
        }
        //reverse document from status other (WR & WA)
        if (this.pwAdmin.alwRvrsRvsOther == "T") {
            if (this.$state.current.name.includes("dmevaluation") && (this.domain.dmData.dmRecord.dmStatus === "WA" || this.domain.dmData.dmRecord.dmStatus === "WR")) {
                return false;
            }
            if (this.$state.current.name.includes("dmapprovals") && this.domain.dmData.dmRecord.dmStatus === "WR") {
                return false;
            }
        }
        //reverse document from REL
        if (this.pwAdmin.alwRvrsRvsCls == "T" && this.domain.dmData.dmRecord.dmStatus === "REL" && this.$state.current.name.includes("dmrelease")) {
            return false;
        }

        if (this.pwAdmin.alwRvrsRvsOther == "T" && this.domain.dmData.dmType.alwRvrsFromObs === "T" && this.domain.dmData.dmRecord.dmStatus === "OBS") {
            return false;
        }

        //default lock record
        return true;
    }

    disallowObsolete() {
        if ( this.domain.lockedByOther ) {
            return true;
        }
        if (this.domain.sName.indexOf('.dmlist') > -1) {
            return true;
        }
        if ( !this.domain.dmData || !this.domain.dmData.dmRecord || !this.domain.dmData.dmRecord.dmStatus || this.domain.dmData.dmRecord.dmStatus == 'VD') {
            return true;
        }
        if ( this.domain.obsoleteDis ||  this.isRecordObsolete() || !this.hasTypeEditAccess() ) {
            return true;
        }
        return false;
    }

    toggleReverseDm() {
        this.lockDm(this.domain.dmData.dmRecord.dmsn).then(data => {
            if (this.domain.lockedDmsn == this.domain.dmData.dmRecord.dmsn) {
                this.warningMessage = "";
                if (this.domain.dmData.dmType.promptForCommentsReverse === "T") {
                    if (this.pwAdmin.alwRvrsRvsOther == "T" && this.domain.dmData.dmType.alwRvrsFromObs === "T" && this.domain.dmData.dmRecord.dmStatus === "OBS") {
                        this.warningMessage = this.vari[0].DM_REVERSE_OBSOLETE;
                    } else {
                        this.warningMessage = this.vari[0].REVERSE_DM_TO_STATUS;
                        if (this.$state.current.name.includes("dmevaluation")) {
                            this.warningMessage = this.warningMessage + ' "WE"';
                        } else if (this.$state.current.name.includes("dmapprovals")) {
                            this.warningMessage = this.warningMessage + ' "WA"';
                        } else if (this.$state.current.name.includes("dmrelease")) {
                            this.warningMessage = this.warningMessage + ' "WR"';
                        }
                    }
                    this.documentReverseCommentModel = "";
                    this.errorMessageShow = false;
                    showModal("#reverseCommentsModal").modal("show");
                } else {
                    let warningMessage = this.vari[0].DO_YOU_WANT_TO_REVERSE_THE_CURRENT_DOCUMENT;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.reverseDm(false, false, false);
                            } else {
                                this.unlockDm();
                            }
                        });
                }
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    cancelCommentsClick() {
        this.unlockDm();
        showModal('#reverseCommentsModal').modal('hide');
    }

    reverseCommentsClick() {
        if (this.domain.dmData.dmType.forceReverseComment === "T" && this.documentReverseCommentModel == "") {
            this.errorMessageShow = true;
            showModal("#reverseCommentsModal").modal("show");
        } else {
            this.reverseDm(false, false, false);
            showModal("#reverseCommentsModal").modal("hide");
        }
    }

    reverseRestore() {
        this.documentReverseCommentModel = "";
        this.errorMessageShow = false;
        showModal("#reverseCommentsModal").modal("show");
    }

    reverseDm(dependancyVal, updateChildren, parentVal) {
        let reverseComments = this.documentReverseCommentModel;

        let params = {
            "businessUnit":   this.userData.businessUnit,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "comments":       reverseComments,
            "dependancyVal":  dependancyVal,
            "updateChildren": updateChildren,
            "parentVal":      parentVal
        };
        if (this.pwAdmin.alwRvrsRvsOther == "T" && this.domain.dmData.dmType.alwRvrsFromObs === "T" && this.domain.dmData.dmRecord.dmStatus === "OBS") {
            if (this.domain.dmData.dmType.resetObsStatusToWe == 'T' || !this.domain.dmData.dmRecord.dateReleased) {
                params.toState = "WE";
            } else {
                params.toState = "REL";
            }
        } else {
            if (this.$state.current.name.includes("dmevaluation")) {
                params.toState = "WE";
            } else if (this.$state.current.name.includes("dmapprovals")) {
                params.toState = "WA";
            } else if (this.$state.current.name.includes("dmrelease")) {
                params.toState = "WR";
            }
        }
        this.dataService.documentReverse(params).then(data => {
            if (data.data.message) {
                if (data.data.message == "DM_REVERSE_CHILD_DOCUMENTS") {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.reverseDm(true, true, false);
                        } else {
                            // NO
                            this.reverseDm(true, false, false);
                        }
                    });
                } else if (data.data.message == "DM_REVERSE_PARENT_DOCUMENTS") {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.reverseDm(true, updateChildren, true);
                        } else {
                            this.unlockDm();
                        }
                    });
                } else {
                    // this accomodates all other error messages, including MUST_UPDATE_DM_TO_FOLLOWING_STATE
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockDm();
                }
            } else {
                //set new dmRecord
                this.domain.dmData.dmRecord = angular.copy(data.data.dmDocument);
                this.domain.dmData.childDocs = data.data.childDocs;

                //reset domain copy
                this.domain.makeDmCopy();

                if (params.toState == "WE") {
                    this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmevaluation.dmparentdocument', {} );
                } else if (params.toState == "WA") {
                    this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmapprovals', {} );
                } else if (params.toState == "WR") {
                    this.uiRouter.stateService.go( 'app.documentmanagement.dmprocess.dmrelease', {} );
                }

                this.Scope.$broadcast("SELECTED_ROW_CHANGED");
                this.unlockDm();
            }
        });
    }

    disallowReassign() {
        //defaults no record or record edited
        if (this.domain.lockedByOther) {
            return true;
        }
        if (this.domain.sName.indexOf('.dmlist') > -1) {
            return true;
        }
        if (this.$state.current.name.includes("dmreleaseddocument")) {
            return true;
        }
        if (!this.domain.dmData.dmRecord || !this.domain.saveDataDisable || !this.pwAdmin || this.domain.screenViewOnly) {
            return true;
        }
        if (!this.domain.dmData.dmType || !this.hasTypeEditAccess()) {
            return true;
        }
        if ( this.pwAdmin && this.pwAdmin.alwReassign === "T" ) {
            return false;
        } else {
            return true;
        }
    }

    toggleReassign() {
        this.lockDm(this.domain.dmData.dmRecord.dmsn).then(data => {
            if (this.domain.lockedDmsn == this.domain.dmData.dmRecord.dmsn) {
                this.documentReassignCommentModel = "";
                this.errorMessageShow = false;
                this.reassign = {};
                this.promptForCommentsReassign = this.domain.dmData.dmType.promptForCommentsReassign === "T" ? true : false;
                showModal("#reassignCommentsModal").modal("show");
            } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    reassignRestore() {
        this.documentReassignCommentModel = "";
        this.errorMessageShow = false;
        this.reassign = {};
        showModal("#reassignCommentsModal").modal("show");
    }

    getDefaultContacts( dmData) {
        if ( dmData && dmData.suppliers && dmData.suppliers.length > 0 ) {
            let params = {
                "supplier":     dmData.suppliers[0].supplier,
                "siteCode":     this.isNullOrEmpty( dmData.suppliers[0].siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : dmData.suppliers[0].siteCode,
                "businessUnit": dmData.suppliers[0].businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    assigneeLoginIdFindForm() {
        this.domain.findFormLoaded.tipreassigneefindform = true;
        let supplier = null;
        let siteCode = null;
        if (this.domain.dmData && this.domain.dmData.suppliers && this.domain.dmData.suppliers.length > 0) {
            supplier =  this.domain.dmData.suppliers[0].supplier;
            siteCode =  this.domain.dmData.suppliers[0].siteCode;
        }
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, supplier, siteCode, true, true, true);
        this.timeout(() => {
            showModal("#findAssigneeModel").modal("show");
            openReassignModal("DM", this, "DM", false, supplierRestObj);
        }, 0);
    }

    approvalGroupFindFormGridClickOK(resp) {
        showModal("#findAssigneeModel").modal("hide");
        this.reassign.loginId = resp;
    }

    emailIdFindForm() {
        this.domain.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            showModal("#loginIdQuery").modal("show");
            this.loginIdFindForm = "email";
            openLoginIdFindForm(this, false);
        }, 0);
    }

    cancelReassignClick() {
        showModal('#reassignCommentsModal').modal('hide');
        this.showHideLoginIdWarning(true, false);
        this.showHideLoginIdWarning(false, false);
        this.unlockDm();
    }

    reassignCommentsClick() {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.whoResp == this.reassign.loginId) {
            this.warningMessage = this.vari[0].SAME_WHO_RESP_REASSIGN_WARN;
            showModal('#warningMessDm').modal('show');
        } else if (this.domain.dmData.dmType.forceReassignComment === "T" && this.documentReassignCommentModel == "") {
            this.errorMessageShow = true;
            showModal("#reassignCommentsModal").modal("show");
        } else {
            this.reassignDm();
            showModal("#reassignCommentsModal").modal("hide");
        }
    }

    reassignDm() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "newDmWhoResp": this.reassign.loginId,
            "emailResp":    this.reassign.emailId,
            "comments":     this.documentReassignCommentModel
        };

        this.dataService.reassignDmDocument(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                //set new dmRecord
                this.domain.dmData.dmRecord = angular.copy(data.data.dmDocument);

                //reset domain copy
                this.domain.makeDmCopy();

                this.Scope.$broadcast("SELECTED_ROW_CHANGED");
            }
            this.unlockDm();
        });
    }

    subscribeDisable() {
        //defaults no record or record edited
        if (!this.domain.dmData.dmRecord || !this.domain.saveDataDisable || !this.pwAdmin) {
            return true;
        }
        if (this.$state.current.name.includes("dmreleaseddocument")) {
            return true;
        }
        if (this.pwAdmin.allowSubscribeOwnLogin === "T" || this.pwAdmin.allowSubscribeAllLogin === "T") {
            return false;
        }

        return true;
    }

    toggleSubscribe() {
        this.dmSubscriptionGridContainer = 'dmSubscriptionGridContainer';
        this.dmSubscriptionGridData = [];
        this.subEdited = false;
        this.subIndex = null;
        let params = {
            "businessUnit": this.userData.businessUnit,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
        };
        this.dataService.getDocumentSubscriptionRel(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                showModal("#warningMessDm").modal("show");
            } else {
                this.dmSubscriptionGridData = data.data.dmSubscriptionRel;
                this.dmSubscriptionIdentData = data.data.subscriptionIdent;
                this.dmSubscriptionGridConfig = this.getDmSubscriptionGridConfig();
                showModal("#dmSubscriptionModal").modal("show");
            }
        });
    }

    getDmSubscriptionGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getDmSubscriptionGridGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' || this.domain.getPwadmin().allowSubscribeAllLogin === 'T'
        };
        gridConfig['height'] = 320;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            if (self.dmSubscriptionGridData && self.dmSubscriptionGridData.length > 0) {
                if (!self.subIndex) {
                    self.subIndex = 0;
                    self.subRecord = self.dmSubscriptionGridData[self.subIndex];
                    e.component.selectRowsByIndexes(0);
                } else {
                    if (self.subIndex == -1) {
                        self.subIndex = 0;
                        self.subRecord = self.dmSubscriptionGridData[self.subIndex];
                    }
                    e.component.selectRowsByIndexes(self.subIndex);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.subEdited == false) {
                self.subIndex = self.dmSubscriptionGridData.indexOf(e.selectedRowsData[0]);
                self.subRecord = self.dmSubscriptionGridData[self.subIndex];
            } else {
                e.component.selectRowsByIndexes(self.subIndex);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (self.subEdited == false) {
                if (e.data) {
                    self.subIndex = self.dmSubscriptionGridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.subIndex);
                }
            } else {
                e.cancel = true;
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'loginId') {
                    if (self.domain.getPwadmin().allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            if (options.data.businessUnit == self.userData.businessUnit) {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                            }
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginId,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value ? e.value.toLowerCase() : '');
                                        // self.subEdited = true;
                                    }
                                });
                            if (options.data.businessUnit == self.userData.businessUnit) {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.scope));
                            }
                        };
                    }
                }
                if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.dmSubscriptionIdentData
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'subscriptionIdent',
                        "displayExpr": 'subscriptionIdent'
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            // if (e.dataField == "loginId") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.loginId = args.value;
            //         self.subEdited = true;
            //     };
            // }
            if (e.dataField == "subscriptionIdent") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.subscriptionIdent = args.value;
                    self.subEdited = true;
                };
            }
            if (e.dataField === 'loginId') {
                // e.editorElement.addClass("lowercase");
                if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        return gridConfig;
    }

    getDmSubscriptionGridGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'subscriptionIdent',
                "caption":      lang.SUBSCRIPTION_IDENTIFER,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'departmentNumber',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'departmentName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL_ADDRESS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    openLoginIdFindForm(index) {
        this.domain.findFormLoaded.tiploginidfindform = true;
        this.timeout(() => {
            this.loginIdFindForm = "sub";
            openLoginIdFindForm(this, false);
            showModal( '#loginIdQuery' ).modal( 'show' );
        }, 0);
    }

    canAddSubRelation() {
        if ((this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' ||
            this.domain.getPwadmin().allowSubscribeAllLogin === 'T')) {
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                for (let row of this.dmSubscriptionGridData) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        } else {
            return false;
        }
    }

    addSubRelation() {
        if (this.canAddSubRelation()) {
            this.subEdited = true;
            let newRelation = {
                "loginId":                  "",
                "dmsn":                     this.domain.dmData.dmRecord.dmsn,
                "businessUnit":             this.userData.businessUnit,
                "subscriptionIdent":        "",
                "dmSubscriptionRelationPk": 0,
            };
            if (this.domain.getPwadmin().allowSubscribeOwnLogin === 'T' && 'T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                if ('T' != this.domain.getPwadmin().allowSubscribeAllLogin) {
                    newRelation.loginId = this.userData.loginId;
                }
            }
            this.dmSubscriptionGridData.push(newRelation);
            this.subRecord = newRelation;
            this.subIndex = this.dmSubscriptionGridData.length - 1;
            let dataGrid = getGridInstance(this.dmSubscriptionGridContainer);
            dataGrid.selectRowsByIndexes(this.subIndex);
        }
    }

    saveSubRelationChanges(del) {
        let params = {
            "dmsn":              this.domain.dmData.dmRecord.dmsn,
            "isDeleting":        del,
            "dmSubscriptionRel": angular.copy(this.subRecord),
            "businessUnit":      this.userData.businessUnit,
        };
        if (this.subRecord.loginId != null && this.subRecord.loginId != "") {
            this.dataService.updateDmSubscription(params).then(data => {
                if (data.data.message) {
                    if (data.data.message == "CAN_ONLY_SUB_OWN_LOGIN") {
                        this.warningMessage = this.vari[0].CAN_ONLY_SUB_OWN_LOGIN;
                    } else if (data.data.message == "DUPLICATE_LOGIN_ID") {
                        this.warningMessage = this.vari[0].DUPLICATE_LOGIN_ID;
                    } else if (data.data.message == "ENTER_VALID_LOGINID") {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                    } else {
                        this.warningMessage = data.data.message;
                    }

                    showModal("#warningMessDm").modal("show");
                } else {
                    this.dmSubscriptionGridData = data.data.dmSubscriptionRel;
                    this.dmSubscriptionGridConfig = this.getDmSubscriptionGridConfig();
                    this.subEdited = false;
                }
            });
        } else {
            this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
            showModal("#warningMessDm").modal("show");
        }
    }

    toggleSubDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        //bypass secondary warning and reprocess
        this.yesAction = () => {
            showModal('#warningMessYesNoDm').modal('hide');
            this.saveSubRelationChanges(true)
            ;
        };
        //cancel process
        this.noAction = () => {
            showModal('#warningMessYesNoDm').modal('hide');
        };
        showModal("#warningMessYesNoDm").modal("show");
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.Scope.$broadcast("DM_SAVE_CHANGES");
        });
    }

    cancelChanges() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.Scope.$broadcast("DM_CANCEL_CHANGES");
            this.unlockDm();
        });
    }

    resetEditFlags() {
        this.domain.saveDataDisable = true;
    }

    drilldownAssignedTo() {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.whoResp) {
            this.domain.findFormLoaded.tipinfodrilldownform = true;
            this.timeout(() => {
                this.viewInfoDrilldown(this.domain.dmData.dmRecord.whoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }, 0);
        }
    }

    getEditorConfigDocReversalComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReversalCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigDocRevComm() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReverseCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigDocReassignComm() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentReassignCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigObsComm() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.documentObsoleteCommentModel',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    allowCopyToClipboard() {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn && !this.domain.dmCreating) {
            return true;
        } else {
            return false;
        }
    }

    copyToClipboard() {
        let link = window.location.href;
        let split = link.split("/", 3);
        //let clipboardLink = split[0] + "//" + split[2];
        let clipboardLink = "%http%//%url%/TipQAWeb/views/home.html?state=app.documentmanagement.dmprocess.dmevaluation.dmparentdocument&dmsn=%dmsn%&businessUnit=%bu%";
        clipboardLink = clipboardLink.replace("%http%", split[0]);
        clipboardLink = clipboardLink.replace("%url%", split[2]);
        clipboardLink = clipboardLink.replace("%dmsn%", this.domain.dmData.dmRecord.dmsn);
        clipboardLink = clipboardLink.replace("%bu%", this.domain.dmData.dmRecord.businessUnit);
        var textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = clipboardLink;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
    }

    isRecordObsolete() {
        return (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus == 'OBS') || this.domain.screenViewOnly;
    }

    showWarningMessage(messageKey) {
        this.warningMessage = this.getVariMessage(messageKey);
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showUploadErrorMessage(errorUploadingFiles) {
        let message = this.getVariMessage("ERROR_UPLOADING_FILES");
        this.showWarningMessage(message);
    }

    updateLockStatus(lockSn, lockByOther) {
        this.domain.lockedDmsn = lockSn;
        this.domain.lockedByOther = lockByOther;
    }

    updateRecordLockWithNewSession(moduleCode, lockSn) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   moduleCode
        };

        return this.dataService.updateRecordLockWithNewSession(params).then(data => {
            if (data && data.data) {
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.recordLock) {
                    this.updateLockStatus(data.data.recordLock.lockSn, false);
                }
            }
        });
    }

    validateAssignee(isFromEmail) {
        let params = {
            "loginId": isFromEmail ? this.reassign.emailId :  this.reassign.loginId,
        };

        if (!this.isSingleCase(params.loginId)) {
            this.showHideLoginIdWarning(isFromEmail, true);
        } else {
            this.dataService.validateAssignToData(params, true).then(data => {
                if (data.data.message) {
                    this.showHideLoginIdWarning(isFromEmail, true);
                } else {
                    this.showHideLoginIdWarning(isFromEmail, false);
                }
            });
        }
    }

    isSingleCase(value) {
        if (value == value.toUpperCase()) {
            return true;
        } else if (value == value.toLowerCase()) {
            return true;
        } else {
            return false;
        }
    }

    showHideLoginIdWarning(isFromEmail, show) {
        if (show) {
            if (isFromEmail) {
                $("#reassignLoginIdEmail").css("border-color", "red");
                this.errorShowForEmail = true;
            } else {
                $("#reassignLoginId").css("border-color", "red");
                this.errorShow = true;
            }
        } else {
            if (isFromEmail) {
                $("#reassignLoginIdEmail").css("border-color", "");
                this.errorShowForEmail = false;
            } else {
                $("#reassignLoginId").css("border-color", "");
                this.errorShow = false;
            }
        }
    }

    reassignModalOkDisabled() {
        return this.objectIsEmpty(this.reassign) || this.isNullOrEmpty(this.reassign.loginId) ||  this.errorShow ||  this.errorShowForEmail;
    }
}