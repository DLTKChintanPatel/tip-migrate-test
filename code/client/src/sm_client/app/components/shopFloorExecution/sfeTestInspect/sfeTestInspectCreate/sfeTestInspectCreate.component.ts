import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component, signal, viewChild, effect, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import moment from 'moment';
import { ShopFloorExecutionCommonController } from '../../shopFloorExecutionCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution.domain';
import { ShopFloorExecutionService } from '../../shopFloorExecution.service';
import { SfeTestInspectCreateService } from './sfeTestInspectCreate.service';
import { TestInspectCreateSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectCreateSetupRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CellPreparedEvent } from 'devextreme/ui/data_grid';
import { TestInspectValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectValidationRequestDTO.model';
import { TestInspectValidationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectValidationResponseDTO.model';
import { SupplierFromReceiverRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierFromReceiverRequestDTO.model';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';
import { SfeTestInspCreateSetup, ShopFloorWorkOrderStep } from '../../shopFloorExecution.types';
import { TestInspectSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectSaveRequestDTO.model';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { WorkOrderOperationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderOperationRequestDTO.model';
import { WorkOrderOperationsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderOperationsResponseDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { WorkOrderSnOperationsDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSnOperationsDTO.model';
import { WorkOrderSnOperationsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSnOperationsListRequestDTO.model';
import { SnOperationsDTO } from 'src/sm_client/app/common/dataservice/dto/snOperationsDTO.model';
import { ValidatePNReqestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePNReqestDTO.model';
import { ComponentRefDesFromBOMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/componentRefDesFromBOMRequestDTO.model';
import { ComponentPartFromBOMRequestDTO } from 'src/sm_client/app/common/dataservice/dto/componentPartFromBOMRequestDTO.model';
import { SFEToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model';
import { SupervisorAuthenticateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model';
import { SFEToolUsageRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model';
import { TestInspectionCSVGenerateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/testInspectionCSVGenerateRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NcWorkFlowHoldStatusPromptComponent } from '../../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { NcWorkflowHoldStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncWorkflowHoldStatusRequestDTO.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { SnToolUsageListDTO } from 'src/sm_client/app/common/dataservice/dto/snToolUsageListDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

@Component({
    selector: 'sfe-test-inspect-create',
    templateUrl: './sfeTestInspectCreate.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipDownloadFileComponent,
        NcWorkFlowHoldStatusPromptComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class SfeTestInspectCreateComponent extends ShopFloorExecutionCommonController implements OnInit, OnDestroy, AfterViewInit {
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    entryStateParams: any;
    previousState: any;
    multiDefectGridContainer: string;
    standardTextGridContainer: string;
    shopToolsGridContainer: string;
    findFormLoaded: any;

    // Boolean flags (Guideline #2 - Boolean flags first)
    multiDefectGridCanEdit = signal<boolean>(false);
    disableStartingSN = signal<boolean>(false);
    disOkButton = signal<boolean>(false);
    hasCanceledAttachmentBars = signal<boolean>(false);
    showCustom = signal<boolean>(false);
    showTestInspection = signal<boolean>(false);
    showImgPlus = signal<boolean>(false);
    showSingleMultiple = signal<boolean>(false);
    hideSingle = signal<boolean>(false);
    hideGetSupplierBtn = signal<boolean>(false);
    hideSerialBtn = signal<boolean>(false);
    hideWorkOrderPartRev = signal<boolean>(false);
    hidePartRevision = signal<boolean>(false);
    disallowDefectFreeComments = signal<boolean>(false);
    disableRetestCheckbox = signal<boolean>(false);
    disableStandardRemarkButton = signal<boolean>(false);
    disabledNCCreate = signal<boolean>(false);
    allSelected = signal<boolean>(false);
    allowSubmit = signal<boolean>(false);
    isMultiple = signal<boolean>(false);
    isSerialized = signal<boolean>(false);

    validations: any = {};
    partNumberMRUValues: any;
    service: any;
    resultAttachSettings: any;
    standardRemarkAttachSettings: any;

    // Arrays for display (Guideline #3)
    allAttachmentBarSettings = signal<any[]>([]);

    dataObject: SfeTestInspCreateSetup;
    standardRemarkModalValue: string;
    tiToolUsageGridConfiguration: any;
    parentSerialNumber: any;

    // Boolean flags (continued)
    isRetest = signal<boolean>(false);
    tiRefDesRowSelected = signal<boolean>(false);
    tiPartRevSelected = signal<boolean>(false);
    needsFailChain = signal<boolean>(false);

    inpsectImage: any;
    uniqueId: number;

    // Arrays for display (Guideline #3 - Arrays used for display)
    siteCodesList = signal<string[]>([]);
    BOMRefDesList = signal<any[]>([]);
    BOMPartRevList = signal<any[]>([]);

    lastSupplier: any;
    focusId: any;
    BOMPartRev: any;
    fromGridRefDes: string;
    fromGridPartRev: string;
    dateCodeEntry: any;
    currentDateCodeEntry: any;
    componentDetails: any;
    componentItem: any;
    toolNumEntry: any;
    sfeTestAccess: any;
    inspectionViewOnly = signal<boolean>(false);
    tiBOMRefDesGridConfiguration: any;
    tiBOMPartRevGridConfiguration: any;
    workOrderQty: any;
    BOMulPartRev: any;

    // Boolean flags (continued - Control/visibility flags)
    allowPrintLabel = signal<boolean>(false);
    hideComponentdetail = signal<boolean>(false);
    hideDateCodeEntry = signal<boolean>(false);
    ncCreationDone = signal<boolean>(false);

    isOperationFail = signal<boolean>(false);
    readOnlyPasswordField = signal<boolean>(false);
    forceCompDetail: string;
    selectedRowPartNumber: any;
    lastPartNumber: any;

    // Arrays for display (Guideline #3 - Grid data)
    standardTextGridData = signal<any[]>([]);

    skipPartValidation: any;
    skipSupplierValidation: any;

    // Boolean flag
    skipRetestValidation = signal<boolean>(false);
    validRtn: TestInspectValidationResponseDTO;
    isToolsValidationFail: any;
    validationWarningMessage: any;
    supplierNumberField: boolean;
    gSerialAssignList: any;
    gSerialUnassigned: any;
    assignedSerialNumbers: any[];
    serialNumbers: any;
    scrapStatusBySerial: {};
    serialNumbersClickOK: any;
    allocateSerialNumbersCompletions: any;
    asnList: any[];
    unList: any[];
    openNcSnList: any[];
    additionalDataMessage: string;
    partNumberField: boolean;
    gridInstanceTemp: any;
    BOMPartNumber: any;
    dataObjectselectedSerials: boolean;
    snSetup: any;
    multiDefectGridConfig: any;
    standardTextGridConfig: any;
    tiBOMPartRevGridContainer: string = "tiBOMPartRevGridContainer";
    tiBOMGridContainer: string = "tiBOMGridContainer";
    shopToolsAdded: SFEToolUsageDTO[];
    shopToolsDeleted: SFEToolUsageDTO[];
    isQueryParamsChanged: boolean;
	standardTextAttachTemplate: number;
    multiDefectDataGrid = viewChild<GridComponent>('multiDefectGrid');
    shopToolsDataGrid = viewChild<GridComponent>('shopToolsGrid');
    tiBOMPartRevGrid = viewChild<GridComponent>('tiBOMPartRevGrid');
    tiBOMGrid = viewChild<GridComponent>('tiBOMGrid');
    tipDownloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    ncWorkFlowStatusComponent = viewChild<NcWorkFlowHoldStatusPromptComponent>(NcWorkFlowHoldStatusPromptComponent);
    standardRemarkAttachmentComponent = viewChild<TipAttachmentBarComponent>('standardRemarkAttachmentComponent');
    resultAttachmentComponent = viewChild<TipAttachmentBarComponent>('resultAttachmentComponent');

     constructor(shopFloorExecutiondomain: ShopFloorExecutionDomain, shopFloorExecutionService: ShopFloorExecutionService, tipSharedService: TipSharedService, private sfeTestInspectCreateService: SfeTestInspectCreateService, router: Router) {

        super("sfeTestinspectcreate", shopFloorExecutiondomain, tipSharedService, shopFloorExecutionService, tipSharedService.navigationService, router);
        this.domain = shopFloorExecutiondomain;

        effect(() => {
            const component = this.ncWorkFlowStatusComponent();
            if (component) {
                this.ncWorkFlowStatus.componentSetter(component);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        
        this.entryStateParams = this.navigationService.getCurrentParams();
        this.previousState = this.tipSharedService.stateInfoService.getPreviousState();
        this.multiDefectGridContainer = 'multiDefectGridContainer';
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.domain.step = this.domain.currentOperationInfo.woOperationStepRecord;
        this.shopToolsGridData.set([]);
        this.shopToolsAdded = [];
        this.shopToolsDeleted = [];
        this.findFormLoaded = {};
        this.multiDefectGridCanEdit.set(true);
        this.initShowHideFlags();
        this.initEnableDisableFlags();
        this.validations = this.getValidationOjbect();
        this.initMiscProperties();
        this.initMiscObjects();
        this.disableStartingSN.set(false);
        this.disOkButton.set(false);
        this.hasCanceledAttachmentBars.set(false);
        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("partNumberMRU");
        this.updateOperationStepRow();
        this.isQueryParamsChanged = true;
        this.skipRetestValidation.set(false);
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.initAttachSettingsObjects();
        this.activate();
    }

    initShowHideFlags(): void {
        //Show/Hide flags
        this.showCustom.set(false);
        this.showTestInspection.set(true);
        this.showImgPlus.set(false);
        this.showSingleMultiple.set(false);
        this.hideSingle.set(false);
        this.hideGetSupplierBtn.set(false);
        this.hideSerialBtn.set(false);
        this.hideWorkOrderPartRev.set(false);
        this.hidePartRevision.set(false);
    }
    
    initEnableDisableFlags(): void {
        //Enable/Disable Flags
        this.disallowDefectFreeComments.set(false);
        this.disableRetestCheckbox.set(false);
        this.disableStandardRemarkButton.set(false);
        this.disabledNCCreate.set(true);
    }

    initAttachSettingsObjects(): void {
        let attachSettings = this.getAttachSettings();
        this.instructionAttachSettings = attachSettings.instructionAttachSettings;
        this.resultAttachSettings = attachSettings.resultAttachSettings;
        this.standardRemarkAttachSettings = attachSettings.standardRemarkAttachSettings;
    }

    initMiscProperties(): void {
        this.dataObject = {};
        this.allSelected.set(false);
        this.allowSubmit.set(false);
        this.dataObject.serialNumberList = [""];
        this.dataObject.selectedSerials = [];
        this.dataObject.component = [];
        this.dataObject.snSetup = {};
        this.dataObject.gWorkOrders = {};
        this.dataObject.operationCustomPopup = {};
        this.userData = this.angularDataService.getUser().getUserData();
        this.isMultiple.set(false);
        this.isSerialized.set(false);
        this.dataObject.inspQty = null;
        this.standardRemarkModalValue = null;
        this.tiToolUsageGridConfiguration = null;
        this.parentSerialNumber = null;
        this.isRetest.set(false);
        this.inpsectImage = TRANSPARENT_IMAGE;
        this.uniqueId = 0;
        this.siteCodesList.set([ "", " ", "  " ]);
        this.lastSupplier = null;
        this.focusId = null;
        this.BOMRefDesList = null;
        this.BOMPartRev = null;
        this.BOMPartRevList = null;
        this.tiRefDesRowSelected.set(false);
        this.tiPartRevSelected.set(false);
        this.fromGridRefDes = 'false';
        this.fromGridPartRev = 'false';
        this.needsFailChain.set(false);
        this.dateCodeEntry = {};
        this.currentDateCodeEntry = {};
        this.assignedSerialNumbers = [];
    }

    initMiscObjects(): void {
        let miscObjects = this.getMiscObjects();
        this.componentDetails = miscObjects.componentDetails;
        this.componentItem = miscObjects.componentItem;
        this.toolNumEntry = miscObjects.toolNumEntry;
    }

    activate(): void {
        super.activate();
        let parms: TestInspectCreateSetupRequestDTO = {
            "workOrder":          this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "businessUnit":       super.getUser().getUserData().businessUnit,
            "masterBusinessUnit": super.getUser().getUserData().masterBusinessUnit,
            "loginId":            super.getUser().getUserData().loginId,
            "goperationHistPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
        };
        this.sfeTestInspectCreateService.getTestInspectCreateSetup(this.domain, this.entryStateParams, parms).then(data => {
            this.thenSetupData(data);
        });
        this.userData = this.angularDataService.getUser().getUserData();
        this.sfeTestAccess = this.userData.menuAccessMap.SNfrmSnTestInsp5;

        if (this.domain.currentOperationInfo.woOperationStepRecord.operationStatus !== 'C' && !this.domain.readonlyOpSteps()  && !this.domain.readonlyGroupOpStep()) {
            if (this.sfeTestAccess) {
                if (this.sfeTestAccess.accessType == 'V') {
                    this.inspectionViewOnly.set(true);
                } else {
                    if (this.domain.sfePwAdmin.shopFloorInspection == 'F') {
                        this.inspectionViewOnly.set(true);
                    } else {
                        this.inspectionViewOnly.set(false);
                    }
                }
            }
        } else {
            this.inspectionViewOnly.set(true);
        }

        if (this.priorStepOrdersIncomplete(null, null, true) || this.domain.sfeViewOnly() || !this.doesUserHaveSkill()) {
            this.inspectionViewOnly.set(true);
        }

        this.domain.currentOperationInfo.isOperationReadOnly = this.inspectionViewOnly();
        this.setupAttachBars(this.resultAttachSettings);
        this.setupAttachBars(this.standardRemarkAttachSettings);
        this.tiBOMRefDesGridConfiguration = this.gettiBOMRefDesGridConfiguration();
        this.tiBOMPartRevGridConfiguration = this.gettiBOMPartRevGridConfiguration();
        $('.modal-backdrop').remove(); //! TODO
    }

    getAttachSettings() {
        return {
            "instructionAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            },
            "resultAttachSettings": {
                "isViewOnly":          false,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false,
                "reuseAttachGrp":      true
            },
            "standardRemarkAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "G",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            }
        };
    }

    thenSetupData(data: SfeTestInspCreateSetup): void {
        let stripedHTML = this.stripMetaTitleTag(data.snSpecialInstructionHtmlText);
        data.snSpecialInstructionHtmlText = stripedHTML;
        $("#instructionsMemo").html(data.snSpecialInstructionHtmlText);
        this.dataObject = data ? data : this.dataObject;
        this.dataObject.selectedDefectCode = this.dataObject.defectCodeList[0];
        if (this.dataObject && objectIsEmpty(this.dataObject.serialNumberList)) {
            this.dataObject.serialNumberList = [];
        }
        if (this.dataObject && objectIsEmpty(this.dataObject.operationCustomPopup)) {
            this.dataObject.operationCustomPopup = {};
        }

        this.dataObject.isTraceBySerialNumber = this.domain.workOrderSerializable();
        this.isMultiple.set(data.isSingleOrMultipleDefect !== 'single' && !data.isFailChain);
        this.inpsectImage = data.attachment;
        this.loadSerials();
        if (data.componentDetails === null) {
            data.componentDetails = this.componentDetails;
        } else {
            this.componentDetails = data.componentDetails;
        }
        if (data.selectedSerials && data.selectedSerials.length > 0) {
            this.setRetestReinspect(data.selectedSerials);
        }
        if (!this.dataObject.isTraceBySerialNumber) {
            this.dataObject.inspQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
            this.workOrderQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
            this.hideSerialBtn.set(true);
        }
        this.BOMulPartRev = data.snSetup.substPartRev;
        this.showImgPlus.set(data.snSetup.usingSpecInstructions !== "F");
        this.showSingleMultiple.set(data.snSetup.allowMultipleTiEntry === "T" && !data.isFailChain);
        this.showCustom.set(data.operation.snPopupType === "Custom T/I Pop Up" && data.operationCustomPopup.enablePopup === "T");
        this.showTestInspection.set(data.operation.snPopupType === "Test / Inspect Pop Up");
        this.hideWorkOrderPartRev.set(data.snSetup.showWoInfoOnInspection === 'F' || this.dataObject.isFailChain);
        this.hidePartRevision.set(data.snSetup.showItemMasterPartRev === 'F' || this.dataObject.isFailChain);
        this.hideSingle.set(data.snSetup.disableCompDetails === "T" && data.snSetup.forceCompDetailsByDefect === "F" && data.snSetup.reqCnfmDfctInfo === "F");
        this.allowPrintLabel.set(this.userData.businessUnitObj.printCsvLblFile === "C");
        this.isOperationFail.set(data.operation.passFail === "F");
        this.setForceCompDetailParam(data);
        this.hideComponentdetail.set((data.snSetup.disableCompDetails === "T" && data.snSetup.reqCnfmDfctInfo === "F" && data.snSetup.useRefdesigCompFromBom === "F" 
                                    && data.snSetup.forceCompDetailsByDefect === "F" && this.forceCompDetail === "F"));
        this.hideGetSupplierBtn.set((this.dataObject.snSetup.supplierValidate === "D" || this.dataObject.snSetup.componentValidate === "D"
                                || this.dataObject.snSetup.componentSnValidate === "D"));
        this.hideDateCodeEntry.set(!(data.snSetup.allowDateCodeEntry === "T"));
        this.setStandardButton();
        this.multiDefectGridConfig = this.getGridConfiguration();
        if (this.dataObject.selectedDefectCode) {
            this.selectDefectCode();
        } else {
            this.setupRedborders();
        }
        this.instructionAttachSettings.attachmentGrp = this.dataObject.attachmentGrp;
        this.setupAttachBars(this.instructionAttachSettings);
        this.disabledNCCreate.set(this.dataObject.isPass || this.dataObject.snSetup.usingNcTrace !== "T");
        this.saveResultAttachments(data.resultAttachmentGrp);
        if (this.dataObject.ncsn != null) { 
            if (this.dataObject.ncsn == 0 && (!this.isMultiple)) {
                this.warningMessage.set(`The Test/Inspection record requires that a Nonconformance be created. \n
                                       Please create a Nonconformance for this Test/Inspection.`);
               this.showOkWarningMessageForTestInspCret(this.warningMessage());
            }
            if (this.dataObject.ncsn > 0) {
                this.doTestInspectComplete();
            }
        }
        this.dataObject.loginId = this.userData.loginId;
        this.readOnlyPasswordField.set(true);
        if (this.dataObject.isTraceBySerialNumber) {
            this.dataObject.inspQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
            this.workOrderQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
            this.hideSerialBtn.set(false);
        } else {
            this.hideSerialBtn.set(true);
            if (data.snSetup.showWoInfoOnInspection === 'T') {
                this.hideWorkOrderPartRev.set(true);
            }
        }
        if (this.tipSharedService.stateInfoService.getPreviousState().includes("/app/shopfloorexecution/sfenonconformance") && this.entryStateParams.ncsn) {
            this.componentDetails = this.domain.currentTestInspection.componentDetails;
            this.dataObject = this.domain.currentTestInspection.dataObject;
            // Bug 2722304: restore the inspected operation step snapshot taken in saveCurrentState()
            // so the completion (doTestInspectComplete below) is recorded against the step the NC was
            // raised on (e.g. FINAL TEST/40) rather than the serial's drifted current step (e.g.
            // CABLE/10). setBaseParams() builds the payload from currentOperationInfo.woOperationStepRecord.
            if (this.domain.currentTestInspection.woOperationStepRecord) {
                this.domain.currentOperationInfo.woOperationStepRecord = this.domain.currentTestInspection.woOperationStepRecord;
            }
            if (this.domain.currentTestInspection.operation) {
                this.domain.currentOperationInfo.operation = this.domain.currentTestInspection.operation;
            }
            this.isMultiple.set(this.dataObject.isSingleOrMultipleDefect !== 'single');
            this.isRetest.set(this.dataObject.isRetest);
            if (this.dataObject && objectIsEmpty(this.dataObject.serialNumberList)) {
                this.dataObject.serialNumberList = [];
            }
            if (this.dataObject && objectIsEmpty(this.dataObject.operationCustomPopup)) {
                this.dataObject.operationCustomPopup = {};
            }
            this.dataObject.ncsn = this.entryStateParams.ncsn;
            this.ncCreationDone.set(true);
            this.doTestInspectComplete();
        }
        this.focusElementById("barCodeInput");
    }

    getGridConfiguration(): TipGridConfig<any> {
        let data = this.dataObject;

        let gridConfig = GridComponent.getGridDefaultConfig(this.multiDefectGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeTestInspectCreateService.getMultDefectColumns(this.lang(), data);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnResizing = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.rowAlternationEnabled = true;
        gridConfig.editing = {
            "mode":                  'batch',
            'allowUpdating':        this.multiDefectGridCanEdit(),
        };
        gridConfig.selection = {
            "mode": 'single'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.onCellPrepared = (e) => {
            this.cellPrepared(e);
            if (e.column.dataField == 'partNumber' && e.data) {
                this.selectedRowPartNumber = e.data.partNumber;
                if (this.selectedRowPartNumber !== this.lastPartNumber) {
                    this.validatePartNumber(e);
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            this.editorPreparing(e);
        };
        gridConfig.height = 250;
        gridConfig.onEditingStart = (e) => {
            if (e.key) {
                this.multiDefectDataGrid()?.getGridInstance().selectRows(e.key, false);
            }
        };

        return gridConfig;
    }

    clearPartial(): void {
        this.isRetest.set(false);
        this.dataObject.serialNumberList = [];
        this.domain.currentOperationInfo.woOperationStepRecord.workCenter = null;
        this.domain.selectedWorkOrderData.partNumber = null;
        this.dataObject.resultRemarks = '';
        this.resultAttachSettings.attachmentGrp = 0;
        this.dataObject.inspQty = 0;
        this.dataObject.defectQty = 0;
        this.dataObject.selectedDefectCode = this.dataObject.defectCodeList[0];
        this.selectDefectCode();
        this.dataObject.inspPartRevision = null;
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.operatorResponsible = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.heatCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;
        this.isMultiple.set(false); //set to single Defect
        this.dataObject.isPass = true;
        //TODO clearing dateCodeEntry, clear other values once this is saved properly.
        this.currentDateCodeEntry = {};
        this.skipRetestValidation.set(false);
    }

    clearAll(): void {
        this.clearPartial();
        this.dataObject.loginId = this.userData.loginId;//set to current user
        this.dataObject.password = "";
    }

    cellPrepared(e): void { //! TODO Migrate Latter
        $(e.cellElement).on("mousemove", () => {
            if (e.rowType == 'data' && e.column.dataField == 'defectCode') {
                let found = false;
                let tooltip = "";
                // first Item in the list is an empty object.
                for (let i = 1; i < e.column.lookup.dataSource.length && !found; i++) {
                    found = e.column.lookup.dataSource[i].defectCode === e.displayValue;
                    if (found) {
                        tooltip = e.column.lookup.dataSource[i].defLongDesc;
                    }
                }
                if (found) {
                    $(e.cellElement).attr('title', tooltip);
                }
            }
        });
    }

    editorPreparing(e): void { //! TODO Migrate Latter
        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorOptions.itemTemplate = (itemData, itemIndex, itemElement) => {
                $('<div>')
                    .appendTo(itemElement)
                    .text(itemData.defectCode)
                    .attr('title', itemData.defLongDesc);
            };
        }

        if (e.parentType == 'dataRow' && e.dataField == 'defectCode') {
            e.editorOptions.onValueChanged = (evt) => {
                for (var i = 0; i < this.dataObject.defectCodeList.length; i++) {
                    if (this.dataObject.defectCodeList[i].defectCode == evt.value) {
                        e.component.cellValue(e.row.rowIndex, "failChainRequired", this.dataObject.defectCodeList[i].forceFailChain === "T");
                        e.component.cellValue(e.row.rowIndex, "ncRequired", this.dataObject.defectCodeList[i].forceNcCreation === "T");
                        e.component.cellValue(e.row.rowIndex, "defectCode", evt.value);
                        e.component.cellValue(e.row.rowIndex, "isNcRequired", this.dataObject.defectCodeList[i].forceNcCreation === "T");
                    }
                }
                if (e.row) {
                    if (e.row.data.ncRequired == true) {
                        e.component.columnOption("isNcRequired", "allowEditing", false);
                    } else {
                        e.component.columnOption("isNcRequired", "allowEditing", true);
                    }
                }
            };
        }
        // if user enters a part number and leaves the refDesignator field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'partNumber' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorOptions.onValueChanged = (evt) => {
                let key = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
                key[0].partNumber = evt.value;
                if ((!e.row.data.refDesignator) && (evt.value)) {
                    this.setGridRefDesFromBOM(e);
                }
            };
        }
        // if user enters a refDesignator and leaves the part number field blank,
        // a modal dialog will prompt the user to select one from a list.
        if (e.parentType == 'dataRow' && e.dataField == 'refDesignator' && this.dataObject.snSetup.useRefdesigCompFromBom === 'T') {
            e.editorOptions.onValueChanged = (evt) => {
                let key = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
                key[0].refDesignator = evt.value;
                if ((!e.row.data.partNumber) && (evt.value)) {
                    this.setGridPartFromBOM(e);
                }
            };
        }

        if (e.parentType == 'dataRow' && e.dataField == 'supplier') {
            e.editorOptions.onValueChanged = (args) => {
                let key = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
                key[0].supplier = args.value;
            };
        }
    }

    newCopiedItem(toCopy): void {
        this.uniqueId += 1;
        let newCopy = lodash.cloneDeep(toCopy);
        newCopy.uniqueId = this.uniqueId;
        return newCopy;
    }

    addRowToGrid(item) {
        this.dataObject.component.push(item);
        if (item) {
            if (item.ncRequired == true) {
                this.multiDefectDataGrid()?.getGridInstance().columnOption("isNcRequired", "allowEditing", false);
            } else {
                this.multiDefectDataGrid()?.getGridInstance().columnOption("isNcRequired", "allowEditing", true);
            }
        }
        this.multiDefectDataGrid()?.getGridInstance().clearSelection();
        let pageNum = Math.ceil(this.dataObject.component.length / this.multiDefectDataGrid()?.getGridInstance().pageSize()) - 1;
        this.multiDefectDataGrid()?.getGridInstance().pageIndex(pageNum);
        this.multiDefectDataGrid()?.getGridInstance().selectRows(this.multiDefectDataGrid()?.getGridInstance().keyOf(item), false);
    }

    saveResultAttachments(attachmentGrp: number): void {
        this.resultAttachSettings.attachmentGrp = attachmentGrp;
        this.dataObject.resultAttachmentGrp = attachmentGrp;
    }

    saveGridRowChanges(): void {
        //First save puts the data into the grid object 2nd save happens after any case changes are made.
        this.multiDefectDataGrid()?.getGridInstance().saveEditData();//! TODO Migrate Latter
        let keys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
        if (keys[0]) {
            this.defectToCase(keys[0]);
            this.multiDefectDataGrid()?.getGridInstance().saveEditData();//! TODO Migrate Latter
        }
    }

    showStandardText() {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        this.standardTextGridData.set(this.dataObject.standardRemarksList);
        showModal('#standardTextSelect');
    }

    geStandardTextGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.standardTextGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.sfeTestInspectCreateService.getStandardRemarkColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = (e) => {
            if (lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0])) {
                this.getStandardRemarkMemo(e.selectedRowsData[0]);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardRemarkMemo(selectedRowData: any): void {
        this.sfeTestInspectCreateService.getStandardRemarkMemo(selectedRowData)
            .subscribe(data => {
                this.standardRemarkModalValue = (data.text || '');
            });
        this.standardRemarkAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
		this.standardTextAttachTemplate = selectedRowData.attachmentGrpTemplate;
    }

    appendStandardRemarkModalValue(): void {
        this.dataObject.resultRemarks = (this.dataObject.resultRemarks || '') + '\n' + (this.standardRemarkModalValue || '');
        if (this.standardRemarkAttachSettings.attachmentGrp || this.standardTextAttachTemplate) {
            this.sfeTestInspectCreateService.appendStandardRemarkModalValue(this.standardRemarkAttachSettings, 
                this.resultAttachSettings, this.standardTextAttachTemplate);
        }
    }

    //settings that need the selected defect for correct calculations
    setVisibleComponent(selectedDefect: any): void {
        let compDefect = false;
        if (selectedDefect) {
            compDefect = selectedDefect.componentDefect === "F";
        }
        this.hideSingle.set(this.dataObject.snSetup.disableCompDetails === "T" && this.dataObject.snSetup.forceCompDetailsByDefect === "F" &&
            this.dataObject.snSetup.reqCnfmDfctInfo === "F" && compDefect);
    }

    setStandardButton(selectedDefect?: any): void {
        let compDefect: boolean = false;
        if (selectedDefect) {
            compDefect = selectedDefect.defectCode === "0";
        }
        this.disableStandardRemarkButton.set(this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && compDefect);
    }

    setupRedborders(selectedDefect?: any): void {
        this.validations.inspPartRev.required = this.dataObject.snSetup.showInspectionPartRev === "T";
        this.validations.comSupplier.required = this.dataObject.snSetup.supplierValidate === "V";
        this.validations.comSiteCode.required = (this.dataObject.snSetup.supplierValidate === "V" && this.userData.businessUnitObj.activateSupplierBySiteCode === 'T');
        this.validations.defCode.required = this.dataObject.snSetup.defectValidate === "V";
        this.validations.reqTool.required = this.dataObject.snSetup.gageValidate === "V";

        if (selectedDefect) {
            this.validations.comPartNumber.required = (this.dataObject.snSetup.componentValidate === "V" || (selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T"));
            this.validations.comRefDes.required = selectedDefect.componentDefect === "T" && selectedDefect.forceCompDetails === "T";
        } else {
            this.validations.comPartNumber.required = this.dataObject.snSetup.componentValidate === "V";
            this.validations.comRefDes.required = false;
        }
    }

    launchTcDetail(): void {
        if (this.isMultiple()) {
            this.multiDefectDataGrid()?.getGridInstance().saveEditData();
        }
        let params = {
            "fromState": '/app/testinspect/testinspectcreate',
            "serials":   this.dataObject.selectedSerials
        };
        this.navigate(['/app/traceableconfiguration/tclist'], { "data": params });
    }

    navToTCDetail(): void {
        this.launchTcDetail();
    }

    getDefectsForceFailChain(): boolean {
        if (this.isMultiple()) {
            return this.dataObject.component.some(item => item.failChainRequired);
        } else {
            let tempCode = this.dataObject.selectedDefectCode;
            return tempCode.forceFailChain === 'T';
        }
    }

    //******************************************************************************************
    // NC Create Functions
    getDefectsForceNC(): boolean {
        if (this.isMultiple()) {
            return this.dataObject.component.some(item => item.ncRequired);
        } else {
            let tempCode = this.dataObject.selectedDefectCode;
            return tempCode.forceNcCreation === 'T';
        }
    }

    navigateToCreateNC(ncCreateObj, nonconformanceListDto, ncSerial, ipStateData, fromState): void {
        let params = { "ncCreateObj": ncCreateObj, "nonconformanceListDto": nonconformanceListDto, "ncSerial": ncSerial, "ipStateData": ipStateData, fromState };

        // Store params in sessionStorage to preserve data during navigation
        sessionStorage.setItem('ncCreateParams', JSON.stringify(params));

        //save current state
        this.saveCurrentState();
        this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate'], { "data": params });
    }

    saveCurrentState(): void {
        let dataObj = lodash.cloneDeep(this.dataObject);
        let param = {
            "componentDetails": this.componentDetails,
            "dataObject":       dataObj,
            // Bug 2722304: snapshot the operation step being inspected when the NC is raised. While
            // the user is in the NC create/close flow, domain.currentOperationInfo.woOperationStepRecord
            // can drift to the serial's CURRENT step (e.g. an earlier manufacturing step). Without
            // this snapshot, the auto-fired completion on return submits against the wrong step.
            "woOperationStepRecord": lodash.cloneDeep(this.domain.currentOperationInfo.woOperationStepRecord),
            "operation":             lodash.cloneDeep(this.domain.currentOperationInfo.operation)
        };
        this.domain.currentTestInspection = param;
    }

    doCreateNC(): void {
        let traceableElements = [];
        if (this.isSerialized()) {
            this.dataObject.selectedSerials.forEach(serial => {
                traceableElements.push({
                    "businessUnit":      this.userData.businessUnit,
                    "transactSn":        0,
                    "serialNumber":      serial,
                    "dateCode":          null,
                    "heatCode":          null,
                    "lotCode":           null,
                    "traceCode":         null,
                    "quantity":          1,
                    "modLinkTransactSn": 0,
                    "modLinkFrom":       "SN"
                });
            });
        }

        let defects = [];
        if (this.isMultiple()) {
            this.dataObject.component.forEach(row => {
                let param = {
                    "serials":                  this.dataObject.selectedSerials,
                    "defectCode":               row.defectCode,
                    "defectQty":                row.defectQty,
                    "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                    "resultRemarks":            this.dataObject.resultRemarks,
                    "loginId":                  this.angularDataService.getUser().getLoginId(),
                    "partNumber":               row.partNumber,
                    "serialNumber":             row.serialNumber,
                    "refDesignator":            row.refDesignator,
                    "supplier":                 null,
                    "siteCode":                 null,
                    "isNcRequired":             row.isNcRequired
                };
                defects.push(this.createNCDefectRecord(param));
            });
        } else {
            let param = {
                "serials":                  this.dataObject.selectedSerials,
                "defectCode":               this.dataObject.selectedDefectCode.defectCode,
                "defectQty":                this.dataObject.defectQty,
                "snSpecialInstructionText": this.dataObject.snSpecialInstructionHtmlText,
                "resultRemarks":            this.dataObject.resultRemarks,
                "loginId":                  this.angularDataService.getUser().getLoginId(),
                "partNumber":               this.componentDetails.partNumber,
                "serialNumber":             this.componentDetails.serialNumber,
                "refDesignator":            this.componentDetails.refDesignator,
                "supplier":                 this.componentDetails.supplier,
                "siteCode":                 this.componentDetails.siteCode
            };
            defects.push(this.createNCDefectRecord(param));
        }

        let nonconformanceListDto = {
            "modLinkSn":         null,
            "modLinkFrom":       "SN",
            "isSerialized": this.isSerialized(),
            "lotQty":            this.dataObject.inspQty,
            "ncQtyNc":           this.dataObject.inspQty,
            "ncQtyInsp":         this.dataObject.inspQty,
            "traceableElements": traceableElements,
            "defects":           defects,
            "partNumber":        this.dataObject.partNumber,
            "workOrder":         this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":     this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":         this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "subStepOrder":      this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "lineNumber":        0,
            "releaseNumber":     0,
            "project":           this.dataObject.gWorkOrders.project,
        };

        setTimeout(() => {
            this.navigateToCreateNC(null, nonconformanceListDto, null, null, '/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate');
            this.skipRetestValidation.set(false);
        }, 250);
    }

    createNC(): void {
        let params: TestInspectValidationRequestDTO = this.setBaseParams();

        this.sfeTestInspectCreateService.validateTestInspect(params).subscribe(validRtn => {
            if (validRtn.askToContinue) {
                this.warningMessage.set(this.getVariMessage(validRtn.message) + "\rDo you wish to continue?");
                if (validRtn.validated) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.doCreateNC.bind(this));
                } else if (validRtn.message == "RETEST_INSPECTION_WARNING") {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.allowRetestInspToCreateNC.bind(this));
                }
            } else if (!validRtn.validated) {
                this.warningMessage.set(validRtn.message);
                if  (validRtn.failedFields?.length > 0) {
                    let stringOfFailedFields = this.getVariMessage(validRtn.failedFields[0]);
                    for (let i = 1; i < validRtn.failedFields.length; i++) {
                        stringOfFailedFields += ", " + this.getVariMessage(validRtn.failedFields[i]);
                    }
                    this.warningMessage.set(this.getVariMessage(this.warningMessage()).replace("%1%", stringOfFailedFields));
                }
                if (validRtn.message.includes("YES_NO")) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.doCreateNC.bind(this));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage());
                }
            }  else if (validRtn.message && validRtn.messageType == 'ERROR') {
                this.warningMessage.set(validRtn.message);
                this.showOkWarningMessageForTestInspCret(this.warningMessage());
            } else {
                this.doCreateNC();
            }
        });
    }

    allowRetestInspToCreateNC(): void {
        this.skipRetestValidation.set(true);
        this.createNC();
    }

    createNCButtonClick(): void {
        if (this.isMultiple()) {
            this.multiDefectDataGrid()?.getGridInstance().saveEditData();
        }

        // Run validation before creating NC
        this.clickSubmitSNBeforeValidation()
            .then(() => {
                // Validation passed, proceed with creating NC
                this.createNC();
            })
            .catch(() => {
                // Validation failed, do not proceed with NC creation
                console.log('NC creation cancelled due to validation failure');
            });
    }
    // End NC Create Functions
    //******************************************************************************************
    
    getOperationCustomPopupUserData() {
        let decimalFields = [];
        let stringFields = [];
        let decimalFieldsEnableStatus = [];
        let stringFieldsEnableStatus = [];
        if (!objectIsEmpty(this.dataObject.operationCustomPopup)) {
            if (this.dataObject.operationCustomPopup.numericFields) {
                decimalFields = this.dataObject.operationCustomPopup.numericFields.map(item => {
                    return item.value;
                });
                decimalFieldsEnableStatus = this.dataObject.operationCustomPopup.numericFields.map(item => {
                    return item.enableStatus;
                });
            }
            if (this.dataObject.operationCustomPopup.textFields) {
                stringFields = this.dataObject.operationCustomPopup.textFields.map(item => {
                    return item.value;
                });
                stringFieldsEnableStatus = this.dataObject.operationCustomPopup.textFields.map(item => {
                    return item.enableStatus;
                });
            }
        }
        return {
            "decimalFields":             decimalFields,
            "decimalFieldsEnableStatus": decimalFieldsEnableStatus,
            "stringFields":              stringFields,
            "stringFieldsEnableStatus":  stringFieldsEnableStatus
        };
    }

    setBaseParams() {
        let componentArr = this.dataObject.component;
        if (!this.isMultiple()) {
            this.componentDetails.defectCode = this.dataObject.selectedDefectCode.defectCode;
            this.componentDetails.defectQty = this.dataObject.defectQty;
            componentArr = [ this.componentDetails ];
            if (this.componentDetails.partNumber) {
                this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', this.componentDetails.partNumber);
            }
        }
        componentArr.forEach(row => {
            row.partNumber = row.partNumber ? row.partNumber.toUpperCase() : row.partNumber;
            row.serialNumber = row.serialNumber ? row.serialNumber.toUpperCase() : row.serialNumber;
            row.refDesignator = row.refDesignator ? row.refDesignator.toUpperCase() : row.refDesignator;
            row.dateCode = row.dateCode ? row.dateCode.toUpperCase() : row.dateCode;
            row.heatCode = row.heatCode ? row.heatCode.toUpperCase() : row.heatCode;
            row.lotCode = row.lotCode ? row.lotCode.toUpperCase() : row.lotCode;
            row.traceCode = row.traceCode ? row.traceCode.toUpperCase() : row.traceCode;
            row.supplier = row.supplier ? row.supplier.toUpperCase() : row.supplier;
            row.siteCode = row.siteCode ? row.siteCode.toUpperCase() : row.siteCode;
        });
        const temp: string[] = [];
        this.dataObject.toolUsageData = this.shopToolsAdded;
        this.dataObject.toolUsageData.forEach((item) => {
            temp.push(item.toolNum);
        });

        this.dataObject.inspPartRevision = this.dataObject.inspPartRevision ? this.dataObject.inspPartRevision.toUpperCase() : "";

        let customPopupData = this.getOperationCustomPopupUserData();

        return {
            "businessUnit":            this.userData.businessUnit,
            "masterBusinessUnit":      this.userData.masterBusinessUnit,
            "workOrder":               this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operationCode":           this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":               this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":            this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "selectedSerials":         this.dataObject.selectedSerials,
            "components":              componentArr,
            "retestInsp":              this.isRetest(),
            "partNumber":              this.dataObject.partNumber,
            "isPass":                  this.dataObject.isPass,
            "inspectionPartRev":       this.dataObject.inspPartRevision,
            "toolNums":                temp,
            "operationCustomPopupDTO": customPopupData,
            "inspectionQty":           this.dataObject.inspQty,
            "skipPartValidation":      this.skipPartValidation ? this.skipPartValidation : false,
            "skipSupplierValidation":  this.skipSupplierValidation ? this.skipSupplierValidation : false,
            "skipRetestValidation":    this.skipRetestValidation(),
            "planNumber":              lodash.get(this.domain, "selectedWorkOrderData.planNumber", null),
            "planRevision":            lodash.get(this.domain, "selectedWorkOrderData.planRevision", null),
            "goperationHistPk":        this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk,
            "project":                 this.dataObject.gWorkOrders.project,
            "isMultipleDefect":       this.isMultiple()
        };
    }
    isNeedsFailChain(): boolean {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 1 && this.getDefectsForceFailChain());
    }

    warnAboutMultipleSerialsForFailChain(): boolean {
        return (this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 1 && this.getDefectsForceFailChain());
    }

    isMissingCompSNPNForFailChain(): boolean {
        let missing: boolean = false;
        if (this.isNeedsFailChain()) {
            let componentArr = this.dataObject.component;
            if (!this.isMultiple()) {
                componentArr = [ this.componentDetails ];
            }
            missing = componentArr.some(row => !row.partNumber || !row.serialNumber);
        }
        return missing;
    }

    doTestInspectComplete(): void {
        this.needsFailChain.set(this.isNeedsFailChain());
        let customPopupRevision = 0;
        if (this.dataObject.operationCustomPopup) {
            customPopupRevision = this.dataObject.operationCustomPopup.revision ? this.dataObject.operationCustomPopup.revision : 0;
        }
        let params = this.setBaseParams();
        let extendParms = {
            "loginId":             this.angularDataService.getUser().getLoginId(),
            "ncsn":                this.dataObject.ncsn,
            "workCenter":          "",
            "specialInstructions": this.dataObject.specialInstructions,
            "snDefectPopupDTO":    this.dataObject.tIPopup,
            "isFailChain":         this.dataObject.isFailChain,
            "needsFailChain":      this.needsFailChain(),
            "failureSn":           this.dataObject.failureSn,
            "failureGrouping":     this.dataObject.failureGrouping,
            "failureParent":       this.dataObject.failureParent,
            "attachmentGrp":       this.dataObject.resultAttachmentGrp,
            "isAttachmentRevised": (this.dataObject.resultAttachmentGrp > 0),
            "resultsMemo":         this.dataObject.resultRemarks,
            "inspectionQty":       this.dataObject.isTraceBySerialNumber ? 1 : this.dataObject.inspQty,
            "snPopupType":         this.dataObject.operation.snPopupType,
            "customPopupRevision": customPopupRevision,
            "itemMasterPartRev":   this.dataObject.gWorkOrders.partRevision,
            "operator":            this.dataObject.loginId,
            "fromSFE":             true,
            "controlMfg":          this.domain.currentOperationInfo.operation.controlMfg
        };
        let fullParams: TestInspectSaveRequestDTO = lodash.merge(params, extendParms);
        this.saveTestInspect(fullParams);
    }

    okButtonClick(): void {
        if (this.isMultiple()) {
            this.multiDefectDataGrid()?.getGridInstance().saveEditData();
        }
        this.processOkClick();
    }

    processOkClick() {
        if (this.priorStepOrdersIncomplete()) {
            return;
        }
        // SFE Action Item validation
        this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            if (!this.ignoreActionItemValidationWhenCompleting) {
                let actionItem = lodash.find(this.domain.workOrderActionItemList, (record) => {
                    return record.status !== 'CLS' &&
                        record.stepOrder === this.domain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                        record.stepOrderSub === this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                        record.operationCode === this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
                });
                if (actionItem) {
                    if (this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'P') {
                        this.messageDialogBoxService.show(this.getVariMessage("PLEASE_CLOSE_ACTION_ITEMS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if (this.domain.currentOperationInfo.operation.alwProcOpenActionItem == 'M') {
                        this.messageDialogBoxService.show(this.getVariMessage("ONE_OR_MORE_ACTION_ITEMS_NOT_CLOSED"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.ignoreActionItemValidationWhenCompleting = true;
                                this.okButtonClick();
                            }
                        });
                        return;
                    }
                }
            } else {
                this.ignoreActionItemValidationWhenCompleting = false;
            }
            this.warningMessage.set(null);
            if (this.isMissingCompSNPNForFailChain()) {
                this.warningMessage.set('The selected defect code requires a fail chain.  Component serial or part numbers are missing and are required to continue.');
            } else if (this.warnAboutMultipleSerialsForFailChain()) {
                this.warningMessage.set('The defect code selected requires that a fail chain be generated, \
                however, a fail chain transaction cannot be generated on more than one serial number. \
                If a failure chain is needed, then perform this operation on a single serial number.');
            } else if (!this.dataObject.inspQty) {
                this.warningMessage.set(this.lang().INSP_QTY_CAN_NOT_BE_BLANK_OR_ZERO);
            } else {
                this.preDoTestInspectComplete();
            }
            if(this.warningMessage()) {
                this.showOkWarningMessageForTestInspCret(this.warningMessage());
            }
        });
    }

    preDoTestInspectComplete(): void {
        let params: TestInspectValidationRequestDTO = this.setBaseParams();
        this.sfeTestInspectCreateService.validateTestInspect(params).subscribe(validRtn => {
            this.validRtn = validRtn;
            this.isToolsValidationFail = validRtn.toolsValidationFail ? validRtn.toolsValidationFail : false;
            if (!validRtn.validated && (validRtn.message == "SERIAL_NUM_CANNOT_BE_TRANSACTED")) {
                let stringOfFailedSerials = "";
                for (let i = 0; i < validRtn.failedSerialNumList.length; i++) {
                    stringOfFailedSerials = stringOfFailedSerials + " " + validRtn.failedSerialNumList[i];
                }
                this.warningMessage.set(this.lang().SERIAL_NUM_CANNOT_BE_TRANSACTED.replace("%1%", stringOfFailedSerials));

                this.showOkWarningMessageForTestInspCret(this.warningMessage());
            } else if (validRtn.askToContinue) {
                this.warningMessage.set(this.getVariMessage(validRtn.message) + "\rDo you wish to continue?");
                if (validRtn.validated) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.pre2DoTestInspectComplete.bind(this));
                } else if (validRtn.message == "RETEST_INSPECTION_WARNING") {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.allowRetestInspToComplete.bind(this));
                }
            } else if (validRtn.failedFields?.length > 0) {
                this.handleComponentDetailsValidation(validRtn);
            } else if (!validRtn.validated && validRtn.message) {
                this.warningMessage.set(validRtn.message.includes("YES_NO") ? this.lang()[validRtn.message] : validRtn.message);
                if (this.warningMessage().includes("?")) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), this.pre2DoTestInspectComplete.bind(this));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage());
                }
            } else if (validRtn.message && validRtn.messageType == 'ERROR') {
                this.warningMessage.set(validRtn.message);
                this.showOkWarningMessageForTestInspCret(this.warningMessage());
            } else {
                this.pre2DoTestInspectComplete();
            }
        });
    }

    allowRetestInspToComplete(): void {
        this.skipRetestValidation.set(true);
        this.preDoTestInspectComplete();
    }

    handleComponentDetailsValidation(validRtn: TestInspectValidationResponseDTO): void {
        let failedField: string = validRtn.failedFields[0];
        this.warningMessage.set(this.getVariMessage(validRtn.message).replace("%1%", this.getVariMessage(failedField)));
        if (validRtn.validationTypeOfFailure == "L") {
            this.messageDialogBoxService
                .show(this.warningMessage(), MESSAGE_DIALOG_BOX.YESNO)
                .then(clickedButton => {
                    if (clickedButton == MESSAGE_DIALOG_BOX.YES) {
                        if (failedField == "PART_NUMBER") {
                            this.skipPartValidation = true;
                        } else if (failedField == "SUPPLIER_SITE_COMBINATION") {
                            this.skipSupplierValidation = true;
                        }
                        this.preDoTestInspectComplete();
                    } else {
                        this.focusFailedField(failedField);
                    }
                });
        } else {
            this.messageDialogBoxService
                .show(this.warningMessage(), MESSAGE_DIALOG_BOX.OK)
                .then(() => this.focusFailedField(failedField));
        }
    }

    focusFailedField(failedField: string): void {
        if (failedField == "PART_NUMBER") {
            $("#partNumber").trigger("focus");
        } else if (failedField == "SUPPLIER_SITE_COMBINATION") {
            $("#supplier").trigger("focus");
        }
    }

    pre2DoTestInspectComplete(): void {
        const attachmentBars = [this.standardRemarkAttachmentComponent(), this.resultAttachmentComponent()].filter(c => c != null) as TipAttachmentBarComponent[];
        TipAttachmentBarComponent.saveAttachmentBars(attachmentBars).then(() => { 
            if ((this.validRtn.createNc || this.getDefectsForceNC()) && !this.ncCreationDone) {
                if (this.validRtn.message && !this.validRtn.askToContinue) { //A message about Class K / Excessive Rework / Delidding Nonconformance needed.
                    this.warningMessage.set(this.validRtn.message);
                    this.showOkWarningMessageForTestInspCret(this.warningMessage(), this.doCreateNC);
                } else {
                    this.doCreateNC();
                }
            } else {
                this.doTestInspectComplete();
            }
        });
    }

    clickGetSupplierFromReceiver(): void {
        this.setSupplierFromReceiver();
    }

    clickSelectSite(): void {
        if (this.componentDetails.supplier && this.componentDetails.supplier.length > 0 && this.componentDetails.supplier !== this.lastSupplier) {
            this.setSiteCodes();
        }
    }
    setSupplierFromReceiver(): void {
        if (this.componentDetails.serialNumber && this.componentDetails.serialNumber.length > 0 && this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0) {
            let params: SupplierFromReceiverRequestDTO = {
                "serialnum":    this.componentDetails.serialNumber.toUpperCase(),
                "partNumber":   this.componentDetails.partNumber.toUpperCase(),
                "businessUnit": this.userData.businessUnit
            };
            this.sfeTestInspectCreateService.getSupplierFromReceiver(params).subscribe(results => {
                this.componentDetails.supplier = results.supplier;
                this.setSiteCodes(results.siteCode);
            });
        } else {
            this.warningMessage.set("You must enter both a Component Part Number and Component Serial Number to be able to pull in a Supplier and Supplier Site from a matching Receiver Number.");
            $('#warningMess').on('hidden.bs.modal', (e) => {
                this.setPartNumberSerialFocus(); 
            });
            showModal('#warningMess');
        }
    }
    setSiteCodes(selectSiteCode?: string): void {
        this.lastSupplier = this.componentDetails.supplier;
        let parms: SupplierSiteCodesRequestDTO = {
            "supplier":           this.componentDetails.supplier,
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit
        };
        this.sfeTestInspectCreateService.getSupplierSiteCodes(parms).subscribe((results) => {
            this.siteCodesList.set(results.siteCodes);
            if (results.message) {
                if (results.message == "Invalid Supplier") {
                    if (this.dataObject.snSetup.supplierValidate === 'V' || this.dataObject.snSetup.supplierValidate === 'N') {
                        this.validationWarningMessage = this.lang().ENTER_VALID_SUPPLIER_SITECODE;
                        this.componentDetails.supplier = "";
                        this.supplierNumberField = true;
                        this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                            this.warningResponse();
                            this.doFocus('supplier'); 
                        });
                    }
                    if (this.dataObject.snSetup.supplierValidate === 'L') {
                        this.validationWarningMessage = this.lang().YES_NO_SUPPLIER_SITECODE;
                        this.supplierNumberField = true;
                        this.showYesNoWarningMessageForTestInspCret(this.validationWarningMessage, this.modalResponseYes.bind(this), () =>this.warningResponse(this.gridInstanceTemp) );
                    }
                } else {
                    this.validationWarningMessage = results.message;
                    this.supplierNumberField = true;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('supplier'); 
                    });
                }
            } else {
                if (selectSiteCode) {
                    if (this.siteCodesList().indexOf(selectSiteCode) === -1) {
                        this.siteCodesList.update(list => [...list, selectSiteCode]);
                    }
                    this.componentDetails.siteCode = selectSiteCode;
                }
            }
        });
    }

    setPartNumberSerialFocus(): void {
        if (!this.componentDetails.partNumber || this.componentDetails.partNumber.length === 0) {
            this.doFocus('partNumber');
        } else {
            this.doFocus('serialNumber');
        }
    }

    copyDefectButtonClick(): void {
        this.saveGridRowChanges();
        let keys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
        if (keys[0]) {
            this.addRowToGrid(this.newCopiedItem(keys[0]));
        }
    }

    clickDefectPlus(): void {
        this.addRowToGrid(this.newCopiedItem(this.componentItem));
    }

    clickDefectMinus(): void {

        let keys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys(); 
        if (keys[0]) {
            this.multiDefectDataGrid()?.getGridInstance().deleteRow(this.multiDefectDataGrid()?.getGridInstance().getRowIndexByKey(keys[0]));
        }
        this.multiDefectDataGrid()?.getGridInstance().saveEditData();
    }

    resultToggle(selected: string): void {
        if (selected === "Pass") {
            this.dataObject.selectedDefectCode = this.dataObject.defectCodeList[0];
            this.dataObject.defectCodeDesc = 'No Defect';
            this.isMultiple.set(false);
            this.dataObject.defectQty = 0;
            this.disabledNCCreate.set(true);
            this.disallowDefectFreeComments.set(this.dataObject.snSetup.allowCommentWithZeroDefect === "F");
        } else {
            this.dataObject.defectQty = 1;  //Defect qty will be 1 for each selected serial number
            this.disabledNCCreate.set(this.dataObject.snSetup.usingNcTrace !== "T");
            this.disallowDefectFreeComments.set(false);
        }
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments() || this.inspectionViewOnly();
    }

    defectToggle(e): void {
        this.dataObject.isSingleOrMultipleDefect = e;
    }

    navBack(): void {
        this.domain.clearData(); //Going back to the test inspect list, clear any saved domain data.
        this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectlist'], {});
    }
    
    selectDefectCode(): void {
        // $log.info("selectDefectCode::dataObject.selectedDefectCode", JSON.parse(this.dataObject.selectedDefectCode));
        let tempCode = this.dataObject.selectedDefectCode;
        this.dataObject.defectCodeDesc = tempCode.defLongDesc;

        this.disallowDefectFreeComments.set(this.dataObject.snSetup.allowCommentWithZeroDefect === "F" && tempCode.defectCode === "0");
        this.resultAttachSettings.isViewOnly = this.disallowDefectFreeComments() || this.inspectionViewOnly();
        this.setupRedborders(tempCode);
        if (tempCode) {
            this.setVisibleComponent(tempCode);
        }
        this.setStandardButton(tempCode);
    }

    saveTestInspect(params: TestInspectSaveRequestDTO): void {
        this.sfeTestInspectCreateService.saveTestInspect(params).subscribe(response => {
            this.updateDmWhereUsedList();
            this.domain.disableReverseFunction = true;
            let woCloseVerificationMsg: string = lodash.get(response, 'woCloseVerificationMsg');
            let allOpStepsCompleted: boolean = lodash.get(response, 'allOpStepsCompleted');
            if (allOpStepsCompleted && isNullOrEmpty(woCloseVerificationMsg)) {
                let woOperationStepRecord: ShopFloorWorkOrderStep = lodash.get(this.domain, 'currentOperationInfo.woOperationStepRecord');
                this.takeConfirmationToCloseWO(woOperationStepRecord);
            }
            let woCloseVerificationMsgPromise: Promise<string> = Promise.resolve(MESSAGE_DIALOG_BOX.OK);
            if (!isNullOrEmpty(woCloseVerificationMsg)) {
                woCloseVerificationMsgPromise = this.messageDialogBoxService.show(woCloseVerificationMsg, MESSAGE_DIALOG_BOX.OK);
            }
            woCloseVerificationMsgPromise.then( () => {
                    this.dataObject.ncsn = null; //Clear out any saved nonconformance.
                if (this.needsFailChain()) { //TI record needs to generate a Fail Chain (FC)
                        if (this.isMultiple && !this.dataObject.isMultipleDefectFC) { //Multiple Defects and the parent can have multiple child FCs. Here we setup the first FC and the list of defects to generate the rest.
                            this.dataObject.isMultipleDefectFC = true;
                            this.dataObject.multipleDefectFCList = lodash.cloneDeep(this.dataObject.component.filter(item => item.failChainRequired));
                            this.dataObject.multipleDefectFailureParentSN = response.failureSn;
                            this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;
                            this.dataObject.multipleDefectFailureParentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                            this.dataObject.multipleDefectFailureParentPartNumber = this.dataObject.partNumber;
                            this.dataObject.parentSerialNumber = this.dataObject.selectedSerials[0]; //Only 1 serial number in a Fail Chain.
                            this.dataObject.parentPartNumber = this.dataObject.partNumber;
                            this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber ? 
                                                                this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase() : "";
                            this.dataObject.selectedSerials.length = 0;
                            let serial = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber?.toUpperCase();
                            this.dataObject.selectedSerials.push(serial ?? "");
                            this.dataObject.defectFCChildNum++;
                        } else { //TI record is a single defect, thus only one FC child per parent.
                            this.dataObject.parentSerialNumber = this.dataObject.selectedSerials?.[0]; //Only 1 serial number in a Fail Chain.
                            this.dataObject.parentPartNumber = this.dataObject.partNumber;
                            this.dataObject.partNumber = this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "";
                            this.dataObject.selectedSerials.length = 0;
                            this.dataObject.selectedSerials.push(this.componentDetails.serialNumber ? this.componentDetails.serialNumber.toUpperCase() : "");
                            this.dataObject.failureParent = response.failureSn;
                        }
                        this.dataObject.failureSn = response.failureSn;
                        this.dataObject.failureGrouping = response.failureGrouping;
    
                        this.dataObject.isFailChain = true;
                        this.dataObject.resultAttachmentGrp = 0;
                        this.dataObject.resultRemarks = '';
                        this.dataObject.orderNum = null;
                        this.dataObject.inspPartRevision = '';
                        this.dataObject.isPass = true;
                        this.isMultiple.set(false);
                        this.dataObject.isSingleOrMultipleDefect = "single";
                        this.showSingleMultiple.set(false);
                        this.resultToggle("Pass");
                        this.clearComponents();
                        this.clearPopups();
                        this.setRetestReinspect(this.dataObject.selectedSerials);
                        this.dataObject.toolUsageData = [];
                        this.hidePartRevision.set(true);
                        this.hideWorkOrderPartRev.set(true);
                    //clear serial list used to select on the modal screen.
                    } else { //This TI does not need to generate another Fail Chain (FC).  If we are doing multiple FCs then generate the next FC defect.
                        if (this.dataObject.isMultipleDefectFC && this.dataObject.defectFCChildNum < this.dataObject.multipleDefectFCList.length) {
                            this.dataObject.parentSerialNumber = this.dataObject.multipleDefectFailureParentSerialNumber;
                            this.dataObject.parentPartNumber = this.dataObject.multipleDefectFailureParentPartNumber;
                            this.dataObject.partNumber = this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].partNumber.toUpperCase();
                            this.dataObject.selectedSerials.length = 0;
                            this.dataObject.selectedSerials.push(this.dataObject.multipleDefectFCList[this.dataObject.defectFCChildNum].serialNumber.toUpperCase());
                            this.dataObject.defectFCChildNum++;
                            this.dataObject.failureSn = response.failureSn;
                            this.dataObject.failureGrouping = response.failureGrouping;
                            this.dataObject.failureParent = this.dataObject.multipleDefectFailureParentSN;
    
                            this.dataObject.isFailChain = true;
                            this.dataObject.resultAttachmentGrp = 0;
                            this.dataObject.resultRemarks = '';
                            this.dataObject.orderNum = null;
                            this.dataObject.inspPartRevision = '';
                            this.dataObject.isPass = true;
                            this.isMultiple.set(false);
                            this.dataObject.isSingleOrMultipleDefect = "single";
                            this.showSingleMultiple.set(false);
                            this.resultToggle("Pass");
                            this.clearComponents();
                            this.clearPopups();
                            this.setRetestReinspect(this.dataObject.selectedSerials);
                            this.dataObject.toolUsageData = [];
                            this.hidePartRevision.set(true);
                            this.hideWorkOrderPartRev.set(true);
                        } else { //This TI is a single defect or has finished the multiple defects, so clear the domain data and go back to the list view.
                            this.checkClockOff();
                        }
                        this.tipSharedService.appDomain.dispatchEvent('UPDATED_INSPECTION_FOR_OPERATION');
                    }
                    this.deleteToolList();
                });
                this.skipRetestValidation.set(false);
            });
    }

    updateOperationStepRow(): void {
        if (this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.workOrder && this.domain.currentOperationInfo.woOperationStepRecord.auditTrailRevision) {
            let params: WorkOrderOperationRequestDTO = {
                "workOrder":     this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "auditTrailRevision": this.domain.currentOperationInfo.woOperationStepRecord.auditTrailRevision,
                "businessUnit":  this.domain.currentOperationInfo.woOperationStepRecord.businessUnit,
                "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint ? "T" : "F"
            };
            this.sfeTestInspectCreateService.getOperationsList(params).subscribe(data => {
                if (data.message) {
                    //
                } else {
                    let operationList: WorkOrderOperationsResponseDTO[] = data.workOrderOperationsList;
                    for (let i = 0; i < operationList.length; i++) {
                        if (operationList[i].stepSn == this.domain.currentOperationInfo.woOperationStepRecord.stepSn) {
                            let index: number = this.domain.originalOperationGridData().findIndex(step => step.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
                                && step.stepOrderSub == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub);
                            if (index > -1) {
                                this.domain.originalOperationGridData()[index] = operationList[i];
                                this.domain.currentOperationInfo.woOperationStepRecord =  this.domain.originalOperationGridData()[index];
                            }
                        }
                    }
                }
            });
        }
    }

    checkClockOff(): void {
        this.getUserPreference().then(() => {
            if (this.domain.ClockOffCompletingSFEOP) {
                this.domain.tipSfeClockComponent.runClockOff( this.userData.loginId, this.domain, this.userData).then( result => {
                    if ( result.clockedOff ) {
                        this.getFinalClockState();
                    } else {
                        this.navBack();
                    }
                });
            } else {
                this.navBack();
            }
        });
    }

    getFinalClockState(): void {
        this.domain.clockStatePromise = firstValueFrom(this.shopFloorExecutionService.getSfeClockState()).then(data => {
            if (data.message) {
                this.showOkWarningMessageForTestInspCret(data.message);
            } else {
                this.domain.sfeClockState = data.clock;
                this.navBack();
            }
        });
    }

    clearComponents(): void {
        this.componentDetails.partNumber = null;
        this.componentDetails.serialNumber = null;
        this.componentDetails.refDesignator = null;
        this.componentDetails.dateCode = null;
        this.componentDetails.heatCode = null;
        this.componentDetails.lotCode = null;
        this.componentDetails.traceCode = null;
        this.componentDetails.supplier = null;
        this.componentDetails.siteCode = null;
        this.componentDetails.operatorResponsible = null;
        this.dataObject.selectedDefectCode = this.dataObject.defectCodeList[0];
        this.dataObject.defectCodeDesc = 'No Defect';
        this.dataObject.defectQty = 0;

        this.dataObject.component = [];
    }

    clearPopups(): void {
        this.dataObject.tIPopup = {
            "chamber": null,
            "station": null,
            "temp":    null,
            "testSet": null,
            "channel": null,
            "voltage": null,
            "system":  null,
            "cycle":   null,
            "vib":     null,
            "notes":   null
        };
    }

    createTimeStamp(): void {
        let currentTime: string = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData: any = super.getUser().getUserData();
        let timeStamp: string = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        let input: HTMLTextAreaElement = document.getElementById("resultsMemo") as HTMLTextAreaElement;

        if (input == undefined) {
            return;
        }
        let scrollPos: number = input.selectionStart;
        let pos: number = 0; // holds current cursor position

        // if the text in this.resultRemarks does not have a line break
        // at the end, put one there.
        let remarks = this.dataObject.resultRemarks;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        let front: string = remarks ? remarks.substring(0, pos) : ''; // text before the cursor (plus \n)
        let back: string = remarks ? remarks.substring(pos, remarks.length) : ''; // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        
        // put cursor at next position after time stamp
        input.selectionStart = pos + 1;
        input.selectionEnd = pos + 1;
        input.focus();
        input.scrollTop = scrollPos;
        this.dataObject.resultRemarks = input.value || '';
    }

    loadSerials(): void {
        let currentOp = this.domain.currentOperationInfo;
        let params = {
            "workOrder":    this.domain.selectedWorkOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "operation":    currentOp.woOperationStepRecord.operationCode,
            "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
            "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
            "controlMfg":   currentOp.operation.opControlManufacturing
        };

        this.shopFloorExecutionService.getGSerialAssignRecords(params).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(data.message);
                this.showWarningMessageOk(this.warningMessage());
            } else {
                this.hasDestroyedSerial.set(false);
                if (data.serializedWorkOrder == true) {
                    // Bug 2654775: fix stale non-serialized state from thenSetupData() using this authoritative response.
                    if (!this.dataObject.isTraceBySerialNumber) {
                        this.dataObject.isTraceBySerialNumber = true;
                        this.dataObject.inspQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
                        this.workOrderQty = this.domain.currentOperationInfo.woOperationStepRecord.stepQty;
                        this.hideSerialBtn.set(false);
                        this.hideWorkOrderPartRev.set(this.dataObject.snSetup.showWoInfoOnInspection === 'F' || this.dataObject.isFailChain);
                    }
                    this.gSerialAssignList = data.gSerialAssignList;
                    this.gSerialUnassigned = data.gSerialUnassigned;
                    this.isSerialized.set(true);
                    this.domain.assignedSerialNumbers = [];
                    this.domain.serialNumbers = this.gSerialAssignList.map( item => {
                        return item.serialnum;
                    });
                    this.domain.scrapStatusBySerial = new Map(); 
                    for (let rec of data.gSerialAssignList) {
                        this.domain.scrapStatusBySerial.set(rec.serialnum, rec.isScrapped);
                        if (rec.isScrapped) {
                            this.hasDestroyedSerial.set(true);
                        }
                    }
                    this.serialNumbersClickOK = this.allocateSerialNumbersCompletions;
                    if (this.domain.serialNumbers && this.domain.serialNumbers.length == 1) {
                        this.domain.assignedSerialNumbers = lodash.cloneDeep(this.domain.serialNumbers);
                        this.domain.serialNumbers.splice(0);
                    }
                    if (this.dataObject.isTraceBySerialNumber) {
                        if (this.dataObject.ncsn) {
                            this.domain.assignedSerialNumbers = this.dataObject.selectedSerials;
                            this.domain.serialNumbers = this.domain.serialNumbers.filter(x => {
                                return !this.domain.assignedSerialNumbers.includes(x);
                            });
                        } else if (this.domain.assignedSerialNumbers && this.domain.assignedSerialNumbers.length > 0) {
                            this.dataObject.inspQty = this.domain.assignedSerialNumbers.length;
                            if (this.dataObject.selectedSerials == undefined) {
                                this.dataObject.selectedSerials = [];
                            }
                            for (var i = 0; i < this.domain.assignedSerialNumbers.length; i++) {
                                this.dataObject.selectedSerials.push(this.domain.assignedSerialNumbers[i]);
                            }
                        } else {
                            this.dataObject.inspQty = 0;
                        }
                        if (this.domain.assignedSerialNumbers.length == 0 && (!this.dataObject.selectedSerials || this.dataObject.selectedSerials.length == 0)) {
                            this.disOkButton.set(true);
                        }
                    }
                }
                this.disableRetestCheckbox.set(this.isSerialized && this.dataObject.snSetup.setRetstReinspct === "T" && this.dataObject.snSetup.alwRetstReinspct === "T");
            }
        });
    }

    showSerials(): void {
        this.domain.originalSerialNumbers = lodash.cloneDeep(this.domain.serialNumbers);
        this.domain.originalAssignedSerialNumbers = lodash.cloneDeep(this.domain.assignedSerialNumbers);
        showModal("#serialCompletionModal");
    }

    manageAssignedUnassignedSerials(arrayFrom: string[], arrayTo: string[], selectedOpts: JQuery<HTMLOptionElement>): void {
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
            this.dataObject.inspQty = this.domain.assignedSerialNumbers.length;
            if (this.domain.assignedSerialNumbers.length == 0) {
                this.disOkButton.set(true);
            } else {
                this.disOkButton.set(false);
            }
        }
    }

    snCompletionRight(): void {
        if (this.priorStepOrdersIncomplete()) {
            return;
        }
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerialForSfeTestInspect option:selected');
        this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
    }

    snCompletionRightAll(): void {
        if (this.priorStepOrdersIncomplete()) {
            return;
        }
        let selectedOpts: JQuery<HTMLOptionElement> = $('#unassignedSerialForSfeTestInspect option:enabled');
        this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
    }

    snCompletionLeft(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerialForSfeTestInspect option:selected');
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll(): void {
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerialForSfeTestInspect option');
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    inputSerial(): void {
        let found: boolean = false;
        let selectedOpts: JQuery<HTMLOptionElement> = $('#assignedSerialForSfeTestInspect option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                this.manageAssignedUnassignedSerialsInput(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts[i]);
                $('#inputAssignedSerial').val("");
            }
        }
        if (found == false) {
            selectedOpts = $('#unassignedSerialForSfeTestInspect option');
            for (let i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value == $('#inputAssignedSerial').val()) {
                    this.manageAssignedUnassignedSerialsInput(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
    }

    setRetestReinspect(serials: any): void {
        if (this.dataObject.snSetup) {
            this.sfeTestInspectCreateService.setRetestReinspect(serials, this.dataObject.snSetup.setRetstReinspct, this.dataObject, this.domain.currentOperationInfo.woOperationStepRecord).then(result => {
                this.isRetest.set(result);
            });
        } else {
            this.isRetest.set(false);
        }
    }

    selectedSerialNumberListUpdate(selectedSerialNumbers: string[]): void {
        this.dataObject.inspQty = selectedSerialNumbers.length;
        if (this.dataObject.inspQty > 0) {
            this.disableStartingSN.set(true);
        }
        this.dataObject.selectedSerials = [];
        for (let i = 0; i < selectedSerialNumbers.length; i++) {
            this.dataObject.selectedSerials.push(selectedSerialNumbers[i]);
        }

        this.setRetestReinspect(this.dataObject.selectedSerials);
        hideModal("#serialCompletionModal");
    }

    clickSubmitSN(allowOpenNc: boolean = false): Promise<any> {
        return new Promise((resolve, reject) => {
            // check if any are retest, make sure all same
            this.asnList = [];
            this.unList = [];
            for (let sn of (this.domain.assignedSerialNumbers || [])) {
                let idx = this.gSerialUnassigned.findIndex( item => {
                    return item == sn;
                });
                if (idx > -1) {
                    this.unList.push(sn);
                } else {
                    this.asnList.push(sn);
                }
            }
            if (this.asnList.length) {
                this.isRetest.set(true);
            } else {
                this.isRetest.set(false);
            }
            this.dataObject.serialNumberList = this.domain.assignedSerialNumbers;
            // check nc
            this.openNcSnList = [];
            let params = {
                "workOrder":     this.dataObject.gWorkOrders.workOrder,
                "businessUnit":  this.dataObject.gWorkOrders.businessUnit,
                "serialNumbers": this.dataObject.serialNumberList,
            };
            this.sfeTestInspectCreateService.getOpenNcSnList(params).subscribe(result => {
                this.openNcSnList = result.openNcList;
                if (!this.openNcSnList || this.openNcSnList.length == 0) {
                    //if no openSn, just complete
                    if (!objectIsEmpty(this.dataObject.serialNumberList)) {
                        this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                        resolve('checkforNotCompeteSnOperations called');
                    } else {
                        resolve('no serial numbers to process');
                    }
                } else {
                    //if warn is true and allowOpen is true, display warning modal to decide if they proceed.
                    if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "T" && this.domain.currentOperationInfo.operation.allowProWOpennc == "T" && !allowOpenNc) {
                        this.warningMessage.set(this.lang().WARN_MSG_WHEN_OPEN_NC.replace("%1%", this.openNcSnList.toString()));
                        this.showYesNoWarningMessageForTestInspCret(this.warningMessage(),
                            () => {
                                // Yes clicked - resolve the original promise by recursively calling clickSubmitSN
                                this.clickSubmitSN(true).then(resolve).catch(reject);
                            },
                            () => {
                                // No clicked - reject the promise
                                reject('User cancelled operation');
                            }
                        );
                    }   // eslint-disable-line
                    //if warn is true allowOpen is false, show "not allowed" modal
                    else if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "T" && this.domain.currentOperationInfo.operation.allowProWOpennc == "F") {
                        this.warningMessage.set(this.lang().PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", (this.openNcSnList || []).toString()));
                        this.showOkWarningMessageForTestInspCret(this.warningMessage());
                        reject('Operation not allowed with open NC');
                    }  // eslint-disable-line
                    //if allowOpen is still false show "not allowed" modal
                    else if (this.domain.currentOperationInfo.operation.warnOfOpenNc == "F" && this.domain.currentOperationInfo.operation.allowProWOpennc == "F") {
                        this.warningMessage.set(this.lang().PREVENT_PROCESS_OPEN_NC_SN.replace("%1%", (this.openNcSnList || []).toString()));
                        this.showOkWarningMessageForTestInspCret(this.warningMessage());
                        reject('Operation not allowed with open NC');
                    }  // eslint-disable-line
                    //if warn is false, and allow is true, just do it.
                    else if ((this.domain.currentOperationInfo.operation.warnOfOpenNc == "F" && this.domain.currentOperationInfo.operation.allowProWOpennc == "T") || allowOpenNc) {
                        if (!objectIsEmpty(this.dataObject.serialNumberList)) {
                            this.checkforNotCompeteSnOperations(this.dataObject.serialNumberList);
                            resolve('checkforNotCompeteSnOperations called');
                        } else {
                            resolve('no serial numbers to process');
                        }
                    }
                }
                this.skipRetestValidation.set(false);
                this.queryParamsChanged();
            });
        });
    }
    
    checkforNotCompeteSnOperations(serialNumberList: string[]): void {
        if ("T" == this.domain.currentOperationInfo.operation.preventIfPriorIncomplete) {
            let openParams: WorkOrderSnOperationsListRequestDTO = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "auditTrailRevision": this.domain.selectedWorkOrderData.auditTrailRevision,
                "businessUnit": this.userData.businessUnit,
                "serialNumList": this.domain.assignedSerialNumbers,
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            };

            this.sfeTestInspectCreateService.getNotCompleteSnOperations(openParams).subscribe(result => {
                this.warningMessage.set("");
                this.additionalDataMessage = "";
                if (result.snOperationList.length > 0) {
                    let snOpList: WorkOrderSnOperationsDTO[] = this.sortSerialNum(result.snOperationList);
                    for (let i = 0; i < snOpList.length; i++) {//go through the list
                        let serialNum: string = snOpList[i].serialNum;
                        let serialNumOpList: SnOperationsDTO[] = snOpList[i].operationList.length > 0 ? snOpList[i].operationList : null;
                        let message: string = "";
                        if (serialNumOpList) {
                            message += this.lang().SERIAL_NUMBER + " " + serialNum + ":\n";
                            for (let j = 0; j < serialNumOpList.length; j++) {
                                let opMessage: string = this.lang().OPERATION + ": " + serialNumOpList[j].operationCode
                                    + this.lang().STEP_ORDER + ": " + serialNumOpList[j].stepOrder
                                    + this.lang().SUB_STEP + ": " + serialNumOpList[j].stepOrderSub;
                                if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection
                                    && serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.lang().NEEDS_MFG_AND_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlInsp && !serialNumOpList[j].opControlInspection) {
                                    opMessage += " " + this.lang().NEEDS_INSPECTION_SIGNOFF;
                                } else if (serialNumOpList[j].isNeedsOpControlMfg && !serialNumOpList[j].opControlManufacturing) {
                                    opMessage += " " + this.lang().NEEDS_MANUFACTURE_SIGNOFF;
                                } else {
                                    opMessage += " " + this.lang().NEEDS_TO_BE_COMPLETED;
                                }
                                opMessage += "\n";
                                message += opMessage;
                            }
                            this.additionalDataMessage += message;
                        }
                    }
                    if (this.additionalDataMessage != "") {
                        this.warningMessage.update(v => v + this.lang().SN_OPERATIONS_NOT_COMPLETED);
                        this.showOkWarningMessageForTestInspCret(this.warningMessage());
                    }
                    this.selectedSerialNumberListUpdate(serialNumberList);
                } else {
                    this.selectedSerialNumberListUpdate(serialNumberList);
                }
            });
        } else {
            this.selectedSerialNumberListUpdate(serialNumberList);
        }
    }

    sortSerialNum(snOpList: WorkOrderSnOperationsDTO[]): WorkOrderSnOperationsDTO[] {
        snOpList.sort( (a, b) => {
            if (a.serialNum < b.serialNum) {
                return -1;
            }
            if (a.serialNum > b.serialNum) {
                return 1;
            }
        });
        return snOpList;
    }
    // end serial number screen events

    // start BOM events
    partNumberExit(): void {
        if (this.componentDetails.partNumber && this.componentDetails.partNumber.length > 0 && this.componentDetails.partNumber !== this.lastPartNumber) {
            this.validatePartNumber();
        }
        this.setComponentRefDesFromBOM();
    }

    refDesGrid() {
        return this.tiBOMGrid()?.getGridInstance();
    }

    componentRefDesModalSubmit(): void {
        let keys = this.refDesGrid().getSelectedRowKeys();
        if (keys[0]) {
            let selectedRow = this.refDesGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.refDesignator = this.refDesGrid().cellValue(selectedRow, 'llRefDesignator');
        }
        hideModal("#tiBomRefDes");
    }

    gridRefDesModalSubmit(): void {
        hideModal("#tiBomRefDes");
        let keys = this.refDesGrid().getSelectedRowKeys(); // selected keys from modal grid
        if (keys[0]) {
            this.setGridRefDesignator(keys[0].llRefDesignator);
        }
    }

    setGridRefDesignator(refDes: any): void {
        let gridKeys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys(); // selected keys from primary grid
        if (refDes && gridKeys[0]) {
            gridKeys[0].refDesignator = refDes;
        }
    }

    validatePartNumber(e?: CellPreparedEvent<any, any>): void {
        if ((this.dataObject.snSetup.componentValidate === 'L' || this.dataObject.snSetup.componentValidate === 'V' || this.dataObject.snSetup.componentValidate === 'N') && (this.componentDetails.partNumber || this.selectedRowPartNumber)) {
            let qryParams: ValidatePNReqestDTO = {
                "partNumber": this.componentDetails.partNumber ? this.componentDetails.partNumber : this.selectedRowPartNumber
            };
            this.lastPartNumber = qryParams.partNumber;
            this.sfeTestInspectCreateService.checkPartNumber(qryParams).subscribe(data => {
                if (data.message) {
                    this.validationWarningMessage = this.getVariMessage(data.message);
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('partNumber'); 
                    });
                } else if (!data.isValid && (this.dataObject.snSetup.componentValidate == 'V' || this.dataObject.snSetup.componentValidate == 'N')) {
                    this.validationWarningMessage = this.lang().ENTER_VALID_PART_NUMBER;
                    this.componentDetails.partNumber = "";
                    if (this.selectedRowPartNumber) {
                        e.data.partNumber = "";
                        e.component.cancelEditData();
                    }
                    this.partNumberField = false;
                    this.showOkWarningMessageForTestInspCret(this.validationWarningMessage, () => {
                        this.warningResponse();
                        this.doFocus('partNumber'); 
                    });
                } else if (!data.isValid && this.dataObject.snSetup.componentValidate == 'L') {
                    this.gridInstanceTemp = e;
                    this.validationWarningMessage = this.lang().YES_NO_PART_NUMBER;
                    this.showYesNoWarningMessageForTestInspCret(this.validationWarningMessage, this.modalResponseYes.bind(this), () =>this.warningResponse(this.gridInstanceTemp) );
                    this.partNumberField = true;
                }
            });
        }
    }

    warningResponse(gridInstance?: any): void {
        if (this.partNumberField) {
            this.componentDetails.partNumber = "";
            if (this.dataObject.snSetup.componentValidate == 'L') {
                if (this.selectedRowPartNumber) {
                    gridInstance.data.partNumber = "";
                    gridInstance.component.cancelEditData();
                    this.gridInstanceTemp = "";
                } else {
                    $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => { //! TODO not using validationWarningMessYesNo modal.. 
                        this.doFocus('partNumber'); //! just use doFocus? as this method is call every time in then.
                    });
                }
            } else {
                $('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    this.doFocus('partNumber');
                });
            }
            this.skipPartValidation = false;
        }
        if (this.supplierNumberField) {
            if (this.dataObject.snSetup.supplierValidate === 'L') {
                $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    this.doFocus('supplier');
                });
            } else {
                $('#validationWarningMess').on('hidden.bs.modal', (e) => {
                    this.doFocus('supplier');
                });
            }
            this.skipSupplierValidation = false;
        }
    }

    modalResponseYes(): void {
        if (this.partNumberField) {
            if (this.componentDetails.partNumber) {
                $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                    $('#partNumber').blur();
                });
            }
            this.skipPartValidation = true;
        }
        if (this.supplierNumberField) {
            $('#validationWarningMessYesNo').on('hidden.bs.modal', (e) => {
                $('#supplier').blur();
            });
            this.skipSupplierValidation = true;
        }
    }

    setComponentRefDesFromBOM(): void {
        if ((this.componentDetails.partNumber)
            && (!this.componentDetails.refDesignator)
            && (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams: ComponentRefDesFromBOMRequestDTO = {
                "partNumber":   this.dataObject.partNumber,
                "component":    this.componentDetails.partNumber ? this.componentDetails.partNumber.toUpperCase() : "",
                "businessUnit": this.angularDataService.getUser().getUserData().businessUnit
            };
            this.fromGridRefDes = 'false';
            this.sfeTestInspectCreateService.getComponentRefDesFromBOM(qryParams).subscribe(data => {
                if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                    if (data.snRefDesignators.length == 1) {
                        this.componentDetails.refDesignator = data.snRefDesignators[0].llRefDesignator;
                    } else {
                        this.initializeRefDesModal(this.componentDetails.partNumber);
                        this.BOMRefDesList.set(data.snRefDesignators);
                        this.refDesGrid().option('dataSource', this.BOMRefDesList());  
                        showModal("#tiBomRefDes");
                    }
                }
            });
        }
    }

    initializeRefDesModal(partNumber: string): void {
        this.BOMRefDesList.set([]);
        this.tiRefDesRowSelected.set(false);
        this.BOMPartNumber = partNumber;
    }

    clickCancelBOMRef(): void {
        hideModal("#tiBomRefDes");
    }

    refDesignatorExit(): void {
        this.setComponentPartFromBOM();
    }
    partRevGrid() {
        return this.tiBOMPartRevGrid()?.getGridInstance()
    }

    componentPartRevModalSubmit(): void {
        let keys = this.partRevGrid().getSelectedRowKeys();
        if (keys[0]) {
            let selectedRow = this.partRevGrid().getRowIndexByKey(keys[0]);
            this.componentDetails.partNumber = this.partRevGrid().cellValue(selectedRow, 'partNumber');
        }
        hideModal("#tiBomPartRevision");
    }

    gridPartRevModalSubmit(): void {
        let keys = this.partRevGrid().getSelectedRowKeys();
        let gridKeys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
        hideModal("#tiBomPartRevision");
        if (keys[0] && gridKeys[0]) {
            gridKeys[0].partNumber = keys[0].partNumber;
        }
    }

    setComponentPartFromBOM(): void {
        if ((this.componentDetails.refDesignator) &&
            (!this.componentDetails.partNumber) &&
            (this.dataObject.snSetup.useRefdesigCompFromBom === 'T')) {
            let qryParams: ComponentPartFromBOMRequestDTO = {
                "serialnum":     this.dataObject.selectedSerials && this.dataObject.selectedSerials.length === 0 ? '' : this.dataObject.selectedSerials[0],
                "partNumber":    this.dataObject.partNumber,
                "partRev":       '',
                "businessUnit":  this.angularDataService.getUser().getUserData().businessUnit,
                "refDesignator": this.componentDetails.refDesignator.toUpperCase()
            };
            this.sfeTestInspectCreateService.getComponentPartFromBOM(qryParams).subscribe(data => {
                if (data && data.componentParts && data.componentParts.length !== 0) {
                    if (data.componentParts.length === 1) {
                        this.componentDetails.partNumber = data.componentParts[0].partNumber;
                    } else {
                        this.initializePartRevision();
                        this.fromGridPartRev = 'false';
                        this.BOMPartRevList.set(data.componentParts);
                        this.tiBOMPartRevGrid()?.getGridInstance().option('dataSource', this.BOMPartRevList());
                        showModal("#tiBomPartRevision");
                    }
                }
            });
        }
    }
    initializePartRevision(): void {
        this.BOMPartRevList.set([]);
        this.tiPartRevSelected.set(false);
    }
    setGridRefDesFromBOM(e): void {
        let qryParams: ComponentRefDesFromBOMRequestDTO = {
            "partNumber":   this.dataObject.partNumber,
            "component":    e.row.data.partNumber ? e.row.data.partNumber.toUpperCase() : "",
            "businessUnit": this.angularDataService.getUser().getUserData().businessUnit
        };
        this.fromGridRefDes = 'true';
        this.sfeTestInspectCreateService.getComponentRefDesFromBOM(qryParams).subscribe(data => {
            if (data.snRefDesignators && data.snRefDesignators.length !== 0) {
                if (data.snRefDesignators.length == 1) {
                    this.setGridRefDesignator(qryParams.component);
                } else {
                    this.initializeRefDesModal(qryParams.component);
                    this.BOMRefDesList.set(data.snRefDesignators);
                    this.refDesGrid().option('dataSource', this.BOMRefDesList());
                    showModal("#tiBomRefDes");
                }
            }
        });
    }

    clickCancelBOMRevision(): void {
        hideModal("#tiBomPartRevision");
    }

    setGridPartFromBOM(e): void {
        if (e.row.data.refDesignator) {
            let qryParams: ComponentPartFromBOMRequestDTO = {
                "serialnum":     this.dataObjectselectedSerials && this.dataObject.selectedSerials.length === 0 ? '' : this.dataObject.selectedSerials[0],
                "partNumber":    this.dataObject.partNumber,
                "partRev":       '',
                "businessUnit":  this.angularDataService.getUser().getUserData().businessUnit,
                "refDesignator": e.row.data.refDesignator ? e.row.data.refDesignator.toUpperCase() : ""
            };
            this.sfeTestInspectCreateService.getComponentPartFromBOM(qryParams).subscribe(data => {
                if (data && data.componentParts && data.componentParts.length != 0) {
                    if (data.componentParts.length == 1) {
                        let keys = this.multiDefectDataGrid()?.getGridInstance().getSelectedRowKeys();
                        if (keys[0]) {
                            keys[0].partNumber = data.componentParts[0].partNumber;
                        }
                    } else {
                        this.fromGridPartRev = 'true';
                        this.initializePartRevision();
                        this.BOMPartRevList.set(data.componentParts);
                        this.tiBOMPartRevGrid()?.getGridInstance().option('dataSource', this.BOMPartRevList()); 
                        showModal("#tiBomPartRevision");
                    }
                }
            });
        }
    }
    // end of BOM

    //******************************************************************************

    // Record Tools events/functions

    toolGrid() {
        return this.tiBOMGrid()?.getGridInstance(); 
    }

    addTool(): void { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry(): void {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData(), this.dataObject.snSetup.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            this.doFocus('txtToolNumber');
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage.set(this.getVariMessage(validation.message).replace('%1%', this.lang().TOOL_NUMBER + " " + this.toolNumEntry.toolNum));
                if (validation.askToContinue) {
                    this.showYesNoWarningMessageForTestInspCret(this.warningMessage(), () => this.saveToolNumEntered(this.toolNumEntry));
                } else {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage());
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry);
            }
        });
    }

    saveToolNumEntered(toolNumEntry: any) {
        //add tool to grid.
        let newTool: SFEToolUsageDTO = {
            "moduleSn":        this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
            "module":          "SFE",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        null,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.domain.selectedWorkOrderData.partNumber,
            "workOrder":       this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
            "operation":       this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
            "stepOrder":       this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
            "stepOrderSub":    this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
            "gtMasterUsagePk": 0
        };
        const assetIndex = this.shopToolsDeleted.findIndex((assetItem) => assetItem.toolNum === newTool.toolNum);
        if (assetIndex == -1) {
            this.shopToolsAdded.push(newTool);
        }
        this.shopToolsGridData.update(arr => [...arr, newTool]);
        this.toolNumEntry.toolBeingValidated = false;
        this.doFocus('txtToolNumber');
        this.toolNumEntry.toolNum = "";     //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    deleteTool(): void {
        let dataGrid = this.shopToolsDataGrid()?.getGridInstance();
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum);
        }
    }

    deleteToolData(toolNum: string) {
        let index: number = -1;
        for (let i = 0; (i < this.shopToolsGridData.length) && (index == -1); i++) {
            if (this.shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            const deletedAsset: SFEToolUsageDTO[] = [this.shopToolsGridData()[index]]; //Get tool to delete
            this.shopToolsGridData.update(arr => { const newArr = [...arr]; newArr.splice(index, 1); return newArr; }); //Delete tool from tool storage array.
            const assetIndex = this.shopToolsAdded.findIndex((assetItem) => assetItem.toolNum === deletedAsset[0].toolNum);
            if (assetIndex !== -1) {
                this.shopToolsAdded.splice(assetIndex, 1);
            } else {
                this.shopToolsDeleted.push(deletedAsset[0]);
            }
        }
    }

    deleteToolList(): void {
        const deleteAssets: SFEToolUsageDTO[] = this.shopToolsDeleted.filter((deleteAsset) =>
            !this.shopToolsGridData().some((asset) => asset.toolNum === deleteAsset.toolNum)    
        );
        const params: SnToolUsageListDTO = {
            "snToolUsageList": deleteAssets
        };
        this.shopFloorExecutionService.snDeleteToolList(params).subscribe((data) => {
            if (data.message) {
                this.warningMessage.set(data.message);
                showModal("#warningMess");
            }
        });
    }

    stripMetaTitleTag(textHTML: string) {
        let htmlText: string = textHTML;
        let wrapped = $("<div>" + htmlText + "</div>");
        wrapped.find("meta").remove();
        wrapped.find("title").remove();
        return wrapped.html();
    }
    // END Record Tool functions
    //************************************************************************************

    loginIdFieldChange(): void {
        if (this.dataObject.loginId == "") {
            this.dataObject.password = "";
        }
        if (this.dataObject.loginId != this.userData.loginId) {
            this.readOnlyPasswordField.set(false);
        } else {
            this.readOnlyPasswordField.set(true);
        }
    }

    validateLoginPwd(): void {
        if (this.dataObject.loginId && this.dataObject.password) {
            let params: SupervisorAuthenticateRequestDTO = {
                "loginId":  this.dataObject.loginId,
                "password": this.dataObject.password
            };
            this.shopFloorExecutionService.supervisorAuthenticate(params).subscribe(data => {
                this.warningMessage.set(null);
                if (data.message == "INVALID_LOGIN_PASS") {
                    this.warningMessage.set(this.lang().INVALID_LOGIN_PASS);
                } else if (data.message == "CONTACT_SYSTEM_ADMIN") {
                    this.warningMessage.set(this.lang().CONTACT_SYSTEM_ADMIN);
                } else if (data.message) {
                    this.warningMessage.set(data.message);
                } else {
                    this.readOnlyPasswordField.set(true);
                }
                if(this.warningMessage()) {
                    this.showOkWarningMessageForTestInspCret(this.warningMessage());
                }
            });
        } else {
            if (!this.readOnlyPasswordField()) {
                this.warningMessage.set(this.lang().INVALID_LOGIN_PASS);
                this.showOkWarningMessageForTestInspCret(this.warningMessage());
            }
        }
    }

    shopData(): void {
        if (this.domain.selectedWorkOrderData?.workOrder && this.isQueryParamsChanged) {
            let params: SFEToolUsageRequestDTO = {
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "partNumber":    this.domain.selectedWorkOrderData.partNumber,
                "workOrder":     this.domain.selectedWorkOrderData.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.shopFloorExecutionService.getShopRecordToolsData(params)
                .subscribe(data => {
                    if (data.message) {
                        this.warningMessage.set(data.message);
                        this.showWarningMessageOk(this.warningMessage());
                    } else {
                        showModal("#shopDataModal");
                        if (data.sfeToolUsage) {
                            this.shopToolsGridData.set(data.sfeToolUsage);
                            this.isQueryParamsChanged = false;
                            // this.domain.setSnSetup(data.snSetup); //! TODO no snSetup
                        } else {
                            this.shopToolsGridData.set([]);
                        }
                        this.shopToolsAdded = [];
                        this.shopToolsDeleted = [];
                        this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    }
                });
        } else {
            showModal("#shopDataModal");
        }
    }

    openDateCodeEntry(): void {
        this.currentDateCodeEntry = lodash.cloneDeep(this.dateCodeEntry);
    }

    saveDateCodeEntry(): void {
        if (this.currentDateCodeEntry.partNumber) {
            this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', this.currentDateCodeEntry.partNumber);
        }
        this.dateCodeEntry = lodash.cloneDeep(this.currentDateCodeEntry);
    }
    resetDateCodeEntry(): void {
        this.currentDateCodeEntry = lodash.cloneDeep(this.dateCodeEntry);
    }
    setForceCompDetailParam(data: SfeTestInspCreateSetup) {
        if (this.dataObject.selectedDefectCode != "0") {
            for (var i = 0; i < data.defectCodeList.length; i++) {
                if (data.defectCodeList[i].defectCode == this.dataObject.selectedDefectCode) {
                    this.forceCompDetail = data.defectCodeList[i].forceCompDetails;
                }
            }
        } else {
            this.forceCompDetail = "F";
        }
    }

    printLabel() {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), MESSAGE_DIALOG_BOX.OK).then(() => { 
            this.tipDownloadFileComponent()?.downloadFileFromServer({method: "POST", 
                name: 'sn/downloadCSV', 
                fields: { 'data': JSON.stringify(this.prepParamsForReport()) }});

        });
    }

    prepParamsForReport(): TestInspectionCSVGenerateRequestDTO {
        let params: TestInspectionCSVGenerateRequestDTO = {};

        params.operator = this.dataObject.loginId ? this.dataObject.loginId : "";
        params.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode ? this.domain.currentOperationInfo.woOperationStepRecord.operationCode : "";
        params.serialNumber = this.dataObject.serialNumberList[0] ? this.dataObject.serialNumberList[0] : "";
        params.partNumber = this.domain.selectedWorkOrderData.partNumber ? this.domain.selectedWorkOrderData.partNumber : "";
        params.defectCode = this.dataObject.selectedDefectCode ? this.dataObject.selectedDefectCode.defectCode : "";
        params.defectDesc = this.dataObject.selectedDefectCode ? this.dataObject.selectedDefectCode.defLongDesc : "";
        params.retest = this.isRetest ? "T" : "F";
        params.comments = this.dataObject.resultRemarks ? this.dataObject.resultRemarks : "";

        return params;
    }

    validateInspQty(): void {
        if (this.priorStepOrdersIncomplete()) {
            this.dataObject.inspQty = null;
            this.inspectionViewOnly.set(true);
            return;
        }
        if (this.dataObject.inspQty > this.workOrderQty) {
            this.warningMessage.set(this.lang().INSP_QTY_GREATER_THAN_WO_QTY);
            this.showOkWarningMessageForTestInspCret(this.warningMessage());
            this.dataObject.inspQty = this.workOrderQty;
        }
    }

    updatePartNumber(partNumber): void {
        this.componentDetails.partNumber = partNumber;
    }

    updateSerialNumber(serialNumber): void {
        this.componentDetails.serialNumber = serialNumber;
    }

    onBlurStartingSerial() {
        let selectedStartingSerialNum = this.dataObject.serialNumberList[0]
        let isSerialNumValid = this.gSerialAssignList.findIndex(item => item.serialnum === selectedStartingSerialNum);
        if (isNullOrEmpty(selectedStartingSerialNum)) {
            return;
        }
        if (isSerialNumValid != -1) {
            let elementIndex = this.domain.serialNumbers.indexOf(selectedStartingSerialNum);
            if (elementIndex > -1) {
                this.domain.assignedSerialNumbers = [];
                this.domain.assignedSerialNumbers.push(this.domain.serialNumbers[elementIndex]);
                this.domain.serialNumbers.splice(elementIndex, 1);
                this.populateOkButtonState();
            }
            this.dataObject.inspQty = this.domain.assignedSerialNumbers.length;
            this.populateOkButtonState();
            this.clickSubmitSNBeforeValidation();
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_VALID_SERIAL_NUMBER'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    populateOkButtonState() {
        if (this.domain.assignedSerialNumbers.length == 0) {
            this.disOkButton.set(true);
        } else {
            this.disOkButton.set(false);
        }
    }

    clickSubmitSNBeforeValidation(): Promise<any> {
        return this.checkSerialsForNcHoldStatusWorkflow().then(() => {
            return this.clickSubmitSN();
        }).catch(err => {
            return Promise.reject(err);
        });
    }

    checkSerialsForNcHoldStatusWorkflow() {
            if (!this.domain.assignedSerialNumbers || this.domain.assignedSerialNumbers.length == 0) {
                return Promise.resolve([]);
            }
            let params: NcWorkflowHoldStatusRequestDTO = {
                "workOrder":     this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "operationCode": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder":     this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub":  this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "serialList":    this.domain.assignedSerialNumbers,
                "moduleType":    "TI",
                "businessUnit":  this.userData.businessUnit
            };
            return this.ncWorkFlowStatus.loadComponent().then(element => {
                return element.openNcWorkflowHoldStatusPrompt(params);
            })
    }

    getValidationOjbect() {
        return {
            "inspPartRev": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comPartNumber": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSupplier": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSiteCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comRefDes": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "defCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "reqTool": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "resultRemarks": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            }
        };
    }

    getMiscObjects() {
        // for the single Defect
        return {
            "componentDetails": {
                "partNumber":          null,
                "serialNumber":        null,
                "refDesignator":       null,
                "dateCode":            null,
                "heatCode":            null,
                "lotCode":             null,
                "traceCode":           null,
                "supplier":            null,
                "siteCode":            null,
                "operatorResponsible": null
            },
            // for multiple defect table
            "componentItem": {
                "defectCode":        0,
                "defectQty":         null,
                "refDesignator":     null,
                "partNumber":        null,
                "ncRequired":        null,
                "failChainRequired": null,
                "serialNumber":      null,
                "lotCode":           null,
                "heatCode":          null,
                "dateCode":          null
            },
            "toolNumEntry": {
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            }
        };
    }

    gettiBOMRefDesGridConfiguration() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Reference Designator',
                "dataField":    'llRefDesignator'
            } ];
        gridConfig.onSelectionChanged = (e) => {
            this.tiRefDesRowSelected.set(lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0]));
        };
        return gridConfig;
    }
    gettiBOMPartRevGridConfiguration() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = [
            {
                "alignment":    'center',
                "caption":      'Part Rev',
                "allowEditing": false,
                "dataField":    'partRev'
            }, {
                "alignment":    'center',
                "caption":      'Part Number',
                "allowEditing": false,
                "dataField":    'partNumber'
            } ];
        gridConfig.onSelectionChanged = (e) => {
            this.tiRefDesRowSelected.set(lodash.isObject(e) && lodash.isObject(e.selectedRowsData[0]));
        };
        return gridConfig;
    }

    createNCDefectRecord(params) {
        return {
            "critCode":        null,
            "critSN":          null,
            "critType":        null,
            "defectCode":      params.defectCode,
            "failQty":         params.defectQty,
            "instructions":    params.snSpecialInstructionText,
            "defectLocation":  "",
            "remarks":         params.resultRemarks,
            "measurementText": "",
            "loginId":         params.loginId,
            "modLinkFrom":     "SN",
            "modLinkSn":       0,
            "serials":         params.serials,
            "componentPart":   params.partNumber,
            "componentSerial": params.serialNumber,
            "refDesignator":   params.refDesignator,
            "supplier":        params.supplier,
            "siteCode":        params.siteCode
        };
    }

    showOkWarningMessageForTestInspCret(message: string, onOkClick?: Function) {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK).then( () => {
            if(onOkClick) {
                onOkClick();
            }
            if (this.isToolsValidationFail) {
                showModal("#shopDataModal");
                this.isToolsValidationFail = false;
            }
        })
    }

    showYesNoWarningMessageForTestInspCret(message: string, onYesClick: Function, onNoClick?: Function) {
        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.YESNO).then( res => {
            if(res == MESSAGE_DIALOG_BOX.YES) {
                if(onYesClick) {
                    onYesClick();
                }
            } else {
                if(onNoClick) {
                    onNoClick();
                }
                if (this.isToolsValidationFail) {
                    showModal("#shopDataModal");
                    this.isToolsValidationFail = false;
                }
            }
        })
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) { 
        let doLogout = true;
        if (eventType == "stateChange") {
            super.cleanup();
            if (!this.hasCanceledAttachmentBars()) {
                let goingToState = transitionInfo.goingToState;
                let goingToStateParams = transitionInfo.goingToStateParams;
                doLogout = false;
                const attachmentBars = [this.standardRemarkAttachmentComponent(), this.resultAttachmentComponent()].filter(c => c != null) as TipAttachmentBarComponent[];
                TipAttachmentBarComponent.cancelAttachmentBars(attachmentBars).then(() => {
                    this.hasCanceledAttachmentBars.set(true);
                    this.navigate([goingToState], goingToStateParams);
                });
            } else {
                setTimeout(() => {
                    this.hasCanceledAttachmentBars.set(false);
                }, 0);
            }
            
        }
        if (eventType === "messageHandler") {
            super.cleanup();
        }
        if (eventType === "unloadHandler") {
            if (this.instructionAttachSettings.viewingDoc || this.resultAttachSettings.viewingDoc || this.standardRemarkAttachSettings.viewingDoc) {
                this.instructionAttachSettings.viewingDoc = false;
                this.resultAttachSettings.viewingDoc = false;
                this.standardRemarkAttachSettings.viewingDoc = false;
                doLogout = false;
            } else {
                super.cleanup("unloadHandler");
            }
        }
        if (eventType == "stateChange") {
            this.domain.clearData();
        }
        return doLogout;
    }

    defectToCase(item: any) {
        if (item.refDesignator) {
            item.refDesignator = item.refDesignator.toUpperCase();
        }
        if (item.partNumber) {
            item.partNumber = item.partNumber.toUpperCase();
        }
        if (item.serialNumber) {
            item.serialNumber = item.serialNumber.toUpperCase();
        }
        if (item.lotCode) {
            item.lotCode = item.lotCode.toUpperCase();
        }
        if (item.heatCode) {
            item.heatCode = item.heatCode.toUpperCase();
        }
        if (item.dateCode) {
            item.dateCode = item.dateCode.toUpperCase();
        }
        if (item.supplier) {
            item.supplier = item.supplier.toUpperCase();
        }
        if (item.traceCode) {
            item.traceCode = item.traceCode.toUpperCase();
        }
        if (item.siteCode) {
            item.siteCode = item.siteCode.toUpperCase();
        }
        if (item.operatorResponsible) {
            item.operatorResponsible = item.operatorResponsible.toLowerCase();
        }
    }

    updateDmWhereUsedList(): void {
        const resultAttachment = this.resultAttachmentComponent();
        if (resultAttachment) {
            const resultSettings = resultAttachment.settings();
            this.resultAttachSettings = {
                ...resultSettings,
                prevAttachGrp: resultSettings.attachmentGrp,
                attachmentGrp: this.resultAttachSettings.attachmentGrp,
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.dataObject.partNumber,
                    null, "Test & Insp Result Comments", null)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.resultAttachSettings],
                resultAttachment.attachmentService,
                resultAttachment.lang()
            );
        }
    }

    isSerialNumberScrapped(options) {
        return this.domain.scrapStatusBySerial.get(options) == true;
    }

    queryParamsChanged(): void {
        this.isQueryParamsChanged = true;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    isTraceableAndSerialNumberAssigned(): boolean {
        return !this.dataObject.isTraceBySerialNumber || (this.dataObject.isTraceBySerialNumber && this.dataObject.selectedSerials && this.dataObject.selectedSerials.length > 0);
    }

    clickCancelSerialCompletionModal(): void {
        this.domain.serialNumbers = lodash.cloneDeep(this.domain.originalSerialNumbers);
        this.domain.assignedSerialNumbers = lodash.cloneDeep(this.domain.originalAssignedSerialNumbers);
    }
}
