import { RouterModule, Router } from '@angular/router';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { CmType } from "src/sm_client/app/common/dataservice/domain/cmType.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ChangeManagementDomain, ExtendedCmRecord } from "./changeManagement.domain";
import { ChangeManagementService } from "./changeManagement.svc";
import { ChangemanagementCommonController } from "./changeManagementCommon.controller";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { CmRecord } from "src/sm_client/app/common/dataservice/domain/cmRecord.model";
import { isNullOrEmpty, isNullOrEmptyString, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { DmDocumentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { MfgPlanFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipAuditTrailComponent } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { CmDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmDeleteRequestDTO.model";
import { FIND_FORM_USE_CASES, GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CmProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmProcessStatusRequestDTO.model";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { hideModal, showModal } from "../../utils/htmlComponentUtils";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { CmReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmReportRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CmProcessReport } from "src/sm_client/app/common/dataservice/domain/cmProcessReport.model";
import { firstValueFrom } from "../../utils/observableUtils";
import { CmTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/cmTypeRptTypeRel.model";
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { CmTypeHist } from "src/sm_client/app/common/dataservice/domain/cmTypeHist.model";
import { CmReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmReverseRequestDTO.model";
import { CmSubscriptionComponent } from "./cmSubscription/cm-subscription.component";
import { GManufacturingPlan } from "src/sm_client/app/common/dataservice/domain/gManufacturingPlan.model";
import { CmTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmTaskPlanListRequestDTO.model";
import { map } from "rxjs/operators";
import { CmTaskPlan } from "src/sm_client/app/common/dataservice/domain/cmTaskPlan.model";
import { FlowOverParams, FlowOverService } from "../../sharedTools/flowOverService";
import { ExtendedCaRecord } from "../correctiveAction/correctiveAction.domain";
import { ModelTypes } from "../../types/tipBasicTypes";
import { CmProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/CmProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { getCustomerName } from "../../utils/customerUtils";

type ProcessReportOption = {
    reportType?: any;
    reportOption?: string;
    printRelatedAttachments?: boolean;
    headerImage?: boolean;
    includeTaskPlanning?: boolean;
    businessUnit?: string;
}
@Component({
    selector: 'change-management',
    templateUrl: './changeManagement.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAuditTrailComponent,
        TipDownloadFileComponent,
        CmSubscriptionComponent,
        DmDocumentFindFormComponent,
        MfgPlanFindFormComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        TipLinkedCaCreationPromptComponent
    ],    
})
export class ChangeManagementComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmTypeListGridContainer: string;
    cmTypeListConfigGenericName: string;
    cmTypeListGridData: CmType[];
    cmTypeSelect: CmType;
    cmTypeListGridHelper: GridHelper;
    cmTypeListGridConfig: TipGridConfig<CmType>;
    @ViewChild('cmTypeGrid') cmTypeGrid: GridComponent;
    dmDocumentFindForm = new LazyLoadedChildHelper<DmDocumentFindFormComponent>();
    documentReversalCmStatus: string;
    documentReversalComment: string;
    documentReversalAskComments: boolean;
    @ViewChild('documentReversalCommentsContainer') documentReversalCommentsContainer: DxHtmlEditorComponent;
    cmRecord: any;
    cmTaskPlanGridData: CmTaskPlan[];
    @ViewChild(DmDocumentFindFormComponent) set dmDocumentFindFormInit(element: DmDocumentFindFormComponent) {
        this.dmDocumentFindForm.componentSetter(element);
    }
    mfgPlanFindForm = new LazyLoadedChildHelper<MfgPlanFindFormComponent>();
    @ViewChild(MfgPlanFindFormComponent) set mfgPlanFindFormInit(element: MfgPlanFindFormComponent) {
        this.mfgPlanFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    requireGroupForProcess: boolean;
    nextTaskAfterApprovalGroupFindFormClickOk: string;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: any,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {};
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    cmProcessReportTypeList: CmProcessReport[];
    cmProcessReport: CmProcessReport;
    cmTypeToCmProcessReportList: CmTypeRptTypeRel[];
    reportTypeList: string[];
    reportTypeDisable: boolean;
    printRelAttachDisable: boolean;
    processReport: ProcessReportOption;
    thisContext: any;
    reassignmentSiteCode: string;
    reassignmentSupplier: string;
    nextStatusAssignee: string;
    loginIdGridData: GApprGroupsToLoginRel[];
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    loginIdContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridHelper: GridHelper;
    assignToTemp: string;
    forceLoginidUse: boolean;
    isCreateApprovalGroup: boolean;
    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationPromptInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }
    cmSubscriptionComponent = new LazyLoadedChildHelper<CmSubscriptionComponent>();
    @ViewChild(CmSubscriptionComponent) set cmSubscriptionComponentInit(element: CmSubscriptionComponent) {
        this.cmSubscriptionComponent.componentSetter(element);
    }
    @ViewChild('loginIdGrid') loginIdDataGrid: GridComponent;

    constructor(public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public changeManagementService: ChangeManagementService, public flowOverService: FlowOverService, router: Router) {
            super('changemanagement', domain, tipSharedService, notificationService, changeManagementService, router);
            this.domain.setUserData(this.userData);
            this.thisContext = this;
        }

    ngOnInit(): void {
        super.onInit();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        if (this.isHeaderScreen()) {
            this.getCmAuxiliaryData(this.isComingFromDifferentScreen());
        }
        this.cmTypeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_TYPE_LIST_GRID_CONTAINER;
        this.cmTypeListConfigGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_TYPE_LIST_GRID_GENERIC_NAME;
        this.loginIdContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GRID_CONTAINER;
        this.loginIdGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GENERIC_NAME;
        this.forceLoginidUse = false;
        
        this.subscribeToEventQueueService(this.domain, "PROCESS_TO_NEXT_STATUS", () => {
            this.process();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.cmTypeListGridHelper = new GridHelper(this.angularDataService, this.cmTypeListGridContainer, this.cmTypeListConfigGenericName, this.cmTypeGrid.getGridInstance());
        this.loginIdGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdContainer, this.loginIdGridGenericName, this.loginIdDataGrid.getGridInstance());
        this.cmTypeListGridConfig = this.getCmTypeListGridConfig();
        this.setEditorConfigDocRev();
        this.auditTrailComponent.loadComponent();
    }

    showAuditTrail(): void {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("CM", this.domain.cmData.cmRecord.cmsn, this.domain.cmData.cmRecord.businessUnit)
            })
        
    }

    allowPrev(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex > 0 );
    }

    allowNext(): boolean {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.currentCmRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateCmRecord(): boolean {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && this.domain.userHasEditAccess && lodash.get(this, "domain.cmPwadmin.allowDocumentCreation", "F") == "T";
    }

    canDeleteCmRecord(): boolean {
        return !this.isEditingRecord() && !this.domain.processingGridDataEdited && !this.isScreenReadOnly();
    }

    canProcessCmRecord(): boolean {
        return !this.isEditingRecord() &&
            !this.isScreenReadOnly() &&
            (
                (this.domain.currentTab == "cmProcessing" && this.canProcessCmRecordOnProcessingTab())
                || (this.domain.currentTab == "cmApproval" && this.getCmRecordToRead().cmStatus == "WA")
                || (this.domain.currentTab == "cmClosure" && this.canProcessCmRecordOnClosureTab())
            );
    }

    canProcessCmRecordOnProcessingTab(): boolean {
        return (this.getCmRecordToRead().cmStatus == "NEW" && lodash.get(this, "domain.cmPwadmin.allowProcNew", "F") == "T")
            || (this.getCmRecordToRead().cmStatus == "WP" && lodash.get(this, "domain.cmPwadmin.allowProcWp", "F") == "T");
    }

    canProcessCmRecordOnClosureTab(): boolean {
        return (this.getCmRecordToRead().cmStatus == "WCL" && lodash.get(this, "domain.cmPwadmin.allowProcWcl", "F") == "T" ) && !this.isClsAssignedToUser(this.getCmRecordToRead(), this.domain.getCmType());
    }

    saveOrCancelEnabled(): boolean {
        return this.isEditingRecord();
    }

    prevRecord (): void {
        this.navigateCmRecord ( -1 );
    }

    nextRecord (): void {
        this.navigateCmRecord ( 1 );
    }

    firstRecord (): void {
        this.navigateCmRecord ( 0 );
    }

    lastRecord (): void {
        this.navigateCmRecord( this.domain.currentGridResults.length );
    }

    createCmRecord(): void {
        this.changeManagementService.getCmTypesToCreate(this.userData.businessUnit).subscribe( data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.cmTypeListGridData = data.cmTypeList;
                if (lodash.size(this.cmTypeListGridData) > 0) {
                    this.generateCmStyleLabelFromValueForCmCreate(this.cmTypeListGridData);
                }
                this.showCmTypeModal();
            }
        });
    }

    generateCmStyleLabelFromValueForCmCreate(cmTypeList): void {
        cmTypeList.forEach(cmType => {
            //Get the presentable label for cmStyle from domain mapping
            cmType.cmStyleLabel = this.getVariMessage(this.domain.CHANAGE_MANAGEMENT_ENUMS.cmStyles[cmType.cmStyle]);
        });
    }

    getCmTypeListGridConfig () : TipGridConfig<CmType> {
        let gridConfig: TipGridConfig<CmType> = GridComponent.getGridDefaultConfig(this.cmTypeListGridContainer);
        gridConfig.columns = this.changeManagementService.getCmTypeListGridColumns( this.lang() );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                if (this.cmTypeListGridData && this.cmTypeListGridData.length > 0) {
                    e.component.selectRowsByIndexes( [0] );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.currentSelectedRowKeys.length > 0) {
                this.cmTypeSelect = e.currentSelectedRowKeys[0];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( gridDoubleClick( e ) ) {
                    this.cmTypeSelectOKClick();
                }
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onKeyDown', e.event.key );
            if (e.event.key == 'Enter') {
                e.handled = true;
                this.cmTypeSelectOKClick();
            }
        };
        gridConfig.stateStoring = this.cmTypeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.cmTypeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    cmTypeSelectOKClick (): void {
        this.findRefDocumentsOnCmCreationAndInitialize();
    }

    findRefDocumentsOnCmCreationAndInitialize(): void {
        if (!isNullOrEmpty(this.cmTypeSelect) && this.cmTypeSelect.cmStyle) {
            switch (this.cmTypeSelect.cmStyle) {
                case "documentManagementChangeRequest":
                    setTimeout(() => {
                        this.dmDocumentFindForm
                        .loadComponent()
                        .then(element => {
                            element.showFindForm({
                                "useCase": FIND_FORM_USE_CASES.CM_TYPE_SELECT
                            });
                        });
                    }, 0);
                    break;
                case "manufacturingPlanChangeRequest":
                    setTimeout(() => {
                        this.mfgPlanFindForm
                        .loadComponent()
                        .then(element => {
                            element.showFindForm({
                                "useCase": FIND_FORM_USE_CASES.CM_TYPE_SELECT
                            });
                        });
                    }, 0);
                    break;
                default:
                    this.initializeCmCreation();
                    break;
            }
        }
    }

    selectDmDocumentFind(row: any[]): void {
        if (row) {
            let refDocObj = {
                "refDocModuleCode": "DM",
                "refDocSequence":   row[0].dmsn,
                "refDocRevision":   row[0].docRev
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    mfgPlanFindFormGridClickOK(row: GManufacturingPlan[]): void {
        if (row) {
            let refDocObj = {
                "planNumber":   row[0].planNumber,
                "planRevision": row[0].planRevision
            };
            this.initializeCmCreation(refDocObj);
        }
    }

    initializeCmCreation(refDocObj = {}): void {
        let cmType = this.cmTypeSelect;
        let cmData = this.getEmptyCmData();
        this.getNewCmRecord(cmType).then(cmRecord => {
            cmData.cmRecord = cmRecord;
            cmData.cmRecord = {
                ...cmData.cmRecord,
                ...refDocObj
            };
            cmData.cmType = cmType;
            cmData.isCmViewOnly = false;
            this.setOriginalCurrentCmRecord();
            this.domain.selectedCmListRow = {};
            this.setDomainFlagsForCmCreation();
            this.setCmDataInScreen(cmData);
            this.navigateToIdentification({}, "CREATE_CM");
        });
    }

    getNewCmRecord(cmType): Promise<CmRecord> {
        let newCmRecord = {
            "revision":       1,
            "cmStatus":       'NEW',
            "whoModified":    '',
            "cmWhoResp":      this.userData.loginId,
            "cmDeptResp":     this.userData.deptResp,
            "cmSupplier":     this.userData.restrictSupplier,
            "siteCode":       this.userData.restrictSupplierSite,
            "businessUnit":   this.userData.businessUnit,
            "modLinkFrom":    '',
            "cmnumber":       cmType ? cmType.type + '-NEW' : 'CM-NEW',
            "cmRev":          'A',
            "cmType":         cmType ? cmType.type : null,
            "typeRev":        cmType ? cmType.typeRev : null,
            "customerNumber": this.userData.restrictCustomer,
            "customerName":   ""
        };
        return new Promise((resolve) => {
            if(!isNullOrEmptyString(newCmRecord.customerNumber)) {
                getCustomerName(newCmRecord.customerNumber, this.userData.businessUnit, this.angularDataService).then(customerName => {
                    newCmRecord.customerName = customerName;
                    resolve(newCmRecord);
                })
                .catch(error => {
                    resolve(newCmRecord);
                });
            } else {
                resolve(newCmRecord);
            }
        });
    }

    deleteCmRecord(): void {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then((result) => {
            if (result == MESSAGE_DIALOG_BOX.YES) {
                this.doDeleteRecord();
            }
        });
    }

    doDeleteRecord (): void {
        let params : CmDeleteRequestDTO = {
            "cmsn":         this.domain.selectedCmListRow.cmsn,
            "businessUnit": this.domain.selectedCmListRow.businessUnit ? this.domain.selectedCmListRow.businessUnit : this.userData.businessUnit,
        };
        this.changeManagementService.deleteCm(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let index = this.domain.originalCmGridData.indexOf(this.domain.selectedCmListRow);
                if (index >= 0) {
                    this.domain.originalCmGridData.splice(index, 1);
                }
                let visibleIndex = this.domain.currentGridResults.indexOf(this.domain.selectedCmListRow);
                if (visibleIndex >= 0) {
                    this.domain.currentGridResults.splice(visibleIndex, 1);
                }
                if (this.domain.currentGridResults.length) {
                    this.domain.currentCmRecordIndex--;
                    this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentCmRecordIndex]);
                } else {
                    this.domain.currentCmRecordIndex = 0;
                    this.navigate(['/app/changemanagement/cmlist']);
                }
            }
        });
    }

    drilldownAssignedTo(): void {
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.lang().ASSIGNED_TO, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.getCmRecord().cmWhoResp,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    process(){
        if(this.domain.cmData.cmRecord && this.domain.cmData.cmRecord.cmsn){
            this.getCmTaskPlanGridAndValidate();
        }else{
            this.forceLoginidUse = false;
            if(this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'WP') {
                this.processToNextCmStatus();
            } else {
                this.processToNextStatus();
            }
        }
    }

    getCmTaskPlanGridAndValidate(){
            let params: CmTaskPlanListRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "cmsn":         this.domain.cmData.cmRecord.cmsn
            };
            this.angularDataService.getCmTaskPlanList(params).pipe(map(response => response.body)).subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
                    this.domain.cmTaskPlanGridData = this.cmTaskPlanGridData;
                    this.validateDueDateAssignedToforTaskCode();
                }
            });
        
    }

    validateDueDateAssignedToforTaskCode(){
        let validationMessage = "";
	    let dateAndAssgnToList:any[] = [];
	    let dateList:any[] = [];
	    let assignToList: any[] = [];
        this.cmTaskPlanGridData.forEach(row =>{
            if(this.domain.cmData.cmRecord.cmStatus == 'WP' && this.domain.cmData.cmType.validateAssignedToDueDateWp == 'T' && (isNullOrEmpty(row.assignTo) || isNullOrEmpty(row.dateActionDue))){
                if(isNullOrEmpty(row.dateActionDue) && isNullOrEmpty(row.assignTo)){
                    dateAndAssgnToList.push(row.taskCode);
                
                }else if (isNullOrEmpty(row.dateActionDue) && !isNullOrEmpty(row.assignTo)){
                    dateList.push(row.taskCode);
                 
                }else if(isNullOrEmpty(row.assignTo) && !isNullOrEmpty(row.dateActionDue)){
                    assignToList.push(row.taskCode);
                  
                }
            }
        });

        if(dateAndAssgnToList.length > 0 || assignToList.length > 0  || dateList.length > 0){         
            if(dateAndAssgnToList.length > 0){
                validationMessage +=  this.lang().DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                       + dateAndAssgnToList.toString() + "\n" ;
            }
    
            if(assignToList.length > 0){
                validationMessage += this.lang().ASSIGNED_TO_REQUIRED_FOR_TASK_CODE + ":"
                                     + assignToList.toString() + "\n";
            }
    
            if(dateList.length > 0 ){
                validationMessage += this.lang().DUE_DATE_REQUIRED_FOR_TASK_CODE + ":"
                                     + dateList.toString() + "\n";
            }
        }
        if(validationMessage.length > 0)
        {
            this.tipSharedService.messageDialogBoxService.show(validationMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }else if(isNullOrEmpty(validationMessage)){
            this.forceLoginidUse = false;
            if(this.domain.getCmRecord().cmStatus == 'WP') {
                this.processToNextCmStatus();
            } else {
                this.processToNextStatus();
            }
        }

    }

    processToNextCmStatus (): void {
        let self = this;
        let params: CmProcessToNextStatusRequestDTO = {
            "cmsn":                       this.domain.getCmRecord().cmsn,
            "businessUnit":               this.userData.businessUnit,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.changeManagementService.getNextStatusAssignTo( params ).subscribe( data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    let approvalDataParams: ApprovalGroupRequestDTO = {
                        "businessUnit":  self.userData.businessUnit,
                        "approvalGroup": self.nextStatusAssignee,
                        "module": "CM",
                        "appliesToApprovalOnly": true
                    };
                    self.changeManagementService.checkApprForceLoginId( approvalDataParams )
                        .subscribe( result => {
                            if ( result.message ) {
                                this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                            } else {
                                self.loginIdGridData = result.loginIdList;
                                if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                    self.loginIdGridConfig = self.getLoginIdGridConfig();
                                    showModal("#loginIdModal");
                                } else {
                                    self.domain.getCmRecord().cmWhoResp = result.approvalGroup;
                                    self.processToNextStatus();
                                }
                            }
                        } );
                    
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    loginIdModalClickOk (): void {
        this.domain.getCmRecord().cmWhoResp = this.assignToTemp;
        this.forceLoginidUse = true;
        hideModal("#loginIdModal");
        this.processToNextStatus();
    }

    loginIdModalClickCancel (): void {
        this.assignToTemp = null;
        hideModal("#loginIdModal");
    }

    getLoginIdGridConfig (): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig: TipGridConfig<GApprGroupsToLoginRel> = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.changeManagementService.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = this.loginIdDataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.setData( e.component.getSelectedRowsData(  )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData(  )[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data: GApprGroupsToLoginRel ) {
        if ( !lodash.isEmpty(data) ) {
            this.assignToTemp = data.loginid;
        }
    }

    processToNextStatus(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.requireGroupForProcess = false;
            let cmsn = this.domain.getCmRecord().cmsn;
            this.lockCm(cmsn);
            let reassignInfoForProcess = this.getReassignInfoForProcess();
            let params: CmProcessStatusRequestDTO = {
                "cmsn":              cmsn,
                "businessUnit":      this.userData.businessUnit,
                "conditions":        this.getListQueryConditions(),
                "cmWhoResp": this.domain.getCmRecord().cmWhoResp,
                "forceLoginidUse": this.forceLoginidUse,
                ...reassignInfoForProcess
            };
            this.changeManagementService.processToNextStatus(params).subscribe(data => {
                if (data.validationFailed) {
                    this.handleProcessValidationErrors(data.message);
                } else if (data.approvalOrLoginIdRequired) {
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getCmRecord().cmSupplier, this.domain.getCmRecord().siteCode, true, true, true);
                    this.thisContext = this;
                    let cmStatus = this.domain.getCmRecord().cmStatus;
                    let isApproval = cmStatus == "WP";
                    this.reassignFindFormSettings = {
                        fromModule: "CM_APPROVAL",
                        approvalOnly: false,
                        supplierRestObj
                    }
                    this.reassignFindForm
                        .loadComponent()
                        .then(element => {
                            this.isCreateApprovalGroup = data.approvalOrLoginIdRequired;
                            element.showPersonApprovalFindForm(false, null, isApproval);
                        })
                } else if (data.message) {
                    let message = data.message;
                    if (data.message == "THE_CM_TYPE_REQUIRES_THAT_ALL_LINKED_CA_BE_CLOSED_PRIOR_TO_CLOSING_CM_RECORD") {
                        message = this.getVariMessage(message).replace("%1%", this.domain.getCmRecord().caNum);
                    }
                    this.showWarningMessage(message);
                } else {
                    this.saveDataCompleted(data.cmData, data.cmListRow, false);
                    this.domain.doNotCheckRecordLockStatus = true;
                    this.domain.dispatchEvent( "CM_RECORD_CHANGED" );
                    this.navigateToTabBasedOnStatus();
                }
                this.unlockCm(cmsn);
            });
        });
    }

    createCMApprovalGroup ( newWhoResp: string, approvalGroup: string ): void {
        if ( !lodash.isEmpty(newWhoResp) ) {
            let reassignInfoForProcess = this.getReassignInfoForProcess();
            let params: CmProcessStatusRequestDTO = {

                "cmsn":                       this.domain.getCmRecord().cmsn,
                "businessUnit":               this.userData.businessUnit,
                "approvalOrLoginId":          approvalGroup,
                "cmWhoResp":                 newWhoResp,
                "isCreateApprovalGroup":      true,
                ...reassignInfoForProcess
            };
            this.changeManagementService.processToNextStatus(params).subscribe(data => {
                let message = data.message;
                if ( message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.saveDataCompleted(data.cmData, data.cmListRow, false);
                    this.domain.doNotCheckRecordLockStatus = true;
                    this.domain.dispatchEvent( "CM_RECORD_CHANGED" );
                    this.navigateToTabBasedOnStatus();
                }
            })
        }
    }

    saveChanges(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.dispatchEvent( "SAVE_CM" );
        });
    }

    cancelChanges(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.resetEditFlags();
            if (!objectIsEmpty(this.domain.originalCurrentSelectedRow)) {
                this.setCurrentRecord(this.domain.originalCurrentSelectedRow);
                this.resetEditFlags();
            } else {
                this.setCmDataInScreen(this.getEmptyCmData());
                this.navigate(['/app/changemanagement/cmlist']);
            }
        });
    }
    
    cmReportOptionChanged(): void {
        this.reportTypeList = [];
        if (this.processReport.reportOption == "listOfAllCm") {
            this.reportTypeDisable = true;
            this.processReport.printRelatedAttachments = false;
            this.printRelAttachDisable = true;
            this.processReport.reportType = null;
        } else {
            this.reportTypeDisable = false;
            this.printRelAttachDisable = false;
            this.setCmTypeToCmProcessReportType();
        }
    }

    setCmTypeToCmProcessReportType(): void {
        this.getCmReportTypeByBU().then(()=> {
            if (objectIsEmpty(this.cmTypeToCmProcessReportList)) {
                let params: BaseRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.changeManagementService.getCmTypeToRptTypeRelList(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.cmTypeToCmProcessReportList = data.cmTypeToCmProcessReportList;
                        this.filterReportSetup();
                    }
                });
            } else {
                this.filterReportSetup();
            }
        });
    }

    filterReportSetup(): void {
        this.reportTypeList = this.cmProcessReportTypeList.map(item => item.cmRptType);
        if (this.processReport.reportOption == "selectedCurCm") {
            let reportTypeRelList: string[] = this.getReportTypeRelListForCurrentlySelectedCm();
            if (reportTypeRelList != null && reportTypeRelList.length > 0) {
                this.reportTypeList = this.reportTypeList.filter(item => reportTypeRelList.includes(item));
            }
        }

        if (this.reportTypeList != null && this.reportTypeList.length > 0
            && (!this.processReport.reportType
                 || (this.processReport.reportType
                    && this.reportTypeList.indexOf(this.processReport.reportType) < 0)
            )) {
            this.processReport.reportType = this.reportTypeList[0];
        }
        this.cmProcessReportTypeChanged();
    }

    cmProcessReportTypeChanged(): void {
        let processReportSetup = this.cmProcessReportTypeList.find(item => item.cmRptType == this.processReport.reportType);
        this.cmProcessReport = processReportSetup ? processReportSetup : {};
    }
 
    downloadReport(): void {
        hideModal('#processReport');
        const reportParams = this.prepParamsForReport();
        const listContainer = (reportParams.reportOption != "listOfAllCm") ? "cmsnList" : null;
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'cm/cmProcessReport', fields: reportParams, listContainer: listContainer});
    }

    prepParamsForReport() : CmReportRequestDTO {
        let params: CmReportRequestDTO = {
            ...this.processReport,
            'businessUnit': this.userData.businessUnit
        };
        if (this.processReport.reportOption == "selectedCurCm") {
            params.cmsnList = [];
            if (this.domain.selectedCmListRow && this.domain.selectedCmListRow.cmsn) {
                params.cmsnList.push(this.domain.selectedCmListRow.cmsn);
            }
        } else if (this.processReport.reportOption == "selectedCm") {
            let selectedRows = this.domain.allSelectedCmListRows;
            params.cmsnList = selectedRows.map(item => item.cmsn);
        } else if (!this.processReport || !this.processReport.reportOption) {
            params.cmsn = this.cmsn;
        } else {
            params.cmsnList = this.domain.originalCmGridData.map(item => item.cmsn);
        }
        params.cmsn = this.cmsn;
        return params;
    }

    async getCmReportTypeByBU() {
        if (this.cmProcessReportTypeList == null || this.cmProcessReportTypeList.length < 1) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            const data = await firstValueFrom(this.changeManagementService.getCmProcessReportList(params))
            
            if (data.message) {
                let warningMessage = data.message;
                this.showWarningMessage(warningMessage);
                throw "";
            } else {
                let tempApqProcessTypeList = [];
                if (data.cmProcessReportList) {
                    tempApqProcessTypeList = data.cmProcessReportList.sort((a, b) => a.cmRptTypeOrder - b.cmRptTypeOrder);
                }
                this.cmProcessReportTypeList = tempApqProcessTypeList;
            }
        }
    }

    getReportTypeRelListForCurrentlySelectedCm(): string[] {
        let selectedCmType = [];
        selectedCmType.push(this.domain.cmData.cmType.type);
        let reportTypeRelListForCurCm: string[] = this.cmTypeToCmProcessReportList
            .filter(item => selectedCmType.includes(item.cmType))
            .map(item => item.cmRptType);
        return reportTypeRelListForCurCm;
    }

    openReportModal(): void {
        this.processReport = {
            'reportOption':            'selectedCurCm',
            'printRelatedAttachments': false,
            'headerImage':             true
        };
        this.cmReportOptionChanged();
        showModal("#processReport");
    }

    reassignCmPrompt(): void {
        let cmRecord = this.domain.getCmRecord();
        let cmType = lodash.cloneDeep(this.domain.cmData.cmType);
        if (!isNullOrEmpty(cmRecord.cmsn)) {
            this.lockCm(cmRecord.cmsn).then(() => {
                if (this.getRecordLockedInCurrentSession() == cmRecord.cmsn) {
                    this.reassignmentSupplier = cmRecord.cmSupplier;
                    this.reassignmentSiteCode = cmRecord.siteCode;  
                    let supplierRestObj = this.getRestrictSupplierParamInfoObj(cmRecord.cmSupplier, cmRecord.siteCode, true, true, true);
                    let cmStatus = this.domain.getCmRecord().cmStatus;
                    let isApproval = cmStatus == "WA";
                    this.isCreateApprovalGroup = false;
                    this.reassignFindFormSettings = {
                        fromModule: "CM",
                        parentType: cmType,
                        showCCLoginFld: true
                    }

                    this.reassignFindForm.loadComponent()
                        .then(element => {
                            element.openReassignModal(false, supplierRestObj, isApproval);
                        })
                }
            });
            this.subscribeCmRecord();
        }
    }

    reassignCm(event: ReassignFindFormReassignEvent): void {
        this.reassignFindForm.unloadComponent();
        const {newWhoResp, reassignComntText, ccLoginId} = event;
        let cmRecord = this.domain.getCmRecord();
        if (!isNullOrEmpty(cmRecord.cmWhoResp) && cmRecord.cmWhoResp == newWhoResp) {
            this.showMessageBox("SAME_WHO_RESP_REASSIGN_WARN", MESSAGE_DIALOG_BOX.OK);
            this.cancelReassignModal();
        } else if (!isNullOrEmpty(cmRecord.cmsn)) {
            let validationParams = {
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    newWhoResp,
                "supplier":                   cmRecord.cmSupplier,
                "siteCode":                   cmRecord.siteCode,
                "activateSupplierBySiteCode": this.userData.activateSupplierBySiteCode,
                "ccLoginId":                  ccLoginId
            };
            this.changeManagementService.validateDocumentReassignmentUser(validationParams).subscribe( data => {
                if ( data?.message ) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else if (!data?.valid) {
                    this.warningMessage = this.lang().INVALID_REASSIGNMENT;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.cancelReassignModal();
                } else {
                    let params: any = {
                        "cmsn":                cmRecord.cmsn,
                        "businessUnit":        cmRecord.businessUnit,
                        "newCmWhoResp":        newWhoResp,
                        "ccLoginId":           ccLoginId ? ccLoginId : "",
                        "reassignCommentText": reassignComntText ? reassignComntText : null,
                        "conditions":          this.getListQueryConditions()
                    };
                    this.changeManagementService.reassignCmRecord(params).subscribe(data => {
                        if (data?.message) {
                            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if (data?.cmData) {
                            let message = this.lang().CM_REASSIGNED_TO + " " + data.cmData.cmRecord?.cmWhoResp;
                            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            this.domain.setCmData(data.cmData);
                            this.domain.setSelectedListRow(data.cmData.cmRecord);
                            this.domain.currentGridResults[this.domain.currentCmRecordIndex] = data.cmData.cmRecord;
                            this.domain.setHeaderInfo(data.cmData.cmRecord);
                            this.domain.doNotCheckRecordLockStatus = true;
                            this.domain.dispatchEvent("CM_RECORD_CHANGED");
                        }
                        this.cancelReassignModal();
                    });
                }
            });

        } else {
            this.cancelReassignModal();
        }
    }

    cancelReassignModal(): void {
        this.reassignFindForm.unloadComponent();
        this.unlockCm(this.domain.getCmRecord().cmsn);
    }

    createCa(): void {
        let flowedOverCaRecord = this.getCmToCaFlowOverData();

        let lines = this.prepareCaLines();

        let copiedRecord = this.getCmRecordToRead() as CmRecord;
        let params: LinkedCaCreationParams = {
            "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
            "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
            "currentModule":       'CM',           //Module in which you are currently in
            "letterFieldName":     'cmsn',    //Filed name of letter eg: ncLetter, chLetter
            "allowLetterSelect":   false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":         lines[0],     //allowLetterSelect is false than set the current line as default line
            "moduleFk":            this.domain.getCmType().cmTypePk,
            "moduleRev":           this.domain.getCmType().typeRev,
            "moduleName":          "CM",
            "moduleSn":            copiedRecord.cmsn,
            "screenName":          "cmProcessing",
            "skipLetterSelection": true,
            "flowedOverCaValues":  flowedOverCaRecord
        };

        this.lockCm(this.domain.getCmRecord().cmsn).then(data => {
            if (this.domain.lockedSnInCurrentSession == this.domain.getCmRecord().cmsn
                && !this.domain.currentRecordLockedByOther) {
                    this.linkedCaCreationPrompt.loadComponent().then(element => {
                        element.openLinkedCaCreationPrompt(params)
                    });
            } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                this.showMessageBox("UNABLE_TO_GET_LOCK", MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getCmToCaFlowOverData(): ExtendedCaRecord {
        let flowOverParams: FlowOverParams = {
            source: this.domain.getCmRecord(),
            sourceType: ModelTypes.ExtendedCmRecord,
            target: {},
            targetType: ModelTypes.ExtendedCaRecord,
            sourceUiConfig: this.domain.getCmType(),
            sourceUiConfigType: ModelTypes.CmType
        }
        let flowedRecord = this.flowOverService.flowOver(flowOverParams) as ExtendedCaRecord;

        return flowedRecord;
    }

    canCreateCa (): boolean {
        return !(this.isScreenReadOnly() ||
                lodash.get(this.domain.getCmRecord(), "caNum", null) != null ||
                lodash.get(this.domain.getCmType(), "usingCaTrace", "F" ) != "T" ||
                lodash.get(this.domain, "cmPwadmin.allowCaDocumentCreation", "F") != "T" ||
                lodash.get(this.domain.getCmRecord(), "cmStatus", "") != "WP");
    }

    allowReverse(): boolean {
        let row: ExtendedCmRecord = this.domain.getCmRecord();
        if (!row) {
            return false;
        }
        if (this.domain.currentRecordLockedByOther) {
            return false;
        }
        if (row.cmStatus === 'NEW' || row.cmStatus === 'VD') {
            return false;
        }

        let cmType: CmTypeHist = this.domain.getCmType();
        if ((this.domain.cmPwadmin.alwReverseRevisionClose !== 'T' || lodash.get(cmType, "alwRvrsFromCls", 'F') !== 'T') && row.cmStatus === 'CLS') {
            return false;
        }

        // Bug 2683285: previously used Array.splice which mutated the list and corrupted
        // subsequent checks; also incorrectly disabled REVERSE on the Closure tab for WCL.
        // REVERSE is now enabled on any process tab (anything except list/actionhistory)
        // and the reverse target is derived from the current status in targetCmStatusForPage().
        const nonProcessTabs: string[] = [ 'list', 'actionhistory' ];
        if (this.checkCurrentPage(nonProcessTabs)) {
            return false;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionOther === 'T'
                && (row.cmStatus === 'WCL' || row.cmStatus === 'WA' || row.cmStatus === 'WP')) {
            return true;
        }
        if (this.domain.cmPwadmin.alwReverseRevisionClose === 'T' && row.cmStatus === 'CLS'
                && lodash.get(cmType, "alwRvrsFromCls", 'F') === 'T') {
            return true;
        }
        return false;
    }

    checkCurrentPage(list: string[]): boolean {
        let response: boolean = false;
        list.forEach(pageName => {
            if (this.navigationService.getCurrentState().name.includes(pageName)) {
                response = true;
            }
        });
        return response;
    }

    reverseClicked(): void {
        if (this.isEditingRecord()) {
            this.showMessageBox("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.documentReversalCmStatus = this.targetCmStatusForPage();
        if (this.documentReversalCmStatus) {
            this.documentReversalComment = "";
            this.documentReversalAskComments = this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T';
            showModal('#documentReversalMess');
        }
    }

    documentReversalClickRestore(): void {
        this.documentReversalComment = "";
    }

    documentReversalClickOk(): void {
        if (this.domain.getCmType() && this.domain.getCmType().rvrsCmntPrmpt === 'T'
            && this.domain.getCmType().forceReverseComment === 'T' && this.documentReversalComment.trim() === '') {
            this.showMessageBox("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.documentReversalCommentsContainer.instance.focus();
                }, 0);
            });
            return;
        }
        hideModal('#documentReversalMess');
        this.reverseCmRecord();
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 300;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }

    targetCmStatusForPage(): string {
        // Bug 2683285: reverse target is "one step back" in the CM lifecycle and must be
        // driven by the current status, not the active tab. Previously the closure tab
        // always targeted WCL, which meant a no-op reverse when the record was itself in WCL.
        let row: ExtendedCmRecord = this.domain.getCmRecord();
        if (!row) {
            return null;
        }
        switch (row.cmStatus) {
            case 'WP':  return 'NEW';
            case 'WA':  return 'WP';
            case 'WCL': return 'WA';
            case 'CLS': return 'WCL';
            default:    return null;
        }
    }

    reverseCmRecord(): void {
        let params: CmReverseRequestDTO = {
            "cmsn":            this.domain.selectedCmListRow.cmsn,
            "businessUnit":    this.domain.selectedCmListRow.businessUnit ? this.domain.selectedCmListRow.businessUnit : this.userData.businessUnit,
            "reverseToStatus": this.documentReversalCmStatus,
            "comments":        this.documentReversalComment,
            "conditions":      this.getListQueryConditions()
        };
        this.changeManagementService.reverseCmRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveDataCompleted(data.cmData, data.cmListRow, false);
                this.domain.doNotCheckRecordLockStatus = true;
                this.domain.dispatchEvent('CM_RECORD_CHANGED');
            }
        });
    }

    openSubscriptionPromp() {
        this.cmSubscriptionComponent.loadComponent()
            .then(element => {
                element.openCmSubscriptionPrompt(
                    this.domain.getCmRecord(),
                    this.domain.cmPwadmin,
                    this.domain.supplierRestrictionObj.supplierRestricted
                );
            });
    }

}
