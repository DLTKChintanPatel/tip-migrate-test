// LINT_TAG 4A702D3599D768CEED83F9CFBD2B96EF7175F4AD614C4C51F8A20A92DBA4419C
'use strict';
import $log from 'hlog';

import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

import GridController from '../../grid/grid.controller';
import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {IpInspectIdentService} from "./ipInspectIdent.service";
import IpInspectDomain from "../ipInspect.domain";
import {NotificationService} from "../../../common/notification/notification.svc";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {ProgramFindFormComponent} from "../../common/findFormAngular/programFindForm/programFindForm.component";
import {LoginIdFindFormComponent} from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import {PartNumberFindFormComponent} from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {CommodityFindFormComponent} from "../../common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {PartGroupFindFormComponent} from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {ProductGroupFindFormComponent} from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import {ProductSubGroupFindFormComponent} from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import {ProjectFindFormComponent} from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import {ContractFindFormComponent} from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import {WorkCenterFindFormComponent} from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import {CustomerFindFormComponent} from "../../common/findFormAngular/customerFindForm/customerFindForm.component";
import {AlternatePartFindFormComponent} from "../../common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component";
import {PartCriticalityFindFormComponent} from "../../common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import {FracasIdentifierFindFormComponent} from "../../common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component";
import {TipInfoDrilldownComponent} from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import BaseComponentController from "../../baseComponent.controller";
import {dateToFrmtDate, frmtDateToDate} from "../../../utils/dateUtils";
import {DataSegmentFindFormComponent} from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
import {TipGridColumn, TipGridConfig} from "../../tipBasicComponents/grid/grid.types";
import {IpRecordToProcDTO} from "../../../common/dataservice/dto/ipRecordToProcDTO.model";
import {SerialDTO} from "../../../common/dataservice/dto/SerialDTO.model";
import {TipQaUiElement} from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {TipUiSortableOptions} from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/IpTypeParams/IpTypeParams.domain";
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {uiLayoutUtils} from "../../../utils/uiLayoutUtils";
import {WorkOrderFindFormComponent} from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {WarehouseFindFormComponent} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import factoryFindForm from "../../common/factoryFindForm/factoryFindForm";
import {FactoryFindFormComponent} from "../../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {IpInspectService} from "../ipInspect.service";
import {openNcWorkflowHoldStatusPrompt} from "../../common/ncWorkFlowHoldStatusPrompt/ncWorkflowHoldStatusPrompt.controller";
import {TipAuditTrailComponent} from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";

@Component({
    selector: 'ip-inspect-ident',
    templateUrl: './ipInspectIdent.html'
})
export class IpInspectIdent  extends IpInspectCommonController implements OnInit, OnDestroy, AfterViewInit{
    adminDrawerView: TipQaUiElement[] = [];
    criticalView: TipQaUiElement[] = [];
    partView: TipQaUiElement[] = [];
    standardView: TipQaUiElement[] = [];
    receiving: boolean;
    updating: boolean;
    defaultIptype:any;
    goingToStateWithoutSaving:string;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPartView: TipUiSortableOptions;
    sortableOptionsStandardView: TipUiSortableOptions;
    findFormLoaded:any;
    isFromIpUiConfig: boolean;
    idSwitch:string;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    customElementData:any;
    customDataDivArray: any;
    isFromAmUIConfig:boolean;
    hasCustomElement:boolean;
    tipUiSortableOptions: TipUiSortableOptions;
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    @ViewChild(TipAuditTrailComponent) set auditTrailComponentInit(element: TipAuditTrailComponent) {
        this.auditTrailComponent.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set WorkOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(e);
    }
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    @ViewChild(WarehouseFindFormComponent) set WarehouseFindFormInit(e: WarehouseFindFormComponent) {
        this.warehouseFindForm.componentSetter(e);
    }
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set FactoryFindFormInit(e: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(e);
    }
    programCodeFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set ProgramCodeFindFormInit(e: ProgramFindFormComponent) {
        this.programCodeFindForm.componentSetter(e);
    }
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set LoginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    commodityCodeFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set CommodityFindFormInit(e:CommodityFindFormComponent) {
        this.commodityCodeFindForm.componentSetter(e);
    }

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    @ViewChild(PartGroupFindFormComponent) set PartGroupFindFormInit(e:PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(e);
    }
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set ProductGroupFindFormInit(e:ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(e);
    }

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    @ViewChild(ProductSubGroupFindFormComponent) set ProductSubGroupFindFormInit(e:ProductSubGroupFindFormComponent) {
        this.productSubGroupFindForm.componentSetter(e);
    }
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set ProjectFindFormInit(e:ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(e);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set ContractFindFormInit(e:ContractFindFormComponent) {
        this.contractFindForm.componentSetter(e);
    }
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set WorkCenterFindFormInit(e:WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e:CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(e);
    }

    alternatePartFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    @ViewChild(AlternatePartFindFormComponent) set AlternatePartFindFormInit(e:AlternatePartFindFormComponent) {
        this.alternatePartFindForm.componentSetter(e);
    }
    partCriticalityCodeFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set PartCriticalityFindFormInit(e:PartCriticalityFindFormComponent) {
        this.partCriticalityCodeFindForm.componentSetter(e);
    }

    fracasIndentifierFindForm = new LazyLoadedChildHelper<FracasIdentifierFindFormComponent>();
    @ViewChild(FracasIdentifierFindFormComponent) set FracasIndentifierFindFormInit(e:FracasIdentifierFindFormComponent) {
        this.fracasIndentifierFindForm.componentSetter(e);
    }
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('inspectionIdentProcessCodeModal', { static: false }) processCodeElement: ElementRef;
    @ViewChild('inspectionIdentSerialModal', { static: false }) inspSerialElement: ElementRef;
    inspectionIdentSerialGridContainer:string;
    inspectionIdentSerialGridData:SerialDTO[];
    inspectionIdentSerialGridConfig: TipGridConfig<SerialDTO>
    inspectionIdentProcessCodeGridConfig: TipGridConfig<IpRecordToProcDTO>
    canEditIpUiConfig: boolean;
    historyRecord: boolean;
    focusId:string;
    ipIdentService: IpInspectIdentService;
    sfeRO:boolean;
    inspectionIdentProcessCodeGridContainer:string;
    inspectionIdentProcessCodeGridData: IpRecordToProcDTO[];
    revisionLabelElement:TipQaUiElement;
    revisedByLabelElement:TipQaUiElement;
    dateRevisedLabelElement:TipQaUiElement;
    viewlooker: TipQaUiElement[];
    constructor ( public ipInspectIdentService: IpInspectIdentService, public ipInspectService: IpInspectService, public domain: IpInspectDomain, public iptypeparamsdomain: IpTypeParamsDomain,public notificationService: NotificationService, public tipSharedService: TipSharedService) {
       super( 'ipInspectIdent', domain, tipSharedService, notificationService, ipInspectService, ipTypeParamsDomain);
        this.name = "ipInspectIdent";
        this.domain = domain;
        this.ipIdentService = ipInspectIdentService;
        this.iptypeparamsdomain = iptypeparamsdomain;

    }

    ngOnInit(): void {
        super.onInit();

        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";
        this.inspectionIdentProcessCodeGridData = [] as IpRecordToProcDTO[];

        this.inspectionIdentSerialGridContainer = "inspectionIdentSerialGridContainer";


        this.isFromIpUiConfig = false;
        this.canEditIpUiConfig = (this.userData.menuAccessMap.IPfrmIpType478 && this.userData.menuAccessMap.IPfrmIpType478.accessType === "E");
        this.historyRecord = (this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory) ? true : false;
        this.findFormLoaded = {};
        this.domain.setIsStateFromIpUIConfig( false );
        if (this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.iptypeparams")) {
            this.isFromIpUiConfig = true;
            this.domain.setIsStateFromIpUIConfig( true );
            this.setLanguageFromUiConfiguration();
        }
        let displayAdminPane = false;
        this.activate();
        this.handleAdminUIPaneOpenClose("ipInspectIdentParentId", displayAdminPane);
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_CHILD", (event) => {
           this.getData();
        });


        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.getData();
        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CHANGED", (event) => {
            this.unlockIP(false);
            this.getData();
        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_SAVE", (event) => {
            this.saveIpIdent();
        });

        this.subscribeToEventQueueService(this.domain, "IP_RECORD_CANCEL", (event) => {
            this.cancelIpIdent();
        });

        this.subscribeToEventQueueService(this.domain, "IP_FOCUS", (event) => {
            $log.info( "IP_FOCUS", event );
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CONFIGURATION", (event) => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "CUSTOM_DATE_TIME_MODIFIED", (event) => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, "UI_CONFIG_LANGUAGE_CHANGED", (event) => {
            this.setLanguageFromUiConfiguration();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "iptypeparamsdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.getData();
    }



    changeState () {
        this.domain.setFlagChange( false );
        //angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.tipSharedService.uiRouter.stateService.go( this.goingToStateWithoutSaving, {} );
            });
        }
    }

    typeCodeShift () {
        this.setConditionalAttributes( 'domain.inspectDetails.ipRec' , {},null);
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            var self = this;
            // if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.ipSelectRow.ipRecordPk == this.domain.inspectDetails.ipRec.ipRecordPk) {
            //     self.loadUiLayout(self);
            // } else {

            this.getInspectionData().subscribe(data => {
                $log.info("getData: ", data);
                if (this.domain.ncHoldStatusWorkflow != true) {
                    this.checkNcWorkFlowValidation().then(() => {
                        self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                        self.loadUiLayout();
                    });
                } else {
                    self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                    self.loadUiLayout();
                }
            });
            // }
        } else {
            this.domain.inspectDetails = {};
            this.domain.inspectDetails.ipRec = {};
            this.domain.inspectDetails.ipRec.enumTypes =  this.defaultIptype;
            this.loadUiLayout();
        }
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T') {
            this.lookUpUIElementById[element].isReadOnly = true;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.addDisableElementToAdminDrawer(validateValue, element);
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateIpType(scope) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.iptypeparamsdomain.selectedListRow.pnValidate = self.lookUpUIElementById.partNumber.validationType;
        self.iptypeparamsdomain.selectedListRow.editPn = self.lookUpUIElementById.partNumber.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.commCodeValidate = self.lookUpUIElementById.commRefNum.validationType;
        self.iptypeparamsdomain.selectedListRow.partgroupValidate = self.lookUpUIElementById.partGroup.validationType;
        self.iptypeparamsdomain.selectedListRow.productGroupValidate = self.lookUpUIElementById.productGroup.validationType;
        self.iptypeparamsdomain.selectedListRow.productSubgroupValidate = self.lookUpUIElementById.productSubgroup.validationType;
        self.iptypeparamsdomain.selectedListRow.locationValidate = self.lookUpUIElementById.location.validationType;
        self.iptypeparamsdomain.selectedListRow.factoryValidate = self.lookUpUIElementById.factoryCode.validationType;
        self.iptypeparamsdomain.selectedListRow.warehouseValidate = self.lookUpUIElementById.warehouse.validationType;
        self.iptypeparamsdomain.selectedListRow.woValidate = self.lookUpUIElementById.workOrder.validationType;
        self.iptypeparamsdomain.selectedListRow.operationValidate = self.lookUpUIElementById.operationCode.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.stepOrder.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.subStepOrder.validationType;
        // self.iptypeparamsdomain.selectedListRow.customerNumberValidate = self.lookUpUIElementById.stepOrder.validationType;
        self.iptypeparamsdomain.selectedListRow.wcValidate = self.lookUpUIElementById.workCenter.validationType;
        self.iptypeparamsdomain.selectedListRow.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
        self.iptypeparamsdomain.selectedListRow.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.programValidate = self.lookUpUIElementById.programCode.validationType;
        self.iptypeparamsdomain.selectedListRow.projectValidate = self.lookUpUIElementById.project.validationType;
        self.iptypeparamsdomain.selectedListRow.alwDtEntOnLot = self.lookUpUIElementById.dateInsp.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.editProject = self.lookUpUIElementById.project.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.editContract = self.lookUpUIElementById.contract.isLocked ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.requireStepOrder = self.lookUpUIElementById.stepOrder.forceRequired ? "T" : "F";
        self.iptypeparamsdomain.selectedListRow.requireStepOrderSub = self.lookUpUIElementById.stepOrderSub.forceRequired ? "T" : "F";

        self.iptypeparamsdomain.saveDataDisable = false;
        self.iptypeparamsdomain.dataChanged = true;
        self.iptypeparamsdomain.deleteDisable = true;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateIpType);
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    loadUiLayout () {
        let self = this;
        this.defaultUiFields();
        if (self.iptypeparamsdomain && self.isFromIpUiConfig) {
            self.myType =  self.iptypeparamsdomain.selectedListRow ? self.iptypeparamsdomain.selectedListRow : null;
        } else {
            self.myType = self.domain.getIsStateFromIpUIConfig() ? self.domain.ipType : self.domain.inspectDetails ? self.domain.inspectDetails.ipTypeObj : null;
        }
        if (self.myType ) {
            let tcode = self.myType.typeCode;
            let typeRev = self.myType.typeRev;

            let loadCustomElementPromise = this.loadCustomElements();
            Promise.all([ loadCustomElementPromise ]).then(() => {
                let params = {
                    "loginId":      self.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     tcode,
                    "typeRev": 		   typeRev,
                    "businessUnit": self.userData.businessUnit
                };
                //var self = this;

                super.loadUILayout( params ).then( result =>{
                    if ( result && lodash.isString( result.layoutObject ) ) {
                        let uiLayoutObj = JSON.parse( result.layoutObject );
                        if ( uiLayoutObj ) {
                            $log.info( "Loading custom layout from server" );
                            let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView,  uiLayoutObj.adminDrawerView ]);
                            let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ self.criticalView,  self.adminDrawerView ]);
                            if (uiLayoutObj.criticalView) {
                                self.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allSavedElements, allDefaultElements);
                            }
                            if (uiLayoutObj.adminDrawerView) {
                                self.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allSavedElements, allDefaultElements);
                            }
                        }
                        // else {
                        //     self.defaultUiFields();
                        // }
                    } else {
                        // self.defaultUiFields();
                        $log.info( "using default UI Layout for screen:" + params.screenName );
                        if ( result && result.message ) {
                            $log.warn( "Error from server on uiLoad: ", result.message );
                        }
                    }

                    self.initUISortingOptions();
                    let combinedArrayOfAllSection = [ self.criticalView, self.adminDrawerView ];
                    self.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                    self.enableDisableShowHideFields( self );
                    self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                    if (!this.canEditIpUiConfig) {
                        uiLayoutUtils.disableValidationIcons(self.criticalView);
                        uiLayoutUtils.disableValidationIcons(self.adminDrawerView);
                    }
                    if (this.isFromIpUiConfig && this.userData.isWebAdmin) {
                        this.uiConfigSetup(); //Only for IpType maintenance
                    }
                    if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                        if (this.canEditIP()) {
                            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                            this.checkRecordLockStatus(this.domain.inspectDetails.ipRec.ipsn).then( data => {
                                if (!this.objectIsEmpty(data)) {
                                    if (data.message) {
                                        this.warningMessage = this.getVariMessage(data.message);
                                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                                    } else if ( data.isLocked && this.domain.lockedByOther) {
                                        //Only two fields are editable in screen
                                        this.setScreenViewOnly();
                                        if (data.lockedBy != this.userData.loginId) {
                                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                                            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                                        }
                                    } else {
                                        this.subscribeRecordLockUpdate(this.domain.inspectDetails.ipRec);
                                    }
                                }
                            });
                        }
                    }
                    this.loadCustomElementsData();
                    this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                    // setTimeout(() => {
                    //     this.scope.$apply();
                    // });
                } );
            });
        }

        if (!this.canEditIP()) {
            this.setScreenViewOnly();
        }
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    //**Draw red borders around required fields. */
    drawRedBorders () {
        //this.lookUpUIElementById["??"].drawRedBorder = true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {

        // this.lookUpUIElementById["??"].isRequired = ipType.workSupervisorValidate == 'V' ? true : false;

    }

    assignViewDataSources ( criticalView, adminDrawerView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( criticalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( adminDrawerView );
    }

    defaultUiFields () {
        this.adminDrawerView = [
            {
                "id":                      "projectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "projectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            }
        ];

        this.criticalView = [

            {
                "id":             "ipsn",
                "elementType":    "input",
                "displayLabelID": "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "domain.inspectDetails.ipRec",
                "bindValue":      "ipsn",
                "helpdoc_key":    "SEQUENCE_NUMBER"
            },
            {
                "id":                "inspStatus",
                "elementType":       "input",
                "displayLabelID":    "INSPECTION_STATUS",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "inspStatus",
                "ngChangeEvent":     this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_STATUS"
            },
            {
                "id":                "iptype",
                "elementType":       "dropdownOper",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "iptype",
                "dropdownselection": "enumTypes",
                "ngChangeEvent":     this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "partNumber",
                "ngClickEvent":        this.openPartFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "ngBlurEvent":         this.loadPartNumberDetails.bind(this),
                "isLockIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                "partDesc",
                "elementType":       "input",
                "displayLabelID":    "PART_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partDesc",
                "ngChangeEvent":  this.valChanged.bind(this),
                "helpdoc_key":       "PART_DESCRIPTION"
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partRevision",
                "maxlength":         20,
                "ngChangeEvent": this.valChanged.bind(this),
                "helpdoc_key":       "PART_REVISION"
            },
            {
                "id":                "partCriticalityCode",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_CRITICALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partCriticalityCode",
                "ngChangeEvent": this.valChanged.bind(this),
                "ngClickEvent":  this.openPartCriticalityFindForm.bind(this),
                "helpdoc_key":       "PART_CRITICALITY"
            },
            {
                "id":                      "commRefNum",
                "maxlength":               81,
                "elementType":             "searchableinput",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "commRefNum",
                "ngClickEvent":        this.openCommodityFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "partGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_GROUP",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "partGroup",
                "ngClickEvent":        this.openPartGroupFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "PART_GROUP"
            },
            {
                "id":                "productGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productGroup",
                "ngClickEvent":  this.openProdGroupFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "maxlength":         16,
                "helpdoc_key":       "PRODUCT_GROUP"
            },
            {
                "id":                "productSubgroup",
                "maxlength":         10,
                "elementType":       "searchableinput",
                "displayLabelID":    "PRODUCT_SUB_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "productSubgroup",
                "ngClickEvent":      this.openProdSubGroupFind.bind(this),
                "ngChangeEvent":     this.valChanged.bind(this),
                "helpdoc_key":       "PRODUCT_SUB_GROUP"
            },
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "location",
                "ngClickEvent":        this.openLocationCodeFindForm.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "factoryCode",
                "ngClickEvent":        this.openFactoryCodeFindForm.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "warehouse",
                "elementType":             "searchableinput",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "warehouse",
                "ngClickEvent":        this.openWarehouseFindForm.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "WAREHOUSE"
            },
            {
                "id":                      "workOrder",
                "maxlength":               50,
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workOrder",
                "ngClickEvent":        this.openWorkOrderFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "WORK_ORDER"
            },
            {
                "id":                      "operationCode",
                "elementType":             "input",
                "displayLabelID":          "OPERATION_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "operationCode",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "OPERATION_CODE"
            },
            {
                "id":                "currentOperation",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperation",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "CURRENT_OPERATION"
            },
            {
                "id":                "currentOperDesc",
                "elementType":       "input",
                "displayLabelID":    "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "currentOperDesc",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "DESCRIPTION"
            },
            {
                "id":                      "stepOrder",
                "elementType":             "number",
                "displayLabelID":          "STEP_ORDER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "stepOrder",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":             9999999999,
                "numMinValue":             -9999999999
            },
            {
                "id":                      "stepOrderSub",
                "elementType":             "number",
                "displayLabelID":          "SUB_STEP_ORDER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "stepOrderSub",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STEP_ORDER_SUB_STEP_ORDER",
                "numMaxValue":             9999999999,
                "numMinValue":             -9999999999
            },
            {
                "id":                      "workCenter",
                "maxlength":               30,
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_CENTER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workCenter",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "WORK_CENTER"
            },
            {
                "id":                "drawingNumber",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "DRAWING_NUMBER"
            },
            {
                "id":                "drawingRev",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "drawingRev",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "DRAWING_REVISION"
            },
            {
                "id":                      "programCode",
                "maxlength":               20,
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "programCode",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                "salesOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "SALES_ORDER_NUMBER"
            },
            {
                "id":                "salesOrderLineNumber",
                "elementType":       "input",
                "displayLabelID":    "SALES_ORDER_LINE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "salesOrderLineNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                "customerNumber",
                "maxlength":         30,
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER_NUM",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "customerNumber",
                "ngClickEvent":  this.openCustomerFind.bind(this),
                "ngChangeEvent": this.valChanged.bind(this),
                "helpdoc_key":       "CUSTOMER_NUM"
            },
            {
                "id":                "contract",
                "elementType":       "searchableinput",
                "displayLabelID":    "CONTRACT",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "contract",
                "ngClickEvent":  this.openContractFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":       "CONTRACT"
            },
            {
                "id":                      "project",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "project",
                "ngClickEvent":        this.openProjectFind.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "ngBlurEvent":         this.getProjectData.bind(this),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                "fracasIdentifier",
                "maxlength":         15,
                "elementType":       "searchableinput",
                "displayLabelID":    "FRACAS_IDENTIFIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "fracasIdentifier",
                "ngChangeEvent":       this.valChanged.bind(this),
                "ngClickEvent":  this.openFracasIdentifierFindForm.bind(this),
                "helpdoc_key":       "FRACAS_IDENTIFIER"
            },
            {
                "id":                "lotQty",
                "elementType":       "input",
                "displayLabelID":    "INSPQTY",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "lotQty",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_QUANTITY"
            },
            {
                "id":                "typeCode",
                "elementType":       "input",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        true,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "typeCode",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":                "hostOrderNumber",
                "elementType":       "input",
                "displayLabelID":    "HOST_ORDER_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "hostOrderNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "HOST_ORDER_NUMBER"
            },
            {
                "id":                "partPlanner",
                "maxlength":         12,
                "elementType":       "searchableinput",
                "displayLabelID":    "PLANNER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partPlanner",
                "ngClickEvent":  this.findPlanner.bind(this),
                "ngChangeEvent": this.valChanged.bind(this),
                "helpdoc_key":       "PLANNER"

            },
            {
                "id":                "orderDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_RELEASED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "orderDate",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "DATE_RELEASED"
            },
            {
                "id":                "dueDate",
                "elementType":       "date",
                "displayLabelID":    "DATE_COMPLETE_SCHED",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "dueDate",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "DATE_COMPLETION_SCHEDULED"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "input",
                "displayLabelID":          "DATE_INSPECTION_STARTED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "dateInsp",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isLockIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "startedBy",
                "ngChangeEvent":       this.valChanged.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownStartedBy.bind(this),
                "helpdoc_key":             "STARTED_BY"
            },
            {
                "id":                      "workSupervisor",
                "maxlength":               8,
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.inspectDetails.ipRec",
                "bindValue":               "workSupervisor",
                "ngClickEvent":        this.findSuper.bind(this),
                "ngChangeEvent":       this.valChanged.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent": this.drilldownWorkSupervisor.bind(this),
                "isLockIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isNullIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isValidationIconVisible": !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                "mfgProcessRef",
                "elementType":       "input",
                "displayLabelID":    "MFG_PROCESS_REF",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgProcessRef",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                "mfgPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "MFG_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "mfgPartNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "ngClickEvent":  this.openMfgPartFindForm.bind(this),
                "helpdoc_key":       "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                "supplierPartNumber",
                "maxlength":         50,
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER_PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "supplierPartNumber",
                "ngChangeEvent":       this.valChanged.bind(this),
                "ngClickEvent":  this.openSupPartFindForm.bind(this),
                "helpdoc_key":       "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "reinspect",
                "ngChangeEvent":       this.valChanged.bind(this),
                "helpdoc_key":       "REINSPECTION_CB"
            },
        ];

        this.viewlooker = this.criticalView;

        if (this.isFromIpUiConfig && this.iptypeparamsdomain) {
            [ ...this.criticalView
            ]
                .forEach(element => {
                    if (element) {
                        // to do(arman)
                       // element.localizationServiceName = "iptypeparamsdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
        this.dateRevisedLabelElement = this.createTipUiElementForNonUiConfigLabel("DATE_REVISED");
        this.revisedByLabelElement = this.createTipUiElementForNonUiConfigLabel("REVISED_BY");
        this.revisionLabelElement = this.createTipUiElementForNonUiConfigLabel("REVISION");
    }

    createTipUiElementForNonUiConfigLabel(displayLabelID) {
        let element =  {
            displayLabelID
        };
        if (this.isFromIpUiConfig && this.iptypeparamsdomain) {
            // to do(arman)
           // element.localizationService = this.iptypeparamsdomain.localizationService;
           // element.labelEditEnabled = this.userData.isWebAdmin;
        }
        return element;
    }

    // drilldownStartedBy () {
    //     this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    // }
    drilldownStartedBy(){
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].STARTED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.inspectDetails.ipRec.startedBy,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    drilldownWorkSupervisor () {
        //this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(this.vari[0].WORK_SUPERVISOR, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: this.domain.inspectDetails.ipRec.workSupervisor,
                    businessUnit: this.userData.businessUnit
                });
            })
    }

    enableDisableShowHideFields ( self ) {
        $log.info( "enableDisableShowHideFields", self.myType );

        // set default readonly and change...
        Object.keys( self.lookUpUIElementById ).forEach( function ( key ) {
            let item = self.lookUpUIElementById[key];
            item.isReadOnly = false;
            item.ngChangeEventName = "valChanged";
        } );
        // special readonly
        self.lookUpUIElementById.ipsn.isReadOnly = true;
        self.lookUpUIElementById.typeCode.isReadOnly = true;
        self.lookUpUIElementById.inspStatus.isReadOnly = true;
        self.lookUpUIElementById.projectDesc.isReadOnly = true;

        // do conditional
        let elem;
        self.setConditionalAttributes( self, self.domain.inspectDetails.ipRec, self.lookUpUIElementById );

        if ( self.myType ) {
            self.setElementState("workSupervisor", self.myType.lockWorkSupervisorFld, self.myType.workSupervisorValidate, "F");
            // partPlanner
            elem = self.lookUpUIElementById.partPlanner;
            elem.isVisible = true;
            if ( self.myType.plannerValidate == 'D' ) {
                elem.isVisible = false;
            }
            this.addDisableElementToAdminDrawer(self.myType.plannerValidate, "partPlanner");

            // manufacturing process ref
            elem = self.lookUpUIElementById.mfgProcessRef;
            elem.isVisible = true;
            if ( self.myType.manProcessRefValidate == 'D' ) {
                elem.isVisible = false;
            }
            this.addDisableElementToAdminDrawer(self.myType.manProcessRefValidate, "mfgProcessRef");
            if (self.domain.inspectDetails.ipRec) {
                if ( self.domain.inspectDetails.ipRec.workOrder && self.myType.defaultManProcRefToWo === 'T' ) {
                    self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.inspectDetails.ipRec.workOrder;
                } else {
                    if (self.domain.origDetails.ipRec) {
                        self.domain.inspectDetails.ipRec.mfgProcessRef = self.domain.origDetails.ipRec.mfgProcessRef;
                    }
                }
            }

            self.setElementState("partGroup", "F", self.myType.partgroupValidate, "F");
            self.setElementState("hostOrderNumber", "T", self.myType.hostOrderNumValidate, "F");
            self.setElementState("supplierPartNumber", "F", self.myType.supplierPartNumValidate, "F");
            self.setElementState("mfgPartNumber", "F", self.myType.manPartNumValidate, "F");
            self.setElementState("fracasIdentifier", "F", self.myType.fracasIdValidate, "F");
            self.setElementState("productGroup", "F", self.myType.productGroupValidate, "F");
            self.setElementState("productSubgroup", "F", self.myType.productSubgroupValidate, "F");
            self.setElementState("salesOrderNumber", "F", self.myType.salesOrdNumValidate, "F");
            self.setElementState("salesOrderLineNumber", "F", self.myType.salesOrdLineNumValidate, "F");
            self.setElementState("commRefNum", "F", self.myType.commCodeValidate, "F");
            self.setElementState("partNumber", self.myType.editPn == 'T' ? 'F' : 'T', self.myType.pnValidate, "F");
            self.setElementState("location", "F", self.myType.locationValidate, "F");
            self.setElementState("factoryCode", "F", self.myType.factoryValidate, "F");
            self.setElementState("warehouse", "F", self.myType.warehouseValidate, "F");
            self.setElementState("workOrder", "F", self.myType.woValidate, "F");
            self.setElementState("operationCode", "F", self.myType.operationValidate, "F");
            self.setElementState("workCenter", "F", self.myType.wcValidate, "F");
            self.setElementState("programCode", "F", self.myType.programValidate, "F");
            self.setElementState("project", self.myType.editProject == 'T' ? 'F' : 'T', self.myType.projectValidate, "F");
            self.setElementState("contract", self.myType.editContract == 'T' ? 'F' : 'T', "O", "F");
            self.setElementState("dateInsp", self.myType.alwDtEntOnLot, "O", "F");
            self.setElementState("stepOrder", "F", "O", self.myType.requireStepOrder);
            self.setElementState("stepOrderSub", "F", "O", self.myType.requireStepOrderSub);
            // r nmbr validate
            // this.lookUpUIElementById["contract"].isLocked = self.myType.editContract == "T"? true: false;
            // this.lookUpUIElementById["dateInsp"].isReadOnly = self.myType.alwDtEntOnLot == "T" ? true : false;
            // this.lookUpUIElementById["dateInsp"].isLocked = self.myType.alwDtEntOnLot == "T" ? true : false;
            // r nmbr validate

            // sn validate

            // disable if sfe
            if ( this.domain.locus === 'SFE' ) {
                self.lookUpUIElementById.ipsn.isReadOnly = true;
                self.lookUpUIElementById.partDesc.isReadOnly = true;
                self.lookUpUIElementById.partRevision.isReadOnly = true;
                self.lookUpUIElementById.operationCode.isReadOnly = true;
                self.lookUpUIElementById.currentOperDesc.isReadOnly = true;
                self.lookUpUIElementById.customerNumber.isReadOnly = true;
                self.lookUpUIElementById.lotQty.isReadOnly = true;
                self.lookUpUIElementById.startedBy.isReadOnly = true;
                self.lookUpUIElementById.dueDate.isReadOnly = true;
                self.lookUpUIElementById.orderDate.isReadOnly = true;
                self.lookUpUIElementById.iptype.isReadOnly = true;
                self.lookUpUIElementById.inspStatus.isReadOnly = true;
                self.lookUpUIElementById.stepOrder.isReadOnly = true;
                self.lookUpUIElementById.stepOrderSub.isReadOnly = true;
            }

            //
            if ( self.domain.IPAccess !== 'E' || !self.domain.inspectDetails.ipRec || self.domain.inspectDetails.ipRec.inspStatus === 'W' || (self.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T')
                    || self.domain.ncHoldStatusWorkflow || self.isFromIpUiConfig) {
                self.setScreenViewOnly();
            }
        }
    }

    addDisableElementToAdminDrawer(validateValue, element) {
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    initUISortingOptions () {
        let self = this;
        $log.info( "initUISortingOptions" );
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateIpType(self);
            }
        };
        this.sortableOptionsCriticalView = {
            //to do(arman)
           "connectWith": '#ipInspectIdentParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateIpType(self);
            },
            "update":  (  e) => {
               // to do(arman)
                //if ( !ui.item.sortable.received &&
                //     ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
                //     ui.item.sortable.model.isRequired ) {
                //     ui.item.sortable.cancel();
                // }
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateIpType(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin || !this.canEditIpUiConfig || !this.isFromIpUiConfig || this.historyRecord ) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
        }
    }

    // saveConfiguration () {
    //     let tCode = this.domain.ipType.typeCode;
    //     let typeRev = this.domain.ipType.typeRev;
    //     let criticalView = this.getViewWithoutDataSources( this.criticalView );
    //     let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

    //     let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
    //     let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

    //     let params = {
    //         "loginId":      this.userData.loginId,
    //         "screenName":   this.name,
    //         "typeCode":     tCode,
    // 		"typeRev": 		   typeRev,
    //         "businessUnit": this.userData.businessUnit,
    //         "layoutObject": uiLayoutString
    //     };
    //     $log.info( "UI Layout save obj:", params );
    //     super.saveUILayout( params ).then( result =>{
    //         if ( result.message ) {
    //             this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         }
    //     } );
    // }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        //First save IP Type then use new revision of IP type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveIpType().then(success => {
        //     if (success) {
        this.updateRecordsToElementsRelation();
        let ipType = this.iptypeparamsdomain.selectedListRow.typeCode;
        let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView,  "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ipType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            this.updateCreateUi(adminDrawerView, criticalView);
        });
        //     }
        // });
    }

    updateCreateUi(identAdminDrawerView, identCriticalView) {
        // need to update create UI so hidden elements no longer appear
        let ipType = this.iptypeparamsdomain.selectedListRow.typeCode;
        let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'ipInspectCreateUi',
                "typeCode":     ipType,
                "typeRev": 		   typeRev,
                "businessUnit": this.userData.businessUnit
            };
            let self = this;
            super.loadUILayout( params ).then( result =>{
                let criticalView = [];
                let adminDrawerView = [];
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj = JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ self.criticalView, self.adminDrawerView ]);
                        if (uiLayoutObj.criticalView && uiLayoutObj.criticalView.length > 0) {
                            criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allDefaultElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView && uiLayoutObj.adminDrawerView.length > 0) {
                            adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allDefaultElements, allDefaultElements);
                        }
                        this.updateCreateElements(identAdminDrawerView, identCriticalView, criticalView, adminDrawerView);
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                    //need to create ui layout for create
                    adminDrawerView = this.ipIdentService.defaultUiFieldsAdmin(this.iptypeparamsdomain);
                    criticalView = this.ipIdentService.defaultUiFieldsCrit(this.isInitiating, this.domain, this.isSerialized);
                    this.updateCreateElements(identAdminDrawerView, identCriticalView, criticalView, adminDrawerView);
                }
            } );
        });
    }

    updateCreateElements(identAdminDrawerView, identCriticalView, criticalView, adminDrawerView) {
        //find elements that need to be hidden
        for (var i = 0; i < identAdminDrawerView.length; i++) {
            for (var c = 0; c < criticalView.length; c++) {
                if (criticalView[c].id == identAdminDrawerView[i].id) {
                    criticalView.splice(c, 1);
                    break;
                }
            }
            for (var e = 0; e < adminDrawerView.length; e++) {
                if (adminDrawerView[e].id == identAdminDrawerView[i].id) {
                    adminDrawerView.splice(e, 1);
                    break;
                }
            }
        }

        for (var a = 0; a < identCriticalView.length; a++) {
            let found = false;
            if (found == false) {
                for (var b = 0; b < criticalView.length; b++) {
                    if (criticalView[b].id == identCriticalView[a].id) {
                        found = true;
                        break;
                    }
                }
            }
            if (found == false) {
                for (var d = 0; d < adminDrawerView.length; d++) {
                    if (adminDrawerView[d].id == identCriticalView[a].id) {
                        found = true;
                        break;
                    }
                }
            }
            if (found == false) {
                adminDrawerView.push(identCriticalView[a]);
            }
        }

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.
        let ipType = this.iptypeparamsdomain.selectedListRow.typeCode;
        let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'ipInspectCreateUi',
            "typeCode":     ipType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
    }

    auditTrail () {
        this.warningMessage = "Coming Soon!";
        //angular.element( '#warningMess' ).modal( 'show' );
        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showAuditTrail() {
        this.auditTrailComponent.loadComponent()
            .then(element => {
                element.showAuditTrail("IP", this.domain.inspectDetails.ipRec.ipsn, this.domain.inspectDetails.ipRec.businessUnit)
            });
    }

    findPlanner () {
        this.findFormLoaded.loginIdFindForm = true;
        // this.timeout(() => {
             this.idSwitch = 'planner';
        //     openLoginIdFindForm( this );
        //     angular.element( '#loginIdQuery' ).modal( 'show' );
        // }, 0);
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    findStartBy () {
        this.findFormLoaded.loginIdFindForm = true;
        // this.timeout(() => {
             this.idSwitch = 'started';
        //     openLoginIdFindForm( this );
        //     angular.element( '#loginIdQuery' ).modal( 'show' );
        // }, 0);
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    findSuper () {
        this.findFormLoaded.loginIdFindForm = true;
        // this.timeout(() => {
             this.idSwitch = 'super';
        //     openLoginIdFindForm( this );
        //     angular.element( '#loginIdQuery' ).modal( 'show' );
        // }, 0);
        this.loginIdFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    loginIdFindFormGridClickOK ( rowData ) {
        //angular.element( '#loginIdQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            switch (this.idSwitch) {
                case 'planner':
                    this.domain.inspectDetails.ipRec.partPlanner = rowData[0].loginId;
                    break;
                case 'super':
                    this.domain.inspectDetails.ipRec.workSupervisor = rowData[0].loginId;
                    break;
                case 'started':
                    this.domain.inspectDetails.ipRec.startedBy = rowData[0].loginId;
                    break;
                default:
            }
            this.valChanged();
        }
    }

    openPartFind () {
        this.findFormLoaded.partNumberFindForm = true;
        // this.timeout(() => {
        //     openPartNumberFindForm( this, true );
        // }, 0);
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    partNumberFindFormGridClickOK ( rowData ) {
       // angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
            this.loadPartNumberDetails(null);
            this.valChanged();
        }
    }

    openPartCriticalityFindForm() {
        this.findFormLoaded.partCriticalityFindForm = true;
        // this.timeout(() => {
        //     openPartCriticalityFindForm(this);
        // }, 0);
        this.partCriticalityCodeFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData.partCriticalityCode) {
            this.domain.inspectDetails.ipRec.partCriticalityCode = rowData.partCriticalityCode;
            // this.domain.inspectDetails.ipRec.partCriticalityDesc = rowData.description;
            this.valChanged();
        }
    }

    openProgramFind () {
        let params:any = {};
        params.moduleType = 'IP';
        if ( this.domain.inspectDetails.ipRec.contract ) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if ( this.domain.inspectDetails.ipRec.project ) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        this.findFormLoaded.programFindForm = true;

            //openProgramFindForm( this, params );
            //angular.element( '#programQuery' ).modal( 'show' );
        this.programCodeFindForm.loadComponent()
            .then(element => {
                element.showFindForm(params,false);
            });

    }

    programFindFormGridClickOK ( rowData ) {
        //angular.element( '#programQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
            this.valChanged();
        }
        // angular.element("#ipCreateModal").modal("hide");
        // angular.element("#ipCreateModal").modal("show");
    }

    openCommodityFind () {
        this.findFormLoaded.commodityFindForm = true;
       // // this.timeout(() => {
       //      openCommodityFindForm( this );
       //      angular.element( '#commodityQuery' ).modal( 'show' );
       //  }, 0);
        this.commodityCodeFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    commodityFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.commRefNum = rowData[0].commRefNum;
            this.valChanged();
        }
    }

    openPartGroupFind () {
        this.findFormLoaded.partGroupFindForm = true;
        // this.timeout(() => {
        //     openPartGroupFindForm( this );
        //     angular.element( '#partGroupQuery' ).modal( 'show' );
        // }, 0);

        this.partGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    partGroupFindFormGridClickOK ( rowData ) {
        //angular.element( '#partGroupQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.partGroup = rowData[0].partGroup;
            this.valChanged();
        }
    }

    openProdGroupFind () {
        this.findFormLoaded.productGroupFindForm = true;
        // this.timeout(() => {
        //     openProductGroupFindForm( this );
        //     angular.element( '#productGroupQuery' ).modal( 'show' );
        // }, 0);
        this.productGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    productGroupFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.productGroup = rowData[0].productGroup;
            this.valChanged();
        }
    }

    openProdSubGroupFind () {
        this.findFormLoaded.productSubGroupFindForm = true;
        // this.timeout(() => {
        //     openProductSubGroupFindForm( this );
        //     angular.element( '#productSubGroupQuery' ).modal( 'show' );
        // }, 0);
        this.productSubGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    productSubGroupFindFormGridClickOK ( rowData ) {
        //angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.productSubgroup = rowData[0].productSubgroup;
            this.valChanged();
        }
    }

    openWorkOrderFind () {
        //     openWorkOrderFindForm( this );
        //     angular.element( '#WorkOrderFind' ).modal( 'show' );
        // }
        this.workOrderFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    selectWorkOrderFind ( rowData ) {
        if (rowData) {
            this.domain.inspectDetails.ipRec.workOrder = rowData[0].workOrder;
            this.valChanged();
        }
    }

    openContractFind () {
        this.findFormLoaded.contractFindForm = true;
        // this.timeout(() => {
        //     openContractFindForm( this, 'IP' );
        //     angular.element( '#contractQuery' ).modal( 'show' );
        // }, 0);
        this.contractFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    contractFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
            this.valChanged();
        }
    }

    openProjectFind () {
        this.findFormLoaded.projectFindForm = true;

            let params: any = {};
            params.programCode = this.domain.inspectDetails.ipRec.programCode;
            // openProjectFindForm( this, params );
            // angular.element( '#projectQuery' ).modal( 'show' );
        this.projectFindForm.loadComponent()
            .then(element => {
                element.showFindForm(params,false);
            });

    }

    projectFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.project = rowData[0].project;
            this.domain.inspectDetails.ipRec.projectDesc = rowData[0].projectDesc;
            this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
            this.domain.inspectDetails.ipRec.priority = rowData[0].priorityRating;
            this.valChanged();
        }
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.domain.inspectDetails.ipRec.project)) {
            let params = {
                "project":      this.domain.inspectDetails.ipRec.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.inspectDetails.ipRec.contract = projectList[0].contract;
                        }
                        this.domain.inspectDetails.ipRec.priority = projectList[0].priorityRating;
                        this.domain.inspectDetails.ipRec.projectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.inspectDetails.ipRec.priority = '';
                        this.domain.inspectDetails.ipRec.projectDesc = '';
                        this.domain.inspectDetails.ipRec.contract = '';
                    }
                }
            });
        }
    }

    openWorkCenterFind () {
        this.findFormLoaded.workCenterFindForm = true;
        // this.timeout(() => {
        //     openWorkCenterFindForm( this );
        //     angular.element( '#workCenterQuery' ).modal( 'show' );
        // }, 0);

        this.workCenterFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    workCenterFindFormGridClickOK ( rowData ) {
        if (rowData) {
            this.domain.inspectDetails.ipRec.workCenter = rowData.workCenter;
            this.valChanged();
        }
    }

    openCustomerFind () {
        this.findFormLoaded.customerFindForm = true;
        // this.timeout(() => {
        //     openCustomerFindForm( this, "IP" );
        //     angular.element( '#customerQuery' ).modal( 'show' );
        // }, 0);
        this.customerFindForm.loadComponent()
            .then(element => {
                element.showFindForm("IP", false);
            });
    }

    customerFindFormGridClickOK ( rowData ) {
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.customerNumber = rowData[0].customer;
            this.valChanged();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePartFindForm = true;
       // this.timeout(() => {
            this.focusId = 'supplierPartNumber';
          //  angular.element('#alternatePartQuery').modal('show');
          //  openAlternatePartFindForm(this, this.domain.inspectDetails.ipRec.partNumber);
       // }, 0);
        this.alternatePartFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.domain.inspectDetails.ipRec.partNumber);
            });
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePartFindForm = true;
       // this.timeout(() => {
            this.focusId = 'mfgPartNumber';
           // angular.element('#alternatePartQuery').modal('show');
           // openAlternatePartFindForm(this, this.domain.inspectDetails.ipRec.partNumber);
        //}, 0);
        this.alternatePartFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false, this.domain.inspectDetails.ipRec.partNumber);
            });
    }

    alternatePartGridClickOK(selectedRow) {
        if (selectedRow) {
            if (this.focusId == 'supplierPartNumber' && selectedRow.supplierPartNumber) {
                this.domain.inspectDetails.ipRec.supplierPartNumber = selectedRow.supplierPartNumber;
                this.valChanged();
            } else if (this.focusId == 'mfgPartNumber' && selectedRow.mfgPartNumber) {
                this.domain.inspectDetails.ipRec.mfgPartNumber = selectedRow.mfgPartNumber;
                this.valChanged();
            }
        }
    }

    openFracasIdentifierFindForm() {
        this.findFormLoaded.fracasIdentifierFindForm = true;
        // this.timeout(() => {
        //     angular.element('#fracasIdentifierQuery').modal('show');
        //     openFracasIdentifierFindForm(this, false);
        // }, 0);
        this.fracasIndentifierFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    fracasIdentifierFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].fracasIdentifier) {
            this.domain.inspectDetails.ipRec.fracasIdentifier = selectedRows[0].fracasIdentifier;
            this.valChanged();
        }
    }

    openLocationCodeFindForm() {
        let findFormParams: any = {};
        findFormParams.moduleType = "IP";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.inspectDetails.ipRec.location = selectedRows[0].locateCode;
            this.valChanged();
        }
    }

    openFactoryCodeFindForm () {
        // angular.element( '#factoryQuery' ).modal( 'show' );
        // openFactoryFindForm( this );
        this.factoryFindForm.loadComponent()
            .then(element => {
                element.showFindForm("IP", false);
            });
    }

    factoryFindFormGridClickOK (selectedRows) {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].factoryCode) {
            this.domain.inspectDetails.ipRec.factoryCode = selectedRows[0].factoryCode;
            this.valChanged();
        }
    }

    openWarehouseFindForm () {
        // angular.element('#warehouseQuery').modal('show');
        // openWarehouseFindForm(this);
        this.warehouseFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    warehouseFindFormGridClickOK (rowData) {
        if (rowData && rowData.warehouse) {
            this.domain.inspectDetails.ipRec.warehouse = rowData[0].warehouse;
            this.valChanged();
        }
    }

    openZoomMemoForm ( element ) {
        // this.zoomElement = element;
        // angular.element( "#zoomMemo" ).modal( "show" );
        // openZoomMemoForm( this );
    }

    saveIpIdent () {
        $log.info( "saveIpIdent" );
        var self = this;

        let params = lodash.cloneDeep(this.domain.inspectDetails);

        params.ipRec.orderDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        params.ipRec.dueDate = dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        params.isFromIpMaintainance = false;

        this.ipIdentService.saveIPInspectDTO( params ).subscribe( data => {
            $log.info( "saveIpIdent: ", data );
            if ( data.message ) {
                this.setLookupObj( self.lookUpUIElementById );
                this.setIpDto( self.domain.inspectDetails );
                self.handleValidationErrors( data.message );
            } else {
                if ( data ) {
                    self.domain.inspectDetails = data;
                    self.domain.inspectDetails.ipRec.orderDate = frmtDateToDate(self.domain.inspectDetails.ipRec.orderDate);
                    self.domain.inspectDetails.ipRec.dueDate = frmtDateToDate(self.domain.inspectDetails.ipRec.dueDate);
                    self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                    self.domain.origDetails =lodash.cloneDeep( self.domain.inspectDetails );
                    self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                    this.saveCustomElementsData(null).then(() => {
                        self.domain.setFlagChange( false );
                        this.unlockIP( false );
                        this.ipDataWasSaved();
                    });
                }
                //TODO
                // self.loadUiLayout( self );
            }
        } );
    }

    cancelIpIdent () {
        $log.info( "cancelIpIdent" );
        this.unlockIP( false );
        this.domain.inspectDetails = lodash.cloneDeep( this.domain.origDetails );
        this.domain.setFlagChange( false );
        this.loadUiLayout();
    }

    valChanged () {
        this.domain.setFlagChange( true );
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    inpspectionIdentProcessCodeModal () {
       // angular.element( '#inspectionIdentProcessCodeModal' ).modal( 'show' );
        ($(this.processCodeElement.nativeElement) as any).modal('show');
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig();
        if (this.domain.inspectDetails && this.domain.inspectDetails.processCodeRel) {
            this.inspectionIdentProcessCodeGridData = this.domain.inspectDetails.processCodeRel;
        } else {
            this.inspectionIdentProcessCodeGridData = [];
        }
    }

    getInspectionIdentProcessCodeConfig () {
        //let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig<IpRecordToProcDTO>(this.inspectionIdentProcessCodeGridContainer);
        gridConfig.columns = this.getInspectionIdentProcessCodeColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        return gridConfig;
    }

    getInspectionIdentProcessCodeColumns ( lang: Map<string, string>){
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang["PROCESS_CODE"],
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang["DESCRIPTION"],
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang["SPECIFICATION"],
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang["CUSTOMER_APPROVAL_VARIFICATION"],
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang["SPECIAL_PROCESS_SUPPLIER_CODE"],
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang["REVISED_BY"],
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }

    inpspectionIdentSerialModal () {
        //angular.element( '#inspectionIdentSerialModal' ).modal( 'show' );
        ($(this.inspSerialElement.nativeElement) as any).modal('show');
        this.inspectionIdentSerialGridConfig = this.getInspectionIdentSerialConfig();
        if (this.domain.inspectDetails && this.domain.inspectDetails.serialList) {
            this.inspectionIdentSerialGridData = this.domain.inspectDetails.serialList;
        } else {
            this.inspectionIdentSerialGridData = [];
        }
    }

    canAddOrRemoveTraceability() {
        //nontraceable button should always be avaliable
        return (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && (this.domain.inspectDetails.ipRec.inspStatus != "W") && ((this.domain.inspectDetails.ipRec.isSerialized == 'T') ? (this.domain.inspectDetails.serialList && this.domain.inspectDetails.serialList.length) : true));
    }

    canAddOrRemoveSerial() {
        let res = this.domain.inspectDetails && this.domain.inspectDetails.ipRec && (this.domain.inspectDetails.ipRec.inspStatus != "W");
        return (res);
    }

    getInspectionIdentSerialConfig () {
        //let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig<SerialDTO>(this.inspectionIdentSerialGridContainer);
        gridConfig.columns = this.getInspectionIdentSerialColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        return gridConfig;
    }

    getInspectionIdentSerialColumns ( lang: Map<string, string>){
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": "center",
                "dataField": "serialNum",
                "caption":   lang["SERIAL_NUMBER"],
            },
            {
                "alignment": "center",
                "dataField": "partNumber",
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": "center",
                "dataField": "mrpStatus",
                "caption":   lang["MRP_STATUS"],
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption":   lang["BUSINESS_UNIT"],
            },
        ];
        return columns;
    }

    /**Called when user click on Add Data segment from IP Type setup */
    addDataSegment() {
        this.findFormLoaded.dataSegmentFindForm = true;

            let findFormParams: any = {
                "appliesTo": "IP"
            };
            //openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        this.dataSegmentFindForm.loadComponent().then( (element) => {
            element.showFindForm(findFormParams);
        });

    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    let newElementToAdd = lodash.cloneDeep( selectedElements[i] );
                    // newElementToAdd.isRequired = 'T';
                    this.prepareElementToDisplay( newElementToAdd, true );
                    this.adminDrawerView.push( newElementToAdd );
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.iptypeparamsdomain.saveDataDisable = false;
                    this.iptypeparamsdomain.dataChanged = true;
                    this.iptypeparamsdomain.deleteDisable = true;
                }
            }
        }
    }

    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView, isFieldReadOnly = false ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        isFieldReadOnly = isFieldReadOnly || this.isFromIpUiConfig;
        elementToView.isReadOnly = isFieldReadOnly;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        if (this.name == "ipInspectIdent") {
            elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
            //copy original value forcanFlowOver
            elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);
        }

        if (this.isFromAmUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                //to do(arman)
                //this.updateAmType(this);
            };
        }

        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }

        if (this.name == "ipInspectIdent") {
            elementToView.isFlowOverIconVisible = true;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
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
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.dataSourceName = 'customElementData';
        elementToView.ngChangeEventName = "dataModified";
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if ( elementToView.defaultSelectedOption ) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        }
        if ( elementToView.maxLimitTc ) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings(isFieldReadOnly);
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    getAttachmentSettings(isFieldReadOnly) {
        let attachmentSetting = {
            "isViewOnly":          isFieldReadOnly,
            "moduleType":          "IP",
            "canInsertAttachment": true,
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

    /**Load custom element in screen */
    loadCustomElements ( ) {
        let params = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : "",
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   this.name
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                let message = data.data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.customDataDivArray = [];
                    if (data.data.elements && data.data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.data.elements.length; i++) {
                            data.data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.data.elements[i]);
                            this.adminDrawerView.push(data.data.elements[i]);
                            this.customDataDivArray.push(data.data.elements[i].id);
                        }
                    }
                }
            });
        }
    }

    dataModified() {
        this.domain.setFlagChange(true);
    }

    ngAfterViewInit(): void {
    }
}

