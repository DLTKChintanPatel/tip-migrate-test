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
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import lodash from 'lodash';
import { dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { SnSpecInstructionsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/snSpecInstructionsResponseDTO.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { GUiCustomRecords } from 'src/sm_client/app/common/dataservice/domain/gUiCustomRecords.model';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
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
    newTraceableElementTransactionsRecord: any;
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
    historyList: any[];
    shopToolsGridData: any[];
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
    customDataCaptureInstView: CustomElementDTO[];
    customRecordDetail: GUiCustomRecords;
    snCommentsHist: string;
    traceElementTransHistoryListGridConfig: TipGridConfig<any>;
    selectedHistRec: any;
    siteCodeList: string[];
   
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

    fldName: string;
    lookupParams: any;
    
    constructor(traceableElementTransactionsFormViewService: TraceableElementTransactionsFormViewService,
            traceableElementTransactionsDomain: TraceableElementTransactionsDomain, tipSharedService: TipSharedService) {
        super("traceableElementTransactionsFormView", tipSharedService.dataService, tipSharedService.uiRouter, traceableElementTransactionsDomain, tipSharedService);

        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.domain = traceableElementTransactionsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.domain.originalRecord = {};
    }

    ngAfterViewInit(): void {
        this.historyListGridHelper = new GridHelper(this.dataService, this.historyListGridContainer, this.historyListGenericName, this.historyListDataGrid.getGridInstance());

        this.sfeTimeLapseInfoGridHelper = new GridHelper(this.dataService, this.sfeTimeLapseInfoGridContainer, this.sfeTimeLapseInfoGridGenericName, this.sfeTimeLapseInfoDataGrid.getGridInstance());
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
        this.toolNumEntry = this.getToolNumEntry();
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

        this.setupAttachBars(self.commentsAttachSettings);
        this.setupAttachBars(self.snSpecInstAttachSettings);
        this.setupAttachBars(self.visibleAttachmentSettings);
        this.setupAttachBars(self.commentsHistAttachSettings);
        this.setupAttachBars(self.overrideAttachSettings);
        this.domain.allAttachmentBarSettings = [
            this.commentsAttachSettings,
            // this.snSpecInstAttachSettings,
            // this.visibleAttachmentSettings,
            // this.commentsHistAttachSettings,
            // this.overrideAttachSettings
        ];

        // $scope.checkBoxToggled = function (e) { //TODO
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
            //this.updateRecordAndSave(this.stateParams.ncsn); //TODO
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
        //this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
        //this.codeMaintenanceFormViewComponent.changeRecordTo(record);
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
            this.domain.originalRecord = this.domain.currentSelectedRecord;
            this.commentsAttachSettings.attachmentGrp = this.domain.originalRecord.attachmentGrp;
            this.convertDate(this.domain.originalRecord);
        } else {
            this.domain.originalRecord = {};
            this.commentsAttachSettings.attachmentGrp = 0;
        }
        if (this.domain.isShopFloorTransaction) {
            this.isSfeReadOnly = true;
        }
        this.commentsAttachSettings.isViewOnly = this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
        if (this.domain.originalRecord.overrideBy) {
            this.overrideAttachSettings.attachmentGrp = this.domain.originalRecord.overrideAttachmentGrp;
        } else {
            this.overrideAttachSettings.attachmentGrp = 0;
        }
        if (this.domain.originalRecord.partNumber) {
            this.getItemType(this.domain.originalRecord.partNumber);
        }
        this.loadCommentsData();
        this.loadOverrideTextData();
        this.loadSpecInsData();
    }

    convertDate(record) {
        this.dateUidConfirmed = dateToFrmtDateDetailed( record.dateUidConfirmed );
        this.dateModifiedString = dateToFrmtDateDetailed(record.dateModified) ;
        this.domain.originalRecord.opdatetime = frmtDateToDate( record.opdatetime );//TODO
    }

    loadCommentsData() {
        if (this.domain.originalRecord) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.originalRecord.transHistMtsn,
                "businessUnit": this.domain.originalRecord.businessUnit
            };

            if (this.domain.originalRecord.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.domain.originalRecord.commentText = this.snComments;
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
        if (this.domain.originalRecord && this.domain.originalRecord.overrideBy) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.originalRecord.overrideMtsn,
                "businessUnit": this.domain.originalRecord.businessUnit
            };

            if (this.domain.originalRecord.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .subscribe(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.domain.originalRecord.overrideText = data.text;
                        } else {
                            this.domain.originalRecord.overrideText = "";
                        }
                    });
            } else {
                this.domain.originalRecord.overrideText = "";
            }
        } else {
            this.domain.originalRecord.overrideText = "";
        }
    }

    snCommentAttachmentSaveEvent(attachmentGrp) {
        this.domain.originalRecord.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    commentChanged() {
        this.domain.originalRecord.commentText = this.snComments;
        this.domain.originalRecord.isCommentRevised = "T";
        this.domain.recordIsEdited();
    }

    loadSpecInsData() {
        this.snSpecInstAttachSettings.attachmentGrpList = [0];
        this.visibleAttachmentSettings.attachmentGrpList = [0]; //TODO
        if (this.domain.originalRecord && this.domain.originalRecord.snsn && this.domain.originalRecord.businessUnit) {
            let params = {
                "revision":     this.domain.originalRecord.revision,
                "businessUnit": this.domain.originalRecord.businessUnit,
                "snsn":         this.domain.originalRecord.snsn
            };
            this.traceableElementTransactionsFormViewService.getSnSpecInstructionsForSnTransHist(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let specInsData = data ? data : null;
                    //this.loadSnSpecInstructionsData(specInsData); TODO
                }
            });
        }
    }

    // loadSnSpecInstructionsData(specInsData: SnSpecInstructionsResponseDTO) {
    //     if (specInsData) {
    //         this.snSpecInstAttachSettings.attachmentGrpList = specInsData.attachmentGrpList;
    //         this.visibleAttachmentSettings.attachmentGrpList = specInsData.attachmentGrpViewableList;
    //         this.snSpecInstText = specInsData.snSpecTextHtml;
    //         this.customDataCaptureInstView = specInsData.elements;
    //         this.customRecordDetail = specInsData.customRecordDetail;
    //         // Set ModuleFk and ModuleRev
    //         if (this.customRecordDetail) {
    //             this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
    //         } else {
    //             this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
    //         }
    //         this.getSavedElementsInstData(this.domain.originalRecord.snsn);
    //     }
    // }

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

            if (this.domain.originalRecord.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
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
                this.domain.originalRecord.partNumber = selectedRows[0].partNumber;
                this.domain.originalRecord.itemType = selectedRows[0].itemType;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "COMP") {
                this.domain.originalRecord.component = selectedRows[0].partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            }
        }
    }

    openWorkOrderFindFormModal(fldName: string) {
        this.fldName = fldName;
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm(false, false, 'parent'); //TODO
        });
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent) {
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.domain.originalRecord.workOrder = selectedListRow.workOrder;
                this.domain.originalRecord.partNumber = selectedListRow.partNumber;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "PWO") {
                this.domain.originalRecord.prevWorkOrder = selectedListRow.workOrder;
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
                this.domain.originalRecord.operation = selectedListRows[0].operationCode;
                this.domain.originalRecord.opControlInspection = selectedListRows[0].opControlInspection;
                this.domain.originalRecord.opControlManufacturing = selectedListRows[0].opControlManufacturing;
                this.domain.originalRecord.opControlOsp = selectedListRows[0].opControlOsp;
                this.fldName = "";
                this.domain.recordIsEdited();
            } else if ( this.fldName == "NOC") {
                this.domain.originalRecord.operation = selectedListRows[0].operationCode;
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
            this.domain.originalRecord.locateCode = selectedRows[0].locateCode;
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
            this.domain.originalRecord.project = selectedRows[0].project;
            this.domain.originalRecord.contract = selectedRows[0].contract;
            this.domain.originalRecord.priorityRating = selectedRows[0].priorityRating;
            this.domain.recordIsEdited();
        }
    }

    openWorkCenterFindFormModal() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    } //TODO

    workCenterFindFormGridClickOK(selectedListRow: WorkCenterFindFormEvent) {
        if (selectedListRow) {
            this.domain.originalRecord.workCenter = selectedListRow[0].workCenter;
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
            this.domain.originalRecord.workShift = selectedRows[0].workShift;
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
            this.domain.originalRecord.factoryCode = selectedRows[0].factoryCode;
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
            this.domain.originalRecord.defectnum = selectedRows[0].defectCode;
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
            this.domain.originalRecord.compvend = supplierRowData[0].supplierNumber;
            this.updateSiteCode();
            this.domain.recordIsEdited();
        }
    }

    updateSiteCode () {
        if (this.domain.originalRecord.compvend) {
            this.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.originalRecord && this.domain.originalRecord.compvend) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.originalRecord.compvend
            };
            this.traceableElementTransactionsFormViewService.getSupplierName(params).subscribe(data => {
                this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.siteCodeList && this.domain.originalRecord.siteCode && this.siteCodeList.indexOf(this.domain.originalRecord.siteCode) < 0) {
                    this.domain.originalRecord.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.domain.currentSelectedRecord) {
    //                 if (this.domain.dataChanged ) {
    //                     event.preventDefault();
    //                     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                     angular.element( '#traceElementTransFormViewWarningModal' ).modal( 'show' );
    //                 }
    //             }
    //             doLogout = false;

    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

    // getEditorConfigSnComm() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
    //     editorConfig.onContentReady = (e) => {
    //         let instance = e.component;
    //         let quillInstane = instance.getQuillInstance();
    //         quillInstane.on('text-change', function(delta, oldDelta, source) {
    //             if (source == 'user') {
    //                 self.commentChanged();
    //             }
    //         });
    //     };
    //     editorConfig.readOnly = 'vm.isCommentsReadOnly()';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.snComments',
    //         "readOnly": 'vm.isCommentsReadOnly()',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    isCommentsReadOnly() {
        return this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
    }

    // getEditorConfigSpecIns() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.snSpecInstText',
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

    // buildCustomDataElements() {
    //     this.setSpecInst();
    //     let addedData = [];
    //     if (this.customDataCaptureInstView != null) {
    //         this.customDataCaptureInstView.forEach(element => {
    //             if (addedData.includes(element.elementId)) {
    //                 return;
    //             }
    //             addedData.push(element.elementId);
    //             element.embeddedHtml = true;
    //             element.id = element.elementId;
    //             element.isRequired = element.isRequired === "T" ? true : false;
    //             element.mruCapable = element.mruCapable === "T" ? true : false;
    //             if (this.domain.sfeViewOnly || this.recordIsViewOnly) {
    //                 element.isReadOnly = true;
    //             } else {
    //                 element.isReadOnly = false;
    //             }
    //             element.isVisible = true;
    //             element.canDelete = false;
    //             element.startStampClickEventName = 'stampClickEvent';
    //             element.stopStampClickEventName = 'stopStampEvent';
    //             element.ngChangeEventName = 'customeElementDataInstUpdated';
    //             element.dataSourceName = 'customElementInstData';
    //             if (element.elementType === 'datetime') {
    //                 element.showStampUnStampButton = true;
    //             }
    //             element.bindValue = element.elementId;
    //             element.bindValue2 = element.elementId + 'ev2';
    //             element.bindValue3 = element.elementId + 'ev3';

    //             if (element.elementType === 'datetime') {
    //                 element.showStampUnStampButton = true;
    //             }
    //             //Convert String to JSON object
    //             if (element.attributes &&
    //                             element.elementType != 'timeLapseEvent') {
    //                 let lData = JSON.parse(element.attributes);
    //                 lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
    //                 lData.tempNumMinValue = angular.copy(lData.numMinValue);
    //                 lData.numMaxValue = null;
    //                 lData.numMinValue = null;
    //                 for (let key in lData) {
    //                     element[key] = lData[key];
    //                 }
    //             }
    //             if (element.defaultSelectedOption) {
    //                 this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
    //             }
    //             if (element.maxLimitTc) {
    //                 element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
    //             //this.customElementData[element.bindValue4] = element.maxLimitTc;
    //             }
    //             if (element.elementType === 'attachmentbarWithTextarea') {
    //                 element.attachmentSettings = this.getAttachmentSettings();
    //             }
    //             if (element.elementType === 'spcDataEntry') {
    //                 element.startSessionEventName = 'startSessionEvent';
    //                 element.viewPastResultsEventName = 'viewPastResultsEvent';
    //                 if (element.method == '%') {
    //                     element.methodDesc = this.vari[0].PERCENTAGE;
    //                 } else {
    //                     element.methodDesc = this.vari[0].FIXED_SIZE;
    //                 }
    //                 let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
    //                 if (element.method === '%') {
    //                     element.sampleQty = Math.ciel((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
    //                 } else {
    //                     element.sampleQty = sampleSize;
    //                 }
    //                 element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
    //                 element.spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
    //                 element.spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
    //                 element.spcDataEntryList = element.spcDataEntryList || [];
    //                 element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
    //                 element.spcDataEntryCanEdit = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
    //             }

    //             if (element.elementType === 'timeLapseEvent') {
    //                 if (this.isFromSfe && this.sfeDomain.currentOperationInfo) {
    //                     var dataFetchParams = {
    //                         "businessUnit":   this.userData.businessUnit,
    //                         "gOperationPk":   this.sfeDomain.currentOperationInfo.operation.goperationPk,
    //                         "gUiElementPk":   element.guiElementsPk,
    //                         "opCodeRevision": this.sfeDomain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
    //                         "workOrder":      this.sfeDomain.selectedWorkOrderData.workOrder,
    //                         "snsn":           this.elementIdSn,
    //                         "screenName":     "specificInstructions"
    //                     };
    //                     this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
    //                         // if (data.message) {
    //                         //     this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                         //     angular.element('#sfeWarningMess').modal('show');
    //                         // } else {
    //                         //     var endTime = this.customElementData[element.bindValue];
    //                         //     element.dateTimeRow = data.dateTimeRow;
    //                         //     if (data.completionDate) {
    //                         //         element.dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
    //                         //     }
    //                         //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
    //                         //     if (endTime) {
    //                         //         this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
    //                         //     }
    //                         //     //element.infoGridData = data.gridRows || [];
    //                         //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
    //                         // }

    //                         if (data.message) {
    //                             this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.message] : data.message;
    //                             angular.element('#sfeInstWarningMess').modal('show');
    //                         } else {
    //                             if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
    //                                 this.domain.timeLapseOperationBatchData = data;
    //                                 this.domain.isTimeLapseElementInStep = true;
    //                                 this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
    //                                 this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
    //                                 this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
    //                                 this.updateTimeLapseView();
    //                             }
    //                         }
    //                     });
    //                 }
    //             }
    //             if (element.elementType === 'customDataCalculation') {
    //                 element.dataFetched = false;
    //                 element.gridGenerated = false;
    //                 let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
    //                 this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
    //                 var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
    //                 let customJson = {
    //                     "customGrid": gridData
    //                 };
    //                 let gridString = JSON.stringify(customJson);
    //                 let snCustomDataCalc = {
    //                     "customDataCalc": gridString,
    //                     "businessUnit":   this.userData.businessUnit,
    //                     "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
    //                     "gUiElementsFk":  element.guiElementsPk,
    //                     "elementId":      element.elementId,
    //                     "moduleName":     "SN"
    //                 };
    //                 this.currentSnCustomData[element.id] = snCustomDataCalc;
    //                 this.customDataCalcGridData[element.id] = angular.copy(gridData);
    //                 this.currentCustomGrid[element.id] = angular.copy(this.customDataCalcGridData[element.id]);
    //                 this.editCustomDataRow[element.id] = false;
    //                 this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
    //                 this.customDataCalculationElements.push(element);
    //                 this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
    //             }
    //             if (element.elementType === 'recordAsset') {
    //                 let getAssetSpecParam = {
    //                     "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
    //                     "GUiElementsId":      element.elementId,
    //                     "screenName":         "specificInstructions",
    //                     "businessUnit":       this.userData.businessUnit
    //                 };
    //                 this.dataService.getGUiAssetSpecData(getAssetSpecParam).then(data => {
    //                     if (data.data.message) {
    //                         let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
    //                         this.domain.messageDialogBoxAngularService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    //                     } else {
    //                         this.groupNoToAssetVal = [];
    //                         this.groupToRequiredAssetValMap = {};
    //                         if (data.data.assetSpecData && data.data.assetSpecData.length > 0) {
    //                             this.domain.recordAssetGroupsGridData = data.data.assetSpecData;
    //                         } else {
    //                             this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
    //                         }
    //                         let subElements = [];
    //                         if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
    //                             let groupNames = [];
    //                             let groupsToShow = [];
    //                             this.domain.recordAssetGroupsGridData.forEach(record => {
    //                                 if (!groupNames.includes(record.groupName)) {
    //                                     this.groupToRequiredAssetValMap[record.groupNo] = [];
    //                                     this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
    //                                     groupNames.push(record.groupName);
    //                                     groupsToShow.push(record);
    //                                 } else {
    //                                     if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
    //                                         this.groupToRequiredAssetValMap[record.groupNo] = [];
    //                                     }
    //                                     this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
    //                                 }
    //                             });
    //                             for (let j = 0; j < groupsToShow.length; j++) {
    //                                 let elem = angular.copy(element);
    //                                 elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
    //                                 element.isRequired = element.isRequired || elem.required;
    //                                 elem.drawRedBorder = elem.required;
    //                                 let label;
    //                                 if (element.assetInputType == 'assetNumber') {
    //                                     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
    //                                 } else if (element.assetInputType == 'assetFamily') {
    //                                     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
    //                                 }
    //                                 elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
    //                                 elem.id = element.id + "-" + j;
    //                                 elem.ngBlurEventName = 'assetNumberLostFocus';
    //                                 elem.ngfocusEventName = 'assetNumberGotFocus';
    //                                 elem.maxlength = 32;
    //                                 elem.hasValidInput = true;
    //                                 elem.labelOrig = elem.label;
    //                                 elem.groupNo = groupsToShow[j].groupNo;
    //                                 elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo);
    //                                 subElements.push(elem);
    //                             }
    //                         } else {
    //                             let elem = angular.copy(element);
    //                             elem.required = element.required == 'T';
    //                             elem.label = '""';
    //                             subElements.push(element);
    //                         }
    //                         this.assignUILayoutDataSources(subElements);
    //                         element.subElements = subElements;
    //                     }
    //                 });
    //                 // element.ngBlurEventName = 'assetNumberLostFocus';
    //                 // element.ngfocusEventName = 'assetNumberGotFocus';
    //                 // element.maxlength = 32;
    //                 // element.hasValidInput = true;
    //                 // element.labelOrig = element.label;
    //                 // let label = "";
    //                 // let spec = '';
    //                 // if (element.assetInputType === "assetNumber" ) {
    //                 //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
    //                 //     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
    //                 //     spec = '-an-' + element.assetNumber;
    //                 // } else if (element.assetInputType === 'assetFamily') {
    //                 //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
    //                 //     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
    //                 //     spec = '-af-' + element.assetFamily;
    //                 // } else {
    //                 //     label = '""';
    //                 // }
    //                 // element.label = label;
    //                 // if (!isNaN(element.id)) {
    //                 //     element.id = element.id + spec;
    //                 // }
    //             }
    //         });
    //         //this.assignUILayoutDataSources(this.customDataCaptureInstView);
    //         let self = this;
    //         var fillElements = document.getElementsByClassName("customElement");
    //         for (var n = 0; n < fillElements.length; n++) {
    //             if (fillElements[n].id != 0) {
    //                 let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
    //                 //let element = document.getElementById(fillElements[n].id);
    //                 if (isNaN(fillElements[n].id)) {
    //                     html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
    //                     <button class="btn btn-primary" ng-if="element.toleranceValidation == 'P'" ng-click="vm.getDataSegmentSupOverrideList(element, true)">{{vm.vari[0].VIEW_OVERRIDE}}</button><br>
    //                     <tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
    //                 }
    //                 let element = fillElements[n];
    //                 element = angular.element(element);
    //                 element.append(html);
    //                 html = self.$compile(html)(self.$scope);
    //             }
    //         }
    //         this.domain.customElementsUpdated = false;
    //         this.assignUILayoutDataSources(this.customDataCaptureInstView);
    //     }
    // }

    extraElementArguments() {
        let string = `
        <div class="margin-btn-rows" style="margin:5px;" ng-if="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vm.vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vm.vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label ng-focus="vm.helpModalListener(vm.vari[0].OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label ng-focus="vm.helpModalListener(vm.vari[0].STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vm.vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vm.vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{vm.vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-4">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="true" ng-model="element.dateTimeRow.completionDate" />
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label ng-mouseenter="vm.openHelpInfo('End_Time', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="!element.dateTimeRow.completionDate" ng-model="vm.customElementInstData[element.id]" />
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" ng-if="!vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" ng-if="vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled()" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tipgrid 
                        gridcontainer="vm.sfeTimeLapseInfoGridContainer + element.id"
                        gridconfig="vm.timeLapseInfoGridConfig"
                        results="vm.timeLapseInfoGridDataCollection[element.id]" 
                        gridcanedit="false"
                        stategenericname="vm.sfeTimeLapseInfoGridGenericName" 
                        lang="vm.vari[0]" 
                        pagescope="vm">
                    </tipgrid>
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

    // updateTimeLapseView() {
    //     this.timeLapseInfoGridDataCollection =  {};
    //     this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
    //     if (this.sfeDomain.copyOfSelectedTimeLapseBatchRec) {
    //         this.sfeDomain.currentSelectedTimeLapseBatchRecord = angular.copy(this.sfeDomain.copyOfSelectedTimeLapseBatchRec);
    //         this.sfeDomain.copyOfSelectedTimeLapseBatchRec = null;
    //     }
    //     let tempTimeLapseBatchData = null;
    //     if (this.sfeDomain.currentSelectedBatch && this.sfeDomain.currentSelectedBatch.batchNumber) {
    //         tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.sfeDomain.currentSelectedBatch.batchNumber);
    //     }
    //     if (!tempTimeLapseBatchData) {
    //         tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
    //     }
    //     this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
    //     if (tempTimeLapseBatchData.completionDate) {
    //         this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(tempTimeLapseBatchData.completionDate);
    //     }
    //     if (this.sfeDomain.currentSelectedTimeLapseBatchRecord) {
    //         this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.sfeDomain.currentSelectedTimeLapseBatchRecord.batchNumber;
    //         this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(this.sfeDomain.currentSelectedTimeLapseBatchRecord.startDateTime);
    //         this.sfeDomain.currentSelectedBatch.quantity = this.sfeDomain.currentSelectedTimeLapseBatchRecord.quantity;
    //         this.sfeDomain.currentSelectedTimeLapseBatchRecord = null;
    //     }
    //     this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
    //     this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId] = [];

    //     //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
    //     //opTimeLapseData record which needs to be filtered out
    //     if (tempTimeLapseBatchData.gridRows) {
    //         let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
    //             && record.subStepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub
    //             && (this.isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch.batchNumber));
    //         if (!this.objectIsEmpty(timeLapseGridRow)) {
    //             this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId].push(timeLapseGridRow);
    //         }
    //     }
    //     //After rendering time lapse element, need to populate fields with already saved data value
    //     if (this.sfeDomain.customElementsInstDataFromDb && this.sfeDomain.currentSelectedBatch
    //         && this.sfeDomain.currentSelectedBatch.batchNumber && this.customElementInstData) {
    //         let timeLapseDataSavedValue = this.sfeDomain.customElementsInstDataFromDb.find(item => item.elementId == this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.sfeDomain.currentSelectedBatch.batchNumber);
    //         if (timeLapseDataSavedValue) {
    //             this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, this.customDataCaptureInstView[this.domain.timeLapseElementIndex], this.customElementInstData);
    //         }
    //     }
    // }

    // populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, timeLapseElement, savedDataObject) {
    //     var endDate = frmtDateToDate(timeLapseDataSavedValue.dateValue);
    //     savedDataObject[timeLapseDataSavedValue.elementId] = endDate;
    //     if (timeLapseElement.dateTimeRow && timeLapseElement.dateTimeRow.completionDate) {
    //         this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[timeLapseDataSavedValue.elementId], endDate, timeLapseElement.dateTimeRow.completionDate);
    //     }
    // }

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

    // getMinStepSn(groupManagementInfo) {
    //     let stepSn = this.objectIsEmpty(groupManagementInfo) ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : groupManagementInfo.stepSn;
    //     if (stepSn) {
    //         let params = {
    //             "businessUnit": this.userData.businessUnit,
    //             "stepSn":       !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepSn : this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn
    //         };
    //         return this.traceableElementTransactionsFormViewService.getMinStepSn(params).then(data => {
    //             let message = data.message;
    //             if (message) {
    //                 this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //                 angular.element('#traceElementTransFormViewWarningModal').modal('show');
    //             } else {
    //                 return data.stepSn;
    //             }
    //         });
    //     }
    // }

    // getSavedElementsInstData(snTransHistSn) {
    //     let elementIdList = [];
    //     if (this.customDataCaptureInstView) {
    //         for (let key in this.customDataCaptureInstView) {
    //             if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
    //                 elementIdList.push(this.customDataCaptureInstView[key].elementId);
    //             }
    //         }
    //     }

    //     if ((this.isFromSfe && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn)
    //     || (!this.isFromSfe && this.domain.originalRecord.operationStepSn)) {
    //         let params = {
    //             "businessUnit": this.userData.businessUnit,
    //             "stepSn":       this.isFromSfe ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : this.domain.originalRecord.operationStepSn
    //         };
    //         return this.traceableElementTransactionsFormViewService.getMinStepSn(params).then(data => {
    //             let message = data.message;
    //             if (message) {
    //                 this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //                 angular.element('#sfeWarningMess').modal('show');
    //             } else {
    //                 this.elementIdSn = data.stepSn;
    //                 return this.getSavedElementsInstDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
    //             }
    //         });
    //     } else {
    //         this.setSpecInst();
    //     }
    // }

    // getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
    //     if (minStepSn) {
    //         let params = {
    //             "elementId":     elementIdList,
    //             "moduleSn":      minStepSn,
    //             "snTransHistSn": snTransHistSn,
    //             "businessUnit":  this.userData.businessUnit,
    //             "screenName":    "specificInstructions"
    //         };
    //         return this.traceableElementTransactionsFormViewService.getSavedCustomElementDataForSn(params).then(data => {
    //             let message = data.message;
    //             if (message) {
    //                 this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //                 angular.element('#sfeInstWarningMess').modal('show');
    //             } else {
    //                 $log.info('customElementsData', data.customElementsData);
    //                 if (data.customElementsData) {
    //                     // this.customDataCaptureInstView = data.customElementsData;
    //                     if (data.assetCustomData && data.assetCustomData.length > 0) {
    //                         this.domain.recordAssetSavedData = data.assetCustomData;
    //                     }
    //                     this.customElementInstData = {};
    //                     this.buildCustomDataElements();
    //                     this.updateInstView(data.customElementsData);
    //                     //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
    //                 } else {
    //                     this.setSpecInst();
    //                 }
    //             }
    //         });
    //     }
    // }

    getItemType (partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.domain.originalRecord.itemType = data.data.itemMaster.itemType;
                }
            });
        }
    }

    // updateInstView(dataFromDb) {
    //     // this.customElementInstData = {};
    //     if (dataFromDb && dataFromDb.length > 0) {
    //         for (let i = 0; i < dataFromDb.length; i++) {
    //             for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
    //                 if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId) { //Do this only for operation level elements
    //                     switch (this.customDataCaptureInstView[j].elementType) {
    //                         case 'input':
    //                         case 'checkbox':
    //                         case 'dropdown':
    //                         case 'radiogroup': {
    //                             this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
    //                             break;
    //                         }
    //                         case 'textarea':
    //                         case 'attachmentbarWithTextarea': {
    //                             if (dataFromDb[i].textMtsn) {
    //                                 this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
    //                                 this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
    //                                     this.customElementInstData[dataFromDb[i].elementId] = data.text;
    //                                     this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
    //                                 });
    //                             } else {
    //                                 this.customElementInstData[dataFromDb[i].elementId] = "";
    //                             }
    //                             if (dataFromDb[i].attachmentGrp) {
    //                                 this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
    //                             }
    //                             break;
    //                         }
    //                         case 'spcDataEntry': {
    //                             if (dataFromDb[i].textMtsn) {
    //                                 this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
    //                                 this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
    //                                     this.customElementInstData[dataFromDb[i].elementId] = data.text;
    //                                     this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
    //                                     let fields = JSON.parse(data.text);
    //                                     this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
    //                                     this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
    //                                 });
    //                             }
    //                             break;
    //                         }
    //                         case 'number': {
    //                             this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
    //                             break;
    //                         }
    //                         case 'date':
    //                         case 'datetime':
    //                         case 'datetimewithstamp': {
    //                             this.customElementInstData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
    //                             break;
    //                         }
    //                         case 'timeControlled': {
    //                             this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
    //                             this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
    //                             this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
    //                             this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
    //                             if (dataFromDb[i].startTime) {
    //                                 this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId);
    //                             }
    //                             break;
    //                         }
    //                         case 'timeLapseEvent': {
    //                             var endDate = this.frmtDateToDate(dataFromDb[i].dateValue);
    //                             this.customElementInstData[dataFromDb[i].elementId] = endDate;
    //                             if (this.customDataCaptureInstView[i].dateTimeRow && this.customDataCaptureInstView[i].dateTimeRow.completionDate) {
    //                                 this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, this.customDataCaptureInstView[i].dateTimeRow.completionDate);
    //                             }
    //                             break;
    //                         }
    //                         case 'customDataCalculation': {
    //                             this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
    //                             this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
    //                             break;
    //                         }
    //                         case 'recordAsset': {
    //                             if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
    //                                 let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
    //                                 if (recordAssetSavedData) {
    //                                     recordAssetSavedData.forEach(row => {
    //                                         let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
    //                                         this.customElementInstData[key] = row.assetValue;
    //                                     });
    //                                 }
    //                             }
    //                             break;
    //                         }
    //                         default: {
    //                             break;
    //                         }
    //                     }
    //                 }
    //             }
    //         }
    //     }
    //     this.assignUILayoutDataSources(this.customDataCaptureInstView);

    //     super.setScreenViewOnly([ this.customDataCaptureInstView ]);

    //     // this.customDataCalcIndex = 0;
    //     // this.customDataCalc();
    // }

    // getEditorConfigCommHist() {
    //     let self = this;
    //     let editorConfig = this.getDefaultHtmlEditorConfig();
    //     editorConfig.height = 250;
    //     editorConfig.readOnly = 'true';
    //     editorConfig.bindingOptions = {
    //         "value":    'vm.snCommentsHist',
    //         "readOnly": 'true',
    //         "disabled": 'false'
    //     };
    //     return editorConfig;
    // }

    // generateNcStart(record) {
    //     let propertyMap = {
    //         "modLinkSn":     "snsn",
    //         "workOrder":     "workOrder",
    //         "ncPn":          "partNumber",
    //         "ncPnRev":       "inspectPartRevision",
    //         "operationCode": "operation",
    //         "stepOrder":     "stepOrder",
    //         "stepOrderSub":  "stepOrderSub",
    //         "ncLotQty":      "1",
    //         "ncQtyNc":       "1",
    //         "ncQtyInsp":     "0"
    //     };

    //     let evaluations = [];
    //     if (evaluations.length == 0) {
    //         evaluations.push({
    //             "letter":     'A',
    //             "defectCode": "",
    //             "ncDesc":     ""
    //         });
    //     }
    //     if (evaluations.length == 1) {
    //         evaluations[0].letter = 'A';
    //         evaluations[0].defectCode = record.defectnum ? record.defectnum : "";
    //         evaluations[0].defectQty = record.defectQty ? record.defectQty : null;
    //     }

    //     let params = {
    //         "parentRecord":                record, //Object from where you want to copy data to NC identification
    //         "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
    //         "propertyMap":                 propertyMap, //Map which map properties of two module
    //         "currentModule":               'SN', //Module in which you are currently in
    //         //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
    //         "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
    //         "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default lines
    //         "serialList":                  record.serialnum ? [ { "sn": record.serialnum } ] : null,
    //         "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
    //         "isSerialized":                record.serialnum ? true : false,
    //         "lotControlled":               false,
    //         "selectLinesNotSerialNumbers": true,
    //         "screenName":                  "TRACEABLE_ELEMENT_TRANSACTIONS",
    //         "isFromSfe":                   this.isFromSfe
    //     };
    //     this.findFormLoaded.tipLinkedNcCreationPrompt = true;
    //     this.timeout(() => {
    //         openLinkedNcCreationPrompt(this, params);
    //     }, 0);
    // }

    // updateRecordAndSave(ncsn) {
    //     this.domain.originalRecord.ncsn = ncsn;
    //     this.saveDataToDb(false, false);
    // }

    getToolNumEntry() {
        return {
            "toolNumEntry": {
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            }
        };
    }

    // shopData() {
    //     if (this.domain.originalRecord && (this.domain.originalRecord.workOrder || this.domain.originalRecord.partNumber)) {
    //         let params = {
    //             "operationCode": this.domain.originalRecord.operation ? this.domain.originalRecord.operation : null,
    //             "stepOrder":     this.domain.originalRecord.stepOrder ? this.domain.originalRecord.stepOrder : null,
    //             "stepOrderSub":  this.domain.originalRecord.stepOrderSub ? this.domain.originalRecord.stepOrderSub : null,
    //             "partNumber":    this.domain.originalRecord.partNumber ? this.domain.originalRecord.partNumber : null,
    //             "workOrder":     this.domain.originalRecord.workOrder,
    //             "businessUnit":  this.userData.businessUnit
    //         };
    //         this.dataService.getShopRecordToolsData(params)
    //             .then(data => {
    //                 $log.info('get shopTools Data: ', data);
    //                 if (data.data.message) {
    //                     this.warningMessage = data.data.message;
    //                     this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
    //                 } else {
    //                     angular.element("#assetUsageModal").modal("show");
    //                     if (data.data.sfeToolUsage) {
    //                         this.shopToolsGridData = data.data.sfeToolUsage;
    //                         // this.domain.setSnSetup(data.data.snSetup);
    //                     } else {
    //                         this.shopToolsGridData = [];
    //                     }
    //                     this.shopToolsGridConfig = this.getShopToolsGridConfig();
    //                 }
    //             });
    //     } else {
    //         angular.element("#assetUsageModal").modal("show");
    //         this.shopToolsGridData = [];
    //         this.shopToolsGridConfig = this.getShopToolsGridConfig();
    //     }
    // }

    // getShopToolsGridConfig() {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.getShopDataCollectionGridColumns(this.vari[0]);
    //     gridConfig.onRowClick = (e) => {
    //         $log.info('onRowClick', e);
    //     };
    //     gridConfig.columnAutoWidth = true;
    //     gridConfig.wordWrapEnabled = true;
    //     gridConfig.height = 300;
    //     return gridConfig;
    // }

    getShopDataCollectionGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    // addTool() { //Validate entered Tool Number and save.
    //     if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
    //         this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
    //         this.validateAndSaveToolNumberEntry();
    //     }
    // }

    // validateAndSaveToolNumberEntry() {
    //     //Check for duplicate entry for this operation.
    //     this.toolNumEntry.toolBeingValidated = true;
    //     this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.domain.snSetupObj.gageValidate).then(validation => {
    //         this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
    //         $('#txtToolNumber').focus();
    //         this.focusId = "txtToolNumber";
    //         if (!validation.validated) {
    //             this.toolNumEntry.toolBeingValidated = false;
    //             this.warningMessage = validation.message;
    //             if (validation.askToContinue) {
    //                 this.modalYesEvent = this.saveToolNumEntered;
    //                 angular.element('#warningMessYesNo').modal('show');
    //             } else {
    //                 angular.element('#traceElementTransFormViewWarningModal').modal('show');
    //                 this.toolNumEntry.toolNum = "";
    //                 this.toolNumEntry.toolNumDesc = "";
    //             }
    //         } else {
    //             this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData);
    //         }
    //     });
    // }

    /*validateToolNumber(toolNum, toolUsage, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "The Tool " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.doToolValidation(toolNum, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }*/

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let newTool = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        0,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.domain.originalRecord.partNumber ? this.domain.originalRecord.partNumber : null,
            "workOrder":       this.domain.originalRecord.workOrder ? this.domain.originalRecord.workOrder : null,
            "operation":       this.domain.originalRecord.operation ? this.domain.originalRecord.operation : null,
            "stepOrder":       this.domain.originalRecord.stepOrder ? this.domain.originalRecord.stepOrder : null,
            "stepOrderSub":    this.domain.originalRecord.stepOrderSub ? this.domain.originalRecord.stepOrderSub : null,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.sfeToolUsageDTO) {
                shopToolsGridData.push(result.sfeToolUsageDTO);
            }
        }).then(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
        });
    }

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveTool(sfeToolUsageRec) {
        return this.dataService.sfeSaveTool(sfeToolUsageRec).then(result => result.data);
    }

    // deleteTool() {
    //     self = this;
    //     let dataGrid = getGridInstance(self.shopToolsGridContainer);
    //     let rows = dataGrid.getSelectedRowKeys();
    //     let toolRow = rows[0];
    //     if (toolRow) {
    //         this.deleteToolData(toolRow.toolNum, this.shopToolsGridData);
    //     }
    // }

    deleteToolData(toolNum, shopToolsGridData) {
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.domain.originalRecord.operation ? this.domain.originalRecord.operation : null,
                "stepOrder":    this.domain.originalRecord.stepOrder ? this.domain.originalRecord.stepOrder : null,
                "stepOrderSub": this.domain.originalRecord.stepOrderSub ? this.domain.originalRecord.stepOrderSub : null,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.sfeDeleteTool(params).then(result => result.data); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    // modalContinue() {
    //     angular.element('#warningMessYesNo').modal('hide');
    //     this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
    //     this.modalYesEvent = null;
    //     this.doFocus();
    // }

    // warningMessOkClick() {
    //     if (this.isToolsValidationFail) {
    //         angular.element("#assetUsageModal").modal("show");
    //     }
    //     this.warningMessOkEvent();
    //     this.warningMessOkEvent = this.defaultWarningOkEvent;
    // }

    // showInfoDrilldownFrom(fieldData, caption, type) {
    //     if (!this.isNullOrEmpty(fieldData) && type != null) {
    //         let params = {
    //             "drilldownValue": fieldData,
    //             "businessUnit":   this.userData.businessUnit,
    //             "drilldownType":  type
    //         };
    //         showInfoDrilldown(this, caption, params);
    //     }
    // }

    formKeyForRecordAssetDataSegment(elementId, groupNo) {
        let key = {
            "elementId": elementId,
            "groupNo":   groupNo
        };
        return JSON.stringify(key);
    }

    // setHasCustomElementData(moduleFk, moduleRev, moduleName) {
    //     this.domain.hasCustomElement = {
    //         "moduleFk":   moduleFk,
    //         "moduleRev":  moduleRev,
    //         "moduleName": moduleName
    //     };
    // }

    isTraceElemTransactionsViewOnly() {
        let isViewOnly = false;
        if ((this.domain.accessType != null && this.domain.accessType != 'E') || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus != 'A'
            || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit /*|| !this.sfeDomain.userHasSkill*/) { //TODO
            isViewOnly = true;
        }
        return isViewOnly;
    }
}
