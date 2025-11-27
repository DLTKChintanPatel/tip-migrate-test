'use strict';
import * as lodash from 'lodash';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed, using NavigationService
import { OperationCodeDetailsService } from './operationCodeDetails.service';
import { OperationCodeDomain } from '../operationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { getGridInstance, GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { OperationCodeCommonController } from '../operationCodeCommon.controller';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import BaseComponentController from '../../../baseComponent.controller';
import { OpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/opCritRequiredTools.model';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import { CustomElementDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDTO.model';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { AssetFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TipOperationUpdateFormComponent } from 'src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
@Component({
	selector: 'operation-code-details',
    templateUrl: './operationCodeDetails.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        TipAttachmentBarComponent,
        NotificationTemplateFindFormComponent,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        RouteCodeFindFormComponent,
        ReassigneeFindFormComponent,
        TipOperationUpdateFormComponent
    ],  })
export class OperationCodeDetailsComponent extends OperationCodeCommonController implements OnInit, OnDestroy{
    operationCodeDetailsService: OperationCodeDetailsService;
    domain: OperationCodeDomain;
    operationCodeAuditTrailListGridContainer: string;
    operationCodeAuditTrailListGenericName: string;
    operationCodeAuditTrailListGridData: any[];
    routeCodeOrOpenWOUpdated: boolean;
    findFormLoaded: any;
    qyeryButton: boolean;
    toolNumberBtnDisable: { add: boolean; delete: boolean; save: boolean; cancel: boolean; };
    searchOnAssetType: string;
    customEditField: any;
    requiredToolsEdit: boolean;
    requiredToolsList: OpCritRequiredTools[];
    requiredToolsGridContainer: string;
    requiredToolsGenericName: string;
    requiredToolsGridConfig: TipGridConfig<any>;
    angularDataService: AngularDataService;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    isDataModified: boolean;
    operationMethodList: { I: any; S: any; };
    reqSfeWitnessList: {id: string, name: string}[];
    clonedRequiredToolList: OpCritRequiredTools[];
    operationRecord: GOperation;
    dateModified: any;
    originalOperationRecord: GOperation;
    screenIsViewOnly: boolean;
    viewOnlyBasedOnBuOnly: boolean;
    dmTemplateAttachmentSettings: { isViewOnly: boolean; moduleType: string; canInsertAttachment: boolean; maxAttachmentSize: number; allowProprietary: boolean; canShowProprietary: boolean; businessUnit: string; attachmentGrp: number; viewingDoc: boolean; useDmTemplate: boolean; excludeDocRev: boolean; };
    isNew: boolean;
    customDataCapture: CustomElementDTO[];
    messageDialogBoxService : MessageDialogBoxService;
    reToolsEditRowIndex: number;
    assetRecordType: string;
    isToolNumberDisable: boolean;
    searchOnAssetNumber: boolean;
    searchOnAssetFamily: boolean;
    focusKey: string;
    isPlanApproved: number | boolean | undefined;
    approvalGrpField: any;
    templateField: any;
    shouldIncludeActionItem: boolean;
   
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    gridKey: {assetName: any, assetRecordType: any, saveItem : true};
    approvalOnly: boolean;
    gridDataCopyBeforeInserting: any;
    oldRecord: any;
    selectedRelationKey: any;
    requiredToolSelectedRecord: { assetName: any; assetType: any; };
    requiredToolselectedIndex: number;
    isCreatingNewRelation: boolean;
    requiredToolselectedOriginalData: any;
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent)
    {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent)
    {
        this.assetFamilyFindFormComponent.componentSetter(element);
    }

    personApprovalFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set supplierFindFormInit(element: ReassigneeFindFormComponent) {
        this.personApprovalFindFormComponent.componentSetter(element);
    }
    @ViewChild(RouteCodeFindFormComponent) routeCodeFindFormComponent : RouteCodeFindFormComponent;
    // @ViewChild(ReassigneeFindFormComponent) personApprovalFindFormComponent : ReassigneeFindFormComponent;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindFormComponent : NotificationTemplateFindFormComponent;
    @ViewChild(TipOperationUpdateFormComponent) tipOperationUpdateForm: TipOperationUpdateFormComponent;
    nmpOptions: { id: string; name: any; }[];
    drawRedBorder: boolean;
    @ViewChild("dmTemplateAttachments") dmTemplateAttachments: TipAttachmentBarComponent;
    @ViewChild('operationCodeAuditTrailListGrid') operationCodeAuditTrailListGrid: GridComponent;
    @ViewChild('operationCodeRequiredToolsGrid') operationCodeRequiredToolsGrid: GridComponent;
    gridHelperAuditTrail: GridHelper;
    gridHelperRequiredTools: GridHelper;
    fromModule: string;
    parentScope: OperationCodeDetailsComponent;
    moduleType: string;

    constructor(operationCodeDetailsService : OperationCodeDetailsService, angularDataService : AngularDataService, 
        operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService : TipSharedService, mdManufacturingPlanDomain : MdManufacturingPlanDomain, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute ) {
        super("operationCodeDetails", angularDataService, navigationService, operationcodedomain, tipSharedService, router);   
   
        super.activate();
        this.operationCodeDetailsService = operationCodeDetailsService;
        this.domain = operationcodedomain;
        this.operationCodeAuditTrailListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_AUDIT_TRAIL_CONTAINER;
        this.operationCodeAuditTrailListGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME;
        this.operationCodeAuditTrailListGridData = [];
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.createNewDisable = false;
        this.findFormLoaded = {};
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        // this.openWorkOrderListGridConfig ={}
        // this.routeCodeTemplateListGridConfig ={}

        this.qyeryButton = false;
        let self1 = this;

        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };
        this.searchOnAssetType = "assetNumber";
        this.customEditField = {};
        this.requiredToolsEdit = false;
        this.requiredToolsList = [];
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_REQUIRED_TOOLS_GENERIC_NAME;
        this.selectedRelationKey ={};
        
        this.vari = this.angularDataService.returnLanguage();
        
        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            self1.initializeVariables();
            if (self1.domain?.currentSelectedOperationRecord?.goperationPk) {
                self1.lockStatusCheck(self1.domain.currentSelectedOperationRecord.goperationPk, self1.notificationService, self1.domain);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            self1.saveData();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            self1.cancelChanges();
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_OPERATION_CODE', () => {
            self1.createNewOperationCode();
        });
        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.clearDomain();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
            this.uiRouter.stateService.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodelist");
        });

        this.nmpOptions = [ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];

        this.domain.dmTemplateAttachmentBarComponent = this.dmTemplateAttachments;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
        this.fromModule = "APPROVAL_FIND_FORM";
        this.parentScope = this;
        if (this.domain.isNewOperationCodeMode) {
            this.domain.isNewOperationCodeMode = false;
            this.createNewOperationCode();
        }
        this.moduleType = "OPERATION_CODE";
       
    }

    ngAfterViewInit(): void {
      //  this.gridHelperAuditTrail = new GridHelper(this.angularDataService, this.operationCodeAuditTrailListGridContainer, this.operationCodeAuditTrailListGenericName, this.operationCodeAuditTrailListGrid.getGridInstance());
        this.gridHelperRequiredTools = new GridHelper(this.angularDataService, this.requiredToolsGridContainer, this.requiredToolsGenericName, this.operationCodeRequiredToolsGrid.getGridInstance());
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);
       
        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
            this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
        }
    }

    getCommonOperationMethods() {
        return {
            "I": this.vari[0].OPERATION_METHOD_IN_PROCESS_INSPECTION,
            "S": this.vari[0].OPERATION_METHOD_SIMPLE_TEST_INSPECTION
        };
    }

    getAllOperationMethods() {
        return  {
            ...this.getCommonOperationMethods(),
            "N": this.vari[0].OPERATION_METHOD_NORMAL_MANUFACTURING,
            "P": this.vari[0].OPERATION_METHOD_PARENT_OPERATION
        };
    }

    getOperationMethodForCurrentRecord() {
        return this.domain.alwEditRouteInspStepOnly && this.domain.isRecordEditableBasedOnOpMethod()
            ? this.getCommonOperationMethods()
            : this.getAllOperationMethods();
    }

    initializeVariables () {
        this.domain.createNewDisable = false;
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = false;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.warningMessage = "";
        this.operationMethodList = this.getOperationMethodForCurrentRecord();
        this.reqSfeWitnessList = this.getSfeWitnessDropdown();
        this.requiredToolsList = [];
        this.clonedRequiredToolList = [];
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.requiredToolChanged(false);
        this.isCreatingNewRelation = false;
        
        this.dateModified = this.operationRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
        this.originalOperationRecord = lodash.cloneDeep( this.operationRecord );
        this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();

        this.updateIsApprovalStatus();

        this.viewOnlyBasedOnBuOnly = false;

        let viewOnlyBasedOnBu = this.operationRecord.businessUnit != this.userData.businessUnit;
        let viewOnlyNotBasedOnBu = this.operationRecord.rstatus == "I" || this.domain.accessType == "V" || !this.domain.accessType || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber);

        if (!viewOnlyNotBasedOnBu && viewOnlyBasedOnBu) {
            this.viewOnlyBasedOnBuOnly = true;
        }

        if ( viewOnlyBasedOnBu || viewOnlyNotBasedOnBu) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            if ( !this.domain.accessType ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.navigate(['error'], { "data": this.warningMessage });
            } else if ( this.domain.accessType == "V" ) {
                this.domain.createNewDisable = true;
            }
        } else {
            if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                if (!lodash.isEqual(this.operationRecord, {})) {
                    //WR-2019-MFG-PLAN-0025.15
                    if (this.operationRecord.planApprovalStatus != "NEW") {
                        this.screenIsViewOnly = true;
                    } else {
                        if (!objectIsEmpty(this.mdManufacturingPlanDomain) && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                            this.screenIsViewOnly = (this.domain.currentSelectedOperationRecord.planNumber == this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber
                            && this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'A') ? false : true;
                        }
                    }
                    this.screenIsViewOnly = this.screenIsViewOnly || !this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E'|| !this.mdManufacturingPlanDomain.ifMfgPlanLatest();
                    this.screenIsViewOnly = this.screenIsViewOnly  || this.viewOnlyCheckForMfgPlan() || !this.domain.isRecordEditableBasedOnOpMethod();
                }
            } else if (this.domain.currentSelectedOperationRecord.planNumber) {
                this.screenIsViewOnly = true;
            }
            this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
        }
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };

        this.isNew = false;
        this.setupAttachBars(this.dmTemplateAttachmentSettings);
        this.initializeDmTemplate();
        if (!objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
            this.getOpRequiredToolsGridList(this.domain.currentSelectedOperationRecord);
        }

        this.customDataCapture = [];

        if (this.operationRecord.goperationPk && this.operationRecord.goperationPk != 0
            && this.operationRecord.revision && this.operationRecord.revision != 0) {
            let params = {
                "moduleFk":   this.operationRecord.goperationPk,
                "moduleRev":  this.operationRecord.revision,
                "moduleName": "SN",
            };
            this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body)).subscribe(data => {
                let message = data.message;
                if (message) {
                    this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.elements && data.elements.length > 0) {
                    this.customDataCapture = data.elements;
                }
            });
        }
    }

    getOpRequiredToolsGridList(record) {
        let params = {
            "operationCode": record.operationCode,
            "revision":      record.revision,
            "businessUnit":  record.businessUnit
        };
        this.operationCodeDetailsService.getOpRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
              //  this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.messageDialogBoxService.show(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res.opCritRequiredToolList ? res.opCritRequiredToolList : [];
                this.clonedRequiredToolList = lodash.cloneDeep(this.requiredToolsList);
            }
        });
    }

    createNewOperationCode () {
        this.domain.isNewOperationCodeMode = false;
        this.originalOperationRecord = this.domain.currentSelectedOperationRecord;
        this.operationRecord = {};
        this.domain.currentSelectedOperationRecord = this.operationRecord;
        this.operationRecord.GOperationPk = 0;
        this.operationRecord.operationCode = "";
        this.operationRecord.operationDesc = "";
        this.operationRecord.passFail = "F";
        this.operationRecord.warnOfOpenNc = "F";
        this.operationRecord.allowProWOpennc = "F";
        this.operationRecord.allowModsByUsr = "T";
        this.operationRecord.operationOffset = null;
        this.operationRecord.operationOrder = null;
        this.operationRecord.rstatus = "A";
        this.operationRecord.defectPopupSn = 0;
        this.operationRecord.appliesToIp = "F";
        this.operationRecord.appliesToRouting = "F";
        this.operationRecord.appliesToNc = "T";
        this.operationRecord.appliesToSpc = "F";
        this.operationRecord.appliesToTc = "F";
        this.operationRecord.appliesToMfg = "T";
        this.operationRecord.businessUnit = this.userData.businessUnit;
        this.operationRecord.useAsDevhistRec = "F";
        this.operationRecord.preventIfPriorIncomplete = "F";
        this.operationRecord.whoModified = this.userData.loginId;
        this.operationRecord.dateModified = null;
        this.operationRecord.snPopupType = "No Pop up";
        this.operationRecord.attachmentGrpTemplate = 0;
        this.operationRecord.routeCode = null;
        this.operationRecord.reqToolUsage = "F";
        this.operationRecord.minToolsRequired = 0;
        this.operationRecord.limitConfigAccess = "F";
        this.operationRecord.hostMrpType = null;
        this.operationRecord.hostOrganization = null;
        this.operationRecord.hostLastImportDate = null;
        this.operationRecord.opControlFromHost = "F";
        this.operationRecord.opControlInspection = "F";
        this.operationRecord.opControlManufacturing = "T";
        this.operationRecord.opControlOsp = "F";
        this.operationRecord.revision = 0;
        this.operationRecord.customPopupRevision = null;
        this.operationRecord.reworkStep = "F";
        this.operationRecord.isAttachmentGrpTemplateRevised = "F";
        this.operationRecord.useForFaiProcessing = "T";
        this.operationRecord.reqSfeWitness = "N";
        this.operationRecord.approvalGroup = "";
        this.operationRecord.inspectApprovalGrp = "";
        this.operationRecord.alwProcOpenActionItem = "N";
        this.operationRecord.witnessEmailTemplt = "Shop Floor Witness Notification";
        this.operationRecord.actionItemEmailTemplt = "Shop Floor Inspection Notification";
        this.operationRecord.allowProcessPreReleaseTcm = "F";
        this.requiredToolsList = [];

        this.operationRecord.planApprovalStatus = this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? "NEW" : "APPROVED";

        this.operationRecord.commonOperation = "T";
        this.operationRecord.cloneAssociatedSpecInst = "F";
        this.operationRecord.allowEditPieceLevelData = "F";

        this.operationRecord.planNumber = this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber : "";

        this.operationRecord.planRevision = this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision != null ? this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision : "";

        this.operationRecord.planningApprovalType = this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord) ? this.mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType : "";

        this.operationRecord.allowGroupOpCompletion = "F";

        this.dateModified = "";

        this.domain.createNewDisable = true;
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = false;
        this.isDataModified = true;
        this.warningMessage = "";
        this.operationMethodList = this.domain.alwEditRouteInspStepOnly ? this.getCommonOperationMethods() : this.getAllOperationMethods();
        this.operationRecord.launchExternalType = this.getDefaultValueForLaunchExternalType();
        this.operationMethodChanged();
        this.screenIsViewOnly = false;
        this.isNew = true;
       
        this.updateIsApprovalStatus();
        this.initializeDmTemplate();
        this.requiredToolChanged(false);
    }

    getDefaultValueForLaunchExternalType() {
        return this.domain.alwEditRouteInspStepOnly ? "I" : "N";
    }

    requiredToolsListGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.operationCodeDetailsService.getrequiredToolsGridColumns( this.vari[0] );
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
                // let keys = e.component.getSelectedRowKeys();
                // if (keys.length == 0 &&  (!this.reToolsEditRowIndex || this.reToolsEditRowIndex < 0)) {
                //     $log.info("Selecting First Row");
                //     e.component.selectRowsByIndexes([0]);
                // }else{
                //     e.component.selectRowsByIndexes([this.reToolsEditRowIndex]);
                // } 
            
                if (this.requiredToolsList.length > 0) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (!this.requiredToolselectedIndex || this.requiredToolselectedIndex < 0)) {
                        // TODO: Fix hlog usage - $log.info("Selecting First Row");
                        e.component.selectRowsByIndexes([0]);
                        this.requiredToolselectedIndex = 0;
                        this.customEditField = this.requiredToolsList[this.requiredToolselectedIndex];
                    } else {
                        e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
                    }
                }
            e.component.endUpdate();
        };

        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": !this.screenIsViewOnly
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
            let selectedRecord = key;
            this.customEditField = selectedRecord;
            if(this.requiredToolsList.length > 0 && selectedRecord){
                this.requiredToolselectedIndex = this.requiredToolsList.indexOf(selectedRecord);
                e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
            }
            
        };

        gridConfig.onCellClick = (e) => {
            if (this.requiredToolsEdit == false) {
				if (e.data) {
					this.requiredToolselectedIndex = this.requiredToolsList.indexOf(e.data);
					e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
				}
				this.requiredToolselectedOriginalData = lodash.cloneDeep(this.customEditField);
			}
		};
       
        gridConfig.height = 300;
        return gridConfig;
    }

    addNewRequiredTool() {
        this.isCreatingNewRelation = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
		let newRelation = {
			"assetName": "",
			"assetType": "",
            "saveItem": true
		};
        this.requiredToolsList.push(newRelation);
        this.customEditField  = newRelation;
		this.requiredToolselectedIndex = this.requiredToolsList.length - 1;
        let dataGrid = this.operationCodeRequiredToolsGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.requiredToolselectedIndex]);
    }

    deleteRequiredTool() {
        this.requiredToolsList.splice(this.requiredToolselectedIndex, 1);
        if(this.operationRecord.minToolsRequired > 0){
            this.operationRecord.minToolsRequired = this.operationRecord.minToolsRequired - 1;
        }
        if (this.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;
        this.dataModified();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            if (this.operationRecord.minToolsRequired < this.requiredToolsList.length) {
                this.operationRecord.minToolsRequired = this.operationRecord.minToolsRequired + 1;
            }
            this.isCreatingNewRelation = false;
        } else {
            this.requiredToolsEdit = false;
            this.requiredToolsList[this.requiredToolselectedIndex].assetName = this.customEditField.assetName;
            this.requiredToolsList[this.requiredToolselectedIndex].assetType = this.assetRecordType;
            this.requiredToolsList[this.requiredToolselectedIndex].saveItem = true;
        }
        this.dataModified();
       this.toolNumberBtnDisable.add = false;
       this.toolNumberBtnDisable.delete = false;
       this.toolNumberBtnDisable.save = true;
       this.toolNumberBtnDisable.cancel = true;
      
    }

    cancelEdit() {
        if(this.isCreatingNewRelation){
            this.requiredToolselectedIndex = this.requiredToolsList.length - 1;
            this.requiredToolsList.splice(this.requiredToolselectedIndex, 1);
        }else{
            this.customEditField = this.requiredToolselectedOriginalData;
            this.requiredToolsList[this.requiredToolselectedIndex] = this.requiredToolselectedOriginalData;
        }
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
       
    }

    requiredToolChanged (triggerDataModified = true) {
        if ( this.operationRecord.reqToolUsage == "T" ) {
            if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.minToolsRequired) {
                this.operationRecord.minToolsRequired = this.domain.currentSelectedOperationRecord.minToolsRequired;
            } else {
                this.operationRecord.minToolsRequired = 1;
            }
            this.isToolNumberDisable = false;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.operationRecord.minToolsRequired = 0;
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        if (triggerDataModified) {
            this.dataModified();
        }
    }

    openSearchOnTypeFindForm(showOrHide, index?) { 
        if (showOrHide == "hideOkay") {
            if (!this.requiredToolsEdit || this.requiredToolsList[index] == this.requiredToolselectedIndex) {
            if (this.searchOnAssetType == "assetNumber" ) {
                this.assetNumberFindFormComponent.loadComponent().then(element => {element.showFindForm(false);});   
            } else {
                this.assetFamilyFindFormComponent.loadComponent().then(element => {element.showFindForm(false);});
            }
        }
            hideModal("#assetTypeModal");
        } else {
            if (showOrHide == "show") {
                this.searchOnAssetType = "assetNumber";
            }
            if(showOrHide == "show"){
                showModal("#assetTypeModal");
            }else if(showOrHide == "hide"){
                hideModal("#assetTypeModal");
            }
        }
       
    }

    handleAssetType() {
        if (this.searchOnAssetType == "assetNumber") {
            console.log('assetNumber');
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            console.log('assetFamily');
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows.selectedRows) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows.selectedRows[0].toolNum;
            }).length > 0) {
                this.warningMessage = this.vari[0].THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                showModal("#operationCodeDetailsWarningModal");
                return;
            }
            this.customEditField.assetName = selectedRows.selectedRows[0].toolNum;
            this.customEditField.assetType = 'N';
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = false;
            this.toolNumberBtnDisable.cancel = false;
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        console.log('selected asset family: ', selectedRows);
        console.log('requiredToolsList: ', this.requiredToolsList);
        if (selectedRows) {
            if (this.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.warningMessage = this.vari[0].THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS;
                showModal("#operationCodeDetailsWarningModal");
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.customEditField.assetType = 'F'; 
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = false;
            this.toolNumberBtnDisable.cancel = false;   
        }
    }

    onAssetValueChange(e : ValueChangedEvent){
        if(e.value){
            this.customEditField.assetName = e.value;
            this.toolNumberBtnDisable.add = true;
             this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = false;
            this.toolNumberBtnDisable.cancel = false;
        }
    }

    initializeDmTemplate() {
        this.dmTemplateAttachmentSettings.businessUnit = this.operationRecord.businessUnit;
        this.dmTemplateAttachmentSettings.attachmentGrp = this.operationRecord.attachmentGrpTemplate;
        this.dmTemplateAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp) {
        this.operationRecord.attachmentGrpTemplate = attachmentGrp;
        this.operationRecord.isAttachmentGrpTemplateRevised = "T";
        this.dataModified();
    }

    dataModified () {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            this.screenIsViewOnly = true;
            return;
        }
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;

        //WR-2019-MFG-PLAN-0025.07
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")
            && !objectIsEmpty(this.mdManufacturingPlanDomain)
            && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
            && this.operationRecord.planNumber != null && !this.isNew ) {
            this.operationRecord.planApprovalStatus = "NEW";
        }

        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.lockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
    }

    operationMethodChanged () {
        if (this.operationRecord.launchExternalType == 'P') {
            this.operationRecord.opControlFromHost = "F";
            this.operationRecord.opControlInspection = "F";
            this.operationRecord.opControlOsp = "F";
            this.operationRecord.opControlManufacturing = "T";
            this.operationRecord.allowGroupOpCompletion = "F";
            this.operationRecord.inspectApprovalGrp = "";
        } else if ( this.operationRecord.launchExternalType != 'N' ) {
            this.operationRecord.reqSfeWitness == 'N';
            if (this.operationRecord.launchExternalType == 'S' || this.operationRecord.launchExternalType == 'I') {
                this.operationRecord.opControlInspection = "T";
            }
            this.operationRecord.allowGroupOpCompletion = "F";
            this.operationRecord.opControlManufacturing = "F";
        } else {
            this.operationRecord.opControlManufacturing = "T";
            this.operationRecord.opControlInspection = "F";
        }
        if (this.operationRecord.launchExternalType == 'N') {
            this.operationRecord.inspectApprovalGrp = "";
        }
        if (this.operationRecord.launchExternalType == 'I') {
            this.operationRecord.appliesToIp = 'T';
        } else {
            this.operationRecord.appliesToIp = 'F';
        }
        if (this.operationRecord.launchExternalType == 'S') {
            this.operationRecord.appliesToRouting = 'T';
        } else {
            this.operationRecord.appliesToRouting = 'F';
        }
    }

    cancelChanges () {
        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
        this.operationRecord = lodash.cloneDeep(this.originalOperationRecord);
        this.domain.currentSelectedOperationRecord = this.operationRecord;
        this.domain.currentOperationCodeGridResults[this.domain.currentRecordIndex] = this.operationRecord;
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
        this.domain.createNewDisable = false;
        this.dateModified = this.operationRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
        this.isNew = false;
        if ( lodash.isEqual( this.operationRecord, {} ) ) {
            this.screenIsViewOnly = true;
        }
        this.screenIsViewOnly = this.screenIsViewOnly || !this.domain.isRecordEditableBasedOnOpMethod();
        if (this.clonedRequiredToolList) {
            this.requiredToolsList = lodash.cloneDeep(this.clonedRequiredToolList);
        }
        this.operationMethodList = this.getOperationMethodForCurrentRecord();
        this.initializeDmTemplate();
        
        this.updateIsApprovalStatus();
        this.requiredToolChanged(false);
    }

    saveData () {
        if (this.operationRecord && this.operationRecord.operationCode) {
            this.isValidToSaveOperation().then(isValid => {
                if (isValid && this.isDataModified) {
                    this.saveOperationRecord();
                }
            });
        } else {            
            this.messageDialogBoxService.show(this.getVariMessage('ENTER_OPERATION_CODE'), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveOperationRecord() {
        this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData ? this.operationRecord.allowEditPieceLevelData : "F";
        this.operationRecord.reqSfeWitness = this.operationRecord.reqSfeWitness ? this.operationRecord.reqSfeWitness : "N";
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
        this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).subscribe( data => {
            if ( data.message == "NO_DATA_CHANGES" ) {
                this.isDataModified = false;
                if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPkgoperationPk, this.domain);
                }
            } else if ( data.message ) {
                this.warningMessage = this.getWarnMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateDmWhereUsedList();
                this.operationRecord = data.operationRecord;
                this.dateModified = this.operationRecord.dateModified ? dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null;
                this.updateOperationCodeGridData();
                this.requiredToolsList = data.requiredToolsList;
                this.clonedRequiredToolList = lodash.cloneDeep(this.requiredToolsList);
                this.domain.currentSelectedOperationRecord = this.operationRecord;
                this.originalOperationRecord = lodash.cloneDeep( this.operationRecord );
                this.isDataModified = false;
                this.domain.saveDataDisable = true;
                this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
                this.domain.createNewDisable = false;
                if (this.isNew) {
                    this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                } else {
                    this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                }
                this.isNew = false;
                this.updateIsApprovalStatus();
                this.updateOperationRevisionForTemplates(this.operationRecord);
                this.operationMethodList = this.getOperationMethodForCurrentRecord();
            }
        });
        
    }

    getWarnMessage(responseMsg) {
        let messageKey = "";
        if (responseMsg.includes("INVALID_APPROVAL_GROUP")) {
            messageKey = "INVALID_APPROVAL_GROUP";
            if (responseMsg == "INVALID_APPROVAL_GROUP_WITNESS_APPROVAL_GROUP") {
                this.focusKey = 'approvalGroupField';
            } else if (responseMsg == "INVALID_APPROVAL_GROUP_INSPECTION_APPROVAL_GROUP") {
                this.focusKey = 'inspectApprovalGrp';
            }
        } else {
            messageKey = responseMsg;
        }
        return this.getVariMessage(messageKey);
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord &&  this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain.currentSelectedRecord ],
                    "operationRecord":       operationRecord
                };
                this.angularDataService.updateRouteCodeTemplateList( params ).pipe(map(response => response.body)).subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            this.findFormLoaded.tipOperationUpdateForm = true;
            let formParams = {
                    "isFromMfgPlan":   this.isFromMfgPlan,
                    "operationRecord": operationRecord
                };

               this.tipOperationUpdateForm.openOperationUpdateForm(formParams);
              //  openOperationUpdateForm(this, formParams);
            
        }
    }

    updateOperationCodeGridData () {
        if ( this.operationRecord.revision > 1 ) {
            this.updateOperationGridLists(this.operationRecord);
        } else if ( this.operationRecord.revision == 1 ) {
            this.domain.operationCodeGridData.push( this.operationRecord );
        }
    }

    warningModalClickOk () {
        if ( this.warningMessage == this.vari[0].DUPLICATE_OPERATION_CODE ) {
            this.doFocus("operationCodeField"); 
        } else if ( this.warningMessage == this.vari[0].INVALID_APPROVAL_GROUP ) {
            this.doFocus(this.focusKey);
        }
    }

    openRouteCode () {
        this.findFormLoaded.tipRouteCodeFindForm = true;
        showModal("#routeCodeQuery");
        this.routeCodeFindFormComponent.showFindForm();
       // openRouteCodeFindForm( this );
        
    }

    routeCodeFindFormGridClickOK ( routeCodeSelectedRow ) {
        this.operationRecord.routeCode = routeCodeSelectedRow[0].routeCode;
        this.dataModified();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ( this.isDataModified && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
                this.saveData();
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

    disableCommonOperation() {
        let disableCO = this.screenIsViewOnly || this.operationRecord.planNumber || this.isPlanApproved;
        if (this.navigationService.getCurrentState().name.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode')) {
            return this.isNew || disableCO;
        } else {
            return disableCO;
        }
    }

    updateIsApprovalStatus() {
        if (this.navigationService.getCurrentState().name.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode') && this.mdManufacturingPlanDomain.currentSelectedRecord && this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus == "APPROVED") {
            this.isPlanApproved = true;
        } else {
            this.isPlanApproved = false;
        }
    
    }

    commonOpCheckboxupdate(value) {
        this.dataModified();
        if (value == 'F') {
            this.operationRecord.allowGroupOpCompletion = 'F';
            this.operationRecord.cloneAssociatedSpecInst= 'F';
        }
    }

    disableGroupOpCompletion() {
        return this.screenIsViewOnly || this.operationRecord.launchExternalType != 'N'
         || this.operationRecord.commonOperation != 'T';
    }

    allowGroupOpCompToggled() {
        if (this.operationRecord.allowGroupOpCompletion === 'T') {
            this.operationRecord.reqSfeWitness = 'N';
        }
    }

    disableSfeOpWitnessRequired() {
        return (this.operationRecord.launchExternalType != 'N'
            || this.isPlanApproved
            || this.operationRecord.allowGroupOpCompletion === 'T'
            || this.userData.businessUnitObj.activateOpWitness === 'F');
    }

    isFieldReadOnlyOnViewOnlyScreen(checkParentBu?) {
        let disable = this.screenIsViewOnly;
        if (checkParentBu) {
            disable = disable && !this.isRecordBuSameAsParentBu();
        }
        return disable;
    }

    isRecordBuSameAsParentBu() {
        return this.viewOnlyBasedOnBuOnly && this.operationRecord.businessUnit == this.userData.businessUnitObj.parentBu;
    }

    openApprovalGroupFindForm(field) {
        if (this.isWitnessOrAssignementGroupBoxFindFormDisabled(field)) {
            return;
        }
        this.findFormLoaded.tipReassigneeFindForm = true;
        this.approvalGrpField = field;
        this.approvalOnly = true;
        this.personApprovalFindFormComponent.loadComponent().then(element => {
			element.showPersonApprovalFindForm(false);
		});
       // openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true); 
    }

    approvalGroupClickOk(data) {
        this.operationRecord[this.approvalGrpField] = data.apprGrp;
        this.dataModified();
    }

    openNotificationTemplateFind(field) {
        if (this.isWitnessOrAssignementGroupBoxFindFormDisabled(field)) {
            return;
        }
        this.templateField = field;
        this.shouldIncludeActionItem = field == 'actionItemEmailTemplt';
        this.notificationTemplateFindFormComponent.showFindForm();
       // openNotificationTemplateFindForm(this, 'OPERATION_CODE');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.operationRecord[this.templateField] = template.description;
            this.dataModified();
        }
    }

    disableInspectAssignmentGrpBox() {
        return ![ 'I', 'S' ].includes(this.operationRecord.launchExternalType);
    }

    isWitnessOrAssignementGroupBoxFindFormDisabled(field) {
        let disable:boolean | number = false;
        if (field == 'approvalGroup' || 'witnessEmailTemplt') {
            disable = this.disableSfeOpWitnessRequired();
            if (field == 'approvalGroup') {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen(true);
            } else {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen();
            }
        }

        if (field == 'inspectApprovalGrp' || field == 'actionItemEmailTemplt') {
            disable = this.disableInspectAssignmentGrpBox();
            if (field == 'inspectApprovalGrp') {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen(true);
            } else {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen();
            }
        }
        return disable;
    }

    appliesTcEdit(value) {
        if (value === "F") {
            this.operationRecord.limitConfigAccess = "F";
        }
        this.dataModified();
    }

    updateDmWhereUsedList(): void {
        this.dmTemplateAttachments.settings.prevAttachGrp = this.dmTemplateAttachments.settings.attachmentGrp;
        this.dmTemplateAttachments.settings.attachmentGrp = this.operationRecord.attachmentGrpTemplate;
        this.dmTemplateAttachments.settings.operationCode = this.operationRecord.operationCode;
        TipAttachmentBarComponent.updateDmWhereUsedList([this.dmTemplateAttachments]);
    }

    getSfeWitnessDropdown() {
        return  [ 
            {
                "id":   'N',
                "name": this.vari[0].NMP_NO_MESSAGE
            }, {
                "id":   'M',
                "name": this.vari[0].NMP_MESSAGE
            }, {
                "id":   'P',
                "name": this.vari[0].NMP_PREVENT
            }
        ]
    }

    disableAllowProcessActionItemField() {
        return ![ 'I', 'S', 'N' ].includes(this.operationRecord.launchExternalType);
    }

    isValidToSaveOperation() {
        return new Promise((resolve, reject) => {
            if ( ( this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S" ) && this.operationRecord.opControlInspection != "T" ) {
                this.messageDialogBoxService.show(this.getVariMessage('OPERATION_CODE_OPERATION_TYPE_NOT_SET_TO_INSPECTION_MUST_HAVE_AN_OPERATION_METHOD'), MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            } else if (this.operationRecord.opControlInspection === 'T' && !(this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S")) {
                this.messageDialogBoxService.show(this.getVariMessage('OPERATION_CODE_WITH_OPERATION_CONTROL_SET_TO_INSPECTION_MUST_HAVE_DEFAULT_OPERATION_METHOD_I_OR_S'), MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            } else if (this.operationRecord.opControlManufacturing === 'F' && this.operationRecord.launchExternalType == "N") {
                this.messageDialogBoxService.show(this.getVariMessage('OPERATION_CODE_WITH_OPERATION_METHOD_SET_TO_MANUFACT_MUST_HAVE_DEFAULT_OPERATION_TYPE_MANU'), MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            } else if ((this.operationRecord.launchExternalType == "I" || this.operationRecord.launchExternalType == "S") 
                && !isNullOrEmptyString(this.originalOperationRecord.inspectApprovalGrp) 
                && isNullOrEmptyString(this.operationRecord.inspectApprovalGrp)) {
                return this.messageDialogBoxService.show(this.getVariMessage('THE_DELETION_OF_APPROVAL_GROUP_SHALL_REMOVE_WO_CALLBOARD_RECORDS'), MESSAGE_DIALOG_BOX.YESNO).then(confirm => {
                    if (confirm == MESSAGE_DIALOG_BOX.YES) {
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                });
            }
            resolve(true);
        });
    }
    
}

