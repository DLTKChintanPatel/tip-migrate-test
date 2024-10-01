// LINT_TAG DC4A1C92386755AA0F99340C626359EFB4CC26F9B9276AE65040335A375A0363
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import { ReceivingInspectionCommonController } from '../receivingInspectionCommonController';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { ReceivingInspectionService } from '../receivingInspection.service';
import { ReceivingInspectionDomain } from '../receivingInspection.domain';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { RiFirstArticle } from 'src/sm_client/app/common/dataservice/domain/riFirstArticle.model';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import { SpcSetupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSetupDTO.model';
import { Component, ElementRef, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AssociatedInventoryRecordDTO } from 'src/sm_client/app/common/dataservice/dto/associatedInventoryRecordDTO.model';
import { RiResultSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riResultSaveRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { MemoTextFindFormComponent } from '../../common/findFormAngular/memoTextFindForm/memoTextFindForm.component';
import { TipZoomMemoFormComponent, ZoomElementDataType } from '../../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { LinkedNcCreationParams, TipLinkedNcCreationPromptComponent } from '../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { SpcPastResultsDetailsStandaloneComponent, StandaloneSpcPastResultDetailParams } from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.component';
import { RiNcHistory } from '../receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { map } from 'rxjs/operators';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { RICriteriaRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model';
import { GetTotalNcQtyForLinkedNCRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model';
import { CombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/combineAttachmentRequestDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { AllCombineAttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model';

// For handling the common functionality
@Component({
    selector: 'ri-result-controller',
    template: ''
})
export class RIResultController extends ReceivingInspectionCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    isInspectionComplete: boolean;
    resultAcceptedWarnings: string[];
    failedCriteriaListGridContainer: string;
    failedCriteriaGenericName: string;
    failedCriteriaListGridConfig: TipGridConfig<any>;
    failedCriteriaListGridData: any[];
    riCritRequiredToolsList: any[];
    riCriteriaRecordList: any[];
    riToolUsageList: any[];
    quantities: any;
    previousQuantity: any;
    inventoryGridContainer: string;
    faiPartTypes: BasicDropdownElement[];
    faiFaiTypes: BasicDropdownElement[];
    inspectorRemarksTextEdit: Function;
    // Should be assigned in the child (Needs test)
    clearQuantities: Function;
    updateGrid: Function;
    loadGridData: Function;
    defaultUiFields: Function;
    getUILayoutView: Function;
    initUISortingOptions: Function;
    setRIResultScreenViewOnly: Function; //setScreenViewOnly
    getAllAttachmentBarSettings: Function;
    initializeFaiCompleteGrid: Function;
    @ViewChild("failedInventory") failedInventory: ElementRef;
    @ViewChild("faiCompletionModal") faiCompletionModal: ElementRef;
    scopeMemoTextEditor: DxHtmlEditorComponent;
    inventoryGridConfig: TipGridConfig<AssociatedInventoryRecordDTO>;
    inventoryGridData: AssociatedInventoryRecordDTO[];
    @ViewChild('failedCriteriaModal') failedCriteriaModal: ElementRef;
    selectedFailedCriteria: any;
    getSelectedMrbSerials: Function;
    @ViewChild("adjustQtysModal") adjustQtysModal: ElementRef;
    editAccessBasedOnModuleSetup: boolean;
    fieldReadOnly: boolean;
    inspectedQuantityView: TipQaUiElement[] = [];
    quantityView: TipQaUiElement[] = [];
    RIDrawerView: TipQaUiElement[] = [];
    criticalView: TipQaUiElement[] = [];
    inspectorsRemarksSettings: TipAttachmentSettings;
    faiScopeSettings: TipAttachmentSettings;
    riFirstArticle: RiFirstArticle = {};
    riFaTrans: RiFirstArticleTransact[];
    spcSetup: SpcSetupDTO;
    siteCodeList: string[];
    scopeMemoText: string;
    actualScopeMemoText: string;
    faiSave: boolean;
    failedCriteriaListGridHelper: GridHelper;
    @ViewChild('failedCriteriaListGrid') failedCriteriaListGrid: GridComponent;
    failedCriteriaQtyInsp: number;
    failedCriteriaQtyMrb: number;
    memoTextModuleType: string;
    prevInspectorsAttachGrp: number;
    inspectorRemarkElement: ZoomElementDataType;
    zoomElement: ZoomElementDataType;
    acceptingRiTransactPkList: number[];
    changedNonTraceableOpenQuantity: number;
    linkedNCExist: boolean;
    
    zoomMemo = new LazyLoadedChildHelper<TipZoomMemoFormComponent>();
    riNcHistory = new LazyLoadedChildHelper<RiNcHistory>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    riNcHistoryModal = new LazyLoadedChildHelper<RiNcHistory>();
    memoTextFindForm = new LazyLoadedChildHelper<MemoTextFindFormComponent>();
    @ViewChild("inspectorsRemarksAttachment") inspectorsRemarksAttachment: TipAttachmentBarComponent;
    @ViewChild("faiScopeAttachment") faiScopeAttachment: TipAttachmentBarComponent;
    

    constructor(public receivingInspectionService: ReceivingInspectionService, 
        public domain: ReceivingInspectionDomain, public riParametersDomain: RiParametersDomain,
        notificationService: NotificationService, public tipSharedService: TipSharedService) {
        super('resultRi', receivingInspectionService, domain, notificationService, tipSharedService, true);
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.riFirstArticle = {};
    }
    ngOnInit(): void {
        this.isInspectionComplete = true;
        this.resultAcceptedWarnings = [];
        this.failedCriteriaListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAILED_CRITERIA_LIST_GRID_CONTAINER;
        this.failedCriteriaGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAILED_CRITERIA_GENERIC_NAME;
        this.failedCriteriaListGridConfig = this.getFailedCriteriaListGridConfigs();
        this.failedCriteriaListGridHelper = new GridHelper(this.angularDataService, this.failedCriteriaListGridContainer, this.failedCriteriaGenericName, null);
        this.failedCriteriaListGridData = [];
        this.riCritRequiredToolsList = [];
        this.riCriteriaRecordList = [];
        this.riToolUsageList = [];

        this.quantities = {};
        this.previousQuantity = {};
        this.inventoryGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAILED_RI_COMPLETE_INVENTORY_GRID_CONTAINER;
        this.faiPartTypes = [ {
            "id":   'D',
            "name": this.vari[0].DETAIL
        }, {
            "id":   'A',
            "name": this.vari[0].ASSEMBLY
        } ];
        this.faiFaiTypes = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'P',
            "name": this.vari[0].PARTIAL
        }, {
            "id":   'F',
            "name": this.vari[0].FULL
        } ];
        this.acceptingRiTransactPkList = [];
        this.changedNonTraceableOpenQuantity = 0;

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.loadData();
        });
        this.subscribeToEventQueueService(this.domain, 'RELOAD_RI_RESULT', () => {
            this.loadData();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            this.isInspectionComplete = false;
            this.saveRiResult();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
            this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec) ?? {};
            this.prevInspectorsAttachGrp = this.domain.modifiedRiIdentRec.riRecord.attachmentGrp;
            if (!this.domain.modifiedRiIdentRec.riRecord) {
                this.domain.modifiedRiIdentRec.riRecord = {};
            }
            // Verify if assigning funtions in child and calling from parent works.
            this.cancelChanges();
            this.loadRIResultUILayout();
            this.loadGridData();
            this.loadResultRemarks();
            this.getRIResultAttachmentSettings();
            this.clearQuantities();
            this.domain.setFlagChange(false);
        });

        this.setAccess();

        this.inspectorRemarksTextEdit = () => {
            this.valueChanged();
        };
    }

    setAccess() {
        this.editAccessBasedOnModuleSetup = this.isEditAllowedBasedOnInspectionOrigin() && (this.domain.allowViewEditInspections || (!objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId));
        this.fieldReadOnly = this.domain.isScreenReadOnly || objectIsEmpty(this.domain.currentSelectedRI) || !this.editAccessBasedOnModuleSetup
                                || this.isFromRiUIConfig || this.domain.readOnlyRiRecord || (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
    }

    // Being called from child ngAfterInit function
    RiResultControllerFunctionalities() {
        if (!objectIsEmpty(this.domain.currentSelectedRI) && (objectIsEmpty(this.domain.modifiedRiIdentRec) || this.domain.modifiedRiIdentRec.riRecord.risn != this.domain.currentSelectedRI.risn)) {
            if (objectIsEmpty(this.domain.riPwAdmin)) {
                this.getPwAdmin().then(()=> {
                    this.loadData();
                });
            } else {
                this.loadData();
            }
        } else if (!objectIsEmpty(this.domain.currentSelectedRI)) {
            this.loadResultRemarks();
            this.getRIResultAttachmentSettings();
            setTimeout(() => {
                this.clearQuantities();
            }, 300);
        }
        this.loadRiCritRequiredToolsValidationData();

        this.inspectorRemarksTextEdit = () => {
            this.valueChanged();
        };
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cancelChanges() {
        // Nothing till now
    }

    loadData() {
        let params: RIIdentificationRequestDTO = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionService.getRIIdent(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                data.riRecord.dateInsp = dateToFrmtDate(data.riRecord.dateInsp); //data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                this.domain.riIdentRec = data;
                if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                    this.domain.riIdentRec.calculatedShelfLifeExpirationDate = dateToFrmtDate(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                }
                this.domain.modifiedRiIdentRec = lodash.cloneDeep(data) ?? {};
                if (!this.domain.modifiedRiIdentRec.riRecord) {
                    this.domain.modifiedRiIdentRec.riRecord = {};
                }
                this.prevInspectorsAttachGrp = this.domain.modifiedRiIdentRec.riRecord.attachmentGrp;
                if ((this.domain.modifiedRiIdentRec.isSerialized == 'T' ||
                        (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T') ||
                        this.domain.modifiedRiIdentRec.isLotControlled == 'T' ||
                        (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isLotControlled == 'T') ||
                        (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length > 0))) {
                    if (!this.tipSharedService.stateInfoService.getCurrentState().includes('.traceableresult')) {
                        this.uiRouter.stateService.go('app.receivinginspection.traceableresult');
                    }
                } else {
                    if (!this.tipSharedService.stateInfoService.getCurrentState().includes('.nontraceableresult')) {
                        this.uiRouter.stateService.go('app.receivinginspection.nontraceableresult');
                    }
                }
                this.updateGrid();
                this.loadRIResultUILayout();
                this.loadGridData();
                this.loadResultRemarks();
                this.getRIResultAttachmentSettings();
                this.clearQuantities();
                this.loadRiCritRequiredToolsValidationData();
            }
        });
    }

    loadRiCritRequiredToolsValidationData() {
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn) {
            let params = {
                "risn":         this.domain.currentSelectedRI.risn,
                "businessUnit": this.userData.businessUnit,
                "inspOrigin":   this.domain.currentSelectedRI.inspOrigin
            };
            this.angularDataService.getRiCritRequiredToolsValidationData(params).pipe(map(response => response.body)).subscribe(result => {
                let data = result;
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.riCritRequiredToolsList = data.riCritRequiredToolsList;
                    this.riCriteriaRecordList = data.riCriteriaRecordList;
                    this.riToolUsageList = data.riToolUsageList;
                }
            });
        }
    }

    loadRIResultUILayout() {
        if (!this.isFromRiUIConfig && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.riRecord.country) {
            this.domain.modifiedRiIdentRec.riRecord.country = this.domain.riSetup.country;
        }
        if (!this.isFromRiUIConfig && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.riRecord.countryOfMelt) {
            this.domain.modifiedRiIdentRec.riRecord.countryOfMelt = this.domain.riSetup.countryOfMelt;
        }
        this.defaultUiFields();
        this.loadUiExisting().then(()=>{
            let uiView = this.getUILayoutView();
            this.domain.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(uiView);
            this.initUISortingOptions();
            this.loadCustomElementsData();
            uiView.forEach(view => {
                uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view);
            });
            if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.currentSelectedRI.risn).then( data => {
                    if (!objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            this.setRIResultScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.currentSelectedRI);
                        }
                    }
                });
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    loadUiExisting() {
        if (this.isFromRiUIConfig && (this.riParametersDomain.nontraceableResultUILayoutChanged && this.name == 'nonTraceableResultRI')) {
            let uiView = JSON.parse(this.riParametersDomain.nontraceableResultUILayout);
            this.processUILayoutString(uiView);
            return new Promise((resolve) => {
                resolve([]);
            });
        } else if (this.isFromRiUIConfig && (this.riParametersDomain.traceableResultUILayoutChanged && this.name == 'traceableResultRI')) {
            let uiView = JSON.parse(this.riParametersDomain.traceableResultUILayout);
            this.processUILayoutString(uiView);
            return new Promise((resolve) => {
                resolve([]);
            });
        } else {
            return new Promise((resolve, reject) => {
                this.loadCustomElements(this.fieldReadOnly).then(() => {
                    let params = {
                        "loginId":      this.userData.loginId,
                        "screenName":   this.name,
                        "typeCode":     'RI',
                        "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
                        "businessUnit": this.userData.businessUnit
                    };
                    super.loadUILayout(params).then(result => {
                        if (result && lodash.isString(result.layoutObject)) {
                            let uiView = JSON.parse(result.layoutObject);
                            if (result.layoutObject) {
                                $log.info("Loading custom layout from server");
                                this.processUILayoutString(uiView);
                            }
                        } else {
                            if (result && result.message) {
                                $log.warn("Error from server on uiLoad: ", result.message);
                            }
                        }
                        resolve([]);
                    });
                });
            });
        }
    }
    processUILayoutString(uiLayoutObj) {
        let allSavedElements: Map<string|number, TipQaUiElement>;
        let allDefaultElements: Map<string|number, TipQaUiElement>;
        if (this.name == "nonTraceableResultRI") {
            allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.inspectedQuantityView, uiLayoutObj.quantityView, uiLayoutObj.criticalView ]);
            allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.RIDrawerView, this.inspectedQuantityView, this.quantityView, this.criticalView ]);
            if (uiLayoutObj.inspectedQuantityView) {
                this.inspectedQuantityView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.inspectedQuantityView, this.inspectedQuantityView, allSavedElements, allDefaultElements);
            }
        } else {
            allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.quantityView, uiLayoutObj.criticalView ]);
            allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.RIDrawerView, this.quantityView, this.criticalView ]);
        }
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }

        if (uiLayoutObj.quantityView) {
            this.quantityView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        }
    }

    getRIResultAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly":          this.fieldReadOnly,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.modifiedRiIdentRec.riRecord ? (this.domain.modifiedRiIdentRec.riRecord.attachmentGrp || 0) : 0,
            "viewingDoc":          false,
        };
        this.faiScopeSettings = {
            "isViewOnly":          this.fieldReadOnly,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.setupAttachBars(this.faiScopeSettings);
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
    }

    loadResultRemarks() {
        let self = this;
        this.getMemoText(this.domain.modifiedRiIdentRec.riRecord.lotResultMtsn).then(data => {
            setTimeout(() => {
                self.domain.modifiedRiIdentRec.riRecord.resultText = data;
                self.domain.riIdentRec.riRecord.resultText = data;
            });
        }).catch(err => {
            self.showWarningMessages(err);
        });
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType":   "RI",
                    "rStatus":      "A",
                    "mtsn":         mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).subscribe(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.text);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp: number): void {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord.attachmentGrp = attachmentGrp;
        }
        this.inspectorsRemarksSettings.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    drilldownApprovedBy() {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.domain.modifiedRiIdentRec.riRecord.approvedBy, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        });
    }

    drilldownInspectedBy() {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(this.domain.modifiedRiIdentRec.riRecord.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        });
    }

    // Fai Completion
    faiScopeAttachSaveEvent(attachmentGrp) {
        if (this.riFirstArticle) {
            this.riFirstArticle.faiScopeAttachGrp = attachmentGrp;
        }
    }

    defaultFaiRecord () {
        let dfltFaiRecord: RiFirstArticle = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.domain.currentSelectedRI.risn,
            "partNumber":   this.domain.currentSelectedRI.partNumber,
            "partRevision": this.domain.currentSelectedRI.partRevision,
            "vnumber":      this.domain.currentSelectedRI.supplier,
            "siteCode":     this.domain.currentSelectedRI.siteCode,
            "manufacturer": this.domain.currentSelectedRI.manufacturer
        };
        return dfltFaiRecord;
    }

    openFaiCompletion() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit,
        };
        this.receivingInspectionService.riGetRiFirstArticle(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.riFirstArticle = data.riFirstArticle ? data.riFirstArticle : this.defaultFaiRecord();
                this.riFaTrans = data.riFaTrans ? data.riFaTrans : [];
                if (this.riFirstArticle.faiComplete == 'T') {
                    this.isInspectionComplete = true;
                    this.saveRiResult();
                } else {
                    this.initializeFaiCompletion();
                }
            }
        });
    }

    getTcmInventoryListForRiTransacts(params) {
        return firstValueFrom(this.angularDataService.getTcmInventoryListForRiTransacts(params)).then( result => result);
    }

    isFailingCriteriaNullOrEmptyChildNcsn(criteria: RICriteriaRecordDTO): boolean {
        if (criteria.failQty > 0 && isNullOrEmpty(criteria.childNcsn) && (this.name == "nonTraceableResultRI" || (this.name == "traceableResultRI" && criteria.serialNum)) &&
            ((criteria.measurementType == 'A' && criteria.attribute == 'FAIL')
                || (criteria.measurementType == "V" && criteria.measure !== null && !this.isMeasurementPass(criteria.measure, criteria.specMin, criteria.specMax, criteria.target, criteria.toleranceType)))) {
            return true;
        } else {
            return false;
        }
    }

    inspectionComplete(ignoreRequiredToolValidation?: boolean) {
        if (this.domain.modifiedRiIdentRec.riRecord.qtyOpen > 0) {
            let message = this.getVariMessage('INSPECTION_CANNNOT_BE_COMPLETED_AT_THIS_TIME').replace('%1%', this.getVariMessage('INSPECTION_OPEN_QTY_GREATER_THEN_ZERO'));
            this.showWarningMessages(message);
            return;
        }
        if (!this.performMilStd1916Validation()) {
            return;
        }
        if(this.domain.riSetup.preventCompleteWoNc == 'T'){
            this.loadCriteriaData().then(()=>{
                let hasFailedCriteriaWithOutNc = false;
                for (let row of this.domain.actualCriteriaGridData) {
                    if (this.isFailingCriteriaNullOrEmptyChildNcsn(row)) {
                        hasFailedCriteriaWithOutNc = true;
                    }
                }
                if(hasFailedCriteriaWithOutNc){
                    this.messageDialogBoxService.show(this.getVariMessage("A_LINKED_NC_IS_REQUIRED_FOR_THIS_INSPECTION_AS_ONE_OR_MORE_CRITERIA_HAVE_A_FAIL_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return ;
                }else{
                    this.performInspectionComplete(ignoreRequiredToolValidation);
                }
            }).catch(err => { });
        } else {
            this.performInspectionComplete(ignoreRequiredToolValidation);
        }  
    }

    performInspectionComplete(ignoreRequiredToolValidation?: boolean){
        let params = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum
        };
        this.getTcmInventoryListForRiTransacts(params).then( data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let tcmInvList: any = data.inventoryList;
                if ( tcmInvList && tcmInvList.length > 0) {
                    let msgInsert = tcmInvList.reduce( (acc, rec) => {
                        let single = rec.inventoryItemNumber + "," + rec.partNumber + "," + rec.inventoryStatus;
                        acc = acc ? (acc + " : " + single) : single;
                    }, "");
                    let message = this.vari[0].WARN_DAYS_PAST_MANUFACTURE_EXCEEDED_DATA.replace("%1%", msgInsert);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            if (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F' &&
                                "T" == this.domain.riSetup.activateFirstArticle) {
                                this.openFaiCompletion();
                            } else {
                                this.submitSpcData().then(() => {
                                    this.isInspectionComplete = true;
                                    this.saveRiResult();
                                }).catch((err) => {
                                    this.messageDialogBoxService.show(this.getVariMessage(err), this.enums.MESSAGE_DIALOG_BOX.OK);
                                });
                            }
                        } else {
                            this.resetQuantitiesAndActionCode();
                        }
                    });
                } else {
                    if (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F' &&
                        "T" == this.domain.riSetup.activateFirstArticle) {
                        this.openFaiCompletion();
                    } else {
                        if (ignoreRequiredToolValidation || this.domain.riSetup.toolNumbersEntered == "N" || this.validateRequiredTools()) {
                            this.submitSpcData().then(() => {
                                this.isInspectionComplete = true;
                                this.saveRiResult();
                            }).catch((err) => {
                                let warningMessage = this.vari[0][err] ? this.vari[0][err] : err;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            });
                        }
                    }
                }
            }
        });
    }

    //Validate required tools usage
    validateRequiredTools() {
        let critCodeMap: Map<string, boolean> = new Map();
        let isValid = true;
        if (this.riCritRequiredToolsList == null) {
            this.riCritRequiredToolsList = [];
        }
        this.reqToolSatisfied(this.riToolUsageList, this.riCritRequiredToolsList, this.riCriteriaRecordList);
        let unSatisfiedRequiredTools = this.riCritRequiredToolsList.filter(item => item.req_satisfied == false);
        if (unSatisfiedRequiredTools.length > 0) {
            unSatisfiedRequiredTools.forEach(item => {
                if(!critCodeMap.has(item.critCode)) {
                    critCodeMap.set(item.critCode, true);
                }
            })
        }

        //check for criterias which require tools but do not specify which ones.
        if (this.riCriteriaRecordList.length > 0) {
            this.riCriteriaRecordList.forEach(item => {
                if (item.toolNumbersRequired == "T" && item.minimumNumberToolsRequired) {
                    let filteredToolUsageData = this.riToolUsageList.filter(item2 => {
                        return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSn ) && ( item.critType === item2.critType );
                    });
                    if (filteredToolUsageData && filteredToolUsageData.length < item.minimumNumberToolsRequired) {
                        if(!critCodeMap.has(item.critCode)) {
                            critCodeMap.set(item.critCode, true);
                        }
                    }
                }
            });
        }

        if (critCodeMap.size > 0) {
            if (this.domain.riSetup.toolNumbersEntered == 'P') {
                let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN");
                warningMessage = warningMessage.replace("%1%", [...critCodeMap.keys()].join(","));
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.domain.riSetup.toolNumbersEntered == 'M') {
                let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN");
                warningMessage = warningMessage.replace("%1%", [...critCodeMap.keys()].join(","));
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.inspectionComplete(true);
                        }
                    });
            }
            isValid = false;
        }

        return isValid;
    }

    reqToolSatisfied(toolUsageData, critRequiredToolsData, specificCriteriaList) {
        this.normalizeAllReqAsset(critRequiredToolsData);
        if (specificCriteriaList.length > 0 && toolUsageData.length > 0 && critRequiredToolsData.length > 0) {
            specificCriteriaList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSn ) && ( item.critType === item2.critType );
                });
                let filteredCritRequiredToolsData = critRequiredToolsData.filter(item2 => {
                    return (item.critCode === item2.critCode) && (item.critSn === item2.critSn) && (item.critRev === item2.critRev) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNum(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    normalizeAllReqAsset(critRequiredToolsData) {
        if (critRequiredToolsData != null) {
            critRequiredToolsData.forEach(item => {
                item.req_satisfied = false;
            });
        }
    }

    compareToolNumAndAssetNum(toolUsageData, critRequiredToolsData) {
        for (let item of toolUsageData) {
            let flag = false;
            for (let item2 of critRequiredToolsData) {
                if (item.critSn == item2.critSn
                    && item.critCode == item2.critCode
                    && item.businessUnit == item2.businessUnit
                    && item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item, critRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element, critRequiredToolsData) {
        for (let item of critRequiredToolsData) {
            if (element.toolFamily != null
                && element.critSn == item.critSn
                && element.critCode == item.critCode
                && element.businessUnit == item.businessUnit
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    submitSpcData() {
        return new Promise((resolve, reject) => {
            this.getSpcSetup().then(success => {
                if (success) {
                    this.loadCriteriaData().then(() => {
                        let spcCritSnMap = new Map();
                        let promises = [];
                        for (let result of this.domain.actualCriteriaGridData) {
                            if (result.spcCritSn && !(!result.measure && result.measure != 0)) {
                                if (!spcCritSnMap.has(result.spcCritSn)) {
                                    promises.push(this.initializeSpcSession(result));
                                    spcCritSnMap.set(result.spcCritSn, [ result.measure ]);
                                } else {
                                    spcCritSnMap.get(result.spcCritSn).push(result.measure);
                                }
                            }
                        }
                        Promise.all(promises).then((sessions) => {
                            let sessionMap = new Map();
                            promises = [];
                            for (let session of sessions) {
                                sessionMap.set(session.spcCritSn, session.sessionSn);
                            }
                            let promises1 = [];
                            spcCritSnMap.forEach((measures, spcCritSn) => {
                                promises1.push(this.actuallySubmitSpcData(spcCritSn, sessionMap.get(spcCritSn), measures));
                            });
                            Promise.all(promises1).then(() => {
                                resolve(true);
                            });
                        }).catch((err) => {
                            reject(err);
                        });
                    }).catch((err) => {
                        reject(err);
                    });
                } else {
                    resolve(true);
                }
            }).catch((err) => {
                reject(err);
            });
        });
    }

    initializeSpcSession(result) {
        return new Promise((resolve, reject) => {
            let spcCriteriaParams = {
                "critSn":       result.spcCritSn,
                "businessUnit": this.domain.riIdentRec.riRecord.businessUnit
            };
            // this.receivingInspectionService.listSpcCriteria(spcCriteriaParams).subscribe(spcCriteriaData => {
                // let operationCode = spcCriteriaData.spcCriteriaList.length > 0 ? spcCriteriaData.spcCriteriaList[0].operationCode : null;
                // operationCode = operationCode ? operationCode : 'N/A';
                let params = {
                    "spcSession": {
                        //workOrder: this.domain.selectedWorkOrderData.workOrder,
                        "operationCode": "FROM RI",
                        "partNumber":    this.domain.riIdentRec.riRecord.partNumber,
                        "partRevision":  this.domain.riIdentRec.riRecord.partRevision,
                        "machine":       'FROMRI',
                        "businessUnit":  this.domain.riIdentRec.riRecord.businessUnit,
                        "modLinkSn":     this.domain.riIdentRec.riRecord.risn,
                        "modLinkFrom":   'RI'
                    },
                    "businessUnit": this.userData.businessUnit,
                    "isNew":        true
                };
                this.receivingInspectionService.saveOrUpdateSpcSession(params).subscribe(data => {
                    if (data.message) {
                        reject(data.message);
                    } else {
                        resolve({ "spcCritSn": result.spcCritSn, "sessionSn": data.spcSession.sessionSn });
                    }
                });
            // });
        });
    }

    actuallySubmitSpcData(critSn, sessionSn, measures) {
        return new Promise((resolve, reject) => {
            let params = {
                "sessionSn":    sessionSn,
                "critSn":       critSn,
                "measures":     measures,
                "businessUnit": this.domain.riIdentRec.riRecord.businessUnit,
            };
            this.receivingInspectionService.registerSpcNumResults(params).subscribe(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    if (!listNullOrEmpty(data.results)) {
                        for (let result of data.results) {
                            if (result.wecoResult) {
                                let rulesViolated = [];
                                if (result.wecoResult.xbar1OutsideZoneA === 'T' || result.wecoResult.range1OutsideZoneA === 'T') {
                                    rulesViolated.push(this.vari[0].A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                                }
                                if (result.wecoResult.xbar2Of3SuccInZoneA === 'T' || result.wecoResult.range2Of3SuccInZoneA === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar4Of5SuccInZoneB === 'T' || result.wecoResult.range4Of5SuccInZoneB === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar8SuccInZoneC === 'T' || result.wecoResult.range8SuccInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar9SuccInZoneC === 'T' || result.wecoResult.range9SuccInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar6ConsTrend === 'T' || result.wecoResult.range6ConsTrend === 'T') {
                                    rulesViolated.push(this.vari[0].SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar14ConsAlt === 'T' || result.wecoResult.range14ConsAlt === 'T') {
                                    rulesViolated.push(this.vari[0].FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar8ConsNotInZoneC === 'T' || result.wecoResult.range8ConsNotInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                                }
                                if (result.wecoResult.xbar15ConsInZoneC === 'T' || result.wecoResult.range15ConsInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                                }
                                let rulesViolatedMessage;
                                if (rulesViolated.length > 0) {
                                    let rulesViolatedText = rulesViolated.join(', ');
                                    if (this.spcSetup.sendRiViolationEmail === 'T' && this.spcSetup.riEmailRecipient) {
                                        let params_ = {
                                            "loginid":      this.spcSetup.riEmailRecipient,
                                            "businessUnit": this.userData.businessUnit
                                        };
                                        this.angularDataService.getLoginIdQueryResult(params_).pipe(map(response => response.body)).subscribe(data_ => {
                                            if (data_.message) {
                                                reject(data_.message);
                                                return;
                                            } else {
                                                if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                    let item = data_.loginIdList.find(item => item.businessUnit == this.userData.businessUnit);
                                                    let name = '';
                                                    if (item) {
                                                        if (item.firstname) {
                                                            if (item.lastname) {
                                                                name = `${item.firstname} ${item.lastname}`;
                                                            } else {
                                                                name = item.firstname;
                                                            }
                                                        } else if (item.lastname) {
                                                            name = item.lastname;
                                                        }
                                                    }
                                                    if (name) {
                                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER_AND_NAME
                                                            .replace('%1%', rulesViolatedText)
                                                            .replace('%2%', this.spcSetup.riEmailRecipient)
                                                            .replace('%3%', name);
                                                    } else {
                                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.riEmailRecipient);
                                                    }
                                                } else {
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.riEmailRecipient);
                                                }
                                                this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                    resolve([]);
                                                });
                                            }
                                        });
                                    } else {
                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                        this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                            resolve([]);
                                        });
                                    }
                                } else {
                                    resolve([]);
                                }
                            }
                        }
                    } else {
                        resolve([]);
                    }
                }
            })
        });
    }

    getSpcSetup() {
        return new Promise((resolve, reject) => {
            if (this.spcSetup) {
                resolve(true);
            } else {
                let params = { "businessUnit": this.userData.businessUnit };
                this.receivingInspectionService.getSpcSetup(params).subscribe(data => {
                    if (data.message) {
                        reject(data.message);
                    } else if (data.spcSetupList.length > 0) {
                        this.spcSetup = data.spcSetupList[0];
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                });
            }
        });
    }

    initializeFaiCompletion() {
        this.riFirstArticle.faiComplete = this.riFirstArticle.faiComplete ? this.riFirstArticle.faiComplete : 'F';
        this.riFirstArticle.partType = this.riFirstArticle.partType ? this.riFirstArticle.partType : 'D';
        if (!this.riFirstArticle.vnumber) {
            this.riFirstArticle.vnumber = this.domain.modifiedRiIdentRec.riRecord.supplier;
        }
        if (!this.riFirstArticle.siteCode) {
            this.riFirstArticle.siteCode = this.domain.modifiedRiIdentRec.riRecord.siteCode;
        }
        if (!this.riFirstArticle.poNumber) {
            this.riFirstArticle.poNumber = this.domain.modifiedRiIdentRec.riRecord.poNumber;
        }
        if (!this.riFirstArticle.poLine) {
            this.riFirstArticle.poLine = this.domain.modifiedRiIdentRec.riRecord.lineNumber;
        }

        if (this.domain.RICriteriaListData) {
            let faiCompleteStatus = true;
            for (let i = 0; i < this.domain.RICriteriaListData.length; i++) {
                if (this.domain.RICriteriaListData[i].faiComplete == "F") {
                    faiCompleteStatus = false;
                    break;
                }
            }
            if (faiCompleteStatus == true) {
                this.riFirstArticle.faiComplete = "T";
            }
        }

        this.updateSiteCode();
        showModal(this.faiCompletionModal.nativeElement);
        if (lodash.get(this, 'scopeMemoTextEditor.instance', null)) {
            this.scopeMemoTextEditor.instance.repaint();
        }
    }

    updateSiteCode () {
        this.siteCodeList = [ '' ];
        if (this.riFirstArticle) {
            if (this.userData.restrictSupplier) {
                let supplier = this.riFirstArticle.vnumber;
                for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                    this.siteCodeList.push(this.userData.supplierSiteCodeMap[supplier][i]);
                }
                this.initializeFaiCompletionContinue();
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        } else {
            this.initializeFaiCompletionContinue();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.riFirstArticle.vnumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.riFirstArticle.vnumber
            };
            this.receivingInspectionService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                this.initializeFaiCompletionContinue();
            });
        } else {
            this.initializeFaiCompletionContinue();
        }
    }

    initializeFaiCompletionContinue () {
        this.initializeFaiMemo();
        if (this.name == 'traceableResultRI') {
            this.initializeFaiCompleteGrid();
        }
    }

    initializeFaiMemo() {
        this.getMemoText(this.riFirstArticle.faiScopeMtsn).then((data: string) => {
            setTimeout(()=>{
                this.scopeMemoText = data;
            }, 0);
            this.actualScopeMemoText = data;
        }).catch(err => {
            this.showWarningMessages(err);
        });
    }

    validateRiResult(fai) {
        let focusId = '';
        let message = '';
        let softUmMessage = '';

        if (this.domain.riSetup.reqInspectorRemarks == 'P' && (!this.domain.modifiedRiIdentRec.riRecord.resultText || this.domain.modifiedRiIdentRec.riRecord.resultText == '')) {
            message += this.getVariMessage('INSPECT_REMARKS_HARD') + '\n';
            focusId = 'lotResult';
        }

        if (this.domain.riSetup.reqInspectorRemarks == 'M' && !this.resultAcceptedWarnings.includes('lotResult') && (!this.domain.modifiedRiIdentRec.riRecord.resultText || this.domain.modifiedRiIdentRec.riRecord.resultText == '')) {
            softUmMessage += this.getVariMessage('INSPECT_REMARKS_SOFT') + '\n';
            focusId = 'lotResult';
        }

        // this is validated on the server side. does not need to be validated on both
        // if (this.domain.riSetup.reqInspectorAttach == 'T' && !this.domain.modifiedRiIdentRec.riRecord.attachmentGrp) {
        //     message += this.getVariMessage('REQ_ONE_ATTACHMENT') + '\n';
        //     focusId = 'lotResult';
        // }

        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                this.doFocus(focusId);
            });
        } else if (softUmMessage) {
            this.messageDialogBoxService.show(softUmMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.resultAcceptedWarnings.push('lotResult');
                    this.saveRiResult(fai);
                } else {
                    this.doFocus(focusId);
                }
            });
        }
        return message == '' && softUmMessage == '';
    }

    validateFai() {
        let isValid = true;
        if (!this.riFirstArticle.faiType || this.riFirstArticle.faiType == "") {
            isValid = false;
            this.messageDialogBoxService.show(this.vari[0].FAITYPE_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                this.doFocus('faiType');
            });
        }
        if ((!this.riFirstArticle.reason || this.riFirstArticle.reason == "")) {
            isValid = false;
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REASON_FOR_FULL_PARTIAL_FAI_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                this.doFocus('faiPartialReason');
            });
        }
        return isValid;
    }

    getLinkedNCCount (): Promise<void> {
        let params: GetTotalNcQtyForLinkedNCRequestDTO = {
            "modLinkFrom":  "RI",
            "modLinkSN":    this.domain.currentSelectedRI.risn,
            "businessUnit": this.domain.currentSelectedRI.businessUnit
        };
        return firstValueFrom(this.receivingInspectionService.getLinkedNCCount( params )).then(data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if( data.linkedNcCount > 0 ){
                    this.linkedNCExist = true;
                    this.messageDialogBoxService.show(this.vari[0].FAI_NC_ASSOCIATION, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                        this.doFocus('faiComplete');
                    });
                }
            }
        });
    }

    async saveRiResult(fai?, approvalToggle?): Promise<void> {
        if (fai && !this.validateFai()) {
            return;
        }

        this.linkedNCExist = false;
        if ( this.riFirstArticle.faiComplete == 'T' ) {
            if ( this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn ) {
                await this.getLinkedNCCount().then(() => {});
            }
        }

        if (this.linkedNCExist) {
            return;
        }

        if (this.resultAcceptedWarnings.length == 0 && this.isInspectionComplete) {
            this.resultAcceptedWarnings = [];
            // this.validateRiResult(fai);  //All validation already happens at the server, so we don't need to validate now
        }
        this.faiSave = fai ? true : false;
        let params: RiResultSaveRequestDTO = {
            "risn":                 lodash.cloneDeep(this.domain.modifiedRiIdentRec.riRecord.risn),
            "businessUnit":         lodash.cloneDeep(this.domain.modifiedRiIdentRec.riRecord.businessUnit),
            "riRecord":             lodash.cloneDeep(this.domain.modifiedRiIdentRec.riRecord),
            "inspectorMemoChanged": false,
            "transactList":         lodash.cloneDeep(this.convertDateForRiTransactRecord(this.domain.currentRITraceableResultList)),
            "userAcceptedWarnings": lodash.cloneDeep(this.resultAcceptedWarnings),
            "approvalToggle":       approvalToggle ? true : false
        };
        // this.resultAcceptedWarnings = [];
        if ((this.isInspectionComplete || fai) && !approvalToggle) {
            params.completeInspection = true;
        }

        if (this.name == "nonTraceableResultRI") {
            params.riRecord.qtyAccepted = this.quantities.qtyAcceptedNew;
            params.riRecord.qtyRejected = this.quantities.qtyRejectedNew;
            params.riRecord.qtyMrb = this.quantities.qtyMrbNew;
            params.riRecord.qtyScrap = this.quantities.qtyScrapNew;
            params.riRecord.qtyDestroyed = this.quantities.qtyDestroyedNew;
            params.riRecord.qtyOpen = this.quantities.qtyOpenNew;
        }
        if(this.domain.editClosedComment) {
            params.editClosedComment = this.domain.editClosedComment;
            this.domain.editClosedComment = "";
        }
        params.riRecord.dateInsp = dateToFrmtDateDetailedWithoutAmPm(new Date(params.riRecord.dateInsp));
        params.riRecord.dateCreated = dateToFrmtDateDetailedWithoutAmPm(new Date(params.riRecord.dateCreated));
        params.riRecord.srcDateInserted =  dateToFrmtDateDetailedWithoutAmPm(new Date(params.riRecord.srcDateInserted));
        if (this.domain.modifiedRiIdentRec.riRecord.resultText != this.domain.riIdentRec.riRecord.resultText) {
            params.inspectorMemoText = this.domain.modifiedRiIdentRec.riRecord.resultText;
            params.inspectorMemoChanged = true;
        }
        if (fai) {
            this.riFirstArticle.faiOrgCode = this.riFirstArticle.vnumber;
            params.riFirstArticle = this.riFirstArticle;
            params.faiScopeMemoChanged = false;
            if (this.actualScopeMemoText != this.scopeMemoText) {
                params.faiScopeMemoText = this.scopeMemoText;
                params.faiScopeMemoChanged = true;
            }
            params.faTransList = this.riFaTrans;
        }
        let promiseValidation ;
        if (params.completeInspection == true) {
            promiseValidation = this.validateInspectionCompleteForInventoryList(params);
        } else {
            promiseValidation = new Promise(res => {
                res([]);
            });
        }
        promiseValidation.then(() => {
            this.receivingInspectionService.saveRiResult(params).subscribe(data => {
                if (data.message) {
                    this.handleValidationErrors(data.message);
                } else {
                    this.updateDmWhereUsedList();
                    this.resultAcceptedWarnings = [];
                    // angular.element('#faiCompletionModal').modal('hide');
                    hideModal(this.faiCompletionModal.nativeElement);
                    this.domain.setFlagChange(false);
                    if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn > 0) {
                        this.unlockRecord(this.domain.currentSelectedRI.risn);
                    }
                    // this.scope.$broadcast('RELOAD_RI_RESULT');
                    this.domain.dispatchEvent("RELOAD_RI_RESULT");
                }
            });
        }).catch(err => {
        });
    }

    validateInspectionCompleteForInventoryList(params) {
        return new Promise((resolve, reject) => {
            this.receivingInspectionService.validateInspectionCompleteForInventoryList(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.inventoryGridConfig = this.getInventoryGridConfig();
                    this.inventoryGridData = data.inventoryList;
                    showModal(this.failedInventory.nativeElement);
                    params.riRecord.dateInsp = moment(params.riRecord.dateInsp, "MM/DD/YYYY HH:mm:ss").toDate();
                    params.riRecord.dateCreated = moment(params.riRecord.dateCreated, "MM/DD/YYYY HH:mm:ss").toDate();
                    this.resetQuantitiesAndActionCode();
                    hideModal(this.faiCompletionModal.nativeElement);
                    reject();
                } else {
                    resolve([

                    ]);
                }
            });
        });
    }

    getInventoryGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inventoryGridContainer);
        gridConfig.height = 300;
        gridConfig.columns = this.receivingInspectionService.getRiInventoryGridColumns(this.vari[0]);
        return gridConfig;
    }

    openRiNcHistoryModal() {
        this.riNcHistoryModal.loadComponent().then(element=>{
                element.openRiNcHistoryModal();
        });
    }

    showWarningMessages(message) {
        message = this.vari[0][message] ? this.vari[0][message] : message;
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    // RI Record validation
    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            if (this.vari[0][message]) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            // angular.element('#riresultwarningmodal').modal('show');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.focusId = "";
            let validData = true;
            this.domain.savedDataConfirmMsgs = [];
            // this.resultAcceptedWarnings = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    validData = false;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.domain.displayLabelID[key];
                    if (ekey == "CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS" || ekey == "CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT" || dkey == undefined) {
                        errorMsg += (str.replace("%1%", key) + '\n');
                    } else {
                        errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    }
                    if (self.domain.focusId == "") {
                        self.domain.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.domain.savedDataConfirmMsgs.push(pair);
                }
            });

            if (!validData) {
                // If there are Errors, user cannot continue.
                this.domain.savedDataConfirmMsgs = [];
                this.warningMessage = errorMsg;
                //Cancel transaction list update
                this.domain.modifiedRiIdentRec.transactList = lodash.cloneDeep(this.domain.riIdentRec.transactList);
                this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = lodash.cloneDeep(this.domain.riIdentRec.riRecord.qtyAccepted);
                this.domain.modifiedRiIdentRec.riRecord.qtyOpen = lodash.cloneDeep(this.domain.riIdentRec.riRecord.qtyOpen);
                this.loadGridData();
                // angular.element('#riresultwarningmodal').modal('show');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (!lodash.isEqual(this.domain.savedDataConfirmMsgs, [])) {
                    this.showNextWarningMessage();
                }
            }
            this.domain.dispatchEvent('RECEIVING_INSPECTION_INITIALIZE_LAYOUT');
        }
    }

    showNextWarningMessage() {
        if (this.domain.savedDataConfirmMsgs.length) {
            let key = this.domain.savedDataConfirmMsgs[0][0];
            let ekey = this.domain.savedDataConfirmMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.domain.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            if (dkey == undefined) {
                createWarningMessage = createWarningMessage.replace("%1%", key);
            } else {
                createWarningMessage = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            }

            this.messageDialogBoxService.show(createWarningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    var self = this;
                    let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
                        return element[0] == self.domain.focusId;
                    });

                    if (index > -1) {
                        this.domain.savedDataConfirmMsgs.splice(index, 1);
                        this.resultAcceptedWarnings.push(this.domain.focusId);
                    }
                    this.showNextWarningMessage();
                } else {
                    this.resultAcceptedWarnings = [];
                    this.doFocus();
                    this.resetQuantitiesAndActionCode();
                    hideModal(this.faiCompletionModal.nativeElement);
                }
            });
            return false;
        } else {
            this.domain.focusId = "";
            this.saveRiResult(this.faiSave);
            return true;
        }
    }

    confirmModalClickYes() {
        var self = this;
        let index = this.domain.savedDataConfirmMsgs.findIndex(function (element) {
            return element[0] == self.domain.focusId;
        });

        if (index > -1) {
            this.domain.savedDataConfirmMsgs.splice(index, 1);
            this.resultAcceptedWarnings.push(this.domain.focusId);
        }
        this.showNextWarningMessage();
    }

    confirmModalClickNo() {
        this.resultAcceptedWarnings = [];
        this.doFocus();
    }

    warningClickOk() {
        this.resultAcceptedWarnings = [];
        this.doFocus();
    }

    saveMultiRow(rowData) {
        let deferred = $.Deferred();

        if (!rowData || rowData.length == 0) {
            deferred.resolve([]);
            return deferred;
        }

        let RICriteriaListData = lodash.cloneDeep(this.domain.actualCriteriaGridData);

        let saveInspectionRowRequestDTO: any = {
            "risn":                 this.domain.riIdentRec.riRecord.risn,
            "businessUnit":         this.domain.riIdentRec.riRecord.businessUnit,
            "riCriteriaRecords":    [],
            "userAcceptedWarnings": []
        };
        let saveChecks = {
            "isNewCriteriaRow":             false,
            "isNewMeasurement":             false,
            "isTextRevised":                false,
            "isBlankInstRevised":           false,
            "isSuppressedCriteriaClearing": false
        };
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                if (!rowData[i].isNewCriteriaRow) {
                    rowData[i].isNewCriteriaRow = false;
                }
                if (!rowData[i].isNewMeasurement) {
                    rowData[i].isNewMeasurement = false;
                }
                if (!rowData[i].isTextRevised) {
                    rowData[i].isTextRevised = false;
                }
                if (!rowData[i].isBlankInstRevised) {
                    rowData[i].isBlankInstRevised = false;
                }
                if (!rowData[i].isSuppressedCriteriaClearing) {
                    rowData[i].isSuppressedCriteriaClearing = false;
                }
            }
        }
        for (let i = 0; i < rowData.length; i++) {
            if (rowData[i]) {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = true;
                
                saveInspectionRowRequestDTO.riCriteriaRecords.push(lodash.merge({}, saveChecks, rowData[i]));
            }
            $log.info('this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO);
        }

        this.receivingInspectionService.riSaveRiCriteriaList(saveInspectionRowRequestDTO).subscribe(result => {
            if (!result.message) {
                if (rowData) {
                    if (lodash.isArray(result.riCriteriaRecords)) {
                        for (let i = 0; i < result.riCriteriaRecords.length; i++) {
                            for (let j = 0; j < RICriteriaListData.length; j++) {
                                if (result.riCriteriaRecords[i].numResultSn) {
                                    if (RICriteriaListData[j].numResultSn == result.riCriteriaRecords[i].numResultSn &&
                                        RICriteriaListData[j].businessUnit == result.riCriteriaRecords[i].businessUnit) {
                                        RICriteriaListData[j].childNcsn = result.riCriteriaRecords[i].childNcsn;
                                    }
                                } else {
                                    if (RICriteriaListData[j].riResultPk == result.riCriteriaRecords[i].riResultPk) {
                                        RICriteriaListData[j].childNcsn = result.riCriteriaRecords[i].childNcsn;
                                    }
                                }
                            }
                        }
                        this.domain.actualCriteriaGridData = lodash.cloneDeep(RICriteriaListData);
                    }
                }
                deferred.resolve(true);
            }
        });
        return deferred.promise;
    }

    loadCriteriaData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "risn":         this.domain.currentSelectedRI.risn
        };
        return firstValueFrom(this.receivingInspectionService.getRiCriteriaList(params)).then(data => {
            $log.info("getRiCriteriaList result: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return warningMessage;
            } else {
                this.domain.actualCriteriaGridData = data.riCriteriaRecords ? data.riCriteriaRecords : [];
                return [];
            }
        });
    }

    generateNc() {
        let self = this;
        this.loadCriteriaData().then(() => {
            let promiseList = [];
            this.failedCriteriaListGridData = [];
            for (let row of this.domain.actualCriteriaGridData) {
                if (this.isFailingCriteriaNullOrEmptyChildNcsn(row)) {
                    this.failedCriteriaListGridData.push(row);
                }
            }

            if (this.failedCriteriaListGridData.length === 0) {
                this.messageDialogBoxService.show(this.vari[0].UNABLE_TO_GENERATE_A_NONCONFORMANCE_WITHOUT_A_FAILED_CRITERIA, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            for (let criterion of this.failedCriteriaListGridData) {
                promiseList.push(new Promise((resolve, reject) => {
                    this.getInstructionMemoText(criterion.instMtsn, criterion.critCode, criterion.critRev, criterion.critType, criterion.critSn, criterion.originatingBusinessUnit).then(data => {
                        criterion.instructionText = data;
                        resolve([]);
                    }).catch(err => {
                        this.showWarningMessages(err);
                        reject(err);
                    });
                }));
                promiseList.push(new Promise((resolve, reject) => {
                    this.getMemoText(criterion.resultMtsn).then(data => {
                        criterion.resultText = data;
                        resolve([]);
                    }).catch(err => {
                        this.showWarningMessages(err);
                        reject(err);
                    });
                }));
            }
            Promise.all(promiseList).then(() => {
                if (this.failedCriteriaListGridData.length > 1) {
                    this.failedCriteriaListGrid.getGridInstance().selectRows(this.failedCriteriaListGridData, false);
                    this.failedCriteriaListGrid.getGridInstance().refresh();
                    showModal(this.failedCriteriaModal.nativeElement);
                } else if (this.failedCriteriaListGridData.length == 1) {
                    this.selectedFailedCriteria = this.failedCriteriaListGridData;
                    this.askAboutQtysForNcGenerate();
                }
            }).catch(err => { });
        }).catch(err => { });
    }

    getFailedCriteriaListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.failedCriteriaListGridContainer); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = self.getFailedCriteriaListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.editing = {
            "allowUpdating": false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        // gridConfig.stateStoring = initGridStateStoring(self, self.failedCriteriaListGridContainer, self.failedCriteriaGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.failedCriteriaListGridContainer, self.failedCriteriaGenericName, self.gridConfigList, self.vari[0]);
        // };
        gridConfig.stateStoring = this.failedCriteriaListGridHelper?.initGridStateStoring();
        gridConfig.toolbar = this.failedCriteriaListGridHelper?.getToolBarConfig(gridConfig.columns);
        


        return gridConfig;
    }

    getFailedCriteriaListGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["CRITERIA_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'passQty',
                "caption":   lang["PASS_QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'failQty',
                "caption":   lang["FAIL_QUANTITY"]
            }
        ];
        return columns;
    }

    generateSelectedNc() {
        this.selectedFailedCriteria = this.failedCriteriaListGrid.getGridInstance().getSelectedRowsData();
        this.askAboutQtysForNcGenerate();
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    askAboutQtysForNcGenerate() {
        let mrbSerials = this.getSelectedMrbSerials();
        if (mrbSerials.length == 0 && this.domain.riIdentRec.riRecord.lotQty > 1) {
            this.failedCriteriaQtyInsp = this.domain.riIdentRec.riRecord.lotQty || 0;
            this.failedCriteriaQtyMrb = this.domain.riIdentRec.riRecord.qtyMrb || 0;
            // angular.element('#adjustQtysModal').modal('show');
            showModal(this.adjustQtysModal.nativeElement);
        } else if (mrbSerials.length > 0) {
            let ncQty = 0;
            for (let row in mrbSerials) {
                ncQty += mrbSerials[row].qtySn;
            }
            this.actuallyGenerateNc(this.domain.riIdentRec.riRecord.lotQty, ncQty);
        } else {
            this.actuallyGenerateNc(this.domain.riIdentRec.riRecord.lotQty, this.domain.riIdentRec.riRecord.qtyMrb);
        }
    }

    adjustQtysForFailedCriteria() {
        if (!this.failedCriteriaQtyInsp && this.failedCriteriaQtyInsp != 0) {
            this.messageDialogBoxService.show(this.vari[0].QTY_INSP_NOT_SPECIFIED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!this.failedCriteriaQtyMrb && this.failedCriteriaQtyMrb != 0) {
            this.messageDialogBoxService.show(this.vari[0].QTY_MRB_NOT_SPECIFIED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.failedCriteriaQtyInsp > this.domain.riIdentRec.riRecord.lotQty) {
            this.messageDialogBoxService.show(this.vari[0].QTY_INSP_IS_GREATER_THAN_LOT_QTY, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.failedCriteriaQtyMrb > this.failedCriteriaQtyInsp) {
            this.messageDialogBoxService.show(this.vari[0].QTY_MRB_IS_GREATER_THAN_QTY_INSP, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            // angular.element('#adjustQtysModal').modal('hide');
            hideModal(this.adjustQtysModal.nativeElement);
            this.actuallyGenerateNc(this.failedCriteriaQtyInsp, this.failedCriteriaQtyMrb);
        }
    }

    getInstructionsText(criterion) {
        if (this.domain.riSetup.critInstToNc == 'T') {
            if (this.domain.riSetup.critInstHeaderToNc == 'T') {
                return "<p>" + this.vari[0].CRIT_INST_HEADER_TO_NC + ": </p>\n\n" + criterion.instructionText;
            } else {
                return criterion.instructionText;
            }
        } else {
            return '';
        }
    }

    getResultsText(criterion) {
        if (this.domain.riSetup.critRmrkToNc == 'T') {
            let header = '';
            if (this.getInstructionsText(criterion)) {
                header = "\n\n";
            }
            if (this.domain.riSetup.critRmrkHeaderToNc == 'T') {
                header = header + "<p>" + this.vari[0].CRIT_RMRK_HEADER_TO_NC + ": </p>\n\n";
            }
            return header + criterion.resultText;
        } else {
            return '';
        }
    }

    getCriteriaText(criterion) {
        if (this.domain.riSetup.critRmrkToNc == 'T' && criterion.measurementType == 'V' && criterion.measurementReq == 'T') {
            let text = '';
            if (this.getResultsText(criterion)) {
                text = "\n\n";
            }
            // header for measurement
            var colon = ": ";
            var separator = " | ";
            text += "<p>" + this.vari[0].CRITERIA_MEASUREMENTS + colon + "</p>\n";

            text += "<p>" + this.vari[0].CRITERIA_CODE + colon + criterion.critCode + separator +
                    this.vari[0].CRITERIA_DESC + colon + criterion.critDesc  + separator  +
                    this.vari[0].MIN + colon + criterion.specMin + separator +
                    this.vari[0].TARGET + colon + criterion.target + separator +
                    this.vari[0].MAX_FOR_CRITERIA_COLUMN + colon + criterion.specMax + "</p>\n";

            var sameCriteriaRows = this.selectedFailedCriteria.filter( c => {
                return c.critCode === criterion.critCode && c.critSN === criterion.critSN && c.critType === criterion.critType;
            });

            sameCriteriaRows.forEach(row => {
                text += "<p>" + this.vari[0].SN_ + colon +
                        (!row.serialNum || row.serialNum.length == 0 ?
                            "<blank>" : row.serialNum) + separator +
                        this.vari[0].PIECE + colon + row.piece + separator +
                        this.vari[0].VARIABLE_SLASH_ACTUAL + colon + row.measure + "</p>\n";
            });

            return text + "\n";
        } else {
            return '';
        }
    }

    // async createInstResultCombinedAttachmentGrp(): Promise<number> {
    //     let attachListToCombine: AttachmentRequestDTO[] = [];
    //     if(this.domain.riSetup.critInstToNc == 'T') {
    //         let attachment = {
    //             attachmentGrp:  this.domain.selectedCriteria ? this.domain.selectedCriteria.instAttachmentGrp : 0,
    //             businessUnit:   this.domain.selectedCriteria ? this.domain.selectedCriteria.originatingBusinessUnit : "",
    //             moduleType:     "RI"
    //         };
    //         attachListToCombine.push(attachment);
    //     }
    //     if(this.domain.riSetup.critRmrkToNc == 'T') {
    //         let attachment = {
    //             attachmentGrp:  this.domain.selectedCriteria ? this.domain.selectedCriteria.resultAttachmentGrp : 0,
    //             businessUnit:   this.domain.selectedCriteria ? this.domain.selectedCriteria.businessUnit : "",
    //             moduleType:     "RI"
    //         }
    //         attachListToCombine.push(attachment);
    //     }
    //     if(attachListToCombine.length > 0) {
    //         let params: CombineAttachmentRequestDTO = {
    //             attachListToCombine: attachListToCombine,
    //             destBusinessUnit:    this.domain.selectedCriteria.businessUnit,
    //             destModuleType:      "NC"
    //         }
    //         const data = await firstValueFrom(this.receivingInspectionService.getCombinedAttachmentGrp(params));
    //         return Promise.resolve(data);
    //     } else {
    //         return Promise.resolve(0);
    //     }
    // }

    async createInstResultCombinedAttachmentGrp(listToPopulateWithAttachmentGrp: any[], criteriaList: any[]) {
        let allAttachListToCombine: CombineAttachmentRequestDTO[] = []
        criteriaList.forEach(criterion => {           
            let attachListToCombine: AttachmentRequestDTO[] = [];
            if(this.domain.riSetup.critInstToNc == 'T') {
                let attachment = {
                    attachmentGrp:  criterion.instAttachmentGrp ? criterion.instAttachmentGrp : 0,
                    businessUnit:   criterion.originatingBusinessUnit ? criterion.originatingBusinessUnit : "",
                    moduleType:     "RI"
                };
                attachListToCombine.push(attachment);
            }
            if(this.domain.riSetup.critRmrkToNc == 'T') {
                let attachment = {
                    attachmentGrp:  criterion.resultAttachmentGrp ? criterion.resultAttachmentGrp : 0,
                    businessUnit:   criterion.businessUnit ? criterion.businessUnit : "",
                    moduleType:     "RI"
                }
                attachListToCombine.push(attachment);
            }
            let list: CombineAttachmentRequestDTO = {
                attachListToCombine: attachListToCombine,
                destBusinessUnit:    criterion.businessUnit,
                destModuleType:      "NC"
            }
            allAttachListToCombine.push(list);
        });
        if(allAttachListToCombine.length > 0) {
            let params: AllCombineAttachmentRequestDTO = {
                allAttachListToCombine: allAttachListToCombine,
            }
            const data = await firstValueFrom(this.receivingInspectionService.getCombinedAttachmentGrp(params));
            let combinedAttachGrpList = data.combinedAttachmentGrpList;
            for ( let i = 0; i < criteriaList.length; i++) {
                listToPopulateWithAttachmentGrp[i].attachmentGrp = combinedAttachGrpList[i];
            }
            return Promise.resolve();
        } else {
            return Promise.resolve();
        }
    }

    async actuallyGenerateNc(qtyInsp, qtyMrb, isSerialNumValidated?) {
        let evaluations = [];
        var uniqueCriterias = getUniqueCriterias(lodash.cloneDeep(this.selectedFailedCriteria));
        let mrbSerials = this.getSelectedMrbSerials();
        if (this.domain.riSetup.requireSerialMeasurements === 'T' && !isSerialNumValidated && mrbSerials.length > 0) {
            this.validateSerialNumForNC(mrbSerials, qtyInsp, qtyMrb);
            return;
        }

        for (let i = 0; i < uniqueCriterias.length; i++) {
            evaluations.push({
                "letter":     this.getLetterFromNumber(i),
                "defectCode": uniqueCriterias[i].defectCode,
                "ncDesc":     this.getInstructionsText(uniqueCriterias[i]) + this.getResultsText(uniqueCriterias[i]) + this.getCriteriaText(uniqueCriterias[i]),
            });
        }

        await this.createInstResultCombinedAttachmentGrp(evaluations, uniqueCriterias);

        let riRecord = Object.assign({}, this.domain.riIdentRec.riRecord);
        riRecord.qtyInsp = qtyInsp;
        riRecord.qtyMrb = qtyMrb;
        let propertyMap: Map<string, string>; 
        let objMap = {
            "ncRecNum":             "receiverNum",
            "ncPn":                 "partNumber",
            "ncPnRev":              "partRevision",
            "ncSupplier":           "supplier",
            "siteCode":             "siteCode",
            "workOrder":            "workOrder",
            "ncContract":           "contract",
            // ncModelNumber: "productModelNum",
            "ncProject":            "wdsProject",
            "ncLocation":           "location",
            "ncFactoryCode":        "factoryCode",
            "ncProgramCode":        "programCode",
            "ncPo":                 "poNumber",
            "ncLn":                 "lineNumber",
            "ncSupPn":              "supplierPartNumber",
            "mfgPartNumber":        "mfgPartNumber",
            "lotNumber":            "lotNumber",
            "modLinkSn":            "risn",
            // productGroup: "productGroup",
            // productSubgroup: "productSubgroup",
            "customerNumber":       "customerNumber",
            "salesOrderNumber":     "salesOrderNumber",
            "salesOrderLineNumber": "salesOrderLineNumber",
            // workSupervisor: "workSupervisor",
            "ncLotQty":             "lotQty",
            "ncQtyNc":              "qtyMrb",
            "ncQtyInsp":            "qtyInsp",
            "releaseNum":           "releaseNum",
            "ncPartCriticality":    "partCriticalityCode",
            "ncPriority":           "inspPriority",
            "ncBuyer":              "partBuyer"
        };
        propertyMap = new Map();
        for (const [key, value] of Object.entries(objMap)) {
            propertyMap.set(key, value);
          }
          
        // CH Sequence, Work Order Number, Part Number, Contract, Project, and Program Code
        let params: LinkedNcCreationParams = {
            "parentRecord":      riRecord,     //Object from where you want to copy data to NC identification
            "parentLines":       evaluations,       //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":       propertyMap,      //Map which map properties of two module
            "currentModule":     'RI',           //Module in which you are currently in
            "letterFieldName":   'letter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect": false,     //If you want to create CA using multiple letter then true, else false
            "defaultLine":       evaluations[0],     //allowLetterSelect is false than set the current line as default line
            "serialList":        mrbSerials && mrbSerials.length > 0 ? mrbSerials.map(assign => {
                let assignNew = lodash.cloneDeep(assign); assignNew.sn = assignNew.beginningSn; return assignNew;
            }) : null,
            "ncDataField":                 'riNcsn',       //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                this.isSerialControlled(mrbSerials),
            "lotControlled":               this.isLotControlled(mrbSerials),
            "selectLinesNotSerialNumbers": true,
            "selectedFailedCriteria":      this.selectedFailedCriteria,
            "transactionList":             this.getSelectedMrbSerials(),
            "moduleFk":                    1,
            "moduleRev":                   this.domain.riSetup.risetupSn,
            "moduleName":                  "RI",
            "moduleSn":                    this.domain.riSetup.risetupSn,
            "screenNameforCustomData":     "receivingInspectionIdentification",
            "inspOrigin":                   riRecord.inspOrigin
        };

        this.linkedNcCreationPrompt.loadComponent().then(element => {
            element.openLinkedNcCreationPrompt(params);
        });

        function getUniqueCriterias(criteriaList) {
            criteriaList.sort( ( a, b ) =>{
                let v1 = 0;
                if ( a.critCode > b.critCode ) {
                    v1 = 1;
                }
                if ( a.critCode < b.critCode ) {
                    v1 = -1;
                }
                if ( v1 === 0 ) {
                    let v2 = a.critSN - b.critSN;
                    if ( v2 === 0 ) {
                        if ( a.critType > b.critType ) {
                            return 1;
                        }
                        if ( a.critType < b.critType ) {
                            return -1;
                        }
                        return 0;
                    } else {
                        return v2;
                    }
                }
                return v1;
            } );

            var prevCrit = {};
            var uniqueCriteriaList = [];
            criteriaList.forEach( row => {
                var crit = {
                    "critCode": row.critCode,
                    "critSN":   row.critSN,
                    "critType": row.critType
                };
                var diff = !lodash.isEqual( crit, prevCrit );
                if ( diff ) {
                    prevCrit = crit;
                    uniqueCriteriaList.push( row );
                }
            } );

            return uniqueCriteriaList;
        }
    }

    isSerialControlled(mrbSerials) {
        let isSerialControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                let beginningSnValue = mrbSerials[index].beginningSn;
                if (beginningSnValue) {
                    beginningSnValue = mrbSerials[index].beginningSn.trim();
                }

                if (beginningSnValue && beginningSnValue.length > 0) {
                    isSerialControlled = true;
                    break;
                }
            }
        }
        return isSerialControlled;
    }

    isLotControlled(mrbSerials) {
        let isLotControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                if (mrbSerials[index].lotCode || mrbSerials[index].dateCode || mrbSerials[index].heatCode) {
                    isLotControlled = true;
                    break;
                }
            }
        }
        return isLotControlled;
    }

    createLinkedNcCallback(ncRecord, selectedRecords) {
        for (let assigned of this.getSelectedMrbSerials()) {
            if (!assigned.riNcsn) {
                assigned.riNcsn = ncRecord.ncsn;
            }
        }
        for (let criterion of this.selectedFailedCriteria) {
            criterion.childNcsn = ncRecord.ncsn;
            this.saveMultiRow([ criterion ]);
        }
        this.isInspectionComplete = false;
        this.saveRiResult();
        this.loadData();
        setTimeout(() => {
            this.uiRouter.stateService.go('app.nonconformance.ncidentification', { "ncsn": ncRecord.ncsn, "stateToReturn": this.tipSharedService.stateInfoService.getCurrentState() });
        }, 0);
    }

    // Standard Remarks
    openStandardRemarks() {
        // setTimeout(() => {
        //     angular.element('#memoTextQuery').modal('show');
        //     openMemoTextFindForm(this, "appliesToRiResult");
        // }, 0);
        //this.memoTextModuleType = "appliesToRiResult";
        //this.memoTextFindForm.showFindForm();
        this.memoTextFindForm.loadComponent().then(element=>{
            element.showFindForm(false);
        });

    }

    memoTextFindFormGridClickOK(e) {
        // angular.element("#memoTextQuery").modal("hide");
        let data = e.memoText;
        let attachmentGrp= e.attachmentGrp;
        let attachSetting = e.attachmentSettings;
        if (this.domain.modifiedRiIdentRec.riRecord.resultText) {
            this.domain.modifiedRiIdentRec.riRecord.resultText = data + this.domain.modifiedRiIdentRec.riRecord.resultText;
        } else {
            this.domain.modifiedRiIdentRec.riRecord.resultText = data;
        }
        this.setupAttachBars(this.inspectorsRemarksSettings);
        this.appendStandardTextAttach(attachSetting);
        this.valueChanged();
    }

    appendStandardTextAttach (attachSetting) {
        if ( attachSetting.attachmentGrp != 0 ) {
            let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = attachSetting.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = attachSetting.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = attachSetting.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.inspectorsRemarksSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.inspectorsRemarksSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.inspectorsRemarksSettings.attachmentGrp;

            this.tipSharedService.angularDataService.copyAttachments( copyAttachmentsDTO )
                .subscribe( result => {
                    this.domain.modifiedRiIdentRec.riRecord.attachmentGrp = this.inspectorsRemarksSettings.attachmentGrp = result;
                } );
        }
    }

    valueChanged() {
        if (this.domain.currentSelectedRI && this.domain.currentSelectedRI.risn && this.domain.lockedSn != this.domain.currentSelectedRI.risn) {
            this.lockRiRecord(this.domain.currentSelectedRI.risn);
        }
        this.domain.isResultsTabEdited = true;
        super.valueChanged();
    }

    initializeRiIdentificationFields() {
        let params: RIIdentificationRequestDTO = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        if (params.risn == null || params.risn == undefined) {
            params.risn = this.tipSharedService.stateInfoService.stateInfo.currentStateParams.risn;
        }
        return firstValueFrom(this.receivingInspectionService.getRIIdent(params)).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                // angular.element('#warningMessRiIdent').modal('show');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.formatDate(data.riRecord);
                this.domain.riIdentRec = data;
                if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                    this.domain.riIdentRec.calculatedShelfLifeExpirationDate = dateToFrmtDate(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                }
                this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec) ?? {};
                if (!this.domain.modifiedRiIdentRec.riRecord) {
                    this.domain.modifiedRiIdentRec.riRecord = {};
                }
                this.prevInspectorsAttachGrp = this.domain.modifiedRiIdentRec.riRecord.attachmentGrp;
                this.domain.currentSelectedRI = this.domain.riIdentRec.riRecord ?? {};
            }
        });
    }

    formatDate(riRecord) {
        riRecord.dateInsp = dateToFrmtDate(riRecord.dateInsp);
        riRecord.dateCreated = dateToFrmtDate(riRecord.dateCreated);
    }

    openZoomMemo( ) {
        this.inspectorRemarkElement = {
            "id":            "resultText",
            "isReadOnly":    this.fieldReadOnly,
            "dataSource":    this.domain.modifiedRiIdentRec.riRecord,
            "bindValue":     'resultText',
            "ngChangeEvent": this.inspectorRemarksTextEdit.bind(this),
        };

        this.zoomElement = this.inspectorRemarkElement;
        this.zoomMemo.loadComponent().then(element => {
            element.openZoomMemoForm( this.zoomElement );
        });

    }

    validateSerialNumForNC(mrbSerials, qtyInsp, qtyMrb) {
        let failedSerials = [];
        mrbSerials.forEach(serial => {
            // TWJ-4901 issue is one or the other serial numbers when trace by is lot could be null or blank string
            let index = this.selectedFailedCriteria.findIndex(row => ( (row.serialNum === serial.beginningSn) || ((row.serialNum == null || row.serialNum == "") && (serial.beginningSn == null || serial.beginningSn == ""))));
            if (index < 0) {
                failedSerials.push(serial.beginningSn);
            }
        });

        if (failedSerials.length > 0) {
            let warningMessage = this.getVariMessage('ONE_OR_MORE_SERIAL_NUMBERS_NOT_ASSOCIATED_TO_FAILED_CRITERIA_CODE');
            warningMessage += "\n";
            failedSerials.forEach(serial => warningMessage += "\n" + serial);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.actuallyGenerateNc(qtyInsp, qtyMrb, true);
                    }
                });
        } else {
            this.actuallyGenerateNc(qtyInsp, qtyMrb, true);
        }
    }

    markRiApproved() {
        this.saveRiResult(false, true);
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();

        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView, true);
        let inspectedQuantityView = uiLayoutUtils.getViewWithoutDataSources(this.inspectedQuantityView, true);
        let quantityView = uiLayoutUtils.getViewWithoutDataSources(this.quantityView, true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);

        let uiLayout = { "RIDrawerView": RIDrawerView, "inspectedQuantityView": inspectedQuantityView, "quantityView": quantityView, "criticalView": criticalView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     'RI',
            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                // angular.element('#warningMessRiIdent').modal('show');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    performMilStd1916Validation() {
        let isValid = true;
        let specificCriteriaList = this.riCriteriaRecordList;
        let failedcriteriaCodes = [];

        for (var i = 0; i < specificCriteriaList.length; i++) {
            if (specificCriteriaList[i].planCode == "1916" && specificCriteriaList[i].measurementType == "V" && specificCriteriaList[i].critIs100PctRequired == "T" && (specificCriteriaList[i].passQty + specificCriteriaList[i].failQty) < this.domain.riIdentRec.riRecord.lotQty) {
                failedcriteriaCodes = specificCriteriaList[i].critCode;
            }
        }
        if (failedcriteriaCodes.length > 0) {
            isValid = false;
            let warningMessage = this.vari[0].PREVENT_COMPLETION_1916.replace("%1%", failedcriteriaCodes);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    resetQuantitiesAndActionCode(): void {
        if(this.name == 'traceableResultRI') {
            this.resetTraceableRiQuantitiesAndActionCode();
        } else {
            this.resetNonTraceableQuantities();
        }
    }

    resetTraceableRiQuantitiesAndActionCode(): void {
        let currentTotalOpenQuantity: number = 0;
        this.domain.currentRITraceableResultList.forEach(item => {
            if(this.acceptingRiTransactPkList.includes(item.riTransactPk)) {
                currentTotalOpenQuantity = currentTotalOpenQuantity + item.qtySn;
                item.action = 'O';
            }
        });
        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyAccepted - currentTotalOpenQuantity);
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.roundDecimal(this.domain.modifiedRiIdentRec.riRecord.qtyOpen + currentTotalOpenQuantity);
    }

    resetNonTraceableQuantities(): void {
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen += this.changedNonTraceableOpenQuantity;
        this.quantities.qtyOpenNew = this.changedNonTraceableOpenQuantity;
        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted -= this.changedNonTraceableOpenQuantity;
        this.quantities.qtyAcceptedNew -= this.changedNonTraceableOpenQuantity;
        this.quantities.qtyAcceptedChanged -= this.changedNonTraceableOpenQuantity;
        this.changedNonTraceableOpenQuantity = 0;
    }

    updateDmWhereUsedList(): void {
        this.inspectorsRemarksAttachment.settings.prevAttachGrp = this.prevInspectorsAttachGrp;
        this.inspectorsRemarksAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.currentSelectedRI.partNumber,
            null, "Inspector Remarks", this.domain.currentSelectedRI.risn);
        this.faiScopeAttachment.settings.prevAttachGrp = this.faiScopeAttachment.settings.attachmentGrp;
        this.faiScopeAttachment.settings.attachmentGrp = this.riFirstArticle?.faiScopeAttachGrp;
        this.faiScopeAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.currentSelectedRI.partNumber,
            null, "Scope of First Article Inspection", this.domain.currentSelectedRI.risn);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.inspectorsRemarksAttachment, this.faiScopeAttachment]);
    }
}
