// LINT_TAG B7C581DABC13FEFC3C35BE7DD11F1ED33A21370AFD5565F0D222109F220C148C
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {NotificationService} from "../../../common/notification/notification.svc";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {ipInspectCreateUiService} from "./ipInspectCreateUi.service";
import {IpInspectDomain} from "../ipInspect.domain";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {uiLayoutUtils} from "../../../utils/uiLayoutUtils";
import {TipUiSortableOptions} from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {TipQaUiElement} from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {TipZoomMemoFormComponent} from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import {LazyLoadedChildHelper} from "../../../sharedTools/LazyLoadedChildHelper";
import {DataSegmentFindFormComponent} from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import {ProcessFindFormComponent} from "../../common/findFormAngular/processFindForm/processFindForm.component";
import {PartNumberFindFormComponent} from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {FactoryFindFormComponent} from "../../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {LocationFindFormComponent} from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import {WarehouseFindFormComponent} from "../../common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {PartGroupFindFormComponent} from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {CommodityFindFormComponent} from "../../common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {ProjectFindFormComponent} from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import {WorkOrderFindFormComponent} from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {OperationFindFormComponent} from "../../common/findFormAngular/operationFindForm/operationFindForm.component";
import {WorkCenterFindFormComponent} from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import {ProgramFindFormComponent} from "../../common/findFormAngular/programFindForm/programFindForm.component";
import {ContractFindFormComponent} from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import {NcWorkFlowHoldStatusPromptComponent} from "../../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component";
import {StepOrderFindFormComponent} from "../../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import {ItemMasterControlFindFormComponent} from "../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component";
import {TipSfeClockComponent} from "../../common/tipSfeClockAngular/tipSfeClock.component";
import {TipAdminUiDrawerComponent} from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
@Component({
    selector: 'ip-inspect-create-ui',
    templateUrl: './ipInspectCreateUi.html'
})
export class IpInspectCreateUi extends IpInspectCommonController implements OnInit, OnDestroy {
    ipIdentService: ipInspectCreateUiService;
    iptypeparamsdomain: IpTypeParamsDomain;
    domain: IpInspectDomain;
    historyRecord:boolean;
    canEditIpUiConfig: boolean;
    isFromIpUiConfig: boolean;
    customElementData:any;
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    criticalView: TipQaUiElement[] = [];
    receiving: boolean;
    zoomElement:any;
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element)
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('ipInspectCreateUiId', false);
        }
    }
    constructor ( ipInspectCreateUiService: ipInspectCreateUiService,  ipinspectdomain:IpInspectDomain,
                  iptypeparamsdomain: IpTypeParamsDomain, notificationService:NotificationService, public tipSharedService:TipSharedService,  public ipInspectService: IpInspectService, ) {
        super( 'ipInspectCreateUi', ipinspectdomain, ipInspectService, iptypeparamsdomain, tipSharedService, notificationService);
        this.name = "ipInspectCreateUi";
        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectCreateUiService;

        this.iptypeparamsdomain = iptypeparamsdomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.historyRecord = (this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory) ? true : false;
        this.domain.setIsStateFromIpUIConfig( true );
        this.isFromIpUiConfig = true;
        this.setLanguageFromUiConfiguration();
        this.canEditIpUiConfig = this.userData.menuAccessMap.IPfrmIpType478.accessType === "E";

        this.loadUiLayout();

        this.loadUiLayout();
        this.subscribeToEventQueueService(this.domain, "SAVE_CONFIGURATION", (event) => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_CHILD", (event) => {
            this.loadUiLayout();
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

    initUISortingOptions () {
        $log.info( "initUISortingOptions" );
        this.sortableOptionsAdminDrawer = {
            // "connectWith": '#ipInspectCreateParentId .tipitem',
            // 'ui-floating': true,
            // "helper":      'clone',
            // "receive":     () => {
            //     this.receiving = true;
            // },
            "stop": () => {
                this.updateIpType(this);
            },
            "update": function ( ui) {
                if ( !ui.received &&
                    ui.source[0] !== ui.droptarget[0] &&
                    ui.model.isRequired ) {
                    ui.cancel();
                }
                if (this.receiving) {
                    this.updateIpType(this);
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsCriticalView = {
            // "connectWith": '#ipInspectCreateParentId .tipitem',
            // 'ui-floating': true,
            // "helper":      'clone',
            // "receive":     () => {
            //     this.receiving = true;
            // },
            "stop": () => {
                this.updateIpType(this);
            },
            "update": function ( ui ) {
                if ( !ui.received &&
                    ui.source[0] !== ui.droptarget[0] &&
                    ui.model.isRequired ) {
                    ui.cancel();
                }
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateIpType(this);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin || !this.canEditIpUiConfig || !this.isFromIpUiConfig || this.historyRecord) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
        }
    }

    loadUiLayout () {
        this.defaultUiFields();
        this.myType =  this.iptypeparamsdomain.selectedListRow ? this.iptypeparamsdomain.selectedListRow : null;
        if (this.myType ) {
            let tcode = this.myType.typeCode;
            let typeRev = this.myType.typeRev;

            let loadCustomElementPromise = this.loadCustomElements();
            Promise.all([ loadCustomElementPromise ]).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     tcode,
                    "typeRev": 		   typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                //var this = this;

                super.loadUILayout( params ).then( result =>{
                    if ( result && lodash.isString( result.layoutObject ) ) {
                        let uiLayoutObj = JSON.parse( result.layoutObject );
                        if ( uiLayoutObj ) {
                            $log.info( "Loading custom layout from server" );
                            let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                            let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView, this.adminDrawerView ]);
                            if (uiLayoutObj.criticalView) {
                                this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allDefaultElements, allDefaultElements);
                            }
                            if (uiLayoutObj.adminDrawerView) {
                                this.adminDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allDefaultElements, allDefaultElements);
                            }
                        }
                        // else {
                        //     this.defaultUiFields();
                        // }
                    } else {
                        // this.defaultUiFields();
                        $log.info( "using default UI Layout for screen:" + params.screenName );
                        if ( result && result.message ) {
                            $log.warn( "Error from server on uiLoad: ", result.message );
                        }
                    }

                    this.initUISortingOptions();
                    let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
                    this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                    if (this.isFromIpUiConfig) {
                        this.setScreenViewOnly();
                    }
                    this.assignViewDataSources( this.criticalView, this.adminDrawerView );



                } );
            });
        }
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

    assignViewDataSources ( criticalView, adminDrawerView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( criticalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( adminDrawerView );
    }

    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    defaultUiFields () {
        this.criticalView = [
            {
                "id":                "typeCode",
                "elementType":       this.isInitiating ? "input" : "dropdownOper",
                "displayLabelID":    "IP_TYPE",
                "isVisible":         true,
                "isReadOnly":        this.isInitiating ? true : false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "typeCode",
                "dropdownselection": "ipTypes",
                "ngChangeEvent": this.typeCodeShift.bind(this),
                "helpdoc_key":       "IP_TYPE_USED_FOR_IP_INSP"
            },
            {
                "id":             "lotQty",
                "elementType":    "number",
                "displayLabelID": "INSPQTY",
                "isVisible":      true,
                "isReadOnly":     this.domain.locus == "SFE" ? this.isSerialized() : false,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "lotQty",
                "min":            "1",
                "max":            "9999999999",
                "helpdoc_key":    "INSPECTION_QUANTITY"
            },
            {
                "id":                "iptype",
                "elementType":       "dropdown",
                "displayLabelID":    "INSPECTION_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        true,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "iptype",
                "dropdownselection": "enumTypes",
                "ngChangeEvent": this.iptypeChange.bind(this),
                "helpdoc_key":       "INSPECTION_TYPE"
            },
            {
                "id":             "hostOrderNumber",
                "elementType":    "input",
                "displayLabelID": "HOST_ORDER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "hostOrderNumber",
                "maxlength":      130,
                "helpdoc_key":    "HOST_ORDER_NUMBER"
            },
            {
                "id":                "workOrder",
                "elementType":       "searchableinput",
                "displayLabelID":    "WORK_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "workOrder",
                "ngClickEvent":  this.openWorkOrderFind.bind(this),
                "maxlength":         50,
                "ngChangeEvent": this.workOrderChanged.bind(this),
                "ngBlurEvent":   this.getWorkOrderData.bind(this),
                "helpdoc_key":       "WORK_ORDER"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "partNumber",
                "ngClickEvent": this.openPartFind.bind(this),
                "ngBlurEvent":  this.partSubLoad.bind(this),
                "maxlength":        50,
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":             "partDesc",
                "elementType":    "input",
                "displayLabelID": "PART_DESCRIPTION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partDesc",
                "helpdoc_key":    "PART_DESCRIPTION"
            },
            {
                "id":             "partRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "partRevision",
                "maxlength":      20,
                "helpdoc_key":    "PART_REVISION"
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "operationCode",
                "ngBlurEvent":   this.getOperationCodeData.bind(this),
                "ngClickEvent":  this.openOperationCodeFindForm.bind(this),
                "ngChangeEvent": this.operationCodeChanged.bind(this),
                "maxlength":         15,
                "helpdoc_key":       "OPERATION_CODE"
            },
            {
                "id":               "stepOrder",
                "elementType":      "searchablenumber",
                "displayLabelID":   "STEP_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "stepOrder",
                "ngClickEvent":   this.openStepSubStepFindForm.bind(this),
                "maxlength":        10,
                "helpdoc_key":          "STEP_ORDER_SUB_STEP_ORDER"
            },
            {
                "id":               "stepOrderSub",
                "elementType":      "searchablenumber",
                "displayLabelID":   "SUB_STEP_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "stepOrderSub",
                "ngClickEvent": this.openStepSubStepFindForm.bind(this),
                "maxlength":        10,
                "helpdoc_key":      "STEP_ORDER_SUB_STEP_ORDER"
            },
            {
                "id":               "project",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROJECT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "project",
                "ngClickEvent": this.openProjectFind.bind(this),
                "maxlength":        50,
                "helpdoc_key":      "PROJECT"
            },
            {
                "id":               "contract",
                "elementType":      "searchableinput",
                "displayLabelID":   "CONTRACT",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "contract",
                "ngClickEvent": this.openContractFind.bind(this),
                "maxlength":        130,
                "helpdoc_key":      "CONTRACT"
            },
            {
                "id":               "workCenter",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_CENTER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "workCenter",
                "ngClickEvent": this.openWorkCenterFind.bind(this),
                "maxlength":        30,
                "helpdoc_key":      "WORK_CENTER"
            },
            {
                "id":               "location",
                "elementType":      "searchableinput",
                "displayLabelID":   "LOCATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "location",
                "ngClickEvent": this.openLocationFind.bind(this),
                "maxlength":        60,
                "helpdoc_key":      "LOCATION_CODE"
            },
            {
                "id":             "drawingRev",
                "elementType":    "input",
                "displayLabelID": "DRAWING_REVISION",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "drawingRev",
                "maxlength":      10,
                "helpdoc_key":    "DRAWING_REVISION"
            },
            {
                "id":               "factoryCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "FACTORY_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "factoryCode",
                "ngClickEvent": this.openFactoryFind.bind(this),
                "maxlength":        10,
                "helpdoc_key":      "FACTORY_CODE"
            },
            {
                "id":               "programCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "PROGRAM_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "programCode",
                "ngClickEvent": this.openProgramFind.bind(this),
                "maxlength":        20,
                "helpdoc_key":      "PROGRAM_CODE"
            },
            {
                "id":               "warehouse",
                "elementType":      "searchableinput",
                "displayLabelID":   "WAREHOUSE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "newRec",
                "bindValue":        "warehouse",
                "ngClickEvent": this.openWarehouseFind.bind(this),
                "maxlength":        8,
                "helpdoc_key":      "WAREHOUSE"
            },
            {
                "id":                "reinspect",
                "elementType":       "checkbox",
                "displayLabelID":    "REINSPECTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "newRec",
                "bindValue":         "reinspect",
                "ngChangeEvent": this.reinspectChanged.bind(this),
                "helpdoc_key":       "REINSPECTION_CB"
            },
            {
                "id":             "salesOrderNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_NUM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderNumber",
                "maxlength":      20,
                "helpdoc_key":    "SALES_ORDER_NUMBER"
            },
            {
                "id":             "salesOrderLineNumber",
                "elementType":    "input",
                "displayLabelID": "SALES_ORDER_LINE",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "newRec",
                "bindValue":      "salesOrderLineNumber",
                "maxlength":      10,
                "helpdoc_key":    "SALES_ORDER_LINE_ITEM"
            },
        ];

        this.adminDrawerView = [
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openPartCriticalityFindForm"
            },
            {
                "id":                "commRefNum",
                "maxlength":         81,
                "elementType":       "searchableinput",
                "displayLabelID":    "COMMODITY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "commRefNum",
                "ngClickEventName":  "openCommodityFind",
                "ngChangeEventName": "valChanged",
            },
            {
                "id":                "partGroup",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_GROUP",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "domain.inspectDetails.ipRec",
                "bindValue":         "partGroup",
                "ngClickEventName":  "openPartGroupFind",
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
                "maxlength":         16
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
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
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
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openFracasIdentifierFindForm"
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
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged"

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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName":       "valChanged",
                "isLockIconVisible":       !(this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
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
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy"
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
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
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
                "ngChangeEventName": "valChanged"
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openMfgPartFindForm"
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openSupPartFindForm"
            },
        ];

        if (this.isFromIpUiConfig && this.iptypeparamsdomain) {
            [ ...this.criticalView,
                ...this.adminDrawerView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "iptypeparamsdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    updateIpType(scope) {
        this.iptypeparamsdomain.saveDataDisable = false;
        this.iptypeparamsdomain.dataChanged = true;
        this.iptypeparamsdomain.deleteDisable = true;
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        let params = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails.ipRec ? this.domain.inspectDetails.ipRec.ipsn : "",
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   'ipInspectIdent'
        };
        // this.customDataCaptureView = [];
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.dataService.getAllCustomElements(params).then(data => {
                let message = data.data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.elements && data.data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.data.elements.length; i++) {
                            data.data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.data.elements[i]);
                            this.adminDrawerView.push(data.data.elements[i]);
                        }
                    }
                }
            });
        }
    }
    showMessageBox(message, option) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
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
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = ( ) => {
                this[elementToView.ngChangeEventName]( );
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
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

    saveConfiguration() {
        //First save IP Type then use new revision of IP type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveIpType().then(success => {
        //     if (success) {
        //this.updateRecordsToElementsRelation();
        let ipType = this.iptypeparamsdomain.selectedListRow.typeCode;
        let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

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
                this.showMessageBox( this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
        //     }
        // });
    }
}

