'use strict';
import * as lodash from 'lodash';
import { ChangeDetectionStrategy, Component, computed, effect, Inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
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
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LazyLoadedChildHelper } from '../../../../sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TipOperationUpdateFormComponent } from 'src/sm_client/app/components/common/tipOperationUpdateForm/tipOperationUpdateForm.component';
import { isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
	selector: 'operation-code-details',
    templateUrl: './operationCodeDetails.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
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
        TipOperationUpdateFormComponent,
        TipTrueFalseValueDirective
    ],  })
export class OperationCodeDetailsComponent extends OperationCodeCommonController implements OnInit, OnDestroy{
    operationCodeDetailsService: OperationCodeDetailsService;
    domain: OperationCodeDomain;
    operationCodeAuditTrailListGridContainer: string;
    operationCodeAuditTrailListGenericName: string;
    operationCodeAuditTrailListGridData: any[];
    routeCodeOrOpenWOUpdated: boolean;
    findFormLoaded = signal<any>({});
    qyeryButton: boolean;
    toolNumberBtnDisable = signal<{ add: boolean; delete: boolean; save: boolean; cancel: boolean; }>({add: true, delete: true, save: true, cancel: true});
    searchOnAssetType = signal<string>("assetNumber");
    customEditField = signal<any>({});
    requiredToolsEdit: boolean;
    requiredToolsList = signal<OpCritRequiredTools[]>([]);
    requiredToolsGridContainer: string;
    requiredToolsGenericName: string;
    requiredToolsGridConfig = signal<TipGridConfig<any>>(null);
    angularDataService: AngularDataService;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    isDataModified: boolean;
    operationMethodList = signal<{ I: any; S: any; }>({} as any);
    reqSfeWitnessList = signal<{id: string, name: string}[]>([]);
    clonedRequiredToolList: OpCritRequiredTools[];
    operationRecord: GOperation;
    dateModified = signal<any>(null);
    originalOperationRecord: GOperation;
    screenIsViewOnly = signal<boolean>(false);
    viewOnlyBasedOnBuOnly: boolean;
    dmTemplateAttachmentSettings = signal<TipAttachmentSettings>(null);
    isNew: boolean;
    customDataCapture: CustomElementDTO[];
    messageDialogBoxService : MessageDialogBoxService;
    reToolsEditRowIndex: number;
    assetRecordType: string;
    isToolNumberDisable = signal<boolean>(true);
    searchOnAssetNumber: boolean;
    searchOnAssetFamily: boolean;
    focusKey: string;
    isPlanApproved = signal<number | boolean | undefined>(false);
    approvalGrpField: any;
    templateField: any;
    shouldIncludeActionItem = signal<boolean>(false);

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    gridKey: {assetName: any, assetRecordType: any, saveItem : true};
    approvalOnly = signal<boolean>(false);
    gridDataCopyBeforeInserting: any;
    oldRecord: any;
    selectedRelationKey: any;
    requiredToolSelectedRecord: { assetName: any; assetType: any; };
    requiredToolselectedIndex: number;
    isCreatingNewRelation = signal<boolean>(false);
    requiredToolselectedOriginalData: any;

    assetNumberFindFormSignal = viewChild(AssetNumberFindFormComponent);

    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    assetFamilyFindFormSignal = viewChild(AssetFamilyFindFormComponent);

    personApprovalFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    personApprovalFindFormSignal = viewChild(ReassigneeFindFormComponent);
    routeCodeFindFormComponent = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormSignal = viewChild(RouteCodeFindFormComponent);
    // @ViewChild(ReassigneeFindFormComponent) personApprovalFindFormComponent : ReassigneeFindFormComponent;
    notificationTemplateFindFormComponent = viewChild(NotificationTemplateFindFormComponent);
    tipOperationUpdateForm = viewChild(TipOperationUpdateFormComponent);
    nmpOptions = signal<{ id: string; name: any; }[]>([]);
    drawRedBorder = signal<boolean>(false);
    dmTemplateAttachments = viewChild<TipAttachmentBarComponent>("dmTemplateAttachments");
    operationCodeAuditTrailListGrid = viewChild<GridComponent>('operationCodeAuditTrailListGrid');
    operationCodeRequiredToolsGrid = viewChild<GridComponent>('operationCodeRequiredToolsGrid');
    gridHelperAuditTrail: GridHelper;
    gridHelperRequiredTools: GridHelper;
    fromModule = signal<string>("");
    parentScope = signal<OperationCodeDetailsComponent>(null);
    moduleType = signal<string>("");

    // COMPUTED SIGNALS (replacing methods)
    disableCommonOperation = computed(() => {
        let disableCO = this.screenIsViewOnly() || this.operationRecord?.planNumber || this.isPlanApproved();
        if (this.navigationService.getCurrentState().name.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode')) {
            return this.isNew || disableCO;
        } else {
            return disableCO;
        }
    });

    disableGroupOpCompletion = computed(() =>
        this.screenIsViewOnly() || this.operationRecord?.launchExternalType != 'N'
        || this.operationRecord?.commonOperation != 'T'
    );

    disableSfeOpWitnessRequired() {
        return this.operationRecord?.launchExternalType != 'N'
            || this.isPlanApproved()
            || this.operationRecord?.allowGroupOpCompletion === 'T'
            || this.userData.businessUnitObj.activateOpWitness === 'F';
    }

    disableInspectAssignmentGrpBox() {
        return !['I', 'S'].includes(this.operationRecord?.launchExternalType);
    }

    disableAllowProcessActionItemField() {
        return !['I', 'S', 'N'].includes(this.operationRecord?.launchExternalType);
    }

    isFieldReadOnlyOnViewOnlyScreen = computed(() => {
        return (checkParentBu?: boolean) => {
            let disable = this.screenIsViewOnly();
            if (checkParentBu) {
                disable = disable && !this.isRecordBuSameAsParentBu();
            }
            return disable;
        };
    });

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
        this.domain.createNewDisable.set(false);
        this.findFormLoaded.set({});
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.mdManufacturingPlanDomain = mdManufacturingPlanDomain;
        // this.openWorkOrderListGridConfig ={}
        // this.routeCodeTemplateListGridConfig ={}

        this.qyeryButton = false;
        let self1 = this;

        this.toolNumberBtnDisable.set({
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        });
        this.searchOnAssetType.set("assetNumber");
        this.customEditField.set({});
        this.requiredToolsEdit = false;
        this.requiredToolsList.set([]);
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.OPERATION_REQUIRED_TOOLS_GENERIC_NAME;
        this.selectedRelationKey ={};

        this.lang();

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
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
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

        this.nmpOptions.set([ {
            "id":   '',
            "name": ''
        }, {
            "id":   'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.lang().NMP_PREVENT
        } ]);

        this.domain.dmTemplateAttachmentBarComponent = this.dmTemplateAttachments();

        // effect() for lazy-loaded components (Guide Point #7)
        effect(() => {
            const element = this.assetNumberFindFormSignal();
            if (element) {
                this.assetNumberFindFormComponent.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.assetFamilyFindFormSignal();
            if (element) {
                this.assetFamilyFindFormComponent.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.personApprovalFindFormSignal();
            if (element) {
                this.personApprovalFindFormComponent.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.routeCodeFindFormSignal();
            if (element) {
                this.routeCodeFindFormComponent.componentSetter(element);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
        this.fromModule.set("APPROVAL_FIND_FORM");
        this.parentScope.set(this);
        if (this.domain.isNewOperationCodeMode) {
            this.domain.isNewOperationCodeMode = false;
            this.createNewOperationCode();
        }
        this.moduleType.set("OPERATION_CODE");

    }

    ngAfterViewInit(): void {
      //  this.gridHelperAuditTrail = new GridHelper(this.angularDataService, this.operationCodeAuditTrailListGridContainer, this.operationCodeAuditTrailListGenericName, this.operationCodeAuditTrailListGrid.getGridInstance());
        this.gridHelperRequiredTools = new GridHelper(this.angularDataService, this.requiredToolsGridContainer, this.requiredToolsGenericName, this.operationCodeRequiredToolsGrid()?.getGridInstance());
        this.requiredToolsGridConfig.set(this.requiredToolsListGridConfig(this));

        if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
            this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
        }

        this.requiredToolChanged(false);
    }

    getCommonOperationMethods() {
        return {
            "I": this.lang().OPERATION_METHOD_IN_PROCESS_INSPECTION,
            "S": this.lang().OPERATION_METHOD_SIMPLE_TEST_INSPECTION
        };
    }

    getAllOperationMethods() {
        return  {
            ...this.getCommonOperationMethods(),
            "N": this.lang().OPERATION_METHOD_NORMAL_MANUFACTURING,
            "P": this.lang().OPERATION_METHOD_PARENT_OPERATION
        };
    }

    getOperationMethodForCurrentRecord() {
        return this.domain.alwEditRouteInspStepOnly && this.domain.isRecordEditableBasedOnOpMethod()
            ? this.getCommonOperationMethods()
            : this.getAllOperationMethods();
    }

    initializeVariables () {
        this.domain.createNewDisable.set(false);
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable.set(false);
        this.isDataModified = false;
        this.domain.saveDataDisable.set(true);
        this.warningMessage = "";
        this.operationMethodList.set(this.getOperationMethodForCurrentRecord());
        this.reqSfeWitnessList.set(this.getSfeWitnessDropdown());
        this.requiredToolsList.set([]);
        this.clonedRequiredToolList = [];
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {} as GOperation;
        this.requiredToolChanged(false);
        this.isCreatingNewRelation.set(false);

        this.dateModified.set(this.operationRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null);
        this.originalOperationRecord = lodash.cloneDeep( this.operationRecord );
        this.screenIsViewOnly.set(!this.domain.isRecordEditableBasedOnOpMethod());

        this.updateIsApprovalStatus();

        this.viewOnlyBasedOnBuOnly = false;

        let viewOnlyBasedOnBu = this.operationRecord.businessUnit != this.userData.businessUnit;
        let viewOnlyNotBasedOnBu = this.operationRecord.rstatus == "I" || this.domain.accessType == "V" || !this.domain.accessType || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber);

        if (!viewOnlyNotBasedOnBu && viewOnlyBasedOnBu) {
            this.viewOnlyBasedOnBuOnly = true;
        }

        if ( viewOnlyBasedOnBu || viewOnlyNotBasedOnBu) {
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
            if ( !this.domain.accessType ) {
                this.warningMessage = this.lang().NOT_AUTHORIZED_G_OPERATION;
                this.navigate(['error'], { "data": this.warningMessage });
            } else if ( this.domain.accessType == "V" ) {
                this.domain.createNewDisable.set(true);
            }
        } else {
            if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
                if (!lodash.isEqual(this.operationRecord, {})) {
                    //WR-2019-MFG-PLAN-0025.15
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
            } else if (this.domain.currentSelectedOperationRecord.planNumber) {
                this.screenIsViewOnly.set(true);
            }
            this.domain.deleteDisable.set(!this.domain.isRecordEditableBasedOnOpMethod());
        }
        this.dmTemplateAttachmentSettings.set({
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
        });

        this.isNew = false;
        this.setupAttachBars(this.dmTemplateAttachmentSettings());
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
                    this.messageDialogBoxService.show(this.lang()[message] ? this.lang()[message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
            "businessUnit":  record.businessUnit,
            "planNumber":    record.planNumber || 0,
            "planRevision":  record.planRevision || 0
        };
        this.operationCodeDetailsService.getOpRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
              //  this.messageDialogBoxService.show(this.lang()[message] ? this.lang()[message] : message, this.enums.MESSAGE_DIALOG_BOX.OK);
                this.messageDialogBoxService.show(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList.set(res.opCritRequiredToolList ? res.opCritRequiredToolList : []);
                this.clonedRequiredToolList = lodash.cloneDeep(this.requiredToolsList());
            }
        });
    }

    createNewOperationCode () {
        this.domain.isNewOperationCodeMode = false;
        this.originalOperationRecord = this.domain.currentSelectedOperationRecord;
        this.operationRecord = {} as GOperation;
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
        this.requiredToolsList.set([]);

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

        this.dateModified.set("");

        this.domain.createNewDisable.set(true);
        this.routeCodeOrOpenWOUpdated = false;
        this.domain.deleteDisable.set(true);
        this.domain.saveDataDisable.set(false);
        this.isDataModified = true;
        this.warningMessage = "";
        this.operationMethodList.set(this.domain.alwEditRouteInspStepOnly ? this.getCommonOperationMethods() : this.getAllOperationMethods());
        this.operationRecord.launchExternalType = this.getDefaultValueForLaunchExternalType();
        this.operationMethodChanged();
        this.screenIsViewOnly.set(false);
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
        gridConfig.columns = this.operationCodeDetailsService.getrequiredToolsGridColumns( this.lang() );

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
                if (this.requiredToolsList().length > 0) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (!this.requiredToolselectedIndex || this.requiredToolselectedIndex < 0)) {
                        // TODO: Fix hlog usage - $log.info("Selecting First Row");
                        e.component.selectRowsByIndexes([0]);
                        this.requiredToolselectedIndex = 0;
                        this.customEditField.set(this.requiredToolsList()[this.requiredToolselectedIndex]);
                    } else {
                        e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
                    }
                }
            e.component.endUpdate();
        };

        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": !this.screenIsViewOnly()
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
            let selectedRecord = key;
            this.customEditField.set(selectedRecord);
            if(this.requiredToolsList().length > 0 && selectedRecord){
                this.requiredToolselectedIndex = this.requiredToolsList().indexOf(selectedRecord);
                e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
            }

        };

        gridConfig.onCellClick = (e) => {
            if (this.requiredToolsEdit == false) {
				if (e.data) {
					this.requiredToolselectedIndex = this.requiredToolsList().indexOf(e.data);
					e.component.selectRowsByIndexes([this.requiredToolselectedIndex]);
				}
				this.requiredToolselectedOriginalData = lodash.cloneDeep(this.customEditField());
			}
		};

        gridConfig.height = 300;
        return gridConfig;
    }

    addNewRequiredTool() {
        this.isCreatingNewRelation.set(true);
        this.toolNumberBtnDisable.update(btn => ({...btn, add: true, delete: true, save: false, cancel: false}));
		let newRelation = {
			"assetName": "",
			"assetType": "",
            "saveItem": true
		};
        this.requiredToolsList.update(list => [...list, newRelation]);
        this.customEditField.set(newRelation);
		this.requiredToolselectedIndex = this.requiredToolsList().length - 1;
        let dataGrid = this.operationCodeRequiredToolsGrid()?.getGridInstance();
        dataGrid.selectRowsByIndexes([this.requiredToolselectedIndex]);
    }

    deleteRequiredTool() {
        this.requiredToolsList.update(list => {
            const newList = [...list];
            newList.splice(this.requiredToolselectedIndex, 1);
            return newList;
        });
        if(this.operationRecord.minToolsRequired > 0){
            this.operationRecord.minToolsRequired = this.operationRecord.minToolsRequired - 1;
        }
        if (this.requiredToolsList().length == 0) this.toolNumberBtnDisable.update(btn => ({...btn, delete: true}));
        this.dataModified();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            this.requiredToolsList.update(list => {
                const newList = [...list];
                newList[this.requiredToolselectedIndex] = {...this.customEditField()};
                return newList;
            });
            if (this.operationRecord.minToolsRequired < this.requiredToolsList().length) {
                this.operationRecord.minToolsRequired = this.operationRecord.minToolsRequired + 1;
            }
            this.isCreatingNewRelation.set(false);
        } else {
            this.requiredToolsEdit = false;
            this.requiredToolsList.update(list => {
                const newList = [...list];
                newList[this.requiredToolselectedIndex].assetName = this.customEditField().assetName;
                newList[this.requiredToolselectedIndex].assetType = this.assetRecordType;
                newList[this.requiredToolselectedIndex].saveItem = true;
                return newList;
            });
        }
        this.dataModified();
       this.toolNumberBtnDisable.update(btn => ({...btn, add: false, delete: false, save: true, cancel: true}));

    }

    cancelEdit() {
        if(this.isCreatingNewRelation()){
            this.requiredToolselectedIndex = this.requiredToolsList().length - 1;
            this.requiredToolsList.update(list => {
                const newList = [...list];
                newList.splice(this.requiredToolselectedIndex, 1);
                return newList;
            });
        }else{
            this.customEditField.set(this.requiredToolselectedOriginalData);
            this.requiredToolsList.update(list => {
                const newList = [...list];
                newList[this.requiredToolselectedIndex] = this.requiredToolselectedOriginalData;
                return newList;
            });
        }
        this.toolNumberBtnDisable.update(btn => ({...btn, add: false, delete: false, save: true, cancel: true}));

    }

    requiredToolChanged (triggerDataModified = true) {
        if ( this.operationRecord.reqToolUsage == "T" || (this.operationRecord.reqToolUsage as any) === true ) {
            this.operationRecord.reqToolUsage = "T";
            if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.minToolsRequired) {
                this.operationRecord.minToolsRequired = this.domain.currentSelectedOperationRecord.minToolsRequired;
            } else {
                this.operationRecord.minToolsRequired = 1;
            }
            this.isToolNumberDisable.set(false);
            this.toolNumberBtnDisable.update(btn => ({...btn, add: false, delete: false, save: true, cancel: true}));
        } else {
            this.operationRecord.minToolsRequired = 0;
            this.isToolNumberDisable.set(true);
            this.toolNumberBtnDisable.update(btn => ({...btn, add: true, delete: true, save: true, cancel: true}));
        }
        if (triggerDataModified) {
            this.dataModified();
        }
    }

    openSearchOnTypeFindForm(showOrHide, index?) {
        if (showOrHide == "hideOkay") {
            if (!this.requiredToolsEdit || this.requiredToolsList()[index] == this.requiredToolselectedIndex) {
            if (this.searchOnAssetType() == "assetNumber" ) {
                this.assetNumberFindFormComponent.loadComponent().then(element => {element.showFindForm(false);});
            } else {
                this.assetFamilyFindFormComponent.loadComponent().then(element => {element.showFindForm(false);});
            }
        }
            hideModal("#assetTypeModal");
        } else {
            if (showOrHide == "show") {
                this.searchOnAssetType.set("assetNumber");
            }
            if(showOrHide == "show"){
                showModal("#assetTypeModal");
            }else if(showOrHide == "hide"){
                hideModal("#assetTypeModal");
            }
        }

    }

    handleAssetType() {
        if (this.searchOnAssetType() == "assetNumber") {
            console.log('assetNumber');
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType() == "assetFamily") {
            console.log('assetFamily');
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    assetNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows.selectedRows) {
            if (this.requiredToolsList().filter((data)=> {
                return data.assetName === selectedRows.selectedRows[0].toolNum;
            }).length > 0) {
                this.warningMessage = this.lang().THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                showModal("#operationCodeDetailsWarningModal");
                return;
            }
            this.customEditField.update(field => ({...field, assetName: selectedRows.selectedRows[0].toolNum, assetType: 'N'}));
            this.toolNumberBtnDisable.update(btn => ({...btn, add: true, delete: true, save: false, cancel: false}));
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        console.log('selected asset family: ', selectedRows);
        console.log('requiredToolsList: ', this.requiredToolsList());
        if (selectedRows) {
            if (this.requiredToolsList().filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.warningMessage = this.lang().THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS;
                showModal("#operationCodeDetailsWarningModal");
                return;
            }
            this.customEditField.update(field => ({...field, assetName: selectedRows[0].toolFamily, assetType: 'F'}));
            this.toolNumberBtnDisable.update(btn => ({...btn, add: true, delete: true, save: false, cancel: false}));
        }
    }

    onAssetValueChange(e : ValueChangedEvent){
        if(e.value){
            this.customEditField.update(field => ({...field, assetName: e.value}));
            this.toolNumberBtnDisable.update(btn => ({...btn, add: true, delete: true, save: false, cancel: false}));
        }
    }

    initializeDmTemplate() {
        this.dmTemplateAttachmentSettings.update(settings => ({
            ...settings,
            businessUnit: this.operationRecord.businessUnit,
            attachmentGrp: this.operationRecord.attachmentGrpTemplate,
            isViewOnly: this.screenIsViewOnly()
        }));
    }

    dmTemplateAttachmentSaveEvent(attachmentGrp) {
        this.operationRecord.attachmentGrpTemplate = attachmentGrp;
        this.operationRecord.isAttachmentGrpTemplateRevised = "T";
        this.dataModified();
    }

    dataModified () {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelChanges();
            this.screenIsViewOnly.set(true);
            return;
        }
        this.isDataModified = true;
        this.domain.saveDataDisable.set(false);
        this.domain.deleteDisable.set(true);
        this.domain.createNewDisable.set(true);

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
            this.operationRecord.reqSfeWitness = 'N';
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
        this.domain.saveDataDisable.set(true);
        this.domain.deleteDisable.set(!this.domain.isRecordEditableBasedOnOpMethod());
        this.domain.createNewDisable.set(false);
        this.dateModified.set(this.operationRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null);
        this.isNew = false;
        if ( lodash.isEqual( this.operationRecord, {} ) ) {
            this.screenIsViewOnly.set(true);
        }
        this.screenIsViewOnly.set(this.screenIsViewOnly() || !this.domain.isRecordEditableBasedOnOpMethod());
        if (this.clonedRequiredToolList) {
            this.requiredToolsList.set(lodash.cloneDeep(this.clonedRequiredToolList));
        }
        this.operationMethodList.set(this.getOperationMethodForCurrentRecord());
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
            "requiredToolsList":              this.requiredToolsList()
        };
        this.operationCodeDetailsService.saveOrUpdateOperationCodeData( params ).subscribe( data => {
            if ( data.message == "NO_DATA_CHANGES" ) {
                this.isDataModified = false;
                if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                }
            } else if ( data.message ) {
                this.warningMessage = this.getWarnMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateDmWhereUsedList();
                this.operationRecord = data.operationRecord;
                this.dateModified.set(this.operationRecord.dateModified ? dateToFrmtDateDetailedWithoutAmPm( this.operationRecord.dateModified ) : null);
                this.updateOperationCodeGridData();
                this.requiredToolsList.set(data.requiredToolsList);
                this.clonedRequiredToolList = lodash.cloneDeep(this.requiredToolsList());
                this.domain.currentSelectedOperationRecord = this.operationRecord;
                this.originalOperationRecord = lodash.cloneDeep( this.operationRecord );
                this.isDataModified = false;
                this.domain.saveDataDisable.set(true);
                this.domain.deleteDisable.set(!this.domain.isRecordEditableBasedOnOpMethod());
                this.domain.createNewDisable.set(false);
                if (this.isNew) {
                    this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                } else {
                    this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                }
                this.isNew = false;
                this.updateIsApprovalStatus();
                this.updateOperationRevisionForTemplates(this.operationRecord);
                this.operationMethodList.set(this.getOperationMethodForCurrentRecord());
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
            this.findFormLoaded.update(forms => ({...forms, tipOperationUpdateForm: true}));
            let formParams = {
                    "isFromMfgPlan":   this.isFromMfgPlan,
                    "operationRecord": operationRecord
                };

               this.tipOperationUpdateForm()?.openOperationUpdateForm(formParams);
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
        if ( this.warningMessage == this.lang().DUPLICATE_OPERATION_CODE ) {
            this.doFocus("operationCodeField");
        } else if ( this.warningMessage == this.lang().INVALID_APPROVAL_GROUP ) {
            this.doFocus(this.focusKey);
        }
    }

    openRouteCode () {
        this.routeCodeFindFormComponent.loadComponent().then(element => {
            element.showFindForm();
        });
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
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

    updateIsApprovalStatus() {
        if (this.navigationService.getCurrentState().name.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode') && this.mdManufacturingPlanDomain.currentSelectedRecord && this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus == "APPROVED") {
            this.isPlanApproved.set(true);
        } else {
            this.isPlanApproved.set(false);
        }

    }

    commonOpCheckboxupdate(value) {
        this.dataModified();
        if (value == 'F') {
            this.operationRecord.allowGroupOpCompletion = 'F';
            this.operationRecord.cloneAssociatedSpecInst = 'F';
        }
    }

    allowGroupOpCompToggled() {
        if (this.operationRecord.allowGroupOpCompletion === 'T') {
            this.operationRecord.reqSfeWitness = 'N';
        }
    }

    isRecordBuSameAsParentBu() {
        return this.viewOnlyBasedOnBuOnly && this.operationRecord.businessUnit == this.userData.businessUnitObj.parentBu;
    }

    openApprovalGroupFindForm(field) {
        if (this.isWitnessOrAssignementGroupBoxFindFormDisabled(field)) {
            return;
        }
        this.findFormLoaded.update(forms => ({...forms, tipReassigneeFindForm: true}));
        this.approvalGrpField = field;
        this.approvalOnly.set(true);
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
        this.shouldIncludeActionItem.set(field == 'actionItemEmailTemplt');
        this.notificationTemplateFindFormComponent()?.showFindForm();
       // openNotificationTemplateFindForm(this, 'OPERATION_CODE');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.operationRecord[this.templateField] = template.description;
            this.dataModified();
        }
    }

    isWitnessOrAssignementGroupBoxFindFormDisabled(field) {
        let disable:boolean | number = false;
        if (field == 'approvalGroup' || 'witnessEmailTemplt') {
            disable = this.disableSfeOpWitnessRequired();
            if (field == 'approvalGroup') {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen()(true);
            } else {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen()();
            }
        }

        if (field == 'inspectApprovalGrp' || field == 'actionItemEmailTemplt') {
            disable = this.disableInspectAssignmentGrpBox();
            if (field == 'inspectApprovalGrp') {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen()(true);
            } else {
                disable = disable || this.isFieldReadOnlyOnViewOnlyScreen()();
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
        const currentSettings = this.dmTemplateAttachments()?.settings();
        this.dmTemplateAttachmentSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.operationRecord.attachmentGrpTemplate,
            operationCode: this.operationRecord.operationCode
        } as TipAttachmentSettings);

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.dmTemplateAttachmentSettings()],
            this.dmTemplateAttachments()?.attachmentService,
            this.dmTemplateAttachments()?.lang()
        );
    }

    getSfeWitnessDropdown() {
        return  [
            {
                "id":   'N',
                "name": this.lang().NMP_NO_MESSAGE
            }, {
                "id":   'M',
                "name": this.lang().NMP_MESSAGE
            }, {
                "id":   'P',
                "name": this.lang().NMP_PREVENT
            }
        ]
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
            } else if (this.operationRecord.reqToolUsage == 'T' && Number(this.operationRecord.minToolsRequired) < 0) {
                this.messageDialogBoxService.show(this.lang().INVALID_NUMERIC_RANGE_MIN?.replace('%1%', '0'), MESSAGE_DIALOG_BOX.OK);
                resolve(false);
            }
            resolve(true);
        });
    }

}

