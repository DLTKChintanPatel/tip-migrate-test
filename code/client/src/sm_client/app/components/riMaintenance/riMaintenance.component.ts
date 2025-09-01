import { RouterModule } from '@angular/router';// LINT_TAG B59D9DF2C958A68AAFA16B94032678EDA318FA645115A2426681938C9997B8E0
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RiMaintenanceCommonController } from './riMaintenanceCommon.controller';
import { ReceivingMaintenanceService } from './riMaintenance.service';
import { RiMaintenanceDomain } from './riMaintenance.domain';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { CleanUpEvents, StateTransitionInfo } from '../baseComponent.controller';
import { firstValueFrom } from '../../utils/observableUtils';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { SourceCreateComponent } from '../sourceInspection/sourceCreate/sourceCreate.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from '../../utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from '../../utils/htmlComponentUtils';
@Component({
	selector: 'ri-maintenance',
	templateUrl: './riMaintenance.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        PartNumberFindFormComponent,
        WarehouseFindFormComponent,
        PartGroupFindFormComponent,
        CommodityFindFormComponent,
        SupplierFindFormComponent,
        ManufacturerFindFormComponent,
        CustomerFindFormComponent,
        PartFamilyFindFormComponent
    ],  })
export class RiMaintenanceComponent extends RiMaintenanceCommonController implements OnInit,OnDestroy, AfterViewInit  {

    riMaintenanceService: ReceivingMaintenanceService;
    findFormLoaded:any;
    createInspOrigin:string;
    canCreateSiModule:boolean;
    userAcceptedWarnings:string[];
    validData:boolean;
    confirmMessage:string;
    thisContext: any;
    documentReversalWarning: string;
    documentReversalCommentModel: string;
    documentReversalAskComments: boolean;
  
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.domain.warehouseFindForm.componentSetter(e);
    }

    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(CommodityFindFormComponent) set CommodityFindFormInit(e: CommodityFindFormComponent) {
        this.domain.commodityFindForm.componentSetter(e);
    }

    @ViewChild(SupplierFindFormComponent) set SupplierFindFormInit(e: SupplierFindFormComponent) {
        this.domain.supplierFindForm.componentSetter(e);
    }

    @ViewChild(ManufacturerFindFormComponent) set ManufacturerFindFormInit(e: ManufacturerFindFormComponent) {
        this.domain.manufacturerFindForm.componentSetter(e);
    }

    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.domain.customerFindForm.componentSetter(e);
    }

    @ViewChild(PartFamilyFindFormComponent) set PartFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.domain.partFamilyFindForm.componentSetter(e);
    }
   
    @ViewChild(PartGroupFindFormComponent) set PartGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.domain.partGroupFindForm.componentSetter(e);
    }

    @ViewChild('createRiModal', { static: false }) createRiModal: ElementRef;
    @ViewChild('keyDataGrid') keyDataGrid: GridComponent;
    @ViewChild('RIPurchasingDetailsGrid') RIPurchasingDetailsGrid: GridComponent;
    @ViewChild('riconfirmmodal', { static: false }) riconfirmmodal: ElementRef;
    @ViewChild('riinspwarningmodal', { static: false }) riinspwarningmodal: ElementRef;
    @ViewChild('previewCriteria', { static: false }) previewCriteriamodal: ElementRef;
    @ViewChild('modifyKeyDataModal', { static: false }) modifyKeyDataModal: ElementRef;
    @ViewChild('purchasingDetails', { static: false }) purchasingDetails: ElementRef;
    @ViewChild("poLineTextAttachment") poLineTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineTextHtmlEditor") poLineTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("poLineHeaderAttachment") poLineHeaderTextAttachment: TipAttachmentBarComponent;
    @ViewChild("poLineHeaderTextHtmlEditor") poLineHeaderTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("clauseIdNotesTextAttachment") clauseIdNotesTextAttachment: TipAttachmentBarComponent;
    @ViewChild("clauseIdNotesTextHtmlEditor") clauseIdNotesTextHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild("documentReversalCommentsContainer") documentReversalCommentsContainer: DxHtmlEditorComponent;

    sourceCreateModal = new LazyLoadedChildHelper<SourceCreateComponent>();
    @ViewChild(SourceCreateComponent) set sourceCreateModalInit(e: SourceCreateComponent) {
        this.sourceCreateModal.componentSetter(e);
    }

    constructor (public receivingMaintenanceService: ReceivingMaintenanceService, public domain: RiMaintenanceDomain, public tipSharedService: TipSharedService  ) {
        super("riMaintenance", receivingMaintenanceService, domain, tipSharedService);
        this.riMaintenanceService = receivingMaintenanceService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.findFormLoaded = {};
        this.domain.isScreenReadOnly = true;
        this.createInspOrigin = 'R';
        this.thisContext = this;

        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.angularDataService.getStartMs();
        }

        if (!this.vari) {
            this.initLanguage();
        }

        if (this.userData && this.userData.menuAccessMap["RIfrmRiRecord70"] && this.userData.menuAccessMap["RIfrmRiRecord70"].accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        }

        if (!this.tipSharedService.stateInfoService.stateInfo?.previousState.includes('rimaintenance')) {
            this.clearSourceInspQueryCheckBox();
        }
        if (this.tipSharedService.navigationService.getCurrentState().name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riSetup)) {
            this.riSetupData();
        }

        if (this.tipSharedService.navigationService.getCurrentState().name.includes('rimaintenancelist') || this.objectIsEmpty(this.domain.riPwAdmin)) {
            this.getPwAdmin();
        } else {
            this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
        }

        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", (event) => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.domain.allAttachmentBarSettings = [];

        super.activate();
        this.validateUnAuthorizedMBUAccess("RIfrmRiRecord70","");
    
    }
    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    ngAfterViewInit(): void {
        this.domain.riconfirmmodal = this.riconfirmmodal;
        this.domain.previewCriteriamodal = this.previewCriteriamodal;
        this.domain.modifyKeyDataModal = this.modifyKeyDataModal;
        this.domain.purchasingDetails = this.purchasingDetails;
        this.domain.poLineTextAttachment = this.poLineTextAttachment;
        this.domain.poLineTextHtmlEditorComponent = this.poLineTextHtmlEditorComponent;
        this.domain.poLineHeaderTextAttachment = this.poLineHeaderTextAttachment;
        this.domain.poLineHeaderTextHtmlEditorComponent = this.poLineHeaderTextHtmlEditorComponent;
        this.domain.clauseIdNotesTextAttachment = this.clauseIdNotesTextAttachment;
        this.domain.clauseIdNotesTextHtmlEditorComponent = this.clauseIdNotesTextHtmlEditorComponent;
        this.setEditorConfigDocRev();

    }

   prevRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex > 0) {
            this.domain.currentRIIndex--;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    nextRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1 && this.domain.currentRIIndex < this.domain.currentRiMaintenanceGridResults.length - 1) {
            this.domain.currentRIIndex++;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    firstRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = 0;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    lastRecord() {
        if (this.domain.recordIsEdited || this.domain.subrecordIsEdited) {
            this.openSaveCancelWarningModal(); return;
        }

        if (this.domain.currentRiMaintenanceGridResults && this.domain.currentRiMaintenanceGridResults.length > 1) {
            this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.length - 1;
            this.setRecord(this.domain.currentRiMaintenanceGridResults[this.domain.currentRIIndex]);
        }
    }

    allowFirst() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowPrev() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != 0 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowNext() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    allowLast() {
        return !this.domain.recordIsEdited && this.domain.currentRIIndex != this.domain.currentRiMaintenanceGridResults.length - 1 && this.domain.currentRiMaintenanceGridResults.length;
    }

    canSave() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    canCancel() {
        return !this.domain.isScreenReadOnly && this.domain.recordIsEdited;
    }

    riSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.riMaintenanceService.getSIConfig(params)
            .subscribe(result => {
                if (result.message) {
                    this.router.navigate(['error'], { queryParams: {
                        "data": result.message
                    } });
                } else {
                    this.domain.setRiSetup(result.riSetup);
                }
            });
    }

    getPwAdmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        return firstValueFrom (this.receivingMaintenanceService.getSiPwAdmin(params))
            .then(data => {
                // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
                if (data.message) {
                    this.router.navigate(['error'], { queryParams: {
                        "data": data.message
                    } });
                } else {
                    this.domain.setRiPwAdmin(data.riPwAdmin);
                    this.canCreateSiModule = (this.domain.riPwAdmin && this.domain.riPwAdmin.recordSourceInsp == 'T');
                }
            });
    }

    checkNavigationValidity(transitionInfo?: StateTransitionInfo) {
        let tabs = [ "rimaintenanceidentification", "rimaintenancedatedetail", "rimaintenanceclausecode", "rimaintenancetraceablecodes" ];
        for (let tab of tabs) {
            
         if (transitionInfo.goingToState.includes(tab)) {
                 return true;
            }
        }
        return !this.domain.recordIsEdited;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (!this.checkNavigationValidity(transitionInfo) || this.domain.subrecordIsEdited) {
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.openSaveCancelWarningModal();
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
                // TODO: Fix hlog usage - $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    isSerialized() {
        return this.domain.modifiedRiIdentRec.riRecord && (this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T' || this.domain.modifiedRiIdentRec.riRecord.isLotSerial == 'T');
    }

    isTraceable() {
        return this.isSerialized() || (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled == 'T');
    }

    createRecord() {
        if (!this.domain.isIdentificationTabEdited) {
            this.createInspOrigin = 'R';
            if (this.domain.riSetup.activateSrcInsp == 'T') {
                ($(this.createRiModal.nativeElement) as any).modal('show');

            } else {
                this.doCreateRecord();
            }
        }
    }

    doCreateRecord() {
        if (this.createInspOrigin != 'S') {
            let params: any ={
                "createNewRecord": true,
                "createInspOrigin": this.createInspOrigin
            };
            this.router.navigate([this.navigationService.getRouteForState('app.rimaintenance.rimaintenanceidentification')]), { queryParams: params, { "reload": 'app.rimaintenance.rimaintenanceidentification' } });
        } else {
            this.findFormLoaded.tipsourcecreate = true;
            setTimeout(() => {
                // TODO: integrate Source create modal
                this.sourceCreateModal.loadComponent().then(element => {
                    element.openSourceCreateModal();
                })
            }, 0);
        }
    }

    siCreateCallback (data) {
        this.findFormLoaded.tipsourcecreate = false;
        this.domain.currentSelectedRI = { "risn": data.risn };
        this.initializeRiRecord().then(() => {
            this.router.navigate([this.navigationService.getRouteForState('app.rimaintenance.rimaintenanceidentification')]));
        });
    }

    // Transaction Validation part

    isTraceControlled() {
        if (!this.domain.currentSelectedRI) return false;
        return this.domain.currentSelectedRI.isSerialized == 'T' || this.domain.currentSelectedRI.isLotControlled == 'T';
    }

    clearSourceInspQueryCheckBox() {
        this.domain.queryCheckBoxData.waitingSourceInspection = false;
        this.domain.queryCheckBoxData.startedSourceInspection = false;
        this.domain.queryCheckBoxData.completedSourceInspection = false;
    }

    setEditorConfigDocRev(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 450;
        editorConfig.readOnly = false;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.documentReversalCommentsContainer, editorConfig);
    }
    
    clickReverseButton() {
        if (this.getInspStatus() == 'C') {
            this.documentReversalWarning = this.getVariMessage('REVERSE_STARTED_WARN');
            this.showReversalCommentModalAndReverseInspection();
        } else if (this.getInspStatus() == 'S') {
            let hasModifiedRiRecord = this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord ? true : false;
            let record = hasModifiedRiRecord ? this.domain.modifiedRiIdentRec.riRecord : this.domain.currentSelectedRI;
            if (record.qtyOpen != record.lotQty) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('REVERSE_WAITING_ERR'), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.documentReversalWarning = this.getVariMessage('REVERSE_WAITING_WARN');
                this.showReversalCommentModalAndReverseInspection();
            }
        }
    }
    
    showReversalCommentModalAndReverseInspection() {
        this.documentReversalCommentModel = "";
        this.documentReversalAskComments = this.domain.riSetup && this.domain.riSetup.promptUserForComInpRev === 'T';
        showModal('#riMaintDocumentReversalMess');
    }
    
    documentReversalClickOk() {
        let reversalComment = this.documentReversalCommentModel;
        if (this.domain.riSetup && this.domain.riSetup.promptUserForComInpRev === 'T') {
            if (this.domain.riSetup.forceReversalComment === 'T' && !this.isReversalCommentValid()) {
                this.tipSharedService.messageDialogBoxService.show("PLEASE_ENTER_A_REVERSAL_COMMENT_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.documentReversalCommentsContainer.instance.focus();
                    });
                return;
            } else {
                hideModal('#riMaintDocumentReversalMess');
            }
        } else {
            hideModal('#riMaintDocumentReversalMess');
        }
        if(!this.isReversalCommentValid()) {
            reversalComment = "";
        }
        this.reverseInspection(reversalComment);
    }

    isReversalCommentValid() {
        return this.documentReversalCommentModel && this.documentReversalCommentModel.replace(/(<([^>]+)>)/ig, '').trim();
    }

    documentReversalClickRestore() {
        this.documentReversalCommentModel = "";
    }
}

