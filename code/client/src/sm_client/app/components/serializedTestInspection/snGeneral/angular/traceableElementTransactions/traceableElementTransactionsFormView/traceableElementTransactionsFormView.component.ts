// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { TraceableElementTransactionsFormViewService } from './traceableElementTransactionsFormView.service';
import { TraceableElementTransactionsDomain } from '../traceableElementTransactions.domain';
import $log from 'hlog';
import { StateParams } from "@uirouter/core";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import lodash from 'lodash';
import { dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { SnSpecInstructionsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/snSpecInstructionsResponseDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { GUiCustomRecords } from 'src/sm_client/app/common/dataservice/domain/gUiCustomRecords.model';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import nonconformanceFindForm from 'src/sm_client/app/components/common/nonconformanceFindForm/nonconformanceFindForm';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkShiftFindFormComponent, WorkShiftFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workShiftFindForm/workShiftFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { SFEToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model';
import { map } from 'rxjs/operators';
import { SFEToolUsageRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model';
import { LinkedNcCreationParams, SerialListType, TipLinkedNcCreationPromptComponent } from 'src/sm_client/app/components/tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component';
import { of } from 'rxjs';
import { MinStepSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { SnTransHistAudit } from 'src/sm_client/app/common/dataservice/domain/snTransHistAudit.model';
import { ShopFloorExecutionDomain } from 'src/sm_client/app/components/shopFloorExecution/shopFloorExecution.domain';
import { TraceElemTransactionsQueryResponseObj } from 'src/sm_client/app/common/dataservice/dto/traceElemTransactionsQueryResponseObj.model';

@Component({
    selector: 'traceable-element-transactions-form-view',
    templateUrl: './traceableElementTransactionsFormView.html'
})
export class TraceableElementTransactionsFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    traceableElementTransactionsFormViewService: TraceableElementTransactionsFormViewService;
    dataService: DataService;
    domain: TraceableElementTransactionsDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    stateParams: StateParams;
    isFromSfe: boolean;
    historyListGridContainer: string;
    historyListGenericName: string;
    @ViewChild("historyListDataGrid") historyListDataGrid: GridComponent;
    historyListGridHelper: GridHelper;
    sfeTimeLapseInfoGridContainer: string;
    sfeTimeLapseInfoGridGenericName : string;
    @ViewChild("sfeTimeLapseInfoDataGrid") sfeTimeLapseInfoDataGrid: GridComponent;
    sfeTimeLapseInfoGridHelper: GridHelper;
    shopToolsGridContainer: string;
    historyList: SnTransHistAudit[];
    shopToolsGridData: SFEToolUsageDTO[];
    @ViewChild("shopToolsDataGrid") shopToolsDataGrid: GridComponent;
    toolNumEntry: any;
    tempPercent: number;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    supplierMRUValues: string[];
    commentsAttachSettings: TipAttachmentSettings;
    commentsHistAttachSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    snSpecInstAttachSettings: TipAttachmentSettings;
    overrideAttachSettings: TipAttachmentSettings;

    isSfeReadOnly: boolean;
    dateUidConfirmed: string;
    dateModifiedString: string;
    snComments: string;
    snSpecInstText: string;
    customDataCaptureInstView: any[];
    customRecordDetail: GUiCustomRecords;
    snCommentsHist: string;
    traceElementTransHistoryListGridConfig: TipGridConfig<any>;
    selectedHistRec: any;
    siteCodeList: string[];
    focusId: string;
    modalYesEvent: any;
    shopToolsGridConfig: TipGridConfig<SFEToolUsageDTO>;
    customElementInstData: any;
    recordIsViewOnly: boolean;
    currentSnCustomData: any;
    customDataCalcGridData: any;
    currentCustomGrid: any;
    editCustomDataRow: any;
    elementIdSn: number;
    sfeDomain: ShopFloorExecutionDomain;
    numOfCustomRows: any;
    customDataCalculationElements: any[];
    elementIdtoCustomElement: any;
    groupNoToAssetVal: any[];
    groupToRequiredAssetValMap: any;
    timeLapseInfoGridDataCollection: any;
    timeLapseInfoGridConfig: TipGridConfig<any>;
    record: TraceElemTransactionsQueryResponseObj;
    warningMessOkEvent: any;
    @ViewChild("snCommentsContainer") snCommentsContainer: DxHtmlEditorComponent;
    @ViewChild("snCommentsHistContainer") snCommentsHistContainer: DxHtmlEditorComponent;
    @ViewChild("commentsAttachComponent") commentsAttachComponent: TipAttachmentBarComponent;
    @ViewChild("snSpecInstAttachComponent") snSpecInstAttachComponent: TipAttachmentBarComponent;
    @ViewChild("visibleAttachmentComponent") visibleAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild("overrideAttachComponent") overrideAttachComponent: TipAttachmentBarComponent;
    @ViewChild("commentsHistAttachComponent") commentsHistAttachComponent: TipAttachmentBarComponent;
    
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(e: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(e);
    }

    workShiftFindForm = new LazyLoadedChildHelper<WorkShiftFindFormComponent>();
    @ViewChild(WorkShiftFindFormComponent) set workShiftFindFormInit(element: WorkShiftFindFormComponent) {
             this.workShiftFindForm.componentSetter(element);
    }

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindFormComponent.componentSetter(element);
    }

    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindFormComponent.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        this.defectCodeFindFormComponent.componentSetter(element);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    @ViewChild(NonconformanceFindFormComponent) set nonconformanceFindFormInit(element: NonconformanceFindFormComponent) {
        this.nonconformanceFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    @ViewChild(TipLinkedNcCreationPromptComponent) set linkedNcCreationPromptInit(element: TipLinkedNcCreationPromptComponent) {
        this.linkedNcCreationPrompt.componentSetter(element);
    }


    fldName: string;
    lookupParams: any;
    
    constructor(traceableElementTransactionsFormViewService: TraceableElementTransactionsFormViewService,
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService, sfeDomain: ShopFloorExecutionDomain) {
        super("traceableElementTransactionsFormView", tipSharedService.dataService, tipSharedService.uiRouter, traceableElementTransactionsDomain, tipSharedService);

        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.domain = traceableElementTransactionsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.record = {};
        this.toolNumEntry = this.getToolNumEntry();
        this.sfeDomain = sfeDomain;
    }

    ngAfterViewInit(): void {
        let self = this;
        this.historyListGridHelper = new GridHelper(this.dataService, this.historyListGridContainer, this.historyListGenericName, this.historyListDataGrid.getGridInstance());

        this.sfeTimeLapseInfoGridHelper = new GridHelper(this.dataService, this.sfeTimeLapseInfoGridContainer, this.sfeTimeLapseInfoGridGenericName, this.sfeTimeLapseInfoDataGrid.getGridInstance());

        this.setEditorConfigSnComm();
        this.setEditorConfigCommHist();

        this.setupAttachBars(self.commentsAttachSettings);
        this.setupAttachBars(self.snSpecInstAttachSettings);
        this.setupAttachBars(self.visibleAttachmentSettings);
        this.setupAttachBars(self.commentsHistAttachSettings);
        this.setupAttachBars(self.overrideAttachSettings);
        this.domain.allAttachmentBarSettings = [
            this.commentsAttachComponent
            // this.snSpecInstAttachSettings,
            // this.visibleAttachmentSettings,
            // this.commentsHistAttachSettings,
            // this.overrideAttachSettings
        ];
    }

    ngOnInit(): void {
        super.onInit();

        this.isFromSfe = this.tipSharedService.stateInfoService.stateInfo.currentState.includes("sfetransaction");

        this.historyListGridContainer = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = this.enums.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = this.enums.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.historyList = [];
        this.shopToolsGridData = [];
        this.tempPercent = 100.00

        if (!this.vari) {
            this.initLanguage();
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', ()=> {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain,  'RECORD_CHANGED', ()=> {
            self.loadData();
        } );

        this.subscribeToEventQueueService(this.domain,  'OPERATION_CHANGED', () => {
            if (this.domain.isShopFloorTransaction) {
                this.uiRouter.stateService.go('app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist');
            }
        } );

        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.commentsHistAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.snSpecInstAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "attachmentGrpList":   null,
            "insertFileOnly":      true
        };

        this.overrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        // $scope.checkBoxToggled = function (e) { //*TODO
        //     $log.info(e);
        //     if (e.value == undefined) {
        //         /**
        //          * Return - in this case, else we get into a loop
        //          *  and go out of stack.
        //          */
        //         return;
        //     }
        //     if (e.previousValue) {
        //         /** Handles the case when the previous value is true */
        //         $("#" + e.element.context.id).dxCheckBox({
        //             "value": false
        //         });
        //     } else {
        //         if (e.previousValue === false) {
        //             /** Handles the case when the previous value is defined and is false */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": undefined
        //             });
        //         } else {
        //             /** Handles the case when the previous value is undefined */
        //             $("#" + e.element.context.id).dxCheckBox({
        //                 "value": true
        //             });
        //         }
        //     }
        // };

        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("traceableElementTransactionsFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.stateParams = this.tipSharedService.uiRouter.globals.params;
        if (this.stateParams.ncsn && this.stateParams.ncsn > 0 && this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.nonconformance")) {
            self.loadData();
            this.updateRecordAndSave(this.stateParams.ncsn);
        }

        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    saveData(): void {
        if (this.validationCheck()) {
            return;
        }
        // Add your save data logic here

        // use following methods to update/push data in grid and change record after saving
        // record is the record which has been just saved
        //this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
        //this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.record);
        this.domain.clearFlags();
    }


    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    // filterBy(record, item): boolean {
    //     // return item.countryCode == record.countryCode;
    // }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxAngularService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.domain.originalRecord = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    //*Old Codes */
    loadData() {
        this.isSfeReadOnly = false;
        if (this.domain.currentSelectedRecord) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);//TODO
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp;
            this.convertDate(this.record);
        } else {
            this.record = {};
            this.commentsAttachSettings.attachmentGrp = 0;
        }
        if (this.domain.isShopFloorTransaction) {
            this.isSfeReadOnly = true;
        }
        this.commentsAttachSettings.isViewOnly = this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
        if (this.record.overrideBy) {
            this.overrideAttachSettings.attachmentGrp = this.record.overrideAttachmentGrp;
        } else {
            this.overrideAttachSettings.attachmentGrp = 0;
        }
        if (this.record.partNumber) {
            this.getItemType(this.record.partNumber);
        }
        this.loadCommentsData();
        this.loadOverrideTextData();
        this.loadSpecInsData();
    }

    convertDate(record) {
        this.dateUidConfirmed = dateToFrmtDateDetailed( record.dateUidConfirmed );
        this.dateModifiedString = dateToFrmtDateDetailed(record.dateModified) ;
        this.record.opdatetime = frmtDateToDate( record.opdatetime );//*TODO
    }

    loadCommentsData() {
        if (this.record) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.transHistMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.record.commentText = this.snComments;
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

    loadOverrideTextData() {
        if (this.record && this.record.overrideBy) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.overrideMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.record.overrideText = data.text;
                        } else {
                            this.record.overrideText = "";
                        }
                    });
            } else {
                this.record.overrideText = "";
            }
        } else {
            this.record.overrideText = "";
        }
    }

    snCommentAttachmentSaveEvent(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    commentChanged() {
        this.record.commentText = this.snComments;
        this.record.isCommentRevised = "T";
        this.domain.recordIsEdited();
    }

    loadSpecInsData() {
        this.snSpecInstAttachSettings.attachmentGrpList = [0];
        this.visibleAttachmentSettings.attachmentGrpList = [0];
        if (this.record && this.record.snsn && this.record.businessUnit) {
            let params = {
                "revision":     this.record.revision,
                "businessUnit": this.record.businessUnit,
                "snsn":         this.record.snsn
            };
            this.traceableElementTransactionsFormViewService.getSnSpecInstructionsForSnTransHist(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let specInsData = data ? data : null;
                    this.loadSnSpecInstructionsData(specInsData);
                }
            });
        }
    }

    loadSnSpecInstructionsData(specInsData: SnSpecInstructionsResponseDTO) {
        if (specInsData) {
            this.snSpecInstAttachSettings.attachmentGrpList = specInsData.attachmentGrpList;
            this.visibleAttachmentSettings.attachmentGrpList = specInsData.attachmentGrpViewableList;
            this.snSpecInstText = specInsData.snSpecTextHtml;
            this.customDataCaptureInstView = specInsData.elements;
            this.customRecordDetail = specInsData.customRecordDetail;
            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }
            this.getSavedElementsInstData(this.record.snsn);
        }
    }

    openAuditTrail() {
        if (this.domain.currentSelectedRecord) {
            let params: GetTraceStatusInternCustSnRelHistRequestDTO = {
                "snsn":         this.domain.currentSelectedRecord.snsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.traceableElementTransactionsFormViewService.getTraceElementTransactionsAuditTrail(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    showModal("#traceElementTransAuditModal");
                    this.commentsHistAttachSettings.attachmentGrp = 0;
                    this.snCommentsHist = "";
                    this.traceElementTransHistoryListGridConfig = this.getHistoryListGridConfig();
                    this.historyList = data.snTransHistAuditList || [];
                    this.historyListDataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getListGridColumns( this.vari[0] );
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
        gridConfig.paging = {
            pageSize: 10
        };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            this.selectedHistRec = e.data ? e.data : null;
            if (e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistCommentsData();
            }
        };
        gridConfig.stateStoring = this.historyListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.historyListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadHistCommentsData() {
        this.commentsHistAttachSettings.attachmentGrp = 0;
        if (this.selectedHistRec) {
            this.commentsHistAttachSettings.attachmentGrp = this.selectedHistRec.attachmentGrp;
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.selectedHistRec.transHistMtsn,
                "businessUnit": this.selectedHistRec.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snCommentsHist = data.memoHtml;
                        } else {
                            this.snCommentsHist = "";
                        }
                    });
            } else {
                this.snCommentsHist = "";
            }
        } else {
            this.snCommentsHist = "";
        }
    }

    openPartNumberFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.record.partNumber = selectedRows[0].partNumber;
                this.record.itemType = selectedRows[0].itemType;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "COMP") {
                this.record.component = selectedRows[0].partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openWorkOrderFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent'); //*TODO
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.record.workOrder = selectedListRow.workOrder;
                this.record.partNumber = selectedListRow.partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "PWO") {
                this.record.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openOperationFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.lookupParams = {
            "appliesTo": []
        };
        this.operationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    selectOperationFind(selectedListRows: OperationFindFormEvent) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.record.opControlInspection = selectedListRows[0].opControlInspection;
                this.record.opControlManufacturing = selectedListRows[0].opControlManufacturing;
                this.record.opControlOsp = selectedListRows[0].opControlOsp;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "NOC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openLocationFindFormModal() {
        let params = { "moduleType": "SN" };
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(params);
        });
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.locateCode = selectedRows[0].locateCode;
            this.domain.recordIsEdited();
        }
    }

    openProjectFindFormModal() {
        this.projectFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.project = selectedRows[0].project;
            this.record.contract = selectedRows[0].contract;
            this.record.priorityRating = selectedRows[0].priorityRating;
            this.domain.recordIsEdited();
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.record.workCenter = selectedListRow[0].workCenter;
            this.domain.recordIsEdited();
        }
    }

    openWorkShiftForm() {
        this.workShiftFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workShiftFindFormGridClickOK(selectedRows:  WorkShiftFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.workShift = selectedRows[0].workShift;
            this.domain.recordIsEdited();
        }
    }

    openFactoryFindFormModal() {
        this.factoryFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.factoryCode = selectedRows[0].factoryCode;
            this.domain.recordIsEdited();
        }
    }

    openDefectCodeFindFormModal() {
        this.defectCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    defectCodeFindFormGridClickOK(selectedRows: DefectCodeFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.defectnum = selectedRows[0].defectCode;
            this.domain.recordIsEdited();
        }
    }

    openSupplierFindFormModal() {
        this.supplierFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        if (supplierRowData) {
            this.record.compvend = supplierRowData[0].supplierNumber;
            this.updateSiteCode();
            this.domain.recordIsEdited();
        }
    }

    updateSiteCode () {
        if (this.record.compvend) {
            this.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.compvend) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.compvend
            };
            this.traceableElementTransactionsFormViewService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.record.siteCode && this.siteCodeList.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
    }

    setEditorConfigSnComm(){
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
        };
        setHtmlConfigToComponent(this.snCommentsContainer, editorConfig);
    }

    isCommentsReadOnly() {
        return this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
    }

    // getEditorConfigSpecIns() {//TODO
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'snSpecInstText',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    setSpecInst() {
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
        }

        const div = document.createElement('div');
        div.className = 'col-md-12';
        div.innerHTML = lodash.cloneDeep(this.snSpecInstText);
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
            //$("#opInstDiv").html("");
            document.getElementById('opInstDiv').appendChild(div);
        }
    }

    buildCustomDataElements() {
        this.setSpecInst();
        let addedData = [];
        if (this.customDataCaptureInstView != null) {
            this.customDataCaptureInstView.forEach(element => {
                if (addedData.includes(element.elementId)) {
                    return;
                }
                addedData.push(element.elementId);
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = element.isRequired === "T" ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (this.domain.sfeViewOnly || this.recordIsViewOnly) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEventName = 'stampClickEvent';
                element.stopStampClickEventName = 'stopStampEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementInstData';
                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                element.bindValue = element.elementId;
                element.bindValue2 = element.elementId + 'ev2';
                element.bindValue3 = element.elementId + 'ev3';

                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                //Convert String to JSON object
                if (element.attributes &&
                                element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                    lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(); //*TODO
                }
                if (element.elementType === 'spcDataEntry') {
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    //element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);//*TODO
                    element.spcDataEntryListConfig = GridComponent.getGridDefaultConfig(element.spcDataEntryListContainer);
                    element.spcDataEntryCanEdit = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }

                if (element.elementType === 'timeLapseEvent') {
                    if (this.isFromSfe && this.sfeDomain.currentOperationInfo) {
                        var dataFetchParams = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.sfeDomain.currentOperationInfo.operation.goperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.sfeDomain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                            "workOrder":      this.sfeDomain.selectedWorkOrderData.workOrder,
                            "snsn":           this.elementIdSn,
                            "screenName":     "specificInstructions"
                        };
                        this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridData(dataFetchParams).subscribe(data => {
                            // if (data.message) {
                            //     this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            //     angular.element('#sfeWarningMess').modal('show');
                            // } else {
                            //     var endTime = this.customElementData[element.bindValue];
                            //     element.dateTimeRow = data.dateTimeRow;
                            //     if (data.completionDate) {
                            //         element.dateTimeRow.completionDate =frmtDateToDate(data.completionDate);
                            //     }
                            //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            //     if (endTime) {
                            //         this.setTimeLapseGridDuration(data.gridRows, endTime,frmtDateToDate(data.completionDate));
                            //     }
                            //     //element.infoGridData = data.gridRows || [];
                            //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                            // }

                            if (data.message) {
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                               showModal('#sfeInstWarningMess');
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                        });
                    }
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
                    var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = lodash.cloneDeep(gridData);
                    this.currentCustomGrid[element.id] = lodash.cloneDeep(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }
                if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.dataService.getGUiAssetSpecData(getAssetSpecParam).then(data => {
                        if (data.data.message) {
                            let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.messageDialogBoxAngularService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupNoToAssetVal = [];
                            this.groupToRequiredAssetValMap = {};
                            if (data.data.assetSpecData && data.data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
                                            this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        }
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                    }
                                });
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = lodash.cloneDeep(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEventName = 'assetNumberLostFocus';
                                    elem.ngfocusEventName = 'assetNumberGotFocus';
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo);
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = lodash.cloneDeep(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(subElements);
                            element.subElements = subElements;
                        }
                    });
                    // element.ngBlurEventName = 'assetNumberLostFocus';
                    // element.ngfocusEventName = 'assetNumberGotFocus';
                    // element.maxlength = 32;
                    // element.hasValidInput = true;
                    // element.labelOrig = element.label;
                    // let label = "";
                    // let spec = '';
                    // if (element.assetInputType === "assetNumber" ) {
                    //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            let self = this;
            var fillElements = document.getElementsByClassName("customElement");
            for (var n = 0; n < fillElements.length; n++) {
                // if (fillElements[n].id != 0) { //*TODO
                //     let html = angular.element(`<span *ngFor="let element of customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                //     //let element = document.getElementById(fillElements[n].id);
                //     if (isNaN(fillElements[n].id)) {
                //         html = angular.element(`<span *ngFor="let element of customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
                //         <button class="btn btn-primary" *ngIf="element.toleranceValidation == 'P'" (click)="getDataSegmentSupOverrideList(element, true)">{{vari[0].VIEW_OVERRIDE}}</button><br>
                //         <tipqaui element="element" lang="vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                //     }
                //     let element = fillElements[n];
                //     element = angular.element(element);
                //     element.append(html);
                //     html = self.$compile(html)(self.$scope);
                // }
                if (this.getElementIdFromID(fillElements[n].id) != 0) { //*TODO
                    let html = `<span *ngFor="let element of customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tip-qa-ui [lang]="vari[0]" [element]="element"></tip-qa-ui>${this.extraElementArguments()}</span>`;
                    if (isNaN(this.getElementIdFromID(fillElements[n].id))) {
                        html = `<span *ngFor="let element of customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
                        <button class="btn btn-primary" *ngIf="element.toleranceValidation == 'P'" (click)="getDataSegmentSupOverrideList(element, true)">{{vari[0].VIEW_OVERRIDE}}</button><br>
                        <tip-qa-ui [lang]="vari[0]" [element]="element"></tip-qa-ui>${this.extraElementArguments()}</span>`;
                    }
                    let element = document.getElementById(fillElements[n].id);
                    element.append(html);
                }
            }
            this.domain.customElementsUpdated = false;
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView);
        }
    }

    getAttachmentSettings() { //TODO
        let attachmentSetting = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    getElementIdFromID(id) {//TODO
        return id && isNaN(id) ? id.split('-', 1)[0] : id;
    }

    sortCustomDataByDisplayOrder(gridData) {//TODO
        var i = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (a.displayOrder < b.displayOrder) {
                    return -1;
                }
                if (a.displayOrder > b.displayOrder) {
                    return 1;
                }
                return 0;
            });
        }
        return gridData;
    }

    extraElementArguments() {
        let string = `
        <div class="margin-btn-rows" style="margin:5px;" *ngIf="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label (focus)="helpModalListener(vari[0].OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label (focus)="helpModalListener(vari[0].STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" [readonly]="true" [(ngModel)]="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-4">
                    <tip-date-field className="col-sm-12" type="datetime" [readOnly]="true" [(value)]="element.dateTimeRow.completionDate"></tip-date-field>
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label (mouseenter)="openHelpInfo('End_Time', vm)" (mouseleave)="cleanHelpTimer(timer)">{{vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <tip-date-field className="col-sm-12" type="datetime" [readOnly]="!element.dateTimeRow.completionDate" [(value)]="customElementInstData[element.id]" min="1900-01-01" max="9999-12-31"></tip-date-field>
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" *ngIf="!customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" (click)="element.startStampClickEvent(element)">
                                {{vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" *ngIf="customElementInstData[element.id]" [disabled]="isTimeLapseEndTimeStampDisabled()" (click)="element.startStampClickEvent(element)">
                                {{vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tip-grid-angular #sfeTimeLapseInfoDataGrid
                        [gridContainer]="sfeTimeLapseInfoGridContainer + element.id"
                        [gridConfig]="timeLapseInfoGridConfig"
                        [results]="timeLapseInfoGridDataCollection[element.id]" 
                        [stateGenericName]="sfeTimeLapseInfoGridGenericName" 
                        [lang]="vari[0]"
                        [gridHelper]="sfeTimeLapseInfoGridHelper"
                    >
                    </tip-grid-angular>
                </div>
            </div>
        </div>`;
        return string;
    }

    getTimeLapseInfoGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeTimeLapseInfoGridContainer);
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridColumns(this.vari[0]);
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 150;
        return gridConfig;
    }

    setStatusTimeLapseBatchSelectList(timeLapseOperationDataList, timeLapseBatchSelectList) {
        timeLapseBatchSelectList.forEach(row => {
            row.startDateTime = frmtDateToDate(row.startDateTime);
            let index = timeLapseOperationDataList.findIndex(x => x.opCollectionBatchNumber === row.batchNumber);
            if (row.status === "C" && index > -1) {
                row.status = "Complete";
            } else {
                row.status = "Open";
            }
        });
    }

    updateTimeLapseView() {
        this.timeLapseInfoGridDataCollection =  {};
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        if (this.sfeDomain.copyOfSelectedTimeLapseBatchRec) {
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = lodash.cloneDeep(this.sfeDomain.copyOfSelectedTimeLapseBatchRec);
            this.sfeDomain.copyOfSelectedTimeLapseBatchRec = null;
        }
        let tempTimeLapseBatchData = null;
        if (this.sfeDomain.currentSelectedBatch && this.sfeDomain.currentSelectedBatch.batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.sfeDomain.currentSelectedBatch.batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.sfeDomain.currentSelectedTimeLapseBatchRecord) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.sfeDomain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = frmtDateToDate(this.sfeDomain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.sfeDomain.currentSelectedBatch.quantity = this.sfeDomain.currentSelectedTimeLapseBatchRecord.quantity;
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (this.isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch.batchNumber));
            if (!this.objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.sfeDomain.customElementsInstDataFromDb && this.sfeDomain.currentSelectedBatch
            && this.sfeDomain.currentSelectedBatch.batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.sfeDomain.customElementsInstDataFromDb.find(item => item.elementId == this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.sfeDomain.currentSelectedBatch.batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, this.customDataCaptureInstView[this.domain.timeLapseElementIndex], this.customElementInstData);
            }
        }
    }

    populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, timeLapseElement, savedDataObject) {
        var endDate = frmtDateToDate(timeLapseDataSavedValue.dateValue);
        savedDataObject[timeLapseDataSavedValue.elementId] = endDate;
        if (timeLapseElement.dateTimeRow && timeLapseElement.dateTimeRow.completionDate) {
            this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[timeLapseDataSavedValue.elementId], endDate, timeLapseElement.dateTimeRow.completionDate);
        }
    }

    getTimeLapseDuration (endTime, completionDate) {
        if (endTime != null && completionDate != null) {
            return Math.round((endTime - completionDate) / (1000 * 60));
        }
        return null;
    }

    setTimeLapseGridDuration(gridData, endTime, completionDate) {
        var duration = this.getTimeLapseDuration(endTime, completionDate);
        if (duration !== null && duration < 1) {
            duration = 1;
        }
        gridData.forEach(row => {
            row.duration = duration;
        });
    }

    setTimeLapseAttributeValuesToGridRows(list, eventAttribute) {
        list = list.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);
        var eventGridRows = JSON.parse(eventAttribute);
        if (eventGridRows.length > 1 && list != null) {
            for (var i = 0; i < list.length; i++) {
                var item = list[i];
                if (i < eventGridRows.length - 1) {
                    item.minDuration = eventGridRows[i + 1].minDuration || null;
                    item.maxDuration = eventGridRows[i + 1].maxDuration || null;
                    item.warnMinutes = eventGridRows[i + 1].warnMinutes || null;
                }
            }
        }
    }

    getMinStepSn(groupManagementInfo) {
        let stepSn = this.objectIsEmpty(groupManagementInfo) ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : groupManagementInfo.stepSn;
        if (stepSn) {
            let params: MinStepSnRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepSn : this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    return data.stepSn;
                }
            });
        }
    }

    getSavedElementsInstData(snTransHistSn) {
        let elementIdList = [];
        if (this.customDataCaptureInstView) {
            for (let key in this.customDataCaptureInstView) {
                if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                    elementIdList.push(this.customDataCaptureInstView[key].elementId);
                }
            }
        }

        if ((this.isFromSfe && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn)
        || (!this.isFromSfe && this.record.operationStepSn)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       this.isFromSfe ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : this.record.operationStepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    showModal('#sfeWarningMess')
                } else {
                    this.elementIdSn = data.stepSn;
                    return this.getSavedElementsInstDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
                }
            });
        } else {
            this.setSpecInst();
        }
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            return this.traceableElementTransactionsFormViewService.getSavedCustomElementDataForSn(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    showModal('#sfeInstWarningMess');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        // this.customDataCaptureInstView = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        this.customElementInstData = {};
                        this.buildCustomDataElements();
                        this.updateInstView(data.customElementsData);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    } else {
                        this.setSpecInst();
                    }
                }
            });
        }
    }

    getItemType (partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.record.itemType = data.data.itemMaster.itemType;
                }
            });
        }
    }

    updateInstView(dataFromDb) {
        // this.customElementInstData = {};
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId) { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                    }); //TODO
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = lodash.cloneDeep(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    }); //TODO
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementInstData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    //this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId); //TODO
                                }
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementInstData[dataFromDb[i].elementId] = endDate;
                                if (this.customDataCaptureInstView[i].dateTimeRow && this.customDataCaptureInstView[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, this.customDataCaptureInstView[i].dateTimeRow.completionDate);
                                } 
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementInstData[key] = row.assetValue;
                                        });
                                    }
                                }
                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }
            }
        }
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureInstView);

        super.setScreenViewOnly([ this.customDataCaptureInstView ]);

        // this.customDataCalcIndex = 0;
        // this.customDataCalc();
    }

    getMemoTextByMtsn(mtsn: number) {//TODO
        let params: MemoRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "moduleType": 'SI',
            "rStatus": 'A',
            "mtsn": mtsn
        };
        return firstValueFrom(this.traceableElementTransactionsFormViewService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    // getEditorConfigCommHist() { TODO
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'snCommentsHist',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    setEditorConfigCommHist() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        setHtmlConfigToComponent(this.snCommentsHistContainer, editorConfig);
    }

    generateNcStart(record) {
        let propertyMap: Map<string, string> = new Map( [
            ["modLinkSn",     "snsn"],
            ["workOrder",    "workOrder"],
            ["ncPn",          "partNumber"],
            ["ncPnRev",      "inspectPartRevision"],
            ["operationCode", "operation"],
            ["stepOrder",    "stepOrder"],
            ["stepOrderSub", "stepOrderSub"],
            ["ncLotQty",      "1"],
            ["ncQtyNc",     "1"],
            ["ncQtyInsp",     "0"]
        ]);

        let evaluations = [];
        if (evaluations.length == 0) {
            evaluations.push({
                "letter":     'A',
                "defectCode": "",
                "ncDesc":     ""
            });
        }
        if (evaluations.length == 1) {
            evaluations[0].letter = 'A';
            evaluations[0].defectCode = record.defectnum ? record.defectnum : "";
            evaluations[0].defectQty = record.defectQty ? record.defectQty : null;
        }

        let serialList: SerialListType = [];
        serialList.push({"sn": record.serialnum});

        let params: LinkedNcCreationParams = {
            "parentRecord":                record, //Object from where you want to copy data to NC identification
            "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":                 propertyMap, //Map which map properties of two module
            "currentModule":               'SN', //Module in which you are currently in
            //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
            "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default lines
            "serialList":                  record.serialnum ? serialList : null,
            "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                record.serialnum ? true : false,
            "lotControlled":               false,
            "selectLinesNotSerialNumbers": true,
            "screenName":                  "TRACEABLE_ELEMENT_TRANSACTIONS",
            "isFromSfe":                   this.isFromSfe
        };
        setTimeout(() => {
            this.linkedNcCreationPrompt.loadComponent()
                .then(element => element.openLinkedNcCreationPrompt(params))
        }, 0);
    }

    updateRecordAndSave(ncsn) {
        this.record.ncsn = ncsn;
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.record);
        this.domain.dispatchEvent('UPDATE_RECORD_AND_SAVE'); //TODO
    }

    getToolNumEntry() {
        return {
            //"toolNumEntry": {//TODO
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            //}
        };
    }

    shopData() {
        if (this.record && (this.record.workOrder || this.record.partNumber)) {
            let params: SFEToolUsageRequestDTO = {
                "operationCode": this.record.operation ? this.record.operation : null,
                "stepOrder":     this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub":  this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "partNumber":    this.record.partNumber ? this.record.partNumber : null,
                "workOrder":     this.record.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.traceableElementTransactionsFormViewService.getShopRecordToolsData(params)
                .subscribe(data => {
                    $log.info('get shopTools Data: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        showModal("#assetUsageModal");
                        if (data.sfeToolUsage) {
                            this.shopToolsGridData = data.sfeToolUsage;
                            // this.domain.setSnSetup(data.data.snSetup);
                        } else {
                            this.shopToolsGridData = [];
                        }
                        this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    }
                });
        } else {
            showModal("#assetUsageModal");
            this.shopToolsGridData = [];
            this.shopToolsGridConfig = this.getShopToolsGridConfig();
        }
    }

    getShopToolsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.shopToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getShopDataCollectionGridColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.domain.snSetupObj.gageValidate).subscribe(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = validation.message;
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    showModal('#warningMessYesNo');
                } else {
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData);
            }
        });
    }

    validateToolNumber(toolNum, toolUsage, gageValidate) {
        // var deferred = this.$q.defer(); //TODO
        // let validation = {};
        // const dupExits = toolUsage.some(row => {
        //     return (row.toolNum === toolNum);
        // });

        // if (dupExits) {
        //     validation.validated = false;
        //     validation.message = "The Tool " + toolNum + ", has already been entered.";
        //     validation.askToContinue = false;
        //     validation.toolNumDesc = "";
        //     deferred.resolve(validation);
        // } else {
        //     this.doToolValidation(toolNum, gageValidate).then(result => {
        //         deferred.resolve(result);
        //     });
        // }
        // return deferred.promise;
        let validation: any = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });
        if (dupExits) {
            validation.validated = false;
            validation.message = "The Tool " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            return of(validation);
        } 
        return this.doToolValidation(toolNum, gageValidate).pipe(map(result => result));
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let newTool:SFEToolUsageDTO = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        null, //TODO
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.record.partNumber ? this.record.partNumber : null,
            "workOrder":       this.record.workOrder ? this.record.workOrder : null,
            "operation":       this.record.operation ? this.record.operation : null,
            "stepOrder":       this.record.stepOrder ? this.record.stepOrder : null,
            "stepOrderSub":    this.record.stepOrderSub ? this.record.stepOrderSub : null,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).pipe(map(result => {
            if (result.sfeToolUsageDTO) {
                shopToolsGridData.push(result.sfeToolUsageDTO);
            }
        })).subscribe(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
        });
    }

    doToolValidation(toolNum: string, gageValidate: string) {
        //call server to validate tool and skill.
        return this.traceableElementTransactionsFormViewService.validateToolNumber(toolNum, gageValidate).pipe(map(result => {
            return { "validated": result.validated, "message": result.message, "askToContinue": result.askToContinue, "toolNumDesc": result.toolNumDesc };
        }));
    }

    saveTool(sfeToolUsageRec: SFEToolUsageDTO) {
        return this.traceableElementTransactionsFormViewService.sfeSaveTool(sfeToolUsageRec).pipe(map(result => result));
    }

    deleteTool() {
        let dataGrid = this.shopToolsDataGrid.getGridInstance();
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData);
        }
    }

    deleteToolData(toolNum, shopToolsGridData) {
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params: SFEToolUsageDTO = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.record.operation ? this.record.operation : null,
                "stepOrder":    this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub": this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "businessUnit": this.userData.businessUnit
            };
            this.traceableElementTransactionsFormViewService.sfeDeleteTool(params).subscribe(result => result); //Delete from database. //TODO
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    modalContinue() { //TODO
        hideModal('#warningMessYesNo');
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
        this.modalYesEvent = null;
        //this.doFocus();
    }

    warningMessOkClick() { //TODO
        // if (this.isToolsValidationFail) {
        //     angular.element("#assetUsageModal").modal("show");
        // }
        // this.warningMessOkEvent();
        // this.warningMessOkEvent = this.defaultWarningOkEvent;

        let action = this.warningMessOkEvent;
        this.warningMessOkEvent = null;
        if (action) {
            action();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    formKeyForRecordAssetDataSegment(elementId, groupNo) {
        let key = {
            "elementId": elementId,
            "groupNo":   groupNo
        };
        return JSON.stringify(key);
    }

    setHasCustomElementData(moduleFk, moduleRev, moduleName) {
        this.domain.hasCustomElement = {
            "moduleFk":   moduleFk,
            "moduleRev":  moduleRev,
            "moduleName": moduleName
        };
    }

    isTraceElemTransactionsViewOnly() {
        this.sfeDomain.userHasSkill = true; //TODO
        let isViewOnly = false;
        if ((this.domain.accessType != null && this.domain.accessType != 'E') || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus != 'A'
            || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || !this.sfeDomain.userHasSkill) {
            isViewOnly = true;
        }
        return isViewOnly;
    }
}

