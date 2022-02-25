// LINT_TAG B7C581DABC13FEFC3C35BE7DD11F1ED33A21370AFD5565F0D222109F220C148C
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';

class IpInspectCreateUiController extends IpInspectController {
    constructor ( ipInspectCreateUiService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, iptypeparamsdomain, messageDialogBoxService, notificationService) {
        super( 'ipInspectCreateUi', dataService, ipinspectdomain, ipInspectCreateUiService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );
        this.name = "ipInspectCreateUi";
        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectCreateUiService;

        this.iptypeparamsdomain = iptypeparamsdomain;
        this.historyRecord = (this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory) ? true : false;
        this.domain.setIsStateFromIpUIConfig( true );
        this.isFromIpUiConfig = true;
        this.setLanguageFromUiConfiguration();
        this.canEditIpUiConfig = this.userData.menuAccessMap.IPfrmIpType478.accessType === "E";

        this.loadUILayout(this);

        let self = this;
        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'RECORD_CHANGED_CHILD', function () {
            self.loadUILayout(self);
        } );

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "iptypeparamsdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initUISortingOptions () {
        let self = this;
        $log.info( "initUISortingOptions" );
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ipInspectCreateParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateIpType(self);
            },
            "update": function ( e, ui ) {
                if ( !ui.item.sortable.received &&
                    ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
                    ui.item.sortable.model.isRequired ) {
                    ui.item.sortable.cancel();
                }
                if (this.receiving) {
                    self.updateIpType(self);
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#ipInspectCreateParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateIpType(self);
            },
            "update": function ( e, ui ) {
                if ( !ui.item.sortable.received &&
                    ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
                    ui.item.sortable.model.isRequired ) {
                    ui.item.sortable.cancel();
                }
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
        if ( !this.userData.isWebAdmin || !this.canEditIpUiConfig || !this.isFromIpUiConfig || this.historyRecord) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
        }
    }

    loadUILayout ( self ) {
        this.defaultUiFields();
        self.myType =  self.iptypeparamsdomain.selectedListRow ? self.iptypeparamsdomain.selectedListRow : null;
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
                    if ( result && angular.isString( result.layoutObject ) ) {
                        let uiLayoutObj = angular.fromJson( result.layoutObject );
                        if ( uiLayoutObj ) {
                            $log.info( "Loading custom layout from server" );
                            let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                            let allDefaultElements = super.createAndLoadLookUpMap([ self.criticalView, self.adminDrawerView ]);
                            if (uiLayoutObj.criticalView) {
                                self.criticalView = self.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allDefaultElements, allDefaultElements);
                            }
                            if (uiLayoutObj.adminDrawerView) {
                                self.adminDrawerView = self.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allDefaultElements, allDefaultElements);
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
                    self.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                    if (self.isFromIpUiConfig) {
                        self.setScreenViewOnly();
                    }
                    //self.enableDisableShowHideFields( self );
                    self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                    // if (this.isFromIpUiConfig && this.userData.isWebAdmin) {
                    //     this.uiConfigSetup(); //Only for IpType maintenance
                    // }

                    setTimeout(() => {
                        this.scope.$apply();
                    });
                } );
            });
        }
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    assignViewDataSources ( criticalView, adminDrawerView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( adminDrawerView );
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
                "ngChangeEventName": "typeCodeShift",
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
                "min":            1,
                "max":            9999999999,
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
                "ngChangeEventName": "iptypeChange",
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
                "maxlength":      "130",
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
                "ngClickEventName":  "openWorkOrderFind",
                "maxlength":         "50",
                "ngChangeEventName": "workOrderChanged",
                "ngBlurEventName":   "getWorkOrderData",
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
                "ngClickEventName": "openPartFind",
                "ngBlurEventName":  "partSubLoad",
                "maxlength":        "50",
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
                "maxlength":      "20",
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
                "ngBlurEventName":   "getOperationCodeData",
                "ngClickEventName":  "openOperationCodeFindForm",
                "ngChangeEventName": "operationCodeChanged",
                "maxlength":         "15",
                "helpodc_key":       "OPERATION_CODE"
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
                "ngClickEventName": "openStepSubStepFindForm",
                "maxlength":        "10",
                "helpdoc":          "STEP_ORDER_SUB_STEP_ORDER"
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
                "ngClickEventName": "openStepSubStepFindForm",
                "maxlength":        "10",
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
                "ngClickEventName": "openProjectFind",
                "maxlength":        "50",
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
                "ngClickEventName": "openContractFind",
                "maxlength":        "130",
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
                "ngClickEventName": "openWorkCenterFind",
                "maxlength":        "30",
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
                "ngClickEventName": "openLocationFind",
                "maxlength":        "60",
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
                "maxlength":      "10",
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
                "ngClickEventName": "openFactoryFind",
                "maxlength":        "10",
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
                "ngClickEventName": "openProgramFind",
                "maxlength":        "20",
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
                "ngClickEventName": "openWarehouseFind",
                "maxlength":        "8",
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
                "ngChangeEventName": "reinspectChanged",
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
                "maxlength":      "20",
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
                "maxlength":      "10",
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
        let self = scope;

        self.iptypeparamsdomain.saveDataDisable = false;
        self.iptypeparamsdomain.dataChanged = true;
        self.iptypeparamsdomain.deleteDisable = true;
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
                    angular.element( '#warningMess' ).modal( 'show' );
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
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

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
                angular.element('#warningMess').modal('show');
            }
        });
        //     }
        // });
    }
}

export default IpInspectCreateUiController;
