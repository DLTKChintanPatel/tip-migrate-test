'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, effect, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { OperationCustomDataCaptureService } from './operationCustomDataCapture.service';
import { OperationCodeDomain } from '../operationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { OperationCodeCommonController } from '../operationCodeCommon.controller';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { OperationTimeLapseData } from 'src/sm_client/app/common/dataservice/domain/operationTimeLapseData.model';
import { map } from 'rxjs/operators';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { DataSegmentFindFormComponent, DataSegmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { TipUiSortableOptions, TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipOperationUpdateFormComponent } from 'src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { uiLayoutUtils } from '../../../../utils/uiLayoutUtils';
import { EnableCustomDataCaptureRequestDTO } from 'src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    AssetNumberFindFormComponent,
    AssetNumberFindFormResponseType
} from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import {
    AssetFamilyFindFormComponent,
    AssetFamilyFindFormEvent
} from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { Column, ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'operation-custom-data-capture',
    templateUrl: './operationCustomDataCapture.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DataSegmentFindFormComponent,
        TipOperationUpdateFormComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        TipQaUiSignalComponent,
        TipUiSortableComponent,
        DxTextBoxModule,
        TipTrueFalseValueDirective
    ]
})
export class OperationCustomDataCaptureComponent extends OperationCodeCommonController implements OnInit, OnDestroy {
    enableCustomDataCapture = signal<boolean>(false);
    dateModified = signal<any>(null);
    whoModified = signal<any>(null);
    pieceLevelDataCaptureGridContainer: string;
    invItemNumberGridContainer: string;
    invItemNumberGridGenericName: string;
    viewPieceGrid = signal<boolean>(false);
    customRecordRev = signal<any>(null);
    originalTimeLapseEvents: any[];
    invItemNumberGridData = signal<any[]>([]);
    currentInvItemNumberSelectedRecord: any;
    invItemNumberGridConfig: any = {};
    disableEditPieceLevelData = signal<boolean>(false);
    screenIsViewOnly = signal<boolean>(false);
    recordAssetGroupsGridContainer: string;
    recordAssetGroupsGridConfig: any = {};
    operationRecord: any;
    isDataModified = signal<boolean>(false);
    customDataCaptureView = signal<TipQaUiElement[]>([]);
    messageDialogBoxService : MessageDialogBoxService;
    segmentRecord: any;
    enableCustomDataCaptureOriginal: boolean;
    requiredToolsList: any;
    originalOperationRecord: any;
    isNew: boolean;
    isFromMfgPlan: boolean;
    clickedElement: any;
    originalCustomDataCaptureView: any;
    customDataCalcGridData: any;
    pieceLevelElementsGridData = signal<any[]>([]);
    pieceLevelElementsGridCanEdit: boolean;
    pieceLevelElementsConfigGenericName: string;
    pieceLevelElementsGridConfig: any = {};
    submitData: {invItemNumber: string};

    dataGrid = viewChild.required<GridComponent>(GridComponent);
    sortableOptionsCustomDataCaptureView: TipUiSortableOptions;
    selectedElementType: any;
    label: string;
    numMinValue: string;
    maxLimitTc: number;
    minLimitTc: number;
    maxlength: string;
    guiElementsPk: number;
    defaultSelectedOption: string;
    isRequired: boolean;
    mruCapable: boolean;
    dropDownOptions: string;
    radioGroupOptions: string;
    elementTypes: { id: string; name: any; }[];
    numMaxValue: any;
    originalOperationAllowEditPieceLevelData: any;
    elemetToDelete: any;
    assetTypePromtLabel: any;
    assetTypePromtHeader: any;
    assetTypeLabel: string;
    assetSegmentRecordToAdd: any;
    timeLapseEventListData: any[];
    operationCodes: any[];
    operationCodeCollections: any;
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName : string;
    customDataCalcGridConfig: any = {};
    retrievalMethods: any;
    customDataCalcGridInstance: any;
    selectedRecordAssetRowIndex: number;
    gridHelper: GridHelper;
    customDataCalcGridHelper : GridHelper;
    gridKey: any;
    angularDataService : AngularDataService;
    pieceLevelDataCaptureGrid = viewChild.required<GridComponent>('pieceLevelDataCaptureGrid');
    recordAssetGroupsGrid = viewChild.required<GridComponent>('recordAssetGroupsGrid');
    dataSegmentFindForm = viewChild.required<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    tipOperationUpdateForm = viewChild.required<TipOperationUpdateFormComponent>(TipOperationUpdateFormComponent);
    printLabel = signal<string>("F");
    labelHeader = signal<string>("");
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormSignal = viewChild(AssetNumberFindFormComponent);
    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    assetFamilyFindFormSignal = viewChild(AssetFamilyFindFormComponent);

    constructor(public operationCustomDataCaptureService: OperationCustomDataCaptureService, public domain: OperationCodeDomain, public tipSharedService: TipSharedService, public mdManufacturingPlanDomain : MdManufacturingPlanDomain, public notificationService: NotificationService, protected router: Router) {
        super("operationCustomDataCapture", tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);

        super.activate();

        effect(() => {
            const element = this.assetNumberFindFormSignal();
            if (element) this.assetNumberFindFormComponent.componentSetter(element);
        });
        effect(() => {
            const element = this.assetFamilyFindFormSignal();
            if (element) this.assetFamilyFindFormComponent.componentSetter(element);
        });

        // Initialize all objects to prevent undefined errors (Phase 3.1)
        let self = this;
        this.enableCustomDataCapture.set(false);
        this.dateModified.set("");
        this.whoModified.set("");
        this.pieceLevelDataCaptureGridContainer = GRID_CONTAINERS_GENERIC_NAMES.PIECE_LEVEL_DATA_CAPTURE_GRID;
        this.invItemNumberGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CUSTOM_DATA_CALC_GRID_CONTAINER;
        this.customDataCalcGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CUSTOM_DATA_CALC_GENERIC_NAME;
        this.viewPieceGrid.set(false);
        this.customRecordRev.set("");
        this.originalTimeLapseEvents = [];
        this.invItemNumberGridData.set([]);
        this.currentInvItemNumberSelectedRecord = {};
        this.domain.createNewDisable.set(false);
        this.angularDataService = tipSharedService.angularDataService;
        // Removed UI-Router reference - replaced with NavigationService
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.clickedElement = {};
        this.customDataCalcGridData = {};

        // Initialize additional objects
        this.operationRecord = {};
        this.isDataModified.set(false);
        this.customDataCaptureView.set([]);
        this.segmentRecord = {};
        this.enableCustomDataCaptureOriginal = false;
        this.requiredToolsList = [];
        this.originalOperationRecord = {};
        this.isNew = false;
        this.isFromMfgPlan = false;
        this.originalCustomDataCaptureView = {};
        this.pieceLevelElementsGridData.set([]);
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsConfigGenericName = "";
        this.submitData = {invItemNumber: ""};
        this.elementTypes = [];
        this.timeLapseEventListData = [];
        this.operationCodes = [];
        this.operationCodeCollections = {};
        this.retrievalMethods = [];
        this.selectedRecordAssetRowIndex = -1;
        this.printLabel.set("F");
        this.labelHeader.set("");
        this.disableEditPieceLevelData.set(false);
        this.screenIsViewOnly.set(false);
        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;

        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            self.initializeVariables();
            if (self.domain.currentSelectedOperationRecord.goperationPk) {
                self.screenIsViewOnly.set(!self.domain.isRecordEditableBasedOnOpMethod());
                self.viewPieceGrid.set(false);
                self.disableEditPieceLevelData.set(true);
                self.loadElements();
            } else {
                self.screenIsViewOnly.set(true);
            }
            if (self.domain?.currentSelectedOperationRecord?.goperationPk) {
                self.lockStatusCheck(self.domain.currentSelectedOperationRecord.goperationPk, self.notificationService, self.domain);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            self.updateRecordsToElementsRelation();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            self.cancelChanges();
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.clearDomain();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
            this.navigate(["/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist"]);
        });

        super.activate();
        this.recordAssetGroupsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;



    }

    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
        if (this.domain.currentSelectedOperationRecord.goperationPk) {
            this.screenIsViewOnly.set(!this.domain.isRecordEditableBasedOnOpMethod());
            this.disableEditPieceLevelData.set(true);
          //  this.initializeCustomVariable();
            this.loadElements();
        } else {
            this.screenIsViewOnly.set(true);
        }

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.pieceLevelDataCaptureGridContainer, this.pieceLevelElementsConfigGenericName, this.pieceLevelDataCaptureGrid().getGridInstance());
       // this.customDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcDataGrid.getGridInstance());
        this.loadPieceLevelDataCaptureGrid();
        if (this.domain.currentSelectedOperationRecord.goperationPk) {

            this.initializeCustomVariable();

        }
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig();
        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
            this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain)
        }
    }

    applyUserAccess () {
        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit  || !this.domain.accessType || this.domain.accessType == "V" || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly.set(true);
            this.setScreenViewOnly();
            if ( !this.domain.accessType ) {
                this.warningMessage = this.lang().NOT_AUTHORIZED_G_OPERATION;
                this.navigate(['error'], { "data": this.warningMessage });
            }
        } else {
            this.domain.createNewDisable.set(false);
            this.domain.deleteDisable.set(false);
        }
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            if (!lodash.isEqual(this.operationRecord, {})) {
                if (this.operationRecord.planApprovalStatus != "NEW") {
                    this.screenIsViewOnly.set(true);
                } else {
                    if (!objectIsEmpty(this.mdManufacturingPlanDomain) && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                        this.screenIsViewOnly.set((this.domain.currentSelectedOperationRecord.planNumber == this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber
                        && this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'A') ? false : true);
                    }
                }
                this.screenIsViewOnly.set(this.screenIsViewOnly() || !this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'|| !this.mdManufacturingPlanDomain.ifMfgPlanLatest());
                this.screenIsViewOnly.set(this.screenIsViewOnly()  || this.viewOnlyCheckForMfgPlan() || !this.domain.isRecordEditableBasedOnOpMethod());
            }
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.dataModified();
        }
        let operationTimeLapseDataList : any = [];
        let attributes = customDataCaptureView.attributes;
        for (const element of attributes) {
            let operationTimeLapseObj = {
                "gOperationPk":              this.operationRecord.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             element.guiElementsPk,
                "operationCodeCollectionPk": element.operationCodeCollectionPk,
                "stepOrder":                 element.stepOrder,
                "subStepOrder":              element.subStepOrder,
                "opCodeRevision":            this.customRecordRev,
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    updateRecordsToElementsRelation () {
        let saveOperationDataPromise = this.saveOperationData();
        Promise.all([ saveOperationDataPromise ]).then(() => {
            let isValidated = false;
            isValidated = this.checkValidity(this.customDataCaptureView());

            if ( isValidated ) {
                if (this.enableCustomDataCapture() && (!this.customDataCaptureView() || this.customDataCaptureView().length == 0)) {
                    this.messageDialogBoxService.show(this.getVariMessage("THE_OPERATION_IS_ENABLED_FOR_CUSTOM_DATA_CAPTURE_BUT_NO_DATA_SEGMENT_HAS_BEEN_ASSOCIATED"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                let elementSpecData:any = [];
                let operationTimeLapseDataList = [];
                for (const element of this.customDataCaptureView()) {
                    let elementSpec : any = {};
                    elementSpec.elementId = element.elementId;
                    elementSpec.isRequired = element.isRequired ? "T" : "F";
                    elementSpec.canPrint = element.canPrint ? "T" : "F";
                    elementSpec.segmentLabel = element.segmentLabel;
                    if (element.elementType == "recordAsset" && this.segmentRecord && this.segmentRecord.assetInputType != "undefined") {
                        elementSpec.recordAssetGroupsGrid = element.recordAssetGroupsGrid;
                        elementSpec.recordAssetGroupsGrid?.forEach(item => {
                            item.screenName = "shopData";
                            item.GUiElementsId = element.elementId;
                        });
                    }
                    elementSpecData.push(elementSpec);
                }
                if ( this.isDataModified ) {
                    let params: EnableCustomDataCaptureRequestDTO = {
                        "enableDataCapture": this.enableCustomDataCapture(),
                        "moduleFk":          this.operationRecord.goperationPk,
                        "moduleRev":         this.operationRecord.revision,
                        "moduleName":        "SN",
                        "loginId":           this.userData.loginId,
                        "elementSpecData":   elementSpecData,
                        "screenName":        "shopData",
                        "businessUnit":      this.userData.businessUnit,
                        "printLabel":        this.printLabel(),
                        "labelHeader":       this.labelHeader()
                    };
                    this.saveConfiguration();
                    this.operationCustomDataCaptureService.updateRecordsToElementsRelation( params ).subscribe( data => {
                        let message = data.message;
                        if ( message ) {
                            this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                            showModal( "#operationCustomDataCaptureWarningModal");
                        } else {
                            this.operationRecord = data.operationRecord;
                            this.updateGridResult(this.operationRecord);

                            if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                                this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                            }

                            if ( data.customRecordDetail ) {
                                this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                                this.dateModified.set(data.customRecordDetail.dateModified ? dateToFrmtDateDetailedWithoutAmPm(data.customRecordDetail.dateModified) : null);
                                this.whoModified.set(data.customRecordDetail.whoModified);
                                this.customRecordRev.set(data.customRecordDetail.revision);
                            }

                            for (const element of this.customDataCaptureView()) {
                                if ( element.elementType === 'timeLapseEvent' ) {
                                    let operationTimeLapseData = [];
                                    operationTimeLapseData = this.getOperationTimeLapseDataList(element);
                                    if ( operationTimeLapseData && operationTimeLapseData.length > 0 ) {
                                        operationTimeLapseDataList = operationTimeLapseDataList.concat(operationTimeLapseData);
                                    }
                                }
                            }

                            if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                                this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                                    this.domain.saveDataDisable.set(true);
                                    if (data.operationUpdated) {
                                        this.updateOperationRevisionForTemplates(this.operationRecord);
                                        // let formParams = {
                                        //     "operationRecord": this.operationRecord
                                        // };
                                        // openOperationUpdateForm(this, formParams);
                                    }
                                    this.disableEditPieceLevelData.set(true);
                                    this.loadElements();
                                });
                            } else {
                                this.isDataModified.set(false);
                                this.domain.saveDataDisable.set(true);
                                this.operationRecord = data.operationRecord;
                                this.domain.currentSelectedOperationRecord = this.operationRecord;
                                if (data.operationUpdated) {
                                    this.updateOperationRevisionForTemplates(this.operationRecord);
                                    // let formParams = {
                                    //     "operationRecord": this.operationRecord
                                    // };
                                    // openOperationUpdateForm(this, formParams);
                                }
                                this.disableEditPieceLevelData.set(true);
                                this.loadElements();
                            }
                        }
                    } );
                }
            }
        });
    }

    saveOperationData(): Promise<void> {
        if (this.operationRecord && this.operationRecord.operationCode) {
            if (!objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
                this.operationRecord.reqSfeWitness = this.operationRecord.reqSfeWitness ? this.operationRecord.reqSfeWitness : "N";
                this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData ? this.operationRecord.allowEditPieceLevelData : "F";
                this.operationRecord.operationCode = this.operationRecord.operationCode.toUpperCase();
                let params = {
                    "isOperationCodeDetailUpdated":   true,
                    "isOpCodeToSkillLevelRelUpdated": false,
                    "isOpCodeToDefectCodeRelUpdated": false,
                    "operationRecord":                this.operationRecord,
                    "opeartionCodeToSkillLevelList":  [],
                    "operationCodeToDefectCodeList":  [],
                    "requiredToolsList":              this.requiredToolsList
                };
                return firstValueFrom(this.operationCustomDataCaptureService.saveOrUpdateOperationCodeData(params)).then(data => {
                    if (data.message == "NO_DATA_CHANGES") {
                        console.log("No data changes for the operation");
                    } else if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#operationCustomDataCaptureWarningModal");
                    } else {
                        this.operationRecord = data.operationRecord;
                        this.dateModified.set(this.operationRecord.dateModified ? dateToFrmtDateDetailedWithoutAmPm(this.operationRecord.dateModified) : null);
                        this.requiredToolsList = data.requiredToolsList;
                        this.domain.currentSelectedOperationRecord = this.operationRecord;
                        this.originalOperationRecord = lodash.cloneDeep(this.operationRecord);
                        this.isNew = false;
                    }
                });
            } else {
                return Promise.resolve();
            }
        } else {
            return Promise.resolve();
        }
    }

    getOpRequiredToolsGridList(record) {
        let params = {
            "operationCode": record.operationCode,
            "revision":      record.revision,
            "businessUnit":  record.businessUnit
        };
        this.operationCustomDataCaptureService.getOpRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
                this.warningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res.opCritRequiredToolList ? res.opCritRequiredToolList : [];
            }
        });
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain.currentSelectedRecord ],
                    "operationRecord":       operationRecord
                };
                this.angularDataService.updateRouteCodeTemplateList( params ).pipe( map(response => response.body )).subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            let formParams = {
                "isFromMfgPlan":   this.isFromMfgPlan,
                "operationRecord": operationRecord
            };
            this.tipOperationUpdateForm().openOperationUpdateForm(formParams);
            //openOperationUpdateForm(this, formParams);
        }
    }

    updateGridResult(operationRecord) {
        let length = this.domain.currentOperationCodeGridResults.length;
        for (let i = 0; i < length; i++) {
            if ( this.domain.currentOperationCodeGridResults[i].goperationPk == operationRecord.goperationPk ) {
                this.domain.currentOperationCodeGridResults[i] = lodash.cloneDeep(operationRecord);
            }
        }
        let kparams = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.angularDataService.clearCustomElementIdCacheEntry(kparams);
    }

    openModalForPieceLevelElements(elementId) {
        this.clickedElement = this.customDataCaptureView().find(x => x.elementId?.toString() === elementId);
        showModal("#askForRequireModal");
    }

    loadElements () {
        let params = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.dateModified.set(null);
        this.whoModified.set(null);
        this.customRecordRev.set(null);
        this.applyUserAccess();
        this.domain.deleteDisable.set(this.domain.currentSelectedOperationRecord.planNumber ? true : !this.domain.isRecordEditableBasedOnOpMethod());
        //this.$timeout( () => {  }, 0); // sync only
        this.customDataCaptureView.set([]);
        this.originalTimeLapseEvents = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.operationCustomDataCaptureService.getAllCustomElements(params).subscribe(data => {
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                    showModal("#operationCustomDataCaptureWarningModal");
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture.set(data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false);
                        this.dateModified.set(data.customRecordDetail.dateModified);
                        this.whoModified.set(data.customRecordDetail.whoModified);
                        this.customRecordRev.set(data.customRecordDetail.revision);
                        this.printLabel.set(data.customRecordDetail.printLabel);
                        this.labelHeader.set(data.customRecordDetail.labelHeader);
                    } else {
                        this.enableCustomDataCapture.set(false);
                        this.printLabel.set("F");
                        this.labelHeader.set(null);
                    }
                    if (data.elements && data.elements.length > 0) {
                        // changing elementType from datetime to datetimewithstamp to enable stamp functionality
                        data.elements.forEach(element => {
                            if (element.elementType == 'datetime' && element.dataCaptureLevel == 'O') {
                                element.elementType = 'datetimewithstamp';
                            }
                        });

                        this.customDataCaptureView.set(data.elements);

                        for (let i = 0; i < this.customDataCaptureView().length; i++) {
                            this.customDataCaptureView()[i].isPrintIconVisible = true;
                            if (this.customDataCaptureView()[i].elementType == "recordAsset") {
                                this.processRecordAssetGroupInfo(this.customDataCaptureView()[i]);
                            }
                            this.prepareElementToDisplay(this.customDataCaptureView()[i]);

                            if (this.customDataCaptureView()[i].elementType === 'timeLapseEvent') {
                                this.prepareTimeLapseEvent(this.customDataCaptureView()[i], false, i);
                            }
                            if (this.customDataCaptureView()[i].elementType === 'customDataCalculation') {
                                if (this.customDataCaptureView()[i].customGrid) {
                                    this.customDataCalcGridData[this.customDataCaptureView()[i].elementId] = this.customDataCaptureView()[i].customGrid;
                                } else {
                                    this.customDataCalcGridData[this.customDataCaptureView()[i].elementId] = [];
                                }
                            }
                            if (this.customDataCaptureView()[i].dataCaptureLevel === 'P') {
                                this.disableEditPieceLevelData.set(false);
                            }
                        }
                        this.modifyPrintIcons();
                        this.loadUILayoutOerationCustomDataCapture();
                    }
                    this.loadPieceLevelDataCaptureGrid();
                    let self = this;

                        self.originalCustomDataCaptureView = lodash.cloneDeep(self.customDataCaptureView());
                        self.isDataModified.set(false);
                        self.domain.saveDataDisable.set(true);

                }
            });
        } else {
            this.viewPieceGrid.set(false);
        }
        this.initUISortingOptions();
    }

    loadPieceLevelDataCaptureGrid() {
        this.pieceLevelElementsGridData.set([]);
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + this.operationRecord.operationCode;
        if (!this.pieceLevelElementsGridConfig) {
            this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        } else {
            let dataGrid = this.pieceLevelDataCaptureGrid().getGridInstance();
            if (dataGrid) {
                dataGrid.option("columns", this.generateColumnsFromElements() as Column[]);
            };
        }
    }

    getPieceLevelElementsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.pieceLevelDataCaptureGridContainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.generateColumnsFromElements();
        gridConfig['stateStoring'] = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig['columns']);

        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        return gridConfig;
    }

    generateColumnsFromElements() {
        let self = this;
        let customDataCaptureView = this.customDataCaptureView;
        let columns : Array<TipGridColumn> = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.lang().PIECE
            }
        ];
        if (customDataCaptureView) {
            for (const element of this.customDataCaptureView()) {
                if (element.dataCaptureLevel == 'P') {
                    let column : TipGridColumn = {
                        "alignment":          'center',
                        "dataField":          element.elementId?.toString(),
                        "caption":            element.label,
                        "dataType":           this.getColumnDataTypeByElement(element.elementType),
                        "allowSorting":       false,
                        "headerCellTemplate": 'cellnHeaderTemplate'
                    };
                    columns.push(column);
                }
            }
        }
        this.viewPieceGrid.set(columns.length > 1 ? true : false);
        return columns;
    }

    getColumnDataTypeByElement(elementType) {
        let columnType: any = null;
        switch (elementType) {
            case "date":
                columnType = elementType;
                break;
            case "datetime":
                columnType = elementType;
                break;
            case "number":
                columnType = elementType;
                break;
            case "checkbox":
                columnType = "boolean";
                break;
            default:
                columnType = "string";
                break;
        }
        return columnType;
    }

    prepareElementToDisplay( elementToView ) {

        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.screenIsViewOnly();
        elementToView.isVisible = elementToView.dataCaptureLevel == "O" ? true : false; //Hide piece level elements from screen. we need to display it in grid instead
        elementToView.canDelete = false;
        elementToView.segmentLabelEditEnabled = !this.screenIsViewOnly();
        if (!this.screenIsViewOnly()) {
            elementToView.onSegmentLabelEdit = (newLabel: string) => {
                elementToView.segmentLabel = newLabel;
                this.dataModified();
            };
        }
        elementToView.isDataModified = false;
        elementToView.drawRedBorder = false;
        if (!elementToView.dataSource) {
            elementToView.dataSource = {};
        }
        if (elementToView.defaultValue && elementToView.bindValue && elementToView.dataSource) {
            elementToView.dataSource[elementToView.bindValue] = elementToView.defaultValue;
        }
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType === 'timeLapseEvent') {
            elementToView.width = "col-xs-12 col-sm-12 col-md-12";
        }
        //Convert String to JSON object
        if (elementToView.attributes && elementToView.elementType !== 'timeLapseEvent') {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        if (elementToView.elementType === 'input' || elementToView.elementType === 'number' || elementToView.elementType === 'spcDataEntry') {
            elementToView.isMachineCapable = elementToView.machineCapable == 'T';
        }

        if (elementToView.elementType === 'recordAsset') {
            let subElements: any = [];
            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                let groupNames : any = [];
                let groupsToShow : any = [];
                this.domain.recordAssetGroupsGridData.forEach(record => {
                    if (!groupNames.includes(record.groupName)) {
                        groupNames.push(record.groupName);
                        groupsToShow.push(record);
                    }
                });
                for (const element of groupsToShow) {
                    let elem = lodash.cloneDeep(elementToView);
                    elem.required = element.isRequired == 'T';
                    elem.drawRedBorder = elem.required;
                    elem.isReadOnly = this.screenIsViewOnly();
                    let label;
                    if (this.segmentRecord.assetInputType == 'assetNumber') {
                        label = this.getVariMessage("RECORD_ASSET_NUMBER_WHEN_USED");
                        // label = this.lang().RECORD_ASSET_NUMBER_WHEN_USED;
                    } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                        //label = this.lang().RECORD_ASSET_FAMILY_WHEN_USED;
                        label = this.getVariMessage("RECORD_ASSET_FAMILY_WHEN_USED");
                    }
                    elem.label = label.replace('%1%', element.groupName ? element.groupName : '');
                    subElements.push(elem);
                }
            } else if (this.segmentRecord.assetInputType == 'undefined') {
                let elem = lodash.cloneDeep(elementToView);
                elem.required = this.segmentRecord.required == 'T';
                subElements.push(elem);
            }
            elementToView.subElements = subElements;
        }

        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            if (isObjectNullOrEmpty(lodash.get(elementToView, "attachmentSettings", null))) {
                elementToView.attachmentSettings = this.getAttachmentSettings();
            }
            elementToView.attachmentSettings.isViewOnly = this.screenIsViewOnly();
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly(),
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

    dataModified () {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            this.setScreenViewOnly();
            return;
        }
        this.isDataModified.set(true);
        this.domain.saveDataDisable.set(false);

        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.lockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
    }

    initUISortingOptions () {
        this.sortableOptionsCustomDataCaptureView = {
            stop: () => {
                this.dataModified();
            },
            disabled: this.screenIsViewOnly(),
        };
    }

    initializeVariables () {
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.selectedElementType = {};
        this.label = "";
        this.numMinValue = "";
        this.numMinValue = "";
        this.maxLimitTc = 0;
        this.minLimitTc = 0;
        this.maxlength = "";
        this.guiElementsPk = 0;
        this.defaultSelectedOption = "";
        this.isRequired = false;
        this.mruCapable = false;
        this.radioGroupOptions = "";
        this.dropDownOptions = "";
        this.submitData = { invItemNumber: '' };
        this.elementTypes = [
            { "id": 'input', "name": this.lang().TEXT_FIELD },
            { "id": 'textarea', "name": this.lang().TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": this.lang().TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'number', "name": this.lang().NUMERIC_FIELD },
            { "id": 'dropdown', "name": this.lang().DROPDOWN_SELECT },
            { "id": 'sectionHeader', "name": this.lang().SECTION_HEADER },
            { "id": 'radiogroup', "name": this.lang().RADIO_SELECT },
            { "id": 'date', "name": this.lang().DATE },
            { "id": 'timeControlled', "name": this.lang().TIME_CONTROLLED },
            { "id": 'spcDataEntry', "name": this.lang().SPC_DATA_ENTRY }
        ],
        this.selectedElementType = { "id": 'input', "name": this.lang().TEXT_FIELD }; //This sets the default value of the select in the ui

        if (!objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
            this.getOpRequiredToolsGridList(this.domain.currentSelectedOperationRecord);
        }
    }

    clickPlus () {
        // this.initializeVariables();
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        this.dataSegmentFindForm().showFindForm(findFormParams, true, false, false, true);
      //  openDataSegmentFindForm(this, false, findFormParams, this.$timeout, false, false, true);
    }

    openCustomElementEditingModal ( element ) {
        for ( let i = 0; i < this.elementTypes.length; i++ ) {
            if ( this.elementTypes[i].id == element.elementType ) {
                this.selectedElementType = this.elementTypes[i];
            }
        }
        this.guiElementsPk = element.guiElementsPk;
        this.label = element.label;
        this.isRequired = element.isRequired;
        this.mruCapable = element.mruCapable;
        this.maxlength = element.maxlength;
        this.numMaxValue = element.numMaxValue;
        this.numMinValue = element.numMinValue;
        this.maxLimitTc = element.maxLimitTc;
        this.minLimitTc = element.minLimitTc;
        this.defaultSelectedOption = element.defaultSelectedOption;
        this.radioGroupOptions = element.radioGroupOptions && element.radioGroupOptions.length > 0 ? element.radioGroupOptions.join() : "";
        this.dropDownOptions = element.dropdownselection && element.dropdownselection.length > 0 ? element.dropdownselection.join() : "";
        showModal("#addCustomElement");
    }

    deleteElementGridClick(elementId) {
        if (this.screenIsViewOnly()) {
            return;
        }
        for (const element of this.customDataCaptureView()) {
            if ( element && element.elementId?.toString() === elementId ) {
                this.deleteElement(element);
                break;
            }
        }
    }

    deleteElement ( element, confirm? ) {
        if ( confirm ) {
            for ( var i = 0; i < this.customDataCaptureView().length; i++ ) {
                if ( this.customDataCaptureView()[i] && this.customDataCaptureView()[i].elementId === element.elementId ) {
                    this.customDataCaptureView.update(arr => { const copy = [...arr]; copy.splice(i, 1); return copy; });
                    break;
                }
            }
            let tempTimeLapseEvent = this.originalTimeLapseEvents.find(x => x.elementId === element.elementId);
            if ( tempTimeLapseEvent ) {
                this.originalTimeLapseEvents.splice( this.originalTimeLapseEvents.indexOf(tempTimeLapseEvent), 1 );
            }
            hideModal("#customElementDeleteConfirm");
            //Update the Piece Level grid
            let updatedColumns: any = this.generateColumnsFromElements();
            let dataGrid = this.dataGrid().getGridInstance();
            if (dataGrid) {
                dataGrid.option("columns", updatedColumns);
            }
            if (this.customDataCaptureView().length == 0) {
                this.originalOperationAllowEditPieceLevelData = lodash.cloneDeep(this.operationRecord.allowEditPieceLevelData);
                this.operationRecord.allowEditPieceLevelData = "F";
                this.disableEditPieceLevelData.set(true);
            } else {
                let pieceDataAvailable = false;
                for (const element of this.customDataCaptureView()) {
                    if (element.dataCaptureLevel === 'P') {
                        pieceDataAvailable = true;
                    }
                }
                if (!pieceDataAvailable) {
                    this.originalOperationAllowEditPieceLevelData = lodash.cloneDeep(this.operationRecord.allowEditPieceLevelData);
                    this.operationRecord.allowEditPieceLevelData = "F";
                    this.disableEditPieceLevelData.set(true);
                }
            }
            this.dataModified();
        } else {
            this.elemetToDelete = element;
            showModal("#customElementDeleteConfirm");
        }
    }

    openAssetFamilyFindForm (index?) {
        this.gridKey = this.recordAssetGroupsGrid().getGridInstance().getKeyByRowIndex(index);
        this.assetFamilyFindFormComponent.loadComponent().then(component =>{
            component.showFindForm();
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: AssetFamilyFindFormEvent): void {
        hideModal("#assetFamilyQuery");
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm(index?) {
        this.gridKey = this.recordAssetGroupsGrid().getGridInstance().getKeyByRowIndex(index);
        this.assetNumberFindFormComponent.loadComponent().then(component =>{
            component.showFindForm();
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType): void {
        hideModal("#assetNumberQuery");
        let selectedRows = rows.selectedRows;
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolNum);
        }
    }

    setAssetSegmentPromptInputLabel() {
        let dataGrid = this.recordAssetGroupsGrid().getGridInstance();
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            if (dataGrid) {
                dataGrid.columnOption("assetValue", "caption", this.lang().ASSET_NUMBER_TO_CAPTURE);
            }
            this.assetTypePromtLabel = this.lang().ASSET_NUMBER_TO_CAPTURE;
            this.assetTypePromtHeader = this.lang().PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            if (dataGrid) {
                dataGrid.columnOption("assetValue", "caption", this.lang().ASSET_FAMILY_TO_CAPTURE);
            }
            this.assetTypePromtLabel = this.lang().ASSET_FAMILY_TO_CAPTURE;
            this.assetTypePromtHeader = this.lang().PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE;
        } else {
            this.assetTypeLabel = '';
            this.assetTypePromtHeader = '';
        }
    }

    // saveAssetDataSegment(newElementToAdd) {
    //     let params = {
    //         ...newElementToAdd,
    //         "loginId": this.userData.loginId,
    //     };
    //     if (this.segmentRecord.assetInputType === "assetNumber") {
    //         params.assetNumber = this.segmentRecord.assetNumber;
    //     } else if (this.segmentRecord.assetInputType === "assetFamily") {
    //         params.assetFamily = this.segmentRecord.assetFamily;
    //     }
    //     this.angularDataService.createOrUpdateCustomElement(params).then(data => {
    //         let message = data.data.message;
    //         if (message) {
    //             this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
    //             angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
    //         } else {
    //             angular.element('#opCodeAssetTypeDataSegmentModal').modal('hide');
    //             this.prepareElementToDisplay( newElementToAdd );
    //             this.customDataCaptureView.push( newElementToAdd );
    //             this.loadUILayout();
    //             this.loadPieceLevelDataCaptureGrid();
    //             this.dataModified();
    //         }
    //     });
    // }

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData.some(item => isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        hideModal("#opCodeAssetTypeDataSegmentModal");
        let newElementToAdd = lodash.cloneDeep(this.assetSegmentRecordToAdd);
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord);
        this.prepareElementToDisplay(newElementToAdd);
        this.customDataCaptureView().push(newElementToAdd);
        this.loadUILayoutOerationCustomDataCapture();
        this.loadPieceLevelDataCaptureGrid();
        this.dataModified();
    }

    dataSegmentFindFormGridClickOK(selectedElements: DataSegmentFindFormEvent): void {
        if (!selectedElements?.length) {
            return;
        }
        let timeLapseEventElementCnt = this.customDataCaptureView().filter(e => e.elementType == 'timeLapseEvent').length;
        let timeDurationElementCnt = this.customDataCaptureView().filter(e => e.elementType == 'timeControlled').length;
        let hasDuplicateElement = false;
        for (const element of selectedElements) {
            if (this.isDuplicateDataSegment(element)) {
                hasDuplicateElement = true;
                continue;
            } else if (element.elementType === 'timeControlled' && timeDurationElementCnt > 0) {
                timeDurationElementCnt++;
                continue;
            } else if (element.elementType == 'timeLapseEvent' && timeLapseEventElementCnt > 0) {
                timeLapseEventElementCnt++;
                continue;
            }
            let newElementToAdd: TipQaUiElement = lodash.cloneDeep( element );
            newElementToAdd.isPrintIconVisible = true;
            newElementToAdd.isValidationIconDisabled = this.printLabel() != "T";
            if (newElementToAdd.elementType === 'sectionHeader') {
                newElementToAdd.isRequired = 'F';
            } else {
                newElementToAdd.isRequired = 'T';
            }
            if (newElementToAdd.elementType === 'recordAsset') {
                this.processRecordAssetGroupInfo(newElementToAdd);
                if (this.segmentRecord.assetInputType != "undefined") {
                    let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData.some(item => isNullOrEmpty(item.assetValue));
                    if (showAssetTypeDataSegmentModal) {
                        this.setAssetSegmentPromptInputLabel();
                        showModal("#opCodeAssetTypeDataSegmentModal");
                        continue;
                    }
                }
            }

            if (newElementToAdd.elementType === 'timeLapseEvent') {
                timeLapseEventElementCnt++;
                this.prepareTimeLapseEvent(newElementToAdd, true);
            } else {
                if (newElementToAdd.elementType === 'timeControlled') {
                    timeDurationElementCnt++;
                }
                this.prepareElementToDisplay( newElementToAdd );
                this.customDataCaptureView().push( newElementToAdd );

                if (newElementToAdd.elementType === 'customDataCalculation') {
                    if (newElementToAdd.customGrid) {
                        this.customDataCalcGridData[newElementToAdd.elementId] = newElementToAdd.customGrid;
                    } else {
                        this.customDataCalcGridData[newElementToAdd.elementId] = [];
                    }
                }
                //Update the Piece Level grid
                if (newElementToAdd.dataCaptureLevel == 'P') {
                    this.disableEditPieceLevelData.set(false);
                }
                this.loadUILayoutOerationCustomDataCapture();
                this.loadPieceLevelDataCaptureGrid();
                
                this.dataModified();
            }
        }
        let message = '';
        if (hasDuplicateElement) {
            message += this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_OPERATION") + '\n\n';
        }
        if (timeDurationElementCnt > 1) {
            message += this.getVariMessage("CAN_NOT_ADD_MORE_THAN_ONE_TIME_ELEMENT") + '\n\n';
        }
        if (timeLapseEventElementCnt > 1) {
            message += this.getVariMessage("CAN_NOT_ADD_MORE_THAN_ONE_TIME_LAPSE_EVENT_ELEMENT") + '\n\n';
        }
        if (message) {
            this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    prepareTimeLapseEvent (timeLapseEvent, isNew, index?) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments: any = [];
        this.timeLapseEventListData = [];
        this.operationCodes = [];

        this.getDataSegments().then( data => {
            //find segments by matching element Id
            for (var i = 0; i < timeLapseEvent.attributes.length; i++) {
                let element = timeLapseEvent.attributes[i];
                let segment = (data as CustomElementDTO[]).find(x => x.guiElementsPk === element.elementsPk);
                if ( segment ) {
                    segment = lodash.cloneDeep(segment);
                    if ( element.warnMinutes )
                        segment.warnMinutes = element.warnMinutes;
                    if ( element.warnPriorToFailure )
                        segment.warnPriorToFailure = element.warnPriorToFailure;
                    if ( element.minDuration )
                        segment.minDuration = element.minDuration;
                    if ( element.maxDuration )
                        segment.maxDuration = element.maxDuration;

                    segment.stepOrder = null;
                    segment.subStepOrder = null;
                    segment.operationCodeEvaluated = null;
                    segment.operationCodeCollectionPk = i > 0 ? this.operationRecord.goperationPk : null;
                    segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                    dataSegments.push(segment);
                }
            }

            if (dataSegments.length) {
                this.getOperationCodes().then( data => {
                    this.operationCodeCollections = data;
                    if (objectIsEmpty(this.mdManufacturingPlanDomain)
                    || objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                        this.operationCodeCollections.push({
                            "operationCodeCollectionPk": this.domain.currentSelectedOperationRecord.goperationPk,
                            "operationCode":             this.domain.currentSelectedOperationRecord.operationCode
                        });
                    }
                    timeLapseEvent.attributes = dataSegments;

                    if ( isNew ) {
                        this.prepareElementToDisplay( timeLapseEvent );
                        this.dataModified();
                        this.customDataCaptureView().push( timeLapseEvent );
                        this.prepareTimeLapseGridConfig(timeLapseEvent);
                    } else {
                        this.getOperationTimeLapseData(this.operationRecord.goperationPk, timeLapseEvent.guiElementsPk).then(data =>{
                            let attributes = timeLapseEvent.attributes;

                            for (let i = 0; i < attributes.length; i++) {
                                let segment = (data as OperationTimeLapseData[]).find(x => x.dataSegmentPk === attributes[i].guiElementsPk);
                                if (segment) {
                                    attributes[i].stepOrder = segment.stepOrder;
                                    attributes[i].subStepOrder = segment.subStepOrder;
                                    attributes[i].operationCodeCollectionPk = segment.operationCodeCollectionPk;

                                    if ( i > 0 ) {
                                        attributes[i].operationCodeEvaluated = attributes[0].operationCodeCollectionPk;
                                    }
                                }
                            }

                            for ( let i = 0; i < this.customDataCaptureView().length ;i++) {
                                if (this.customDataCaptureView()[i].guiElementsPk == timeLapseEvent.guiElementsPk) {
                                    this.customDataCaptureView.update(arr => { const copy = [...arr]; copy[i] = timeLapseEvent; return copy; });
                                    break;
                                }
                            }
                            this.prepareTimeLapseGridConfig(timeLapseEvent);
                        });
                    }
                });
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        this.originalTimeLapseEvents.push( lodash.cloneDeep(timeLapseEvent) );
        timeLapseEvent.timeLapseEventListGridConainer = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    addCustomElement () {
        let newElement: any = {};
        newElement.moduleName = "SN";
        newElement.moduleFk = this.operationRecord.goperationPk;
        newElement.moduleRev = this.operationRecord.revision;
        newElement.guiElementsPk = this.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true;
        newElement.canDelete = true;
        newElement.isRequired = this.isRequired;
        newElement.mruCapable = this.mruCapable;
        newElement.maxlength = this.maxlength;
        newElement.numMaxValue = this.numMaxValue;
        newElement.numMinValue = this.numMinValue;
        newElement.maxLimitTc = this.maxLimitTc;
        newElement.minLimitTc = this.minLimitTc;
        newElement.defaultSelectedOption = this.defaultSelectedOption;
        newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
        newElement.dropdownselection = this.dropDownOptions.split( ',' );

        //Prepare data to send to server-- start
        let params = lodash.cloneDeep( newElement );
        //create clob---Start
        let customAttributes: any = {};
        if ( this.maxlength ) {
            customAttributes.maxlength = this.maxlength;
        }
        if ( this.numMaxValue ) {
            customAttributes.numMaxValue = this.numMaxValue;
        }
        if ( this.numMinValue ) {
            customAttributes.numMinValue = this.numMinValue;
        }
        if ( this.maxLimitTc || this.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.maxLimitTc;
        }
        if ( this.minLimitTc || this.minLimitTc == 0) {
            customAttributes.minLimitTc = this.minLimitTc;
        }
        if ( this.defaultSelectedOption ) {
            customAttributes.defaultSelectedOption = this.defaultSelectedOption;
        }
        if ( this.radioGroupOptions ) {
            customAttributes.radioGroupOptions = this.radioGroupOptions.split( ',' );
        }
        if ( this.dropDownOptions ) {
            customAttributes.dropdownselection = this.dropDownOptions.split( ',' );
        }
        params.attributes = JSON.stringify( customAttributes );
        //create clob---End
        params.isRequired = newElement.isRequired ? "T" : "F";
        params.mruCapable = newElement.mruCapable ? "T" : "F";
        //Prepare data to send to server-- end
        this.operationCustomDataCaptureService.updateRecordsToElementsRelation( params ).subscribe( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.lang()[message] ? this.lang()[message] : message;
                showModal("#operationCustomDataCaptureWarningModal");
            } else {
                if ( data.customRecordDetail ) {
                    this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                    this.dateModified.set(data.customRecordDetail.dateModified);
                    this.whoModified.set(data.customRecordDetail.whoModified);
                    this.customRecordRev.set(data.customRecordDetail.revision);
                }
                let isNewElement = newElement.guiElementsPk ? false : true;

                //Database method used here has a response DTO that does not have property named element
                //Ticket created:
                // if ( data.element ) {
                //     newElement.guiElementsPk = data.element.guiElementsPk;
                //     newElement.id = data.element.elementId;
                // }
                if ( isNewElement ) {
                    // Add only if it's new
                    this.customDataCaptureView.update(view => [...view, newElement]);
                } else {
                    //Replace with existing
                    this.customDataCaptureView.update(view => {
                        const index = view.findIndex(item => item.guiElementsPk === params.guiElementsPk);
                        if (index !== -1) {
                            const updated = [...view];
                            updated[index] = newElement;
                            return updated;
                        }
                        return view;
                    });
                }
                this.initializeVariables();
            }
            hideModal("#addCustomElement");
        } );
    }

    cancelChanges () {
        this.enableCustomDataCapture.set(lodash.cloneDeep( this.enableCustomDataCaptureOriginal ));
        this.customDataCaptureView.set(lodash.cloneDeep( this.originalCustomDataCaptureView ));
        this.operationRecord.allowEditPieceLevelData = lodash.cloneDeep( this.originalOperationAllowEditPieceLevelData );
        this.loadPieceLevelDataCaptureGrid();
        this.isDataModified.set(false);
        this.domain.saveDataDisable.set(true);
        if ( lodash.isEqual( this.operationRecord, {} ) ) {
            this.setScreenViewOnly();
        }
        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
        this.disableEditPieceLevelData.set(true);
        this.loadElements();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutOerationCustomDataCapture () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let params : LoadLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.operationRecord.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && lodash.isString( result.layoutObject ) ) {
                let uiLayoutObj = JSON.parse( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap( [ uiLayoutObj.customDataCaptureView ] );
                    let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap( [ this.customDataCaptureView() ] );
                    if ( uiLayoutObj.customDataCaptureView ) {
                        this.customDataCaptureView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.customDataCaptureView, this.customDataCaptureView(), allSavedElements, allDefaultElements ));
                        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.customDataCaptureView());
                    }
                }
            }
            this.uiConfigSetup();
        } );
    }

    uiConfigSetup(): void {
        uiLayoutUtils.activateTypeCodeSetup([this.customDataCaptureView()]);
        uiLayoutUtils.assignTypeCodeChangeEvent([this.customDataCaptureView()], this.dataModified.bind(this));
    }

    setScreenViewOnly () {
        this.screenIsViewOnly.set(true);
        this.domain.deleteDisable.set(true);
        uiLayoutUtils.setScreenViewOnly( [ this.customDataCaptureView() ] );
    }

    saveConfiguration () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let customDataCaptureView = uiLayoutUtils.getViewWithoutDataSources(this.customDataCaptureView(), true);

        let uiLayout = { "customDataCaptureView": customDataCaptureView };
        let uiLayoutString = JSON.stringify( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                showModal("#warningMess");
            }
        } );
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ( (this.isDataModified() || !this.domain.saveDataDisable()) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                    // let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
        }
        return true;
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = GridComponent.getGridDefaultConfig(selectedRow.timeLapseEventListGridConainer);   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCustomDataCaptureService.getTimeLapseEventListColumns(this.lang());
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': !this.screenIsViewOnly(),
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.allowColumnReordering = false;

        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            $.each(columns, function (index, col) {
                if (col.dataField === 'operationCodeCollectionPk') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                } else if (col.dataField === 'operationCodeEvaluated') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "operationCodeCollectionPk") {
                if (e.row.data.elementType == 'timeLapseEvent') {
                    e.editorOptions.readOnly = true;
                } else if (e.row.data.elementType === "datetime") {
                    var valueChangedSuper = e.editorOptions.onValueChanged;
                    e.editorOptions.onValueChanged = (args) => {
                        selectedRow.attributes.forEach(element => {
                            if (element.elementType === 'timeLapseEvent') {
                                element.operationCodeEvaluated = args.value;
                            }
                        });
                        valueChangedSuper(args);
                    };
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && e.column.dataField == 'label' && e.data.elementType == 'timeLapseEvent') {
                e.cellElement.classList.add('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                e.cellElement.innerHTML.concat(fieldHtml);
            }
        };

        gridConfig.onRowUpdating = e => {
            console.log(e);
            selectedRow.isDataModified = true;
            this.dataModified();
        };

        gridConfig['height'] = 400;
        return gridConfig;
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents.find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for (const element of this.customDataCaptureView()) {
            if (element.guiElementsPk === timeLapseDataSegmentPK) {
                element.attributes = lodash.cloneDeep(originalTimeLapseDataSegment.attributes);
                element.isDataModified = false;
            }
        }

        var isModified = false;
        this.originalTimeLapseEvents.forEach(event => {
            for (const element of this.customDataCaptureView()) {
                if (element.guiElementsPk === event.guiElementsPk && element.isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified.set(isModified || this.isDataModified());
    }

    checkValidity(customDataCaptureView) {
        let warningMessage = "";
        let error = false;

        for (const element of customDataCaptureView) {
            if (element.elementType === 'timeLapseEvent') {
                let attributes = element.attributes;
                for (const element of attributes) {
                    if ( !element.operationCodeCollectionPk ) {
                        warningMessage = this.getVariMessage("PLEASE_ENTER_AN_OPERATION_CODE_COLLECTION_VALUE_BEFORE_CONTINUING");
                        error = true;
                    } else if ( !element.stepOrder ) {
                        warningMessage = this.getVariMessage("PLEASE_ENTER_AN_STEP_ORDER_VALUE_BEFORE_CONTINUING");
                        error = true;
                    } else if ( !element.subStepOrder ) {
                        warningMessage = this.getVariMessage("PLEASE_ENTER_AN_SUB_STEP_ORDER_VALUE_BEFORE_CONTINUING");
                        error = true;
                    }

                    if ( error ) {
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        break;
                    }
                }
                if ( error )
                    break;
            }
        }

        return !error;
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };

        return firstValueFrom(this.angularDataService.saveOperationTimeLapseData(params).pipe( map(response => response.body))).then(data => {
            $log.info('routingList: ', data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#generalRoutingOpWarningModal");
            } else {
                return data;
            }
        });
}

    getDataSegments() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        return firstValueFrom(this.angularDataService.findCustomElement(params)).then(data =>{
            let dataSegmentListGridData:CustomElementDTO[] = [];
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#warningMess");
            } else {
                dataSegmentListGridData = data.customElements;

            }
            return dataSegmentListGridData;
        });
    }

    getOperationCodes() {
        let params: any = {
            "businessUnit": this.userData.businessUnit,
             "planNumber" : "",
             "planRevision": "",
        };

        // get plan related op codes
        if (!objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return firstValueFrom(this.angularDataService.getRoutingOpCodes(params).pipe( map(response => response.body ) )).then(data => {
            $log.info('routingList: ', data);
            let temp : GOperation[] = [];
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#generalRoutingOpWarningModal");
            } else {
                temp = data.operationList.map(item => {
                    item.operationCodeCollectionPk = item.goperationPk;
                    delete item.goperationPk;
                    return item;

                });
            }
            return temp;
        });
    }

    getOperationTimeLapseData(gOperationPk, gUiElementPk) {
        let params: any = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "businessUnit": this.userData.businessUnit
        };

        if (!objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return firstValueFrom(this.operationCustomDataCaptureService.getOperationTimeLapseData(params)).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal("#generalRoutingOpWarningModal");
            } else {
                return data.timeLapseEventData;
            }
        });
    }

    initializeCustomVariable() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            }
        ];

        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();

    }

    getCustomDataCalcGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang["IDENTIFIER"]
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang["DISPLAY_ORDER"]
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang["FINAL"],
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang["VALUE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang["RETRIEVAL_METHOD"],
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang["DEVICE_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang["TOLERANCE_MIN"]
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang["TOLERANCE_MAX"]
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang["FORMULA"],
                "minWidth":  300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig['bindingOptions'] = {
        //     //"dataSource":            'vm.results',
        //     'editing.allowUpdating': !this.screenIsViewOnly
        // };

        gridConfig['filterRow'] = {
            "visible": false
        };

        gridConfig['groupPanel'] = {
            "visible": false
        };

        gridConfig.sorting = {
            "mode": "none"
        };

        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig['selection'] = { "mode": 'single' };

        gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.rowIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

       // gridConfig.stateStoring = this.customDataCalcGridHelper.initGridStateStoring();
       // gridConfig.toolbar = this.customDataCalcGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    getListInvItemNumberGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.invItemNumberGridContainer);
        gridConfig.columns = self.operationCustomDataCaptureService.getInvItemNumberGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig['bindingOptions'] = {
            "dataSource": 'results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.invItemNumberGridData.set(e.component.getVisibleRows().map(row => row.data));
            if (self.invItemNumberGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentInvItemNumberSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    self.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.currentInvItemNumberSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
        };
        return gridConfig;
    }

    isDuplicateDataSegment(selectedElement) {
        return this.customDataCaptureView().find(x => {
            if (x.elementId === selectedElement.elementId) {
                return true;
            } else {
                return false;
            }
        });
    }

    getViewCellTemplateForAssetGrid() {
        let viewCellTemplate = '';
        if (!this.screenIsViewOnly()) {
            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                viewCellTemplate = 'assetNumberViewTemplate';
            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                viewCellTemplate = 'assetFamilyViewTemplate';
            }
        }

        return viewCellTemplate;
    }

    getEditCellTemplateForAssetGrid() {
        let editCellTemplate = '';
        if (!this.screenIsViewOnly()) {
            if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetNumber') {
                editCellTemplate = 'assetNumberEditTemplate';
            } else if (this.segmentRecord && this.segmentRecord.assetInputType === 'assetFamily') {
                editCellTemplate = 'assetFamilyEditTemplate';
            }
        }
        return editCellTemplate;
    }

    getRecordAssetGroupsGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>= [
            {
                "alignment":    'center',
                "dataField":    'groupName',
                "allowEditing": false,
                "caption":      lang["GROUP_NAME"]
            },
            {
                "alignment":    'center',
                "dataField":    'groupNo',
                "allowEditing": false,
                "caption":      lang["GROUP"]
            },
            {
                "alignment":    'center',
                "dataField":    'assetValue',
                "allowEditing": !this.screenIsViewOnly(),
                "caption":      lang["ASSET_NUMBER_TO_CAPTURE"],
                "cellTemplate": this.getViewCellTemplateForAssetGrid(),
                "editCellTemplate": this.getEditCellTemplateForAssetGrid(),
            },
            {
                "alignment":          'center',
                "dataField":          'isRequired',
                "dataType":           "boolean",
                "allowEditing":       false,
                "caption":            lang["REQUIRED"],
                "calculateCellValue": function (data) {
                    let cellvalue = data.isRequired == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            }
        ];
        return columns;
    }

    getRecordAssetGroupsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.recordAssetGroupsGridContainer);
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly(),
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.rowIndex != null) {
                this.selectedRecordAssetRowIndex = e.rowIndex;
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.rowIndex != null) {
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if (e.newData.assetValue) {
                this.validateAssetValue(e.newData.assetValue);
            }
        };

        gridConfig['height'] = 250;

        return gridConfig;
    }

    validateAssetValue(assetValue) {
        let params : any = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        this.angularDataService.validateAssetNumberOrFamily(params).pipe( map(response => response.body ) ).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[this.selectedRecordAssetRowIndex].assetValue = "";
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd = newElementToAdd;
        this.segmentRecord = JSON.parse(newElementToAdd.attributes);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig();
        this.domain.recordAssetGroupsGridData = this.segmentRecord.recordAssetGroupsGrid ? this.segmentRecord.recordAssetGroupsGrid : [];
    }

    updateAssetValueInGrid(value) {
        let datagrid = this.recordAssetGroupsGrid().getGridInstance();
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        let actualIndex = this.domain.recordAssetGroupsGridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            this.domain.recordAssetGroupsGridData[actualIndex].assetValue = value;
            datagrid.selectRowsByIndexes([this.selectedRecordAssetRowIndex]);
        }
    }

    trackTabBy(obj: any) {
        return obj.value;
    }
    
    onAssetValueChange(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.data.assetValue = e.value?.toUpperCase();
    }

    warningModalClickOk() {
        if (this.warningMessage == this.getVariMessage("DUPLICATE_OPERATION_CODE") || this.warningMessage == this.getVariMessage("ENTER_OPERATION_CODE")) {
        // if (this.warningMessage == this.lang().DUPLICATE_OPERATION_CODE || this.warningMessage == this.lang().ENTER_OPERATION_CODE) {
            hideModal("#operationCodeWarningModal");
            showModal("copyOperationCodeModal");
        }
    }

    customDataCaptureCheckBoxToggled(): void {
        this.printLabel.set('F');
        this.printLabelChanged();
    }

    printLabelChanged(): void {
        this.labelHeader.set('');
        this.modifyPrintIcons();
        this.dataModified();
    }

    modifyPrintIcons(): void {
        if (this.screenIsViewOnly()) {
            uiLayoutUtils.disableValidationIcons(this.customDataCaptureView());
        } else if (this.printLabel() == 'T') {
            uiLayoutUtils.enableValidationIcons(this.customDataCaptureView());
        } else {
            uiLayoutUtils.disableValidationIcons(this.customDataCaptureView());
            this.customDataCaptureView().forEach(element => element.canPrint = false);
        }
    }
}
