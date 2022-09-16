// LINT_TAG 4A702D3599D768CEED83F9CFBD2B96EF7175F4AD614C4C51F8A20A92DBA4419C
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openDataSegmentFindForm } from '../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openPartCriticalityFindForm } from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openFracasIdentifierFindForm } from '../../common/fracasIdentifierFindForm/fracasIdentifierFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

import GridController from '../../grid/grid.controller';

import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridDeleteRow } from '../../grid/grid.controller';

class IpInspectIdentController extends IpInspectController {
    constructor ( ipInspectIdentService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, iptypeparamsdomain, messageDialogBoxService, notificationService) {
        super( 'ipInspectIdent', dataService, ipinspectdomain, ipInspectIdentService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );
        this.name = "ipInspectIdent";
        this.domain = ipinspectdomain;
        this.ipIdentService = ipInspectIdentService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        $log.info( "ipInspectController-state: ", $state );

        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.inspectionIdentProcessCodeGridContainer = "inspectionIdentProcessCodeGridContainer";
        this.inspectionIdentProcessCodeGridData = [];

        this.iptypeparamsdomain = iptypeparamsdomain;
        this.isFromIpUiConfig = false;
        this.canEditIpUiConfig = (this.userData.menuAccessMap.IPfrmIpType478 && this.userData.menuAccessMap.IPfrmIpType478.accessType === "E");
        this.historyRecord = (this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory) ? true : false;
        this.findFormLoaded = {};
        this.domain.setIsStateFromIpUIConfig( false );
        if (this.$state.previousState.name.includes("app.iptypeparams")) {
            this.isFromIpUiConfig = true;
            this.domain.setIsStateFromIpUIConfig( true );
            this.setLanguageFromUiConfiguration();
        }
        this.activate();

        var self = this;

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

        $scope.$on( 'RECORD_CHANGED_CHILD', function () {
            self.getData();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            self.getData();
        } );

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.unlockIP( false );
            self.getData();
        } );

        $scope.$on( 'IP_RECORD_SAVE', function () {
            self.saveIpIdent();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.cancelIpIdent();
        } );

        $scope.$on( 'IP_FOCUS', function ( arg ) {
            $log.info( "IP_FOCUS", arg );
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on('CUSTOM_DATE_TIME_MODIFIED', function () {
            self.dataModified();
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("ipInspectIdentParentId", displayAdminPane);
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                    this.unlockIP( false );
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("IP" + this.domain.inspectDetails.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.unlockIP( true );
                if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0) {
                    this.notificationService.unsubscribe("IP" + this.domain.inspectDetails.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeState () {
        this.domain.setFlagChange( false );
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go( this.goingToStateWithoutSaving, {} );
            });
        }
    }

    typeCodeShift () {
        this.setConditionalAttributes( 'domain.inspectDetails.ipRec' );
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            var self = this;
            // if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.ipSelectRow.ipRecordPk == this.domain.inspectDetails.ipRec.ipRecordPk) {
            //     self.loadUILayout(self);
            // } else {

            this.getInspectionData().then(data => {
                $log.info("getData: ", data);
                if (this.domain.ncHoldStatusWorkflow != true) {
                    this.checkNcWorkFlowValidation().then(() => {
                        self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                        self.loadUILayout(self);
                    });
                } else {
                    self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                    self.loadUILayout(self);
                }
            });
            // }
        } else {
            this.domain.inspectDetails = {};
            this.domain.inspectDetails.ipRec = {};
            this.domain.inspectDetails.ipRec.enumTypes =  this.defaultIptype;
            this.loadUILayout( this );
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
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateIpType);
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    loadUILayout ( self ) {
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
                    if ( result && angular.isString( result.layoutObject ) ) {
                        let uiLayoutObj = angular.fromJson( result.layoutObject );
                        if ( uiLayoutObj ) {
                            $log.info( "Loading custom layout from server" );
                            let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView,  uiLayoutObj.adminDrawerView ]);
                            let allDefaultElements = super.createAndLoadLookUpMap([ self.criticalView,  self.adminDrawerView ]);
                            if (uiLayoutObj.criticalView) {
                                self.criticalView = self.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allSavedElements, allDefaultElements);
                            }
                            if (uiLayoutObj.adminDrawerView) {
                                self.adminDrawerView = self.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allSavedElements, allDefaultElements);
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
                    self.enableDisableShowHideFields( self );
                    self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                    if (!this.canEditIpUiConfig) {
                        self.disableValidationIcons(self.criticalView);
                        self.disableValidationIcons(self.adminDrawerView);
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
                                        angular.element('#warningMess').modal('show');
                                    } else if ( data.isLocked && this.domain.lockedByOther) {
                                        //Only two fields are editable in screen
                                        this.setScreenViewOnly();
                                        if (data.lockedBy != this.userData.loginId) {
                                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                                            angular.element('#warningMess').modal('show');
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
                    setTimeout(() => {
                        this.scope.$apply();
                    });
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
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( adminDrawerView );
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":        "openPartFind",
                "ngChangeEventName":       "valChanged",
                "ngBlurEventName":         "loadPartNumberDetails",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openPartCriticalityFindForm",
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
                "ngClickEventName":        "openCommodityFind",
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":        "openPartGroupFind",
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":  "openProdGroupFind",
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":  "openProdSubGroupFind",
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":        "openLocationCodeFindForm",
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":        "openFactoryCodeFindForm",
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":        "openWarehouseFindForm",
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":        "openWorkOrderFind",
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName":       "valChanged",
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
                "ngClickEventName":        "openWorkCenterFind",
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":        "openProgramFind",
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":  "openContractFind",
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":        "openProjectFind",
                "ngChangeEventName":       "valChanged",
                "ngBlurEventName":         "getProjectData",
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openFracasIdentifierFindForm",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngClickEventName":  "findPlanner",
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName":       "valChanged",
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
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownStartedBy",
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
                "ngClickEventName":        "findSuper",
                "ngChangeEventName":       "valChanged",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWorkSupervisor",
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
                "ngChangeEventName": "valChanged",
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openMfgPartFindForm",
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
                "ngChangeEventName": "valChanged",
                "ngClickEventName":  "openSupPartFindForm",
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
                "ngChangeEventName": "valChanged",
                "helpdoc_key":       "REINSPECTION_CB"
            },
        ];

        this.viewlooker = this.criticalView;

        if (this.isFromIpUiConfig && this.iptypeparamsdomain) {
            [ ...this.criticalView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "iptypeparamsdomain.localizationService";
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
            element.localizationService = this.iptypeparamsdomain.localizationService;
            element.labelEditEnabled = this.userData.isWebAdmin;
        }
        return element;
    }

    drilldownStartedBy () {
        this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownWorkSupervisor () {
        this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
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
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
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
            "connectWith": '#ipInspectIdentParentId .tipitem',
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
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "criticalView": criticalView,  "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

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
                angular.element('#warningMess').modal('show');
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
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ self.criticalView, self.adminDrawerView ]);
                        if (uiLayoutObj.criticalView && uiLayoutObj.criticalView.length > 0) {
                            criticalView = self.mergeUiLayout(uiLayoutObj.criticalView, self.criticalView, allDefaultElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView && uiLayoutObj.adminDrawerView.length > 0) {
                            adminDrawerView = self.mergeUiLayout(uiLayoutObj.adminDrawerView, self.adminDrawerView, allDefaultElements, allDefaultElements);
                        }
                        this.updateCreateElements(identAdminDrawerView, identCriticalView, criticalView, adminDrawerView);
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                    //need to create ui layout for create
                    adminDrawerView = this.ipIdentService.defaultUiFieldsAdmin();
                    criticalView = this.ipIdentService.defaultUiFieldsCrit();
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
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.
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
                angular.element('#warningMess').modal('show');
            }
        });
    }

    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.criticalView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    auditTrail () {
        this.warningMessage = "Coming Soon!";
        angular.element( '#warningMess' ).modal( 'show' );
    }

    findPlanner () {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.idSwitch = 'planner';
            openLoginIdFindForm( this );
            angular.element( '#loginIdQuery' ).modal( 'show' );
        }, 0);
    }

    findStartBy () {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.idSwitch = 'started';
            openLoginIdFindForm( this );
            angular.element( '#loginIdQuery' ).modal( 'show' );
        }, 0);
    }

    findSuper () {
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            this.idSwitch = 'super';
            openLoginIdFindForm( this );
            angular.element( '#loginIdQuery' ).modal( 'show' );
        }, 0);
    }

    loginIdFindFormGridClickOK ( rowData ) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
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
        this.timeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.partNumber = rowData[0].partNumber;
            this.loadPartNumberDetails();
            this.valChanged();
        }
    }

    openPartCriticalityFindForm() {
        this.findFormLoaded.partCriticalityFindForm = true;
        this.timeout(() => {
            openPartCriticalityFindForm(this);
        }, 0);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData.partCriticalityCode) {
            this.domain.inspectDetails.ipRec.partCriticalityCode = rowData.partCriticalityCode;
            // this.domain.inspectDetails.ipRec.partCriticalityDesc = rowData.description;
            this.valChanged();
        }
    }

    openProgramFind () {
        let params = {};
        params.moduleType = 'IP';
        if ( this.domain.inspectDetails.ipRec.contract ) {
            params.contract = this.domain.inspectDetails.ipRec.contract;
        }
        if ( this.domain.inspectDetails.ipRec.project ) {
            params.project = this.domain.inspectDetails.ipRec.project;
        }
        this.findFormLoaded.programFindForm = true;
        this.timeout(() => {
            openProgramFindForm( this, params );
            angular.element( '#programQuery' ).modal( 'show' );
        }, 0);
    }

    programFindFormGridClickOK ( rowData ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.programCode = rowData[0].programCode;
            this.valChanged();
        }
        // angular.element("#ipCreateModal").modal("hide");
        // angular.element("#ipCreateModal").modal("show");
    }

    openCommodityFind () {
        this.findFormLoaded.commodityFindForm = true;
        this.timeout(() => {
            openCommodityFindForm( this );
            angular.element( '#commodityQuery' ).modal( 'show' );
        }, 0);
    }

    commodityFindFormGridClickOK ( rowData ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.commRefNum = rowData[0].commRefNum;
            this.valChanged();
        }
    }

    openPartGroupFind () {
        this.findFormLoaded.partGroupFindForm = true;
        this.timeout(() => {
            openPartGroupFindForm( this );
            angular.element( '#partGroupQuery' ).modal( 'show' );
        }, 0);
    }

    partGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.partGroup = rowData[0].partGroup;
            this.valChanged();
        }
    }

    openProdGroupFind () {
        this.findFormLoaded.productGroupFindForm = true;
        this.timeout(() => {
            openProductGroupFindForm( this );
            angular.element( '#productGroupQuery' ).modal( 'show' );
        }, 0);
    }

    productGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.productGroup = rowData[0].productGroup;
            this.valChanged();
        }
    }

    openProdSubGroupFind () {
        this.findFormLoaded.productSubGroupFindForm = true;
        this.timeout(() => {
            openProductSubGroupFindForm( this );
            angular.element( '#productSubGroupQuery' ).modal( 'show' );
        }, 0);
    }

    productSubGroupFindFormGridClickOK ( rowData ) {
        angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.productSubgroup = rowData[0].productSubgroup;
            this.valChanged();
        }
    }

    openWorkOrderFind () {
        openWorkOrderFindForm( this );
        angular.element( '#WorkOrderFind' ).modal( 'show' );
    }

    selectWorkOrderFind ( rowData ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if (rowData) {
            this.domain.inspectDetails.ipRec.workOrder = rowData.workOrder;
            this.valChanged();
        }
    }

    openContractFind () {
        this.findFormLoaded.contractFindForm = true;
        this.timeout(() => {
            openContractFindForm( this, 'IP' );
            angular.element( '#contractQuery' ).modal( 'show' );
        }, 0);
    }

    contractFindFormGridClickOK ( rowData ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.contract = rowData[0].contract;
            this.valChanged();
        }
    }

    openProjectFind () {
        this.findFormLoaded.projectFindForm = true;
        this.timeout(() => {
            let params = {};
            params.programCode = this.domain.inspectDetails.ipRec.programCode;
            openProjectFindForm( this, params );
            angular.element( '#projectQuery' ).modal( 'show' );
        }, 0);
    }

    projectFindFormGridClickOK ( rowData ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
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
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.timeout(() => {
            openWorkCenterFindForm( this );
            angular.element( '#workCenterQuery' ).modal( 'show' );
        }, 0);
    }

    workCenterFindFormGridClickOK ( rowData ) {
        angular.element( '#workCenterQuery' ).modal( 'hide' );
        if (rowData) {
            this.domain.inspectDetails.ipRec.workCenter = rowData.workCenter;
            this.valChanged();
        }
    }

    openCustomerFind () {
        this.findFormLoaded.customerFindForm = true;
        this.timeout(() => {
            openCustomerFindForm( this, "IP" );
            angular.element( '#customerQuery' ).modal( 'show' );
        }, 0);
    }

    customerFindFormGridClickOK ( rowData ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0) {
            this.domain.inspectDetails.ipRec.customerNumber = rowData[0].customer;
            this.valChanged();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePartFindForm = true;
        this.timeout(() => {
            this.focusId = 'supplierPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.domain.inspectDetails.ipRec.partNumber);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePartFindForm = true;
        this.timeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.domain.inspectDetails.ipRec.partNumber);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        angular.element( '#productTabId' ).trigger( 'click' );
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
        this.timeout(() => {
            angular.element('#fracasIdentifierQuery').modal('show');
            openFracasIdentifierFindForm(this, false);
        }, 0);
    }

    fracasIdentifierFindFormGridClickOK(selectedRows) {
        angular.element('#fracasIdentifierQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].fracasIdentifier) {
            this.domain.inspectDetails.ipRec.fracasIdentifier = selectedRows[0].fracasIdentifier;
            this.valChanged();
        }
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "IP";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.domain.inspectDetails.ipRec.location = selectedRows[0].locateCode;
            this.valChanged();
        }
    }

    openFactoryCodeFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK (selectedRows) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].factoryCode) {
            this.domain.inspectDetails.ipRec.factoryCode = selectedRows[0].factoryCode;
            this.valChanged();
        }
    }

    openWarehouseFindForm () {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK (rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData && rowData.warehouse) {
            this.domain.inspectDetails.ipRec.warehouse = rowData.warehouse;
            this.valChanged();
        }
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    saveIpIdent () {
        $log.info( "saveIpIdent" );
        var self = this;

        let params = angular.copy(this.domain.inspectDetails);

        params.ipRec.orderDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.orderDate);
        params.ipRec.dueDate = this.dateToFrmtDate(this.domain.inspectDetails.ipRec.dueDate);
        params.isFromIpMaintainance = false;

        this.ipIdentService.saveIPInspectDTO( params ).then( data => {
            $log.info( "saveIpIdent: ", data );
            if ( data.message ) {
                this.setLookupObj( self.lookUpUIElementById );
                this.setIpDto( self.domain.inspectDetails );
                self.handleValidationErrors( data.message );
            } else {
                if ( data ) {
                    self.domain.inspectDetails = data;
                    self.domain.inspectDetails.ipRec.orderDate = self.frmtDateToDate(self.domain.inspectDetails.ipRec.orderDate);
                    self.domain.inspectDetails.ipRec.dueDate = self.frmtDateToDate(self.domain.inspectDetails.ipRec.dueDate);
                    self.domain.inspectDetails.ipRec.enumTypes =  self.defaultIptype;
                    self.domain.origDetails = angular.copy( self.domain.inspectDetails );
                    self.assignViewDataSources( self.criticalView, self.adminDrawerView );
                    this.saveCustomElementsData().then(() => {
                        self.domain.setFlagChange( false );
                        this.unlockIP( false );
                        this.ipDataWasSaved();
                    });
                }
                //TODO
                // self.loadUILayout( self );
            }
        } );
    }

    cancelIpIdent () {
        $log.info( "cancelIpIdent" );
        this.unlockIP( false );
        this.domain.inspectDetails = angular.copy( this.domain.origDetails );
        this.domain.setFlagChange( false );
        this.loadUILayout( this );
    }

    valChanged () {
        this.domain.setFlagChange( true );
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    inpspectionIdentProcessCodeModal () {
        angular.element( '#inspectionIdentProcessCodeModal' ).modal( 'show' );
        this.inspectionIdentProcessCodeGridConfig = this.getInspectionIdentProcessCodeConfig();
        if (this.domain.inspectDetails && this.domain.inspectDetails.processCodeRel) {
            this.inspectionIdentProcessCodeGridData = this.domain.inspectDetails.processCodeRel;
        } else {
            this.inspectionIdentProcessCodeGridData = [];
        }
    }

    getInspectionIdentProcessCodeConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionIdentProcessCodeColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e, true);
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

    getInspectionIdentProcessCodeColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang.CUSTOMER_APPROVAL_VARIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE,
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            }
        ];
    }

    inpspectionIdentSerialModal () {
        angular.element( '#inspectionIdentSerialModal' ).modal( 'show' );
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
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getInspectionIdentSerialColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e, true);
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

    getInspectionIdentSerialColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": "serialNum",
                "caption":   lang.SERIAL_NUMBER,
            },
            {
                "alignment": "center",
                "dataField": "partNumber",
                "caption":   lang.PART_NUMBER,
            },
            {
                "alignment": "center",
                "dataField": "mrpStatus",
                "caption":   lang.MRP_STATUS,
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption":   lang.BUSINESS_UNIT,
            },
        ];
    }

    /**Called when user click on Add Data segment from IP Type setup */
    addDataSegment() {
        this.findFormLoaded.dataSegmentFindForm = true;
        this.timeout(() => {
            let findFormParams = {
                "appliesTo": "IP"
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    /**Called when user click on Ok button in data segment find form*/
    dataSegmentFindFormGridClickOK (selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_TAB;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    let newElementToAdd = angular.copy( selectedElements[i] );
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
            elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);
        }

        if (this.isFromAmUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateAmType(this);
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
                    angular.element( '#warningMess' ).modal( 'show' );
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
}

export default IpInspectIdentController;
