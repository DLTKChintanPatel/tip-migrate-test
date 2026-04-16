import { RouterModule } from '@angular/router';
'use strict';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, signal, viewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router, ActivatedRoute } from '@angular/router';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../../baseComponent.controller';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { getUserDecisionOnFromHostValue, MdManufacturingPlanRoutingService, getDefaultCopySetpsAsHostObj} from './mdManufacturingPlanRouting.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RoutingDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/routingDataRequestDTO.model';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { RoutingDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/routingDataResponseDTO.model';
import { InterfaceProfileListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileListResponseDTO.model';
import { GRouteOperationSteps } from 'src/sm_client/app/common/dataservice/domain/gRouteOperationSteps.model';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RouteCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { GRouteCode } from 'src/sm_client/app/common/dataservice/domain/gRouteCode.model';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { Observable } from 'rxjs';
import { MassUpdateWorkOrderComponent } from '../../mdRouting/mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.component';
import { MdManufacturingPlanRoutingDomain } from './mdManufacturingPlanRouting.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanRoutingCommonController } from './MdManufacturingPlanRoutingCommonController.controller';
import { ManufacturingPlanDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanDTO.model';
import { ManufacturingPlanRequestDTO } from 'src/sm_client/app/common/dataservice/dto/manufacturingPlanRequestDTO.model';
import { isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MODULE_NAME } from '../../../common/enums-angular';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'md-manufacturing-plan-routing',
    templateUrl: './mdManufacturingPlanRouting.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        RouteCodeFindFormComponent,
        OperationFindFormComponent,
        MassUpdateWorkOrderComponent,
        TipTrueFalseValueDirective
    ],
})
export class MdManufacturingPlanRoutingComponent extends MdManufacturingPlanRoutingCommonController implements OnInit, OnDestroy{
    mdManufacturingPlanRoutingService: MdManufacturingPlanRoutingService;
    continueModelGen: any[];
    readonly selectRouteStepsGridContainer = signal<string>("selectRouteStepsGridContainer");
    readonly selectRouteStepsGridGenericName = signal<string>("selectRouteStepsGridGenericName");
    domain: MdManufacturingPlanDomain;
    planAccessType: string;
    isBUOracleERPIntegrated: any;
    angularDataservice: AngularDataService;
    tipSharedService : TipSharedService;
    messageDialogBoxService: MessageDialogBoxService;
    selectFirstRouteHistory = signal<boolean>(false);
    historyRouteCodeGridData = signal<GRouteCode[]>([]);
    readonly historyRouteCodeGridContainer = signal<string>('historyRouteCodeGridContainer');
    historyRouteCodeGridConfig = signal<any>(null);
    historyOpStepsGridData = signal<any[]>([]);
    readonly historyOpStepsGridContainer = signal<string>('historyOpStepsGridContainer');
    historyOpStepsGridConfig = signal<any>(null);
    fromCopyPlan = signal<boolean>(false);
    currentSelectedIndex: any;
    defaultSelectAll = signal<boolean>(false);
    launchExternalTypeList: string[] | null;
    selectRouteStepsGridData = signal<any>([]);
    originalSelectCopySteps: any;
    saveCopyStepsGridData: any;
    selectRouteStepsGridConfig = signal<any>(null);
    hasEditedSelectedStep = signal<boolean>(false);
    currentSelectedStep: any;
    enableEditOption = signal<boolean>(false);
    routingDataVersion = signal<number>(0);
    selectRouteStepGridHelper: GridHelper;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    topicSubscribers: any[] = [];
    readonly customTopicCode: string = "PLAN-UPDATE";

    selectRouteStepGrid = viewChild.required<GridComponent>('selectRouteStepGrid');
    historyOpStepGridHelper: GridHelper;
    historyOpStepGrid = viewChild.required<GridComponent>('historyOpStepGrid');
    historyRouteCodeGridHelper: GridHelper;
    historyRouteCodeGrid = viewChild.required<GridComponent>('historyRouteCodeGrid');
    routeCodeFindFormComponent = viewChild.required(RouteCodeFindFormComponent);
    operationFindFormComponent = viewChild.required(OperationFindFormComponent);
    massUpdateWorkOrderComponent = viewChild.required(MassUpdateWorkOrderComponent);

    constructor(mdManufacturingPlanRoutingService : MdManufacturingPlanRoutingService, angularDataService : AngularDataService,  mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mfgRoutingDomain: MdManufacturingPlanRoutingDomain, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute) {
        super("mdManufacturingPlanRouting", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, mfgRoutingDomain, router);
        this.mdManufacturingPlanRoutingService = mdManufacturingPlanRoutingService;
        this.domain = mdManufacturingPlanDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.continueModelGen = [];
        var self = this;
        this.domain.routeScreenReadOnly.set(false);
        this.angularDataservice = angularDataService;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";

        // Fix Bug #2319898 + regression fix: Accept Edit access from either SFE Routing or MD Routing
        const hasRoutingEditAccess = this.userData.menuAccessMap.SFEfrmGRouting827?.accessType == 'E'
            || this.userData.menuAccessMap.MDfrmRouting953?.accessType == 'E';
        if ( !hasRoutingEditAccess || !this.domain.ifMfgPlanLatest() || this.planAccessType != 'E') {
            this.domain.routeScreenReadOnly.set(true);
            if ( !this.userData.menuAccessMap.SFEfrmGRouting827 && !this.userData.menuAccessMap.MDfrmRouting953 && !this.planAccessType ) {
                this.warningMessage = this.lang().NOT_AUTHORIZED_ROUTING;
                this.navigate(['/error'], { "data": this.warningMessage });
            }
        }

        if (this.domain.displayDetail() == null) {
            this.domain.displayDetail.set(false);
        }

        if (!objectIsEmpty(this.domain.currentSelectedRecord)) {
            if (this.name == "mdManufacturingPlanRouting") {
                this.domain.routeCodeDataLoaded.set(false);
                this.getManufacturingPlanRouteCodeData();
                this.domain.findRoutingStart.set(false);
            }
            this.domain.routeScreenReadOnly.set(this.domain.routeScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I' || this.domain.getDisableUpdatedPlanStatus());
        } else {
            this.domain.routeScreenReadOnly.set(true);
        }

        this.getBUIntegratedInterfaceInfo("ORACLE").then(data => {
            this.isBUOracleERPIntegrated = data;
        });
        //marker
        if (this.tipSharedService.stateInfoService.getPreviousState() != "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting") {
            this.getSfeSetup();
        }

        this.subscribeToEventQueueService(this.domain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.getManufacturingPlanRouteCodeData();
            this.domain.findRoutingStart.set(false);
            // Fix Bug #2319898 + regression fix: Accept Edit access from either SFE Routing or MD Routing
            const hasRoutingEditAccess = this.userData.menuAccessMap.SFEfrmGRouting827?.accessType == 'E'
                || this.userData.menuAccessMap.MDfrmRouting953?.accessType == 'E';
            this.domain.routeScreenReadOnly.set(!hasRoutingEditAccess);
            this.domain.routeScreenReadOnly.set(this.domain.routeScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I');
            this.domain.routeScreenReadOnly.set(this.domain.routeScreenReadOnly() || this.planAccessType != 'E' || !this.domain.ifMfgPlanLatest());
            this.subscribeToParentMfgPlanForUpdate();
        });

        this.subscribeToEventQueueService(this.domain, 'MASS_UPDATE_WORK_ORDER', () => {
            if (this.name == this.domain.currentScreenName() && this.domain.currentSelectedRecord.planApprovalStatus != "NEW") {
                this.messageDialogBoxService.show(this.getVariMessage("DO_YOU_WANT_TO_SEARCH_FOR_AND_UPDATE_ANY_RELATED_OPEN_WORK_ORDERS_TO_INCORPORATE_THIS_CHANGE"),
                    this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
                    if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.openMassUpdate();
                    }
                });
            }
            if (this.domain.fromRemoveRouting) {
                this.domain.routingData = {
                    gRouteCode: {
                        hostManaged: "F"
                    },
                    operationSteps: []
                };
                this.domain.fromRemoveRouting = false;
            }
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "REFRESH_RECORD", () => {
            console.log('Record Refreshed');
            this.getManufacturingPlanRouteCodeData(true);
        });

        this.selectFirstRouteHistory.set(false);
        this.subscribeToParentMfgPlanForUpdate();

        // Setup effect for grid initialization
        effect(() => {
            const grid = this.selectRouteStepGrid();
            if (grid) {
                this.selectRouteStepGridHelper = new GridHelper(
                    this.angularDataService,
                    this.selectRouteStepsGridContainer(),
                    this.selectRouteStepsGridGenericName(),
                    grid.getGridInstance()
                );
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        // Grid initialization moved to effect in constructor
    }

    subscribeToParentMfgPlanForUpdate (): void {
        let sn: number = this.domain.currentSelectedRecord.planNumber;
        if (this.domain.currentSelectedRecord.planApprovalStatus != "APPROVED") {
            this.domain.latestManufacturingPlan = {};
            let topic: string = this.customTopicCode + sn + this.userData.businessUnit;
            this.subscribeRecordToCustomTopic(topic, this.notificationService, this);
            this.getLatestManufacturingPlan();
        }
        this.subscribeAndLockStatusCheckOfParentPlan(sn);
    }

    subscribeAndLockStatusCheckOfParentPlan(sn: number): void {
        let topic = MODULE_NAME.MFG + sn + this.userData.businessUnit;
        this.subscribeRecordToCustomTopic(topic, this.notificationService, this);

        this.getRecordLockStatusbyDomain(sn, MODULE_NAME.MFG).then(isLocked => {
            if (isLocked) {
                this.domain.lockedByOther = true;
            } else {
                this.domain.lockedByOther = false;
            }
        }).catch(error => {
            console.error('Failed to check lock status:', error);
            // Handle error if needed
        });
    }

    onNotificationArrived(data, topic, domain) {
        let sn: number = this.domain.currentSelectedRecord.planNumber;
        let snTopic: string = this.customTopicCode + sn + this.userData.businessUnit;
        let snTopicPlan: string = MODULE_NAME.MFG + sn + this.userData.businessUnit;
        if (snTopic == topic) {
            if (!isNullOrUndefined(data.additionalData)) {
                this.domain.setLatestMfgPlan(data.additionalData as ManufacturingPlanDTO);
            } else {
                this.getLatestManufacturingPlan();
            }
        }else if(snTopicPlan == topic){
            this.domain.lockedByOther = true;
        } else {
            super.onNotificationArrived(data, topic, domain);
        }
    }

    getLatestManufacturingPlan() {
        let params: ManufacturingPlanRequestDTO = {
            planNumber: this.domain.currentSelectedRecord.planNumber,
            businessUnit: this.domain.currentSelectedRecord.businessUnit
        }
        this.angularDataService.getLatestManufacturingPlan(params).pipe(map(response => response.body )).subscribe(data =>{
            if (data.message) {
                $log.info('Unable to fetch manufacturing latest plan');
            } else {
                if (data.manufacturingPlan) {
                    this.domain.setLatestMfgPlan(data.manufacturingPlan);
                }
            }
        });
    }

    getManufacturingPlanRouteCodeData(isRefreshingData: boolean = false) {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        if (params.planNumber && params.planRevision && params.businessUnit) {
            this.mdManufacturingPlanRoutingService.getManufacturingPlanRouteCode(params).subscribe(data=> {
                console.log(data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data) {
                        data = {};
                    }
                    this.domain.clonedRoutingData = lodash.cloneDeep(data);
                    this.domain.routingData = data;
                    if (this.domain.routingData.gRouteCode) {
                        if (this.domain.routingData.gRouteCode.grouteCodePk > 0 && !isRefreshingData) {
                            this.lockStatusCheck(this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
                        }
                        this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                    } else {
                        // Initialize with default values to prevent undefined checkbox state
                        this.domain.routingData.gRouteCode = {
                            hostManaged: "F"
                        };
                        this.domain.routingData.operationSteps = [];
                        this.domain.mfgPlanReportOpStepGridData = [];
                        this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                        this.domain.dispatchEvent("ROUTING_CHANGED");
                        this.routingDataVersion.update(v => v + 1);
                    }
                }
            });
        }
    }

    getRouteCodeData(routeData, limitOpMethods?) {
        let params : RoutingDataRequestDTO = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "auditTrailRevision": routeData.auditTrailRevision,  // TFS-2506384: Changed from routeRev to auditTrailRevision
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":   routeData.routingRevision,  // TFS-2506384: Changed from mrpRouteRev
            "rStatus":           "A"
        };
        if (limitOpMethods) {
            params.launchExternalTypeList = this.domain.alwEditRouteInspStepOnly() ? this.domain.allowedOpMethods : [];
        }
        return  firstValueFrom(this.mdManufacturingPlanRoutingService.getRoutingData(params))
            .then(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingWarningModal");
                } else {
                    return data;
                }
            });
    }

    navigateToRouteTab() {
        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingroute'], {});
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.angularDataservice.getSFEPwAdmin(params).pipe(map(response => response.body ))
            .subscribe(data => {
                if (this.isNullOrEmptyString(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly.set(lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T");
                }
            });
    }

    allowCreate() {
        let result = true;
        if (this.domain.routeRecordEdited() == true
            || (this.domain.routingData.gRouteCode?.grouteCodePk > 0 || this.domain.newRouteRecord())
            || this.domain.routeScreenReadOnly()
            || this.domain.findRoutingStart()
            || this.domain.currentSelectedRecord.planApprovalStatus != 'NEW'
        ) {
            result = false;
        }
        return result;
    }

    createRouting() {
        this.domain.routingData = {};
        this.domain.newRouteRecord.set(true);
        this.domain.displayDetail.set(true);
        this.domain.routingData.gRouteCode = {
            "auditTrailRevision": 1,  // TFS-2506384: Changed from routeRev to auditTrailRevision
            "whoModified":        this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "workOrder":          "N/A",
            "supersedePrev":      "F",
            "routingSequenceId":  0,
            "routeType":          "S",
            "routeReleased":      "T",
            "routeNumber":        1,
            "planNumber":         this.domain.currentSelectedRecord.planNumber,
            "planRevision":       this.domain.currentSelectedRecord.planRevision,
            "planApprovalStatus": "NEW",
            "hostManaged":        "F"
        };

        this.domain.dispatchEvent("ROUTING_CREATE");
    }

    requestSave() {
        if (this.domain.newRouteRecord()) {
            this.saveRouting();
        } else {
            this.warningMessage = this.lang().APPLY_SESSION_CHANGES;
           //this.continueModelGen = this.saveRouting;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveRouting();
                }
                // } else {
                //    this.tipSharedService.messageDialogBoxService.hide();
                // }
            });

        }
    }

    saveRouting() {
        this.domain.dispatchEvent("ROUTING_SAVE");
    }

    cancelRouting() {
        this.domain.routeRecordEdited.set(false);
        this.domain.newRouteRecord.set(false);
        this.domain.routingData = lodash.cloneDeep(this.domain.clonedRoutingData);
        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.unlockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
        }
        this.domain.dispatchEvent("ROUTING_CHANGED");
    }

    canAudit() {
        return !this.domain.routeRecordEdited() && !this.objectIsEmpty(this.domain.routingData) && !this.objectIsEmpty(this.domain.routingData.gRouteCode) && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW'  && !this.domain.getDisableUpdatedPlanStatus();
    }

    openAuditHistory() {
        this.historyRouteCodeGridData.set([]);

        this.historyRouteCodeGridConfig.set(this.getHistoryRouteCodeGridConfig(this));

        this.historyOpStepsGridData.set([]);

        this.historyOpStepsGridConfig.set(this.getHistoryOpStepsGridConfig(this));
        const routeData = this.domain.routingData.gRouteCode;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routingNumber":     routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":   routeData.routingRevision  // TFS-2506384: Changed from mrpRouteRev

        };
        this.mdManufacturingPlanRoutingService.getRoutingAuditList(params)
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingWarningModal");
                } else {
                    this.selectFirstRouteHistory.set(true);
                    let historyGrid = this.historyRouteCodeGrid()?.getGridInstance();
                    if (historyGrid) {
                        historyGrid.deselectAll();
                    }
                    this.historyRouteCodeGridData.set(data.routeCodeList);
                    showModal("#mfgRouteAuditModal");
                }
            });
    }

    getHistoryRouteCodeGridConfig(self) {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.historyRouteCodeGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanRoutingService.getHistoryRouteCodeColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 || this.selectFirstRouteHistory) {
                this.selectFirstRouteHistory.set(false);
                e.component.selectRowsByIndexes([0]);
            }

        let dataGrid = this.historyRouteCodeGrid().getGridInstance();
        dataGrid.columnOption(this.historyRouteCodeGridContainer(), 'routeReleased', !this.isBUOracleERPIntegrated);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0) {
                this.getRouteCodeAuditData(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getHistoryOpStepsGridConfig(self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyOpStepsGridContainer()); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanRoutingService.getHistoryOpStepsColumns(this.lang());
        //gridConfig.columnMinWidth = 100;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        return gridConfig;
    }

    getRouteCodeAuditData(routeData) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "auditTrailRevision": routeData.auditTrailRevision,  // TFS-2506384: Changed from routeRev to auditTrailRevision
            "alternate":         routeData.alternate,
            "rStatus":           routeData.rStatus,
            "routingSequenceId": routeData.routingSequenceId,
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":   routeData.routingRevision  // TFS-2506384: Changed from mrpRouteRev
        };
        this.mdManufacturingPlanRoutingService.getRoutingData(params)
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingWarningModal");
                } else {
                    this.historyOpStepsGridData.set(data.operationSteps);
                }
            });
    }

    // plan related functionalities

    allowUpdatingRoute() {
        return !this.domain.findRoutingStart() && !this.domain.routeScreenReadOnly() && !this.objectIsEmpty(this.domain.routingData.gRouteCode)
        && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW';
    }

    canSaveOrCancel() {
        return this.domain.routeRecordEdited() && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW' && this.isCurrentScreenRouteCodeSubTab();
    }

    isCurrentScreenRouteCodeSubTab() {
        return this.router.url.includes('/mdmanufacturingplanroutingroute');
    }

    canFindRouting() {
        return !this.domain.routeScreenReadOnly()
            && !this.domain.routeRecordEdited()
            && (this.objectIsEmpty(this.domain.routingData.gRouteCode) ? true : (this.domain.routingData.gRouteCode.planNumber ?
                (this.domain.routingData.gRouteCode.planNumber != this.domain.currentSelectedRecord.planNumber
                    || this.domain.routingData.gRouteCode.planRevision != this.domain.currentSelectedRecord.planRevision) : true))
            && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    canCopyPlan() {
        return !this.domain.routeScreenReadOnly() && !this.domain.findRoutingStart()
            && !this.objectIsEmpty(this.domain.routingData.gRouteCode)
            && this.domain.routingData.gRouteCode.planNumber == this.domain.currentSelectedRecord.planNumber
            && this.domain.routingData.gRouteCode.planRevision == this.domain.currentSelectedRecord.planRevision
            && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    openMassUpdate() {
        //marker
        //need to change this after migration
        this.massUpdateWorkOrderComponent()?.openMassUpdateWorkOrder(this, this.domain.oldRouteCode, this.domain.routingData.gRouteCode?.auditTrailRevision);  // TFS-2506384: Changed from routeRev to auditTrailRevision
    }

    findRouting() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.routeScreenReadOnly.set(true);
            return;
        }
        //angular.element("#routeCodeQuery").modal('show');
        showModal("#routeCodeQuery");
        this.fromCopyPlan.set(false);
        this.routeCodeFindFormComponent()?.showFindForm(false);
       // openRouteCodeFindForm(this, false, false, null);
    }

    copyPlanClick() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.routeScreenReadOnly.set(true);
            return;
        }
        this.messageDialogBoxService.show("SELECT_COPY_OP_STEP_REL", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                //angular.element("#routeCodeQuery").modal('show');
                showModal("#routeCodeQuery");
                this.fromCopyPlan.set(true);
                this.currentSelectedIndex = null;
                this.defaultSelectAll.set(true);
                this.launchExternalTypeList = this.domain.alwEditRouteInspStepOnly() ? this.domain.allowedOpMethods : null;
                this.routeCodeFindFormComponent()?.showFindForm(false);
              //  openRouteCodeFindForm(this, false, false);
            }
        });
    }

    routeCodeFindFormGridClickOK(routeCode) {
        if (this.objectIsEmpty(routeCode)) {
            return;
        }
        this.getRouteCodeData(routeCode[0], this.fromCopyPlan()).then(data=> {
            if (data) {
                if (this.fromCopyPlan()) {
                    this.initSelectRouteStepModal(data);
                } else {
                    const selectedRouteCode = (data as RoutingDataResponseDTO).routeCode;
                    const interfaceType = this.userData.interfaceProfileListForCurrentBU?.find(item =>
                        item.mrpType === 'ORACLE' || item.mrpType === 'DELTEK'
                    )?.mrpType;

                    // TFS-2506384: ORACLE interface - Check if Routing Revisions match
                    if (interfaceType === 'ORACLE') {
                        const currentRoutingRevision = this.domain.currentSelectedRecord?.routingRevision;
                        const selectedRoutingRevision = selectedRouteCode?.routingRevision;

                        // Skip warning if current Routing Revision is 'NEW' or matches selected route
                        if (currentRoutingRevision !== selectedRoutingRevision && currentRoutingRevision !== 'NEW') {
                            let message = this.getVariMessage('ROUTING_REV_MISMATCH_WITH_MFG_PLAN_HEADER')
                                .replace('%1%', selectedRoutingRevision)
                                .replace('%2%', currentRoutingRevision);

                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    // Update Routing Revision, Routing Number, and Alternate for ORACLE
                                    this.updateRoutingRevisionForOracle(selectedRouteCode);
                                    this.applyFoundRouting(data, routeCode);
                                }
                                // If NO, do nothing (don't apply the routing)
                            });
                            return;
                        }

                        // No warning needed - but update Routing Revision, Routing Number, and Alternate if current is 'NEW'
                        if (currentRoutingRevision === 'NEW') {
                            this.updateRoutingRevisionForOracle(selectedRouteCode);
                        }
                        this.applyFoundRouting(data, routeCode);

                    // TFS-2506384: DELTEK interface - Check if Part Revision matches Routing Revision
                    } else if (interfaceType === 'DELTEK') {
                        const currentPartRevision = this.domain.currentSelectedRecord?.partRevision;
                        const currentRoutingRevision = this.domain.currentSelectedRecord?.routingRevision;
                        const routingRevision = selectedRouteCode?.routingRevision;

                        // TFS-2506384 JMW-0009.02: Skip warning if (Part Revision AND Routing Revision both match Route Code's Routing Revision) OR Routing Revision is 'NEW'
                        const bothMatch = (currentPartRevision === routingRevision && currentRoutingRevision === routingRevision);
                        const isNew = currentRoutingRevision === 'NEW';

                        if (!bothMatch && !isNew) {
                            // TFS-2506384 JMW-0009.03: Show PART_REV_MISMATCH_WITH_ROUTING_REV warning
                            let message = this.getVariMessage('PART_REV_MISMATCH_WITH_ROUTING_REV')
                                .replace('%1%', currentPartRevision)
                                .replace('%2%', routingRevision);

                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response === this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    // TFS-2506384 JMW-0009.04: Update plan header fields to match route code for DELTEK
                                    this.updatePlanHeaderFromRouteCode(selectedRouteCode, routeCode);
                                    this.applyFoundRouting(data, routeCode);
                                }
                                // If NO, do nothing (don't apply the routing)
                            });
                            return;
                        }

                        // TFS-2506384 JMW-0009.02: No warning needed - update Part Revision and Routing Revision if current is 'NEW'
                        if (isNew) {
                            this.updatePlanHeaderFromRouteCode(selectedRouteCode, routeCode);
                        }
                        this.applyFoundRouting(data, routeCode);

                    // No specific interface or other interface - apply routing directly
                    } else {
                        this.applyFoundRouting(data, routeCode);
                    }
                }
            }
        });
    }

    // TFS-2506384: Helper method to apply found routing
    private applyFoundRouting(data: RoutingDataResponseDTO, routeCode: any) {
        this.domain.findRoutingStart.set(true);
        this.domain.displayDetail.set(true);
        this.domain.routingData.gRouteCode = data.routeCode;
        this.domain.routingData.gRouteCode.partNumber = routeCode.partNumber;
        this.domain.routingData.gRouteCode.partRevision = routeCode.partRevision;
        this.domain.routingData.operationSteps = data.operationSteps;
        this.domain.dispatchEvent("ROUTING_CHANGED");
        this.routingDataVersion.update(v => v + 1);
    }

    // TFS-2506384: Update Routing Revision, Routing Number, and Alternate for ORACLE
    private updateRoutingRevisionForOracle(selectedRouteCode: GRouteCode) {
        this.domain.currentSelectedRecord.routingRevision = selectedRouteCode.routingRevision;
        this.domain.currentSelectedRecordOriginalData.routingRevision = selectedRouteCode.routingRevision;

        this.domain.currentSelectedRecord.routeNumber = selectedRouteCode.routeNumber;
        this.domain.currentSelectedRecordOriginalData.routeNumber = selectedRouteCode.routeNumber;

        this.domain.currentSelectedRecord.alternate = selectedRouteCode.alternate;
        this.domain.currentSelectedRecordOriginalData.alternate = selectedRouteCode.alternate;
    }

    // TFS-2434522: Update plan header fields from route code for DELTEK
    private updatePlanHeaderFromRouteCode(selectedRouteCode: GRouteCode, routeCode: any) {
        // Update Part Revision to match Routing Revision (DELTEK requirement: Part Revision must equal Routing Revision)
        this.domain.currentSelectedRecord.partRevision = selectedRouteCode.routingRevision;
        this.domain.currentSelectedRecordOriginalData.partRevision = selectedRouteCode.routingRevision;

        // Update Routing Revision from selectedRouteCode
        this.domain.currentSelectedRecord.routingRevision = selectedRouteCode.routingRevision;
        this.domain.currentSelectedRecordOriginalData.routingRevision = selectedRouteCode.routingRevision;

        // Update Route Number from selectedRouteCode
        this.domain.currentSelectedRecord.routeNumber = selectedRouteCode.routeNumber;
        this.domain.currentSelectedRecordOriginalData.routeNumber = selectedRouteCode.routeNumber;
    }

    loadRoutingOperationsData(routeCode) {
        if (!this.objectIsEmpty(routeCode)) {
            this.getRouteCodeData(routeCode).then(data => {
                if (data) {
                    this.domain.routingData.operationSteps = (data as RoutingDataResponseDTO).operationSteps;
                    this.domain.mfgPlanReportOpStepGridData = lodash.cloneDeep(this.domain.routingData.operationSteps);
                    this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                    this.domain.dispatchEvent("ROUTING_CHANGED");
                    this.routingDataVersion.update(v => v + 1);
                }
            });
        }
    }

    canAddToPlan() {
        return this.domain.findRoutingStart() == true && !objectIsEmpty(this.domain.routingData.gRouteCode) && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW' && !this.domain.getDisableUpdatedPlanStatus();
    }

    addToPlanClick() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.routeScreenReadOnly.set(true);
            return;
        }
        this.warningMessage = this.lang().WOULD_YOU_LIKE_TO_APPLY_THIS_ROUTING_TO_THE_CURRENTLY_SELECTED_MANUFACTURING_PLAN;
       // this.continueModelGen = this.addToPlan;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.addToPlan();
            }
            // } else {
            //    this.tipSharedService.messageDialogBoxService.hideModal();
            // }
        });
    }

    modelYes() {
        //this.continueModelGen();
    }

    warnMismatchPlanNumber() {
        if ((this.domain.currentSelectedRecord && this.domain.routingData.gRouteCode && this.domain.routingData.gRouteCode.planNumber > 0)
        && (this.domain.currentSelectedRecord.planNumber != this.domain.routingData.gRouteCode.planNumber)) {
            let warnMessage = this.lang().ADD_A_ROUTING_AND_ASSOCIATED_INSTRUCTION_FROM_A_DIFFERENT_PART_NUMBER_AND_OR_PART_REVISION;
            warnMessage = warnMessage.replace('%1%', this.domain.routingData.gRouteCode.partNumber);
            return this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return true;
                } else {
                    return false;
                }
            });
        } else {
            return new Promise((resolve, error) => {
                resolve(true);
            });
        }
    }

    warnMismatchAlternate() {
        let responsePromise: any = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.NO);
        const planAlternate = lodash.get(this, 'domain.currentSelectedRecord.alternate', null);
        const routeAlternate = lodash.get(this, 'domain.routingData.gRouteCode.alternate', null);
        if (this.isNullOrEmptyString(routeAlternate)) {
            responsePromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.NO);
        } else if (planAlternate != routeAlternate) {
            let message = this.getVariMessage("THE_ROUTING_ALTERNATE_VALUE_1_DOES_NOT_MATCH_THE_MANUFACTURING_PLAN_ALTERNATE_VALUE_2_UPDATE");
            message = message.replace('%1%', routeAlternate);
            message = message.replace('%2%', planAlternate);
            responsePromise = this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        }
        return responsePromise;
    }

    addToPlan() {
        this.warnMismatchPlanNumber()
            .then(res => res ? this.warnMismatchAlternate() : this.enums.MESSAGE_DIALOG_BOX.CANCEL)
            .then(res => {
                if (!this.validateOperationStepsList(this.domain.routingData.operationSteps)) {
                    return;
                }
                if (res != this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                    let params = {
                        "planNumber":             this.domain.currentSelectedRecord.planNumber,
                        "planRevision":           this.domain.currentSelectedRecord.planRevision,
                        "routingRevision":        this.domain.currentSelectedRecord.routingRevision,  // TFS-2506384: Changed from mrpRouteRev
                        "routeCode":              this.domain.routingData.gRouteCode,
                        "businessUnit":           this.userData.businessUnit,
                        "overwritePlanAlternate": res == this.enums.MESSAGE_DIALOG_BOX.YES
                    };
                    this.mdManufacturingPlanRoutingService.addRouteToPlanForMfg(params)
                        .subscribe(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                if (this.warningMessage == "DUPLICATE_PLAN_EXISTS_WITH_PART_NUMBER_PART_REVISION_ALTERNATE_MRP_REVISION_AND_ROUTE_NUMBER") {
                                    let msg = this.getVariMessage(this.warningMessage);
                                    if (this.objectIsEmpty(data.duplicatePlanDetails)) {
                                        data.duplicatePlanDetails = {};
                                    }

                                    const messageSubKeys = [ 'planNumber', 'partNumber', 'partRevision', 'alternate', 'routingRevision', 'routeNumber' ];  // TFS-2506384: Changed mrpRouteRev to routingRevision
                                    messageSubKeys.forEach(subKey => {
                                        msg = msg.replace(`%${subKey}%`, data.duplicatePlanDetails[subKey] ? data.duplicatePlanDetails[subKey] : 'null');
                                    });
                                    this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.domain.oldRouteCode = this.domain.routingData.gRouteCode;
                                if (data.routeCode) {
                                    this.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                                    this.manageSubscription(this.mfgRoutingDomain.recordLockModuleCode + data.routeCode.grouteCodePk + this.userData.businessUnit, this, this.mfgRoutingDomain.topicSubscribers, this.notificationService);
                                }
                                this.domain.routingData.gRouteCode = data.routeCode;
                                this.routingDataVersion.update(v => v + 1);
                                this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                                this.domain.findRoutingStart.set(false);
                                if (params.overwritePlanAlternate) {
                                    this.domain.currentSelectedRecord.alternate = this.domain.routingData.gRouteCode.alternate;
                                }
                                // TFS-2506384: Changed mrpRouteRev to routingRevision
                                if (!this.isNullOrEmpty(this.domain.routingData.gRouteCode.routingRevision) && this.domain.currentSelectedRecord.routingRevision == "NEW") {
                                    this.domain.currentSelectedRecord.routingRevision = this.domain.routingData.gRouteCode.routingRevision;
                                }
                                this.domain.displayDetail.set(false);
                                //marker
                                this.domain.dispatchEvent("ROUTING_CHANGED");
                                this.domain.currentScreenName.set(this.name);
                                this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                                this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                            }
                        });
                }
            });
    }

    populateRouteFieldsOfCurrentSelectedPlan(routeCodeObj, updatedPlan?) {
        this.domain.currentSelectedRecord.routeCode = routeCodeObj.routeCode;
        this.domain.currentSelectedRecord.routeNumberOfRouteCode = routeCodeObj.routeNumber;
        this.domain.currentSelectedRecordOriginalData.routeCode = routeCodeObj.routeCode;
        this.domain.currentSelectedRecordOriginalData.routeNumberOfRouteCode = routeCodeObj.routeNumber;
        if (updatedPlan) {
            const fields = [ "routeNumber", "routingRevision", "partRevision" ];  // TFS-2506384: Changed mrpRouteRev to routingRevision
            fields.forEach(field => {
                this.domain.currentSelectedRecord[field] = updatedPlan[field];
                this.domain.currentSelectedRecordOriginalData[field] = updatedPlan[field];
            });
        }
    }

    canRemoveRouting() {
        this.routingDataVersion();
        return !this.domain.routeScreenReadOnly() && this.domain.routingData.gRouteCode?.grouteCodePk > 0 && !this.domain.findRoutingStart() && this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    removeRoutingClick() {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.domain.routeScreenReadOnly.set(true);
            return;
        }
        this.warningMessage = this.lang().WARNING_THE_ROUTING_RECORD_CURRENTLY_ASSOCIATED_WITH_THIS_MANUFACTURING_PLAN_WILL_NO_LONGER_BE_ASSOCIATED_AND_ALL_PLAN_NUMBER_SPECIFIC_OPERATION_CODE_AND_SPECIFIC_INSTRUCTIONS_WILL_BE_PERMANENTLY_DELETED;
        //this.continueModelGen = this.removeRouting;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.removeRouting();
            }
            // } else {
            //    this.tipSharedService.messageDialogBoxService.hideModal();
            // }
        });
    }

    removeRouting() {
        this.lockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanRoutingService.removeRoutingFromPlanForMfg(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.unlockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
                    this.unsubscribeRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService , this.mfgRoutingDomain);
                    this.domain.oldRouteCode = this.domain.routingData.gRouteCode;
                    this.domain.routingData = {
                        "gRouteCode":  { hostManaged: "F" },
                        "operationSteps": []
                    };

                    // TFS-2506384: Update plan header fields after removing routing
                    if (data.updatedPlan) {
                        // Set Routing Revision to 'NEW'
                        this.domain.currentSelectedRecord.routingRevision = data.updatedPlan.routingRevision;
                        this.domain.currentSelectedRecordOriginalData.routingRevision = data.updatedPlan.routingRevision;

                        // Set Route Number to 1
                        this.domain.currentSelectedRecord.routeNumber = data.updatedPlan.routeNumber;
                        this.domain.currentSelectedRecordOriginalData.routeNumber = data.updatedPlan.routeNumber;

                        // Set Alternate to blank
                        this.domain.currentSelectedRecord.alternate = data.updatedPlan.alternate;
                        this.domain.currentSelectedRecordOriginalData.alternate = data.updatedPlan.alternate;
                    }

                    this.domain.fromRemoveRouting = true;
                    this.domain.clonedRoutingData = {};
                    this.domain.dispatchEvent("ROUTING_CHANGED");
                    this.routingDataVersion.update(v => v + 1);
                    this.domain.currentScreenName.set(this.name);
                    this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                }
            });
    }

    // route step select modal
    initSelectRouteStepModal(routingData) {
        this.selectRouteStepsGridData.set(routingData.operationSteps ? routingData.operationSteps : []);
        this.originalSelectCopySteps = lodash.cloneDeep(this.selectRouteStepsGridData());
        this.saveCopyStepsGridData = lodash.cloneDeep(this.selectRouteStepsGridData());
        this.clearSelectedStep();
        this.defaultSelectAll.set(true);
        this.selectRouteStepsGridConfig.set(this.getSelectRoutingStepsGridConfig());
        showModal("#selectRouteStepsGrid");
    }

    getSelectRoutingStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectRouteStepsGridContainer());
        gridConfig.columns = this.mdManufacturingPlanRoutingService.getHistoryOpStepsColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.selection = {
            "mode": "multiple"
        };

        let editableDataFields = ['stepOrder', 'stepOrderDesc', 'stepOrderSub'];

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.column && !this.isNullOrEmptyString(e.column.dataField)) {
                this.currentSelectedIndex = e.component.getVisibleRows().map(vrow => vrow.data).indexOf(e.data);
                e.component.selectRowsByIndexes(this.currentSelectedIndex);

                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (editableDataFields.includes(e.column.dataField)) {
                        e.component.editCell(this.currentSelectedIndex, e.column.dataField);
                    }
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if (editableDataFields.includes(e.dataField)) {
                    e.editorOptions.onValueChanged = (args) => {
                        e.setValue(args.value);
                        this.hasEditedSelectedStep.set(true);
                        this.currentSelectedStep = e.row.data;
                        this.enableEditOption.set(true);
                    };
                }
            }
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.defaultSelectAll()) {
                this.defaultSelectAll.set(false);
                e.component.selectAll();
            } else if (this.currentSelectedIndex != null) {
                e.component.selectRowsByIndexes(this.currentSelectedIndex);
            }
        };

        return gridConfig;
    }

    continueCopyRoute() {
        let dataGrid = this.selectRouteStepGrid()?.getGridInstance();
        let routeSteps = dataGrid.getSelectedRowsData();
        if (routeSteps.length) {
            let hasDup = false;
            let res;
            for (let i = 0; i < routeSteps.length; i++) {
                let step = routeSteps[i];
                 res = this.domain?.routingData?.operationSteps?.find( item => {
                    return item.stepOrder == step.stepOrder && item.stepOrderSub == step.stepOrderSub;
                });
                if ( res ) {
                    hasDup = true;
                    break;
                }
            }
            if ( hasDup ) {
                this.messageDialogBoxService.show("STEP_EXIST_MFG_PLAN_COPY_OVER", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.initiateCopyRoute(routeSteps);
                    } else {
                        showModal("#selectRouteStepsGrid");
                    }
                });
            } else {
                this.initiateCopyRoute(routeSteps);
            }
        }
    }

    initiateCopyRoute(routeSteps) {
        let existingOperationSteps = lodash.get(this, "domain.routingData.operationSteps", null);
        this.selectRouteStepGrid()?.getGridInstance().clearSelection();
        getUserDecisionOnFromHostValue(this, routeSteps, existingOperationSteps, this.messageDialogBoxService).then(copyStepsAsHostObj => {
            this.doCopy(routeSteps, copyStepsAsHostObj);
        });
    }

    doCopy(routeSteps, copyStepsAsHostObj) {
        let self = this;
        routeSteps.forEach(routeStep => {
            routeStep.operationCode = routeStep.operationCode.toUpperCase();
        });

        if (this.objectIsEmpty(copyStepsAsHostObj)) {
            copyStepsAsHostObj = getDefaultCopySetpsAsHostObj();
        }

        let params = {
            "businessUnit":       this.userData.businessUnit,
            "routeCode":          this.domain.routingData.gRouteCode,
            "operationSteps":     routeSteps,
            "initOperationSteps": this.originalSelectCopySteps,
            "planNumber":         this.domain.currentSelectedRecord.planNumber,
            "planRevision":       this.domain.currentSelectedRecord.planRevision,
            ...copyStepsAsHostObj
        };
        this.mdManufacturingPlanRoutingService.copyPlanRouteStepsForMfg(params).subscribe(data => {
            if (data.message) {
                self.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.oldRouteCode = self.domain.routingData.gRouteCode;
                self.domain.routingData.gRouteCode = data.routeCode;
                self.domain.routingData.operationSteps = data.operationSteps;
                self.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                this.domain.dispatchEvent("ROUTING_CHANGED");
                self.domain.currentScreenName.set(this.name);
                this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                this.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
            }
        });
    }

    goToMfgSpecificCriteria() {
        this.domain.dispatchEvent("GO_TO_MFG_SPECIFIC_INSTRUCTION");
    }

    disableSpecificInstructionFunc() {
        return !this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingopstep") || objectIsEmpty(this.domain.currentSelectedRoutingOperationStep);
    }

    clearSelectedStep() {
        this.hasEditedSelectedStep.set(false);
        this.currentSelectedStep = null;
        this.enableEditOption.set(false);
        let dataGrid = this.selectRouteStepGrid()?.getGridInstance();
        dataGrid.refresh();
    }

    saveTempCopySteps() {
        let dataGrid = this.selectRouteStepGrid()?.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveCopyStepsGridData = lodash.cloneDeep(this.selectRouteStepsGridData());
            this.clearSelectedStep();
        });
    }

    cancelTempCopySteps() {
        let dataGrid = this.selectRouteStepGrid()?.getGridInstance();
        dataGrid.cancelEditData();
        this.selectRouteStepsGridData.set(lodash.cloneDeep(this.saveCopyStepsGridData));
        this.clearSelectedStep();
    }

    getBUIntegratedInterfaceInfoFromDBPromise(): Observable<InterfaceProfileListResponseDTO> {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.angularDataservice.getInterFaceProfile(params).pipe(
            map(response => response.body)
        );
    }

    getBUIntegratedInterfaceInfo(mrpType: string): Promise<boolean> {
        let self = this;
        if (!self.userData.interfaceProfileListForCurrentBU) {
            let response = self.getBUIntegratedInterfaceInfoFromDBPromise();
            return firstValueFrom(response).then(result => {
                if (result) {
                    this.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep((result as InterfaceProfileListResponseDTO).interfaceProfileToBuDTO);
                    return self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false;
                }
            });
        } else {
            return Promise.resolve(self.userData.interfaceProfileListForCurrentBU.find(x => x.mrpType == mrpType) ? true : false);
        }
    }

    isNullOrEmptyString(field) {
        return field == null || field == "";
    }

}

