// LINT_TAG 99DAC01D5FDDB8EDBC5E8A70C85CDD98A3A6F157CC086F119EAD861B378C0F71
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';
import { openPartCriticalityFindForm } from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions } from '../../../grid/grid.controller';
import { openZoomMemoForm } from "../../../common/zoomMemoForm/zoomMemoForm.controller";
import { openDataSegmentFindForm } from '../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import lodash from 'lodash';

class ItemMasterPartNumber extends ItemMasterController {
    constructor(itemMasterPartNumberService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, itemmasteruiconfigdomain, acsecuritygroupdomain, messageDialogBoxService) {
        super('itemMasterPartNumber', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.isFromUIConfig = false;
        this.findFormLoaded = {};
        this.domain.intervalControlListGridContainer = this.enums.INTERVAL_CONTROL_LIST_GRID_CONTAINER;
        this.domain.intervalControlListGridGenericName = this.enums.INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME;
        this.domain.intervalControlListGridData = [];
        this.intervalControlListGridResults = [];
        this.intervalControlFilter = null;
        this.intervalControlSortOptions = null;
        this.firstLoad = true;
        this.updateIntervalControlMapSource();

        var self = this;

        if (this.$state.current.name.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
            this.acsecuritygroupdomain = acsecuritygroupdomain;
            this.updateUiConfigFromUiConfig();
            this.setLanguageFromUiConfiguration();
        }

        $scope.$on('tip:logout', () => {
            $log.info("itemMasterPartNumber tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('UPDATE_UI_CONFIG', () => {
            this.updateUiConfigFromUiConfig();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('UPDATE_DOMAIN_OBJ', function (event, arg) {
            self.updateDomainItemMasterObjectOnTabChange();
        });

        $scope.$on('CREATE_NEW_RECORD', function (event, arg) {
            self.createNewRecord();
            setTimeout(function () {
                $("#partNumber").focus();
            }, 300);
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function (event, arg) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        });

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on('SAVE_INTERVAL_CONTROL', (event, arg) => {
            this.saveIntervalControl();
        });

        $scope.$on('SAVE_CUSTOM_ELEMENT_DATA', function (event, arg) {
            self.saveCustomElementsData(arg);
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];

        this.cureTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N/A'
            },
            {
                "displayValue": this.getVariMessage('SINGLE_CURE'),
                "displayKey":   'Single Cure'
            },
            {
                "displayValue": this.getVariMessage('MULTIPLE_CURE'),
                "displayKey":   'Multiple Cure'
            },
        ];

        this.itemTypeArray = [
            {
                "displayValue": this.getVariMessage('ENGINEERING'),
                "displayKey":   'E'
            },
            {
                "displayValue": this.getVariMessage('MANUFACTURING'),
                "displayKey":   'M'
            },
            {
                "displayValue": this.getVariMessage('PHANTOM'),
                "displayKey":   'P'
            },
            {
                "displayValue": this.getVariMessage('REPAIR'),
                "displayKey":   'R'
            },
        ];

        this.softwareTypeArray = [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey":   'N'
            },
            {
                "displayValue": this.getVariMessage('CSC'),
                "displayKey":   'C'
            },
            {
                "displayValue": this.getVariMessage('CSCI'),
                "displayKey":   'I'
            }
        ];

        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.itemmasterdomain.accessType = 'E';
        }

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("ItemMasterPartNumberParentId", displayAdminPane);

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;

        this.isDataModified = false;

        this.intervalControlListGridConfig = this.getIntervalControlListGridConfig();
        this.initUISortingOptions();
        this.getSnSetUp();
        if (!this.isFromUIConfig) {
            this.getUiConfig();
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "acsecuritygroupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    updateIntervalControlMapSource () {
        this.intervalControlMapSource = new DevExpress.data.DataSource({
            "store":    this.domain.intervalControlListGridData.slice(),
            "paginate": false
        });
    }

    getIntervalControlListGridConfig () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.itemMasterPartNumberService.getIntervalControlListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "disabled":              'vm.disabled',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if (self.domain.intervalControlListGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.intervalControlFilter, newFilter, self.intervalControlSortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.intervalControlFilter = newFilter;
                    self.intervalControlSortOptions = newSortOptions;
                    self.intervalControlMapSource.filter(self.filter ? self.filter : null);
                    self.intervalControlMapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.intervalControlMapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.intervalControlListGridResults = items;
                    });
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.updateIntervalControlEnabled();
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
            if (e.column.dataField == 'controlType' && self.domain.intervalControlListGridData.length > 1) {
                e.cancel = true;
            }
            if (!e.data.lifeLimited && (e.column.dataField == 'lifeLimit' || e.column.dataField == 'lifeLimitWarnAt')) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function ( args ) {
                    if (e.dataField == 'lifeLimited' && (args.value == 'F' || args.value == false)) {
                        e.row.data.lifeLimit = null;
                        e.row.data.lifeLimitWarnAt = null;
                    }
                    e.row.data[e.dataField] = args.value;
                    self.dataChanged();
                };
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.domain.intervalControlListGridContainer, self.domain.intervalControlListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.domain.intervalControlListGridContainer, self.domain.intervalControlListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    updateUiConfigFromUiConfig () {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadDataOnScreen();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        if (!this.itemmasteruiconfigdomain.securityGroup) {
            return;
        }
        //First save NC Type then use new revision of NC type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveUiConfig().then(success => {
        // if (success) {
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.updateRecordsToElementsRelation();
        let uiConfigRev = this.uiConfig.uiConfigRev;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let revisionView = this.getViewWithoutDataSources(this.revisionView);
        let durationView = this.getViewWithoutDataSources(this.durationView);
        let traceView = this.getViewWithoutDataSources(this.traceView);
        let extraView = this.getViewWithoutDataSources(this.extraView);
        let temperatureControlView = this.getViewWithoutDataSources(this.temperatureControlView);
        let fleetManagementView = this.getViewWithoutDataSources(this.fleetManagementView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "generalView":            generalView,
            "revisionView":           revisionView,
            "durationView":           durationView,
            "traceView":              traceView,
            "extraView":              extraView,
            "temperatureControlView": temperatureControlView,
            "fleetManagementView":    fleetManagementView,
            "adminDrawerView":        adminDrawerView,
        };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   `${this.name}:${this.itemmasteruiconfigdomain.securityGroup}`,
            "typeCode":     "IM",
            "typeRev":      uiConfigRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessNcIdent').modal('show');
            }
        });
        // }
        // });
    }

    getUiConfig () {
        let params = {
            "securityGroup": this.userData.primarySecurityGroup
        };
        this.dataService.getItemMasterUiConfig(params).then(result => result.data).then(data => {
            if (data.itemMasterUiConfig) {
                this.uiConfig = data.itemMasterUiConfig;
            } else {
                this.installMock();
            }
            this.loadDataOnScreen();
        });
    }

    installMock() {
        this.uiConfig = {
            "lockPartNumber":                 "F",
            "lockPartRevision":               "F",
            "lockPartIsOnHold":               "F",
            "lockPartBuyer":                  "F",
            "lockPartPlanner":                "F",
            "lockPartDesc":                   "F",
            "lockProdGroup":                  "F",
            "lockProductSubgroup":            "F",
            "lockDrawingNumber":              "F",
            "lockMslLevel":                   "F",
            "lockPartCriticalityCode":        "F",
            "lockUnitOfMeasure":              "F",
            "lockCommRefNum":                 "F",
            "lockRecevingOpportunityCount":   "F",
            "lockPartStdCost":                "F",
            "lockModelNumber":                "F",
            "lockClassCode":                  "F",
            "lockInvCode":                    "F",
            "lockPartGroup":                  "F",
            "lockFactoryCode":                "F",
            "lockRouteCodeSn":                "F",
            "lockRouteNumber":                "F",
            "lockNationalStockNumber":        "F",
            "lockManufacturingPlanRequired":  "F",
            "lockPlanningApprovalType":       "F",
            "lockTimeControlledItem":         "F",
            "lockLifeCycleDuration":          "F",
            "lockShelfLife":                  "F",
            "lockShelfLifeWarningDays":       "F",
            "lockShelfLifeDaysWip":           "F",
            "lockLifeLimitDays":              "F",
            "lockRequireManufactureDate":     "F",
            "lockWarnDaysPastManufacture":    "F",
            "lockTemperatureControlledItem":  "F",
            "lockRoomLifeMinutes":            "F",
            "lockRoomLifeWarningMinutes":     "F",
            "lockCoolerLifeMinutes":          "F",
            "lockMinimumWarmupMinutes":       "F",
            "lockRequalificationLimit":       "F",
            "lockSuppressMatAllocToHost":     "F",
            "lockCureType":                   "F",
            "lockTraceBySerialNumber":        "F",
            "lockTraceByHeatCode":            "F",
            "lockTraceByLotCode":             "F",
            "lockTraceByTraceCode":           "F",
            "lockTraceByDateCode":            "F",
            "lockTraceByWorkOrder":           "F",
            "lockTraceByReceiverNumber":      "F",
            "lockTraceByUid":                 "F",
            "lockTraceByShelfLife":           "F",
            "lockTraceByInventoryItemNumber": "F",
            "lockItemType":                   "F",
            "lockAppliesToFracas":            "F",
            "lockConfigurationRequired":      "F",
            "lockLineReplaceableUnit":        "F",
            "lockHazmatControlled":           "F",
            "lockMsdsNumber":                 "F",
            "lockCotsItem":                   "F",
            "lockCustomerReportable":         "F",
            "lockSoftwareRequired":           "F",
            "lockSoftwareType":               "F",
        };
    }

    loadDataOnScreen() {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy(this.itemmasterdomain.modifiedItemMasterRecord) : angular.copy(this.itemmasterdomain.selectedListRow);
        if (this.itemmasterdomain.recordCreationInProcess) {
            this.createNewRecord();
        }
        if (this.itemMasterRecord) {
            this.critDate = this.dateToFrmtDateDetailed(this.itemMasterRecord.critDate);
            this.dateModified = this.itemMasterRecord.dateModified ? this.frmtDateToDate(this.itemMasterRecord.dateModified) : null;
            this.updateHeaderInfo(this.itemMasterRecord);
        } else {
            this.itemMasterRecord = {};
        }
        this.loadUILayout();
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        if (this.isFromUIConfig) {
            this.isScreenReadOnly = true;
            if (!this.itemmasteruiconfigdomain || !this.itemmasteruiconfigdomain.securityGroupRecord
                || this.itemmasteruiconfigdomain.securityGroupRecord.rstatus != "A") {
                this.disableValidationIcons(this.generalView);
                this.disableValidationIcons(this.revisionView);
                this.disableValidationIcons(this.durationView);
                this.disableValidationIcons(this.traceView);
                this.disableValidationIcons(this.extraView);
                this.disableValidationIcons(this.temperatureControlView);
                this.disableValidationIcons(this.fleetManagementView);
                this.disableValidationIcons(this.adminDrawerView);
            }
        }
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord || this.itemmasterdomain.recordCreationInProcess ? false : true;
        if (this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
        if (!this.isFromUIConfig) {
            this.handleBUSynchronizationParam();
        }
    }

    convertStringToBoolean(property) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString(property) {
        return property == true ? "T" : "F";
    }

    handleBUSynchronizationParam() {
        this.syncFieldEnabled = false;
        if (this.itemMasterRecord) {
            if (this.userData.businessUnit != this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A"
                && this.userData.businessUnitObj.buIsMasterBu == "T" && this.itemmasterdomain.parentBuObject.allowMassUpdateItemMaster == "T"
                && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            } else if (this.userData.businessUnit == this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A" && this.itemmasterdomain.accessType == "E") {
                this.syncFieldEnabled = true;
            }
        }
    }

    updateDomainItemMasterObjectOnTabChange() {
        if (this.itemMasterRecord) {
            if (this.isDataModified && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
                // this.assignBooleanFieldToStringProperty();
                // this.itemMasterRecord.dateExpires = this.dateToFrmtDate( this.itemMasterRecord.dateExpires );
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    traceByRecordChanged() {
        this.itemmasterdomain.isTraceByRecordChanged = true;
        this.updateIntervalControlEnabled();
        this.dataChanged();
    }

    dataChanged() {
        if (!this.dataLoading && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.lookUpUIElementById) {
                this.enableDisableFields();
            }
        }
    }

    createNewRecord() {
        this.dataLoading = false;
        this.itemmasterdomain.deleteDisable = true;
        this.itemmasterdomain.createNewDisable = true;
        this.itemMasterRecord = {};
        this.itemMasterRecord.RStatus = "A";
        this.itemMasterRecord.rStatus = "A";
        this.itemMasterRecord.partNumber = "";
        this.itemMasterRecord.partRevision = "";
        this.itemMasterRecord.partDesc = "";
        this.itemMasterRecord.partCriticalityCode = "";
        this.itemMasterRecord.unitOfMeasure = "";
        this.itemMasterRecord.commRefNum = "";
        this.itemMasterRecord.receivingOpportunityCount = 1;
        this.itemMasterRecord.partStdCost = null;
        this.itemMasterRecord.classCode = "";
        this.itemMasterRecord.invCode = "";
        this.itemMasterRecord.partGroup = "";
        this.itemMasterRecord.factoryCode = "";
        this.itemMasterRecord.routeCodeSn = "";
        this.itemMasterRecord.routingNumber = null;
        this.itemMasterRecord.nationalStockNumber = "";
        this.itemMasterRecord.partBuyer = "";
        this.itemMasterRecord.partPlanner = "";
        this.itemMasterRecord.productGroup = "";
        this.itemMasterRecord.productSubgroup = "";
        this.itemMasterRecord.drawingNumber = "";
        this.itemMasterRecord.mslLevel = '1';
        this.itemMasterRecord.timeControlledItem = "F";
        this.itemMasterRecord.lifeCycleDuration = null;
        this.itemMasterRecord.traceBySerialNumber = "F";
        this.itemMasterRecord.traceByLotCode = "F";
        this.itemMasterRecord.traceByDateCode = "F";
        this.itemMasterRecord.traceByReceiverNumber = "F";
        this.itemMasterRecord.traceByShelfLife = "F";
        this.itemMasterRecord.traceByHeatCode = "F";
        this.itemMasterRecord.traceByWorkOrder = "F";
        this.itemMasterRecord.traceByTraceCode = "F";
        this.itemMasterRecord.traceByUid = "F";
        this.itemMasterRecord.traceByInventoryItemNumber = "F";
        this.itemMasterRecord.shelfLife = 0;
        this.itemMasterRecord.itemType = "E";
        this.itemMasterRecord.appliesToFracas = "F";
        this.itemMasterRecord.hazmatControlled = "F";
        this.itemMasterRecord.softwareRequired = "F";
        this.itemMasterRecord.configurationRequired = "F";
        this.itemMasterRecord.msdsNumber = "";
        this.itemMasterRecord.softwareType = "N";
        this.itemMasterRecord.lineReplaceableUnit = "F";
        this.itemMasterRecord.cotsItem = "F";
        this.itemMasterRecord.customerReportable = "F";
        this.itemMasterRecord.autoGenSerialNumber = "O";
        this.itemMasterRecord.serialNumberUniqueness = "P";// Based on SNSETUP
        this.itemMasterRecord.startingSerialNumber = "";
        this.itemMasterRecord.lastSerialNumberUsed = "";
        this.itemMasterRecord.endingSerialNumber = "";
        this.itemMasterRecord.patternNumber = "";
        this.itemMasterRecord.promptCustSnInfo = "F";
        this.itemMasterRecord.allowQtyGreaterThanOne = "F";
        this.itemMasterRecord.externallyManaged = "F";
        this.itemMasterRecord.manageByAssetNumber = "F";
        this.itemMasterRecord.allowSnSpecialChars = "F";
        this.itemMasterRecord.allowDupLlForAQty = "F";
        this.itemMasterRecord.allowDupLlForQty = null;
        this.itemMasterRecord.proprietary = "F";
        this.itemMasterRecord.countryCode = "";
        this.itemMasterRecord.tariffCode = "";
        this.itemMasterRecord.designAuthority = "";
        this.itemMasterRecord.prvntWoCloseOpenIp = this.userData.businessUnitObj.prvntWoCloseOpenIp;
        this.itemMasterRecord.prvntWoCloseOpenNc = this.userData.businessUnitObj.prvntWoCloseOpenNc;
        this.itemMasterRecord.prvntWoCloseMissingConfig = this.userData.businessUnitObj.prvntWoCloseMissingConfig;
        this.itemMasterRecord.prvntWoCloseIncompConfig = this.userData.businessUnitObj.prvntWoCloseIncompConfig;
        this.itemMasterRecord.prvntWoCloseDeviceConfig = this.userData.businessUnitObj.prvntWoCloseDeviceConfig;
        this.itemMasterRecord.prvntWoCloseRoutedQty = this.userData.businessUnitObj.prvntWoCloseRoutedQty;
        this.itemMasterRecord.classKDefectLimit = 0;
        this.itemMasterRecord.excessiveReworkLimit = 0;
        this.itemMasterRecord.excessiveDeliddingLimit = 0;
        this.itemMasterRecord.itemMake = "T";
        this.itemMasterRecord.itemBuy = "F";
        this.itemMasterRecord.itemCfeGfe = "F";
        this.itemMasterRecord.riPlanningRequired = "F";
        this.itemMasterRecord.inspRequired = "T";
        this.itemMasterRecord.partIsOnHold = "F";
        this.itemMasterRecord.released = "F";
        this.itemMasterRecord.dateModified = null;
        this.itemMasterRecord.whoModified = this.userData.loginId;
        this.itemMasterRecord.businessUnit = this.userData.businessUnit;
        this.itemMasterRecord.gitemMasterPk = 0;
        this.itemMasterRecord.cureType = 'N/A';
        this.itemMasterRecord.requalificationLimit = 0;
        this.itemMasterRecord.tcmOverConsumptionVld = "N";
        this.itemMasterRecord.sendBuyerMatOverConsNotif = "F";
        this.itemMasterRecord.requireManufactureDate = "F";
        this.itemMasterRecord.warnDaysPastManufacture = 0;
        this.itemMasterRecord.suppressMatAllocToHost = "F";
        this.itemMasterRecord.lifeLimitDays = 0;
        this.itemMasterRecord.temperatureControlledItem = "F";
        this.itemMasterRecord.treatInventoryAsSingleItem = "F";
        this.setSerialNumberUniquess();
        this.updateHeaderInfo(this.itemMasterRecord);
        this.dataChanged();
        this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length);
        this.resetIntervalControlListGridData();
        this.updateIntervalControlEnabled();
        this.updateIntervalControlMapSource();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    this.adminDrawerView.map(function (i) {
                        if (i.isLocked) {
                            i.isLocked = false;
                            self.updateUiConfig(self);
                        }
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.generalView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.revisionView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsDurationView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.durationView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsTraceView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.traceView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsExtraView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.extraView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsTemperatureControlView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.extraView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsFleetManagementView = {
            "connectWith": '#ItemMasterPartNumberParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (this.receiving) {
                    // this.extraView.map(function (i) {
                    //     if (i.validationType == 'D') {
                    //         i.validationType = 'O';
                    //         self.updateUiConfig(self);
                    //     }
                    //     return i.id;
                    // });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromUIConfig ||
            !this.itemmasteruiconfigdomain || !this.itemmasteruiconfigdomain.securityGroupRecord
            || this.itemmasteruiconfigdomain.securityGroupRecord.rstatus != "A") {
            this.sortableOptionsAdminDrawer = {
                "disabled": true,
            };
            this.sortableOptionsGeneralView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
            this.sortableOptionsDurationView = {
                "disabled": true,
            };
            this.sortableOptionsTraceView = {
                "disabled": true,
            };
            this.sortableOptionsExtraView = {
                "disabled": true
            };
            this.sortableOptionsTemperatureControlView = {
                "disabled": true
            };
            this.sortableOptionsFleetManagementView = {
                "disabled": true
            };
        }
    }

    updateViews() {
        $log.info('updateViews');
        // this.formatDate();
        // this.populateCodes(this.lookUpUIElementById);
        this.itemMasterRecordOrig = angular.copy(this.itemMasterRecord);
        this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView);
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        this.setIsStatusViewOnly(true, canEditThisStatus);
        // $('#ncSummary').attr('contenteditable', false);
        // setTimeout(()=>{
        //     if (this.customDataDivArray) {
        //         this.customDataDivArray.map(e =>{
        //             $("#" + e).attr('contenteditable', false);
        //         });
        //     }
        // });
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        // if (this.ncData.message) {
        //     this.warningMessage = this.ncData.message;
        //     angular.element('#warningMessNcIdent').modal('show');
        // }
    }

    isElementValid(element) {
        $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.itemMasterRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.itemMasterRecord[element.bindValue] == undefined || this.itemMasterRecord[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && (this.itemMasterRecord[element.bindValue] == undefined || this.itemMasterRecord[element.bindValue] < element.minimum))
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        return this.$q((resolve, reject) => {
            this.validData = true;
            this.focusId = "";

            this.generalView.forEach(element => {
                this.isElementValid(element);
            });

            this.revisionView.forEach(element => {
                this.isElementValid(element);
            });

            this.durationView.forEach(element => {
                this.isElementValid(element);
            });

            this.traceView.forEach(element => {
                this.isElementValid(element);
            });

            this.extraView.forEach(element => {
                this.isElementValid(element);
            });

            this.temperatureControlView.forEach(element => {
                this.isElementValid(element);
            });

            this.fleetManagementView.forEach(element => {
                this.isElementValid(element);
            });

            if (!this.validData) {
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve(false);
                });
            } else {
                resolve(true);
            }
        });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        //let self = this;
        this.defaultUiFields();
        // this.assignUILayoutDataSources(this.temperatureControlView); // NO - BAD - WRONG
        let securityGroup;
        if (this.isFromUIConfig) {
            securityGroup = this.itemmasteruiconfigdomain.securityGroup;
        } else {
            securityGroup = this.userData.primarySecurityGroup;
        }
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   `${this.name}:${securityGroup}`,
                "typeCode":     'IM',
                "typeRev":      this.uiConfig ? this.uiConfig.uiConfigRev : 1,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.revisionView, uiLayoutObj.durationView, uiLayoutObj.traceView, uiLayoutObj.extraView, uiLayoutObj.temperatureControlView, uiLayoutObj.fleetManagementView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.revisionView) {
                            this.revisionView = this.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.durationView) {
                            this.durationView = this.mergeUiLayout(uiLayoutObj.durationView, this.durationView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.traceView) {
                            this.traceView = this.mergeUiLayout(uiLayoutObj.traceView, this.traceView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.extraView) {
                            this.extraView = this.mergeUiLayout(uiLayoutObj.extraView, this.extraView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.temperatureControlView) {
                            this.temperatureControlView = this.mergeUiLayout(uiLayoutObj.temperatureControlView, this.temperatureControlView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.fleetManagementView) {
                            this.fleetManagementView = this.mergeUiLayout(uiLayoutObj.fleetManagementView, this.fleetManagementView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.manageScreenAccess();
                this.enableDisableFields();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup(); //Only for NcType maintenance
                }
                this.loadCustomElementsData();
                if (!this.isFromUIConfig) {
                    this.loadIntervalControl();
                }
                this.updateViews();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                // this.showHideQtySection();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.revisionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.durationView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.traceView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.extraView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.temperatureControlView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.fleetManagementView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    // Look at code starting from here on Friday
    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || this.isScreenReadOnly || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = false;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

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
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.temperatureControlView = this.temperatureControlView.filter(function (el) {
                    return el.id != element;
                });
                this.fleetManagementView = this.fleetManagementView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    /** Set element state based on NC type */
    setElementStateSyncField(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || (this.isScreenReadOnly && !this.syncFieldEnabled) || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0
            || (this.itemMasterRecord && this.itemMasterRecord.businessUnit && this.itemMasterRecord.businessUnit != this.userData.businessUnit)) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = false;
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.itemmasterdomain.accessType != 'E';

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
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.revisionView = this.revisionView.filter(function (el) {
                    return el.id != element;
                });
                this.durationView = this.durationView.filter(function (el) {
                    return el.id != element;
                });
                this.traceView = this.traceView.filter(function (el) {
                    return el.id != element;
                });
                this.extraView = this.extraView.filter(function (el) {
                    return el.id != element;
                });
                this.temperatureControlView = this.temperatureControlView.filter(function (el) {
                    return el.id != element;
                });
                this.fleetManagementView = this.fleetManagementView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        this.setElementState("partNumber", !this.itemMasterRecord ? "T" : (this.itemMasterRecord.gitemMasterPk > 0 ? "T" : this.uiConfig.lockPartNumber), "O", "F");
        this.setElementState("partRevision", this.uiConfig.lockPartRevision, "O", "F");
        this.setElementState("partIsOnHold", "T", "O", "F");
        this.setElementState("partBuyer", this.uiConfig.lockPartBuyer, "O", "F");
        this.setElementState("partPlanner", this.uiConfig.lockPartPlanner, "O", "F");
        this.setElementState("partDesc", this.uiConfig.lockPartDesc, "O", "F");
        this.setElementState("prodGroup", this.uiConfig.lockProdGroup, "O", "F");
        this.setElementState("productSubgroup", this.uiConfig.lockProductSubgroup, "O", "F");
        this.setElementStateSyncField("drawingNumber", this.uiConfig.lockDrawingNumber, "O", "F");
        this.setElementState("mslLevel", this.uiConfig.lockMslLevel, "O", "F");
        this.setElementState("partCriticalityCode", this.uiConfig.lockPartCriticalityCode, "O", "F");
        this.setElementState("unitOfMeasure", this.uiConfig.lockUnitOfMeasure, "O", "F");
        this.setElementState("commRefNum", this.uiConfig.lockCommRefNum, "O", "F");
        this.setElementState("receivingOpportunityCount", this.uiConfig.lockRecevingOpportunityCount, "O", "F");
        this.setElementState("partStdCost", this.uiConfig.lockPartStdCost, "O", "F");
        this.setElementState("modelNumber", this.uiConfig.lockModelNumber, "O", "F");
        this.setElementState("classCode", this.uiConfig.lockClassCode, "O", "F");
        this.setElementStateSyncField("invCode", this.uiConfig.lockInvCode, "O", "F");
        this.setElementStateSyncField("partGroup", this.uiConfig.lockPartGroup, "O", "F");
        this.setElementState("factoryCode", this.uiConfig.lockFactoryCode, "O", "F");
        this.setElementState("routeCodeSn", this.uiConfig.lockRouteCodeSn, "O", "F");
        this.setElementState("routeNumber", this.uiConfig.lockRouteNumber, "O", "F");
        this.setElementState("nationalStockNumber", this.uiConfig.lockNationalStockNumber, "O", "F");
        this.setElementState("manufacturingPlanRequired", this.uiConfig.lockManufacturingPlanRequired, "O", "F");
        this.setElementState("planningApprovalType", this.domain.headerData.manufacturingPlanRequired == 'no' ? "T" : this.uiConfig.lockPlanningApprovalType, "O", "F");
        this.setElementState("timeControlledItem", this.uiConfig.lockTimeControlledItem, "O", "F");
        this.setElementState("lifeCycleDuration", this.uiConfig.lockLifeCycleDuration, "O", "F");
        this.setElementState("shelfLife", this.uiConfig.lockShelfLife, "O", "F");
        this.setElementState("shelfLifeWarningDays", this.uiConfig.lockShelfLifeWarningDays, "O", "F");
        this.setElementState("shelfLifeDaysWip", this.uiConfig.lockShelfLifeDaysWip, "O", "F");
        this.setElementState("lifeLimitDays", this.uiConfig.lockLifeLimitDays, "O", "F");
        this.setElementState("requireManufactureDate", this.uiConfig.lockRequireManufactureDate, "O", "F");
        this.setElementState("warnDaysPastManufacture", this.uiConfig.lockWarnDaysPastManufacture, "O", "F");
        this.setElementState("temperatureControlledItem", this.uiConfig.lockTemperatureControlledItem, "O", "F");
        this.setElementState("roomLifeMinutes", this.uiConfig.lockRoomLifeMinutes, "O", "F");
        this.setElementState("roomLifeWarningMinutes", this.uiConfig.lockRoomLifeWarningMinutes, "O", "F");
        this.setElementState("coolerLifeMinutes", this.uiConfig.lockCoolerLifeMinutes, "O", "F");
        this.setElementState("coolerLifeWarningMinutes", "F", "O", "F");
        this.setElementState("minimumWarmupMinutes", this.uiConfig.lockMinimumWarmupMinutes, "O", "F");
        this.setElementState("requalificationLimit", this.uiConfig.lockRequalificationLimit, "O", "F");
        this.setElementState("suppressMatAllocToHost", this.uiConfig.lockSuppressMatAllocToHost, "O", "F");
        this.setElementState("cureType", this.uiConfig.lockCureType, "O", "F");
        this.setElementState("traceBySerialNumber", this.uiConfig.lockTraceBySerialNumber, "O", "F");
        this.setElementState("traceByHeatCode", this.uiConfig.lockTraceByHeatCode, "O", "F");
        this.setElementState("traceByLotCode", this.uiConfig.lockTraceByLotCode, "O", "F");
        this.setElementState("traceByTraceCode", this.uiConfig.lockTraceByTraceCode, "O", "F");
        this.setElementState("traceByDateCode", this.uiConfig.lockTraceByDateCode, "O", "F");
        this.setElementState("traceByWorkOrder", this.uiConfig.lockTraceByWorkOrder, "O", "F");
        this.setElementState("traceByReceiverNumber", this.uiConfig.lockTraceByReceiverNumber, "O", "F");
        this.setElementState("traceByUid", this.uiConfig.lockTraceByUid, "O", "F");
        this.setElementState("traceByShelfLife",  this.uiConfig.lockTraceByShelfLife, "O", "F");
        this.setElementState("traceByInventoryItemNumber", this.uiConfig.lockTraceByInventoryItemNumber, "O", "F");
        this.setElementState("itemType", this.uiConfig.lockItemType, "O", "F");
        this.setElementState("appliesToFracas", this.uiConfig.lockAppliesToFracas, "O", "F");
        this.setElementState("configurationRequired", this.uiConfig.lockConfigurationRequired, "O", "F");
        this.setElementState("lineReplaceableUnit", this.uiConfig.lockLineReplaceableUnit, "O", "F");
        this.setElementState("hazmatControlled", this.uiConfig.lockHazmatControlled, "O", "F");
        this.setElementState("msdsNumber", this.uiConfig.lockMsdsNumber, "O", "F");
        this.setElementState("cotsItem", this.uiConfig.lockCotsItem, "O", "F");
        this.setElementState("customerReportable", this.uiConfig.lockCustomerReportable, "O", "F");
        this.setElementState("softwareRequired", this.uiConfig.lockSoftwareRequired, "O", "F");
        this.setElementState("softwareType", this.uiConfig.lockSoftwareType, "O", "F");

        this.setElementState("durationOnlyLabel", "F", "O", "F");
        this.setElementState("traceByLabel", "F", "O", "F");
        this.setElementState("treatInventoryAsSingleItem", this.itemMasterRecord.temperatureControlledItem == "T" ? "F" : "T", "O", "F");
        this.setElementState("matHandlingLifeMinutes", "F", "O", "F");
        this.setElementState("matHandlingLifeWarnMinutes", "F", "O", "F");

        this.updateIntervalControlEnabled();
        // this.setElementState("intervalControl", "T", "O", "F");
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateUiConfig(scope) {
        let self = scope;
        // self.updateCustomElementValidations(self);

        self.isCustomElementUpdated = true;

        self.uiConfig.lockPartNumber = self.lookUpUIElementById.partNumber.isLocked ? "T" : "F";
        self.uiConfig.lockPartRevision = self.lookUpUIElementById.partRevision.isLocked ? "T" : "F";
        self.uiConfig.lockPartIsOnHold = self.lookUpUIElementById.partIsOnHold.isLocked ? "T" : "F";
        self.uiConfig.lockPartBuyer = self.lookUpUIElementById.partBuyer.isLocked ? "T" : "F";
        self.uiConfig.lockPartPlanner = self.lookUpUIElementById.partPlanner.isLocked ? "T" : "F";
        self.uiConfig.lockPartDesc = self.lookUpUIElementById.partDesc.isLocked ? "T" : "F";
        self.uiConfig.lockProdGroup = self.lookUpUIElementById.prodGroup.isLocked ? "T" : "F";
        self.uiConfig.lockProductSubgroup = self.lookUpUIElementById.productSubgroup.isLocked ? "T" : "F";
        self.uiConfig.lockDrawingNumber = self.lookUpUIElementById.drawingNumber.isLocked ? "T" : "F";
        self.uiConfig.lockMslLevel = self.lookUpUIElementById.mslLevel.isLocked ? "T" : "F";
        self.uiConfig.lockPartCriticalityCode = self.lookUpUIElementById.partCriticalityCode.isLocked ? "T" : "F";
        self.uiConfig.lockUnitOfMeasure = self.lookUpUIElementById.unitOfMeasure.isLocked ? "T" : "F";
        self.uiConfig.lockCommRefNum = self.lookUpUIElementById.commRefNum.isLocked ? "T" : "F";
        self.uiConfig.lockRecevingOpportunityCount = self.lookUpUIElementById.receivingOpportunityCount.isLocked ? "T" : "F";
        self.uiConfig.lockPartStdCost = self.lookUpUIElementById.partStdCost.isLocked ? "T" : "F";
        self.uiConfig.lockModelNumber = self.lookUpUIElementById.modelNumber.isLocked ? "T" : "F";
        self.uiConfig.lockClassCode = self.lookUpUIElementById.classCode.isLocked ? "T" : "F";
        self.uiConfig.lockInvCode = self.lookUpUIElementById.invCode.isLocked ? "T" : "F";
        self.uiConfig.lockPartGroup = self.lookUpUIElementById.partGroup.isLocked ? "T" : "F";
        self.uiConfig.lockFactoryCode = self.lookUpUIElementById.factoryCode.isLocked ? "T" : "F";
        self.uiConfig.lockRouteCodeSn = self.lookUpUIElementById.routeCodeSn.isLocked ? "T" : "F";
        self.uiConfig.lockRouteNumber = self.lookUpUIElementById.routeNumber.isLocked ? "T" : "F";
        self.uiConfig.lockNationalStockNumber = self.lookUpUIElementById.nationalStockNumber.isLocked ? "T" : "F";
        self.uiConfig.lockManufacturingPlanRequired = self.lookUpUIElementById.manufacturingPlanRequired.isLocked ? "T" : "F";
        self.uiConfig.lockPlanningApprovalType = self.lookUpUIElementById.planningApprovalType.isLocked ? "T" : "F";
        self.uiConfig.lockTimeControlledItem = self.lookUpUIElementById.timeControlledItem.isLocked ? "T" : "F";
        self.uiConfig.lockLifeCycleDuration = self.lookUpUIElementById.lifeCycleDuration.isLocked ? "T" : "F";
        self.uiConfig.lockShelfLife = self.lookUpUIElementById.shelfLife.isLocked ? "T" : "F";
        self.uiConfig.lockShelfLifeWarningDays = self.lookUpUIElementById.shelfLifeWarningDays.isLocked ? "T" : "F";
        self.uiConfig.lockShelfLifeDaysWip = self.lookUpUIElementById.shelfLifeDaysWip.isLocked ? "T" : "F";
        self.uiConfig.lockLifeLimitDays = self.lookUpUIElementById.lifeLimitDays.isLocked ? "T" : "F";
        self.uiConfig.lockRequireManufactureDate = self.lookUpUIElementById.requireManufactureDate.isLocked ? "T" : "F";
        self.uiConfig.lockWarnDaysPastManufacture = self.lookUpUIElementById.warnDaysPastManufacture.isLocked ? "T" : "F";
        self.uiConfig.lockTemperatureControlledItem = self.lookUpUIElementById.temperatureControlledItem.isLocked ? "T" : "F";
        self.uiConfig.lockRoomLifeMinutes = self.lookUpUIElementById.roomLifeMinutes.isLocked ? "T" : "F";
        self.uiConfig.lockRoomLifeWarningMinutes = self.lookUpUIElementById.roomLifeWarningMinutes.isLocked ? "T" : "F";
        self.uiConfig.lockCoolerLifeMinutes = self.lookUpUIElementById.coolerLifeMinutes.isLocked ? "T" : "F";
        self.uiConfig.lockMinimumWarmupMinutes = self.lookUpUIElementById.minimumWarmupMinutes.isLocked ? "T" : "F";
        self.uiConfig.lockRequalificationLimit = self.lookUpUIElementById.requalificationLimit.isLocked ? "T" : "F";
        self.uiConfig.lockSuppressMatAllocToHost = self.lookUpUIElementById.suppressMatAllocToHost.isLocked ? "T" : "F";
        self.uiConfig.lockCureType = self.lookUpUIElementById.cureType.isLocked ? "T" : "F";
        self.uiConfig.lockTraceBySerialNumber = self.lookUpUIElementById.traceBySerialNumber.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByHeatCode = self.lookUpUIElementById.traceByHeatCode.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByLotCode = self.lookUpUIElementById.traceByLotCode.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByTraceCode = self.lookUpUIElementById.traceByTraceCode.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByDateCode = self.lookUpUIElementById.traceByDateCode.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByWorkOrder = self.lookUpUIElementById.traceByWorkOrder.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByReceiverNumber = self.lookUpUIElementById.traceByReceiverNumber.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByUid = self.lookUpUIElementById.traceByUid.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByShelfLife = self.lookUpUIElementById.traceByShelfLife.isLocked ? "T" : "F";
        self.uiConfig.lockTraceByInventoryItemNumber = self.lookUpUIElementById.traceByInventoryItemNumber.isLocked ? "T" : "F";
        self.uiConfig.lockItemType = self.lookUpUIElementById.itemType.isLocked ? "T" : "F";
        self.uiConfig.lockAppliesToFracas = self.lookUpUIElementById.appliesToFracas.isLocked ? "T" : "F";
        self.uiConfig.lockConfigurationRequired = self.lookUpUIElementById.configurationRequired.isLocked ? "T" : "F";
        self.uiConfig.lockLineReplaceableUnit = self.lookUpUIElementById.lineReplaceableUnit.isLocked ? "T" : "F";
        self.uiConfig.lockHazmatControlled = self.lookUpUIElementById.hazmatControlled.isLocked ? "T" : "F";
        self.uiConfig.lockMsdsNumber = self.lookUpUIElementById.msdsNumber.isLocked ? "T" : "F";
        self.uiConfig.lockCotsItem = self.lookUpUIElementById.cotsItem.isLocked ? "T" : "F";
        self.uiConfig.lockCustomerReportable = self.lookUpUIElementById.customerReportable.isLocked ? "T" : "F";
        self.uiConfig.lockSoftwareRequired = self.lookUpUIElementById.softwareRequired.isLocked ? "T" : "F";
        self.uiConfig.lockSoftwareType = self.lookUpUIElementById.softwareType.isLocked ? "T" : "F";

        self.scope.$emit('ITEM_MASTER_UI_CONFIG_EDITED');
        // self.itemmasterdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.temperatureControlView, this.fleetManagementView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig);
    }

    assignViewDataSources(generalView, revisionView, durationView, traceView, extraView, temperatureControlView, fleetManagementView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(revisionView);
        this.assignUILayoutDataSources(durationView);
        this.assignUILayoutDataSources(traceView);
        this.assignUILayoutDataSources(extraView);
        this.assignUILayoutDataSources(temperatureControlView);
        this.assignUILayoutDataSources(fleetManagementView);
        this.assignUILayoutDataSources(adminDrawerView);
    }

    defaultUiFields() {
        this.adminDrawerView = [
        ];
        this.generalView = [ {
            "id":                      "partNumber",
            "elementType":             "input",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partNumber",
            "ngChangeEventName":       "dataChanged",
            "blurEventName":           "validatePnWhenCreation",
            "maxlength":               50,
            "helpName":                "Part_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_NUMBER"
        },
        {
            "id":                      "partRevision",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partRevision",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               20,
            "helpName":                "Part_Revision",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "partIsOnHold",
            "elementType":             "checkbox",
            "displayLabelID":          "ON_HOLD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partIsOnHold",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "On_Hold_chkbx",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ON_HOLD_CHKBX"
        },
        {
            "id":                      "partBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partBuyer",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartBuyer",
            "maxlength":               12,
            "helpName":                "Buyer",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "BUYER"
        },
        {
            "id":                      "partPlanner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partPlanner",
            "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartPlanner",
            "maxlength":               12,
            "helpName":                "Planner",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PLANNER"
        },
        {
            "id":                      "partDesc",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "DESCRIPTION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partDesc",
            "ngChangeEventName":       "dataChanged",
            "zoomMemoEventName":       "openZoomMemoForm",
            "maxlength":               240,
            "helpName":                "Description",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DESCIPTION"
        },
        {
            "id":                      "prodGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "prodGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProdGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_GROUP"
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Sub_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_SUB_GROUP"
        },
        {
            "id":                      "drawingNumber",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "drawingNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               30,
            "helpName":                "Drawing_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DRAWING_NUMBER"
        },
        {
            "id":                      "mslLevel",
            "elementType":             "dropdown",
            "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "mslLevel",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.mslLevelArray,
            "helpName":                "Moisture_Sensitivity_Lvl",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
        },
        {
            "id":                      "partCriticalityCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_CRITICALITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partCriticalityCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartCriticalityForm",
            "maxlength":               15,
            "helpName":                "Part_Criticality",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_CRITICALITY"
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "unitOfMeasure",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               4,
            "helpName":                "Unit_of_Measure",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "UNIT_OF_MEASURE"
        },
        {
            "id":                      "commRefNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "commRefNum",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openCommodityCodeFindForm",
            "ngBlurEventName":         "getCommodityCode",
            "maxlength":               81,
            "helpName":                "Commodity_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "receivingOpportunityCount",
            "elementType":             "number",
            "displayLabelID":          "RECEIVING_OPPORUNITY_COUNT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "receivingOpportunityCount",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Receiving_Opportunity_Count",
            "numMinValue":             0,
            "numMaxValue":             9999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "RECEIVING_OPPORTUNITY_COUNT"
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partStdCost",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Part_Standard_Cost",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_STANDARD_COST"
        },
        {
            "id":                      "modelNumber",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "END_USE_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "modelNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "helpName":                "End_Use_Part_Model_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
        },
        {
            "id":                      "classCode",
            "elementType":             "input",
            "displayLabelID":          "ITEM_CLASS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "classCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Item_Class_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ITEM_CLASS_CODE"
        },
        {
            "id":                      "invCode",
            "elementType":             "input",
            "displayLabelID":          "INVENTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "invCode",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Inventory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "INVENTORY_CODE"
        },
        {
            "id":                      "partGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "partGroup",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartGroupForm",
            "maxlength":               20,
            "helpName":                "Part_Group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_GROUP"
        },
        {
            "id":                      "factoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "factoryCode",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openFactoryForm",
            "maxlength":               10,
            "helpName":                "Factory_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "FACTORY_CODE"
        },
        {
            "id":                      "routeCodeSn",
            "elementType":             "searchableinput",
            "displayLabelID":          "ROUTE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeCodeSn",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openRouteFindForm",
            "maxlength":               32,
            "helpName":                "Route_Code",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ROUTE_CODE"
        },
        {
            "id":                      "routeNumber",
            "elementType":             "number",
            "displayLabelID":          "ROUTING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "routeNumber",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Routing_Number",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ROUTING_NUMBER"
        },
        {
            "id":                      "nationalStockNumber",
            "elementType":             "input",
            "displayLabelID":          "NATIONAL_STOCK_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "nationalStockNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               15,
            "helpName":                "N_Stock_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "N_STOCK_NUMBER"
        },
        {
            "id":                      "manufacturingPlanRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "MANUFACTURING_PLAN_REQUIRED_FIELD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "manufacturingPlanRequired",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MANUFACTURING_PLAN_REQUIRED_FIELD"
        },
        {
            "id":                      "planningApprovalType",
            "elementType":             "dropdown",
            "displayLabelID":          "PLANNING_APPROVAL_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "domain.headerData",
            "bindValue":               "planningApprovalType",
            "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.domain.headerData.planningApprovalTypeList,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PLANNING_APPROVAL_TYPE"
        },
        {
            "id":                      "suppressMatAllocToHost",
            "elementType":             "checkbox",
            "displayLabelID":          "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "suppressMatAllocToHost",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST"
        },
        ];
        this.durationView = [ {
            "id":                      "durationOnlyLabel",
            "elementType":             "label",
            "displayLabelID":          "SHELF_LIFE_SETUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "timeControlledItem",
            "elementType":             "checkbox",
            "displayLabelID":          "TIME_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "timeControlledItem",
            "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TIME_CONTROLLED_ITEM"
        },
        {
            "id":                      "lifeCycleDuration",
            "elementType":             "number",
            "displayLabelID":          "LIFE_CYCLE_DURATION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeCycleDuration",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Life_Cycle_Duration",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "LIFE_CYCLE_DURATION"
        },
        {
            "id":                      "shelfLife",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLife",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Days",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SHELF_LIFE_DAYS"
        },
        {
            "id":                      "shelfLifeWarningDays",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_WARNING_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeWarningDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "helpName":                "Shelf_Life_Days",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SHELF_LIFE_WARNING_DAYS"
        },
        {
            "id":                      "shelfLifeDaysWip",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS_WIP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "shelfLifeDaysWip",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "helpName":                "Shelf_Life_Days",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SHELF_LIFE_DAYS_WIP"
        },
        {
            "id":                      "lifeLimitDays",
            "elementType":             "number",
            "displayLabelID":          "LIFE_LIMIT_DAYS_NOTE_NO_LIMIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lifeLimitDays",
            "ngChangeEventName":       "dataChanged",
            "numMinValue":             0,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "LIFE_LIMIT_DAYS"
        },

        ];
        this.temperatureControlView = [
            {
                "id":                      "temperatureControlLabel",
                "elementType":             "label",
                "displayLabelID":          "TEMPERATURE_CONTROL_SETUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "requireManufactureDate",
                "elementType":             "checkbox",
                "displayLabelID":          "REQUIRE_MANUFACTURE_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "requireManufactureDate",
                "ngChangeEventName":       "dataChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REQUIRE_MANUFACTURE_DATE"
            },
            {
                "id":                      "warnDaysPastManufacture",
                "elementType":             "number",
                "displayLabelID":          "DAYS_PAST_MANUFACTURE_TO_WARN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "warnDaysPastManufacture",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DAYS_PAST_MANUFACTURE_TO_WARN"
            },
            {
                "id":                      "temperatureControlledItem",
                "elementType":             "checkbox",
                "displayLabelID":          "TEMPERATURE_CONTROLLED_ITEM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "temperatureControlledItem",
                "ngChangeEventName":       "temperatureControlledItemDataChange",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TEMPERATURE_CONTROLLED_ITEM"
            },
            {
                "id":                      "roomLifeMinutes",
                "elementType":             "number",
                "displayLabelID":          "ROOM_LIFE_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "roomLifeMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             -9999999999,
                "numMaxValue":             9999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ROOM_LIFE_MINUTES"
            },
            {
                "id":                      "roomLifeWarningMinutes",
                "elementType":             "number",
                "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "roomLifeWarningMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ROOM_LIFE_WARNING_MINUTES"
            },
            {
                "id":                      "coolerLifeMinutes",
                "elementType":             "number",
                "displayLabelID":          "COOLER_LIFE_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "coolerLifeMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COOLER_LIFE_MINUTES"
            },
            {
                "id":                      "coolerLifeWarningMinutes",
                "elementType":             "number",
                "displayLabelID":          "COOLER_LIFE_WARNING_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "coolerLifeWarningMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COOLER_LIFE_WARNING_MINUTES"
            },
            {
                "id":                      "matHandlingLifeMinutes",
                "elementType":             "number",
                "displayLabelID":          "MATERIAL_HANDLING_LIFE_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "matHandlingLifeMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MATERIAL_HANDLING_LIFE_MINUTES"
            },
            {
                "id":                      "matHandlingLifeWarnMinutes",
                "elementType":             "number",
                "displayLabelID":          "MATERIAL_HANDLING_LIFE_WARNING_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "matHandlingLifeWarnMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MATERIAL_HANDLING_LIFE_WARNING_MINUTES"
            },
            {
                "id":                      "minimumWarmupMinutes",
                "elementType":             "number",
                "displayLabelID":          "MINIMUM_WARMUP_MINUTES",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "minimumWarmupMinutes",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MINIMUM_WARMUP_MINUTES"
            },
            {
                "id":                      "requalificationLimit",
                "elementType":             "number",
                "displayLabelID":          "REQUALIFICATION_LIMIT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "requalificationLimit",
                "ngChangeEventName":       "dataChanged",
                "numMinValue":             0,
                "numMaxValue":             999999999,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REQUALIFICATION_LIMIT"
            },
            {
                "id":                      "cureType",
                "elementType":             "radiogroup",
                "displayLabelID":          "CURE_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "cureType",
                "ngChangeEventName":       "dataChanged",
                "radioGroupOptions":       this.cureTypeArray,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CURE_TYPE"
            },
            {
                "id":                      "treatInventoryAsSingleItem",
                "elementType":             "checkbox",
                "displayLabelID":          "TREAT_INVENTORY_ITEM_NUMBER_AS_SINGLE_ITEM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              this.itemMasterRecord.temperatureControlledItem == "F",
                "dataSourceName":          "itemMasterRecord",
                "bindValue":               "treatInventoryAsSingleItem",
                "ngChangeEventName":       "dataChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
        this.revisionView = [ {
            "id":                      "revisionLabel",
            "elementType":             "label",
            "displayLabelID":          "REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REVISION"
        },
        {
            "id":                      "whoModified",
            "elementType":             "input",
            "displayLabelID":          "REVISED_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "whoModified",
            "maxlength":               8,
            "helpName":                "Revised_By_or_Reviewed_By",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
        },
        {
            "id":                      "dateModified",
            "elementType":             "date",
            "displayLabelID":          "DATE_REVISED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "dateModified",
            "helpName":                "Date_Revised_or_Date_Reviewed",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
        },
        {
            "id":                      "businessUnit",
            "elementType":             "input",
            "displayLabelID":          "BUSINESS_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "businessUnit",
            "maxlength":               3,
            "helpName":                "Business_Unit",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "BUSINESS_UNIT"
        },
        ];
        this.traceView = [ {
            "id":                      "traceByLabel",
            "elementType":             "label",
            "displayLabelID":          "TRACE_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceBySerialNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceBySerialNumber",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByHeatCode",
            "elementType":             "checkbox",
            "displayLabelID":          "HEAT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByHeatCode",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByLotCode",
            "elementType":             "checkbox",
            "displayLabelID":          "LOT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByLotCode",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByTraceCode",
            "elementType":             "checkbox",
            "displayLabelID":          "TRACE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByTraceCode",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByDateCode",
            "elementType":             "checkbox",
            "displayLabelID":          "DATE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByDateCode",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByWorkOrder",
            "elementType":             "checkbox",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByWorkOrder",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByReceiverNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByReceiverNumber",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByUid",
            "elementType":             "checkbox",
            "displayLabelID":          "UID",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByUid",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "TRACE_BY_GROUP"
        },
        {
            "id":                      "traceByShelfLife",
            "elementType":             "checkbox",
            "displayLabelID":          "SHELF_LIFE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByShelfLife",
            "ngChangeEventName":       "traceByRecordChanged",
            "helpName":                "Shelf_Life_Time_Sensitive",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByInventoryItemNumber",
            "elementType":             "checkbox",
            "displayLabelID":          "INVENTORY_ITEM_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "traceByInventoryItemNumber",
            "ngChangeEventName":       "traceByRecordChanged",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "INVENTORY_ITEM_NUMBER"
        },
        ];
        this.extraView = [ {
            "id":                      "itemType",
            "elementType":             "radiogroup",
            "displayLabelID":          "ITEM_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "itemType",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Item_Type_GB",
            "radioGroupOptions":       this.itemTypeArray,
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "appliesToFracas",
            "elementType":             "checkbox",
            "displayLabelID":          "APPLIES_TO_FRACAS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "appliesToFracas",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Applies_to_FRACAS",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "APPLIES_TO_FRACAS"
        },
        {
            "id":                      "configurationRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "CONFIGURATION_RECORD_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "configurationRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Configuration_Record",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "CONFIGURATION_RECORD"
        },
        {
            "id":                      "lineReplaceableUnit",
            "elementType":             "checkbox",
            "displayLabelID":          "LINE_REPLACEABLE_UNIT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "lineReplaceableUnit",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Line_Replaceable_Unit",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "LINE_REPLACEABLE_UNIT"
        },
        {
            "id":                      "hazmatControlled",
            "elementType":             "checkbox",
            "displayLabelID":          "HAZMAT_CONTROLLED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "hazmatControlled",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Hazmat_Controlled",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "HAZMAT_CONTROLLED"
        },
        {
            "id":                      "msdsNumber",
            "elementType":             "input",
            "displayLabelID":          "MSDS_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "msdsNumber",
            "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "MSDS_Number",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MSDS_NUMBER"
        },
        {
            "id":                      "cotsItem",
            "elementType":             "checkbox",
            "displayLabelID":          "COTS_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "cotsItem",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "COTS_Item",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "COTS_ITEM"
        },
        {
            "id":                      "customerReportable",
            "elementType":             "checkbox",
            "displayLabelID":          "CUSTOMER_REPORTABLE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "customerReportable",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Customer_Reportable",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             'CUSTOMER_REPORTABLE'
        },
        {
            "id":                      "softwareRequired",
            "elementType":             "checkbox",
            "displayLabelID":          "SOFTWARE_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareRequired",
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Required",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SOFTWARE_REQUIRED"
        },
        {
            "id":                      "softwareType",
            "elementType":             "radiogroup",
            "displayLabelID":          "SOFTWARE_TYPE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemMasterRecord",
            "bindValue":               "softwareType",
            "radioGroupOptions":       this.softwareTypeArray,
            "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       true,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "SOFTWARE_TYPE"
        },
        ];
        this.fleetManagementView = [ {
            "id":                                 "intervalControl",
            "elementType":                        "intervalControl",
            "displayLabelID":                     "INTERVAL_CONTROL",
            "isVisible":                          true,
            "drawRedBorder":                      false,
            "isReadOnly":                         true,
            "dataSourceName":                     "itemMasterRecord",
            "bindValue":                          "intervalControlledItem",
            "bindValue2":                         "availableForMtbfReporting",
            "ngClickEventName":                   "intervalControlUpdated",
            "addClickEventName":                  "addIntervalControl",
            "deleteClickEventName":               "deleteIntervalControl",
            "isGridDisabled":                     true,
            "isGridCanEdit":                      false,
            "isAvailableForMtbfReportingEnabled": false,
            "isAddEnabled":                       false,
            "isDeleteEnabled":                    false,
            "gridContainer":                      this.domain.intervalControlListGridContainer,
            "gridConfig":                         this.intervalControlListGridConfig,
            "results":                            this.domain.intervalControlListGridData,
            "genericName":                        this.domain.intervalControlListGridGenericName,
            "isLockIconVisible":                  false,
            "isRequiredIconVisible":              false,
            "isLookupIconVisible":                false,
            "isNullIconVisible":                  false,
            "isValidationIconVisible":            false
        },
        ];
        // this.setDefaultWidths();

        if (this.isFromUIConfig && this.acsecuritygroupdomain) {
            [ ...this.generalView,
                ...this.durationView,
                ...this.temperatureControlView,
                ...this.revisionView,
                ...this.traceView,
                ...this.extraView,
                ...this.fleetManagementView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "acsecuritygroupdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    // setDefaultWidths () {
    //     for (let element of this.revisionView) {
    //         if (!element.width) {
    //             element.width = 'col-md-4';
    //         }
    //     }
    //     let views = [ this.generalView, this.durationView, this.traceView, this.extraView, this.adminDrawerView ];
    //     for (let view of views) {
    //         for (let element of view) {
    //             if (!element.width) {
    //                 element.width = "col-md-12";
    //             }
    //         }
    //     }
    // }

    // We are here right now

    setSerialNumberUniquess() {
        if (this.itemmasterdomain.snSetupObj) {
            let snSetupObj = this.itemmasterdomain.snSetupObj;
            if (snSetupObj.snUniqueOrSnPn == "P") {
                this.itemMasterRecord.serialNumberUniqueness = "P";
            } else if (snSetupObj.snUniqueOrSnPn == "S") {
                this.itemMasterRecord.serialNumberUniqueness = "S";
            }
        }
    }

    openProdGroupFindForm() {
        this.findFormLoaded.productGroupFindForm = true;
        this.timeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productGroup) {
            this.itemMasterRecord.prodGroup = selectedRow[0].productGroup;
            this.dataChanged();
        }
    }

    productGroupFindFormClickCancel() {
        angular.element('#productGroupQuery').modal('hide');
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroupFindForm = true;
        this.timeout(() => {
            angular.element("#productSubGroupQuery").modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.itemMasterRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataChanged();
        }
    }

    openRouteFindForm() {
        this.findFormLoaded.routeCodeFindForm = true;
        this.timeout(() => {
            angular.element('#routeCodeQuery').modal('show');
            openRouteCodeFindForm(this);
        }, 0);
    }

    routeCodeFindFormGridClickOK(selectedRow) {
        angular.element('#routeCodeQuery').modal('hide');
        if (selectedRow) {
            this.itemMasterRecord.routeCodeSn = selectedRow.routeCode;
            this.itemMasterRecord.routeNumber = selectedRow.routeNumber;
            this.dataChanged();
        }
    }

    openPartGroupForm() {
        this.findFormLoaded.partGroupFindForm = true;
        this.timeout(() => {
            angular.element('#partGroupQuery').modal('show');
            openPartGroupFindForm(this);
        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].partGroup) {
            this.itemMasterRecord.partGroup = selectedRow[0].partGroup;
            this.dataChanged();
        }
    }

    openFactoryForm() {
        this.findFormLoaded.factoryFindForm = true;
        this.timeout(() => {
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this);
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element('#factoryQuery').modal('hide');
        if (selectedRow && selectedRow[0].factoryCode) {
            this.itemMasterRecord.factoryCode = selectedRow[0].factoryCode;
            this.dataChanged();
        }
    }

    factoryFindFormClickCancel() {
        angular.element('#factoryQuery').modal('hide');
    }

    openCommodityCodeFindForm() {
        this.findFormLoaded.commodityFindForm = true;
        this.timeout(() => {
            angular.element('#commodityQuery').modal('show');
            openCommodityFindForm(this);
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow[0].commRefNum) {
            this.itemMasterRecord.commRefNum = selectedRow[0].commRefNum;
            this.itemMasterRecord.receivingOpportunityCount = selectedRow[0].opportunityCount;
            this.dataChanged();
        }
    }

    openPartCriticalityForm() {
        this.findFormLoaded.partCriticalityFindForm = true;
        this.timeout(() => {
            openPartCriticalityFindForm(this);
        }, 0);
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.partCriticalityCode) {
            this.itemMasterRecord.partCriticalityCode = selectedRow.partCriticalityCode;
            this.dataChanged();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.itemMasterRecord.businessUnit,
                "drilldownType":  type
            };
            // this.findFormLoaded.infoDrillDownFindForm = true;
            // this.timeout(() => {
            showInfoDrilldown(this, caption, params);
            // }, 0);
        }
    }

    validatePnWhenCreation() {
        if (this.itemMasterRecord.partNumber && this.itemMasterRecord.gitemMasterPk == 0) {
            let params = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partNumber
            };
            this.itemMasterPartNumberService.validatePartNum(params).then(data => {
                if (data.isValidPartNumber) {
                    this.warningMessage = this.vari[0].DUPLICATE_PART_NUMBER_EXIST;
                    angular.element('#warningMess').modal('show');
                    this.clickOk = function () {
                        setTimeout(function () {
                            $("#partNumber").focus();
                        }, 300);
                    };
                }
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord || (this.isFromUIConfig && (this.itemmasteruiconfigdomain.uiConfigEdited || this.acsecuritygroupdomain.isLanguageEdited()))) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!this.isFromUIConfig) {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK() {
        switch (this.okExecute) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    manufacturingPlanRequiredChanged() {
        if (this.domain.headerData.manufacturingPlanRequired == "F") {
            this.domain.headerData.planningApprovalType = null;
        }
        this.dataChanged();
    }

    drilldownPartBuyer() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPartPlanner() {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    temperatureControlledItemDataChange() {
        if (this.itemMasterRecord.temperatureControlledItem == "F") {
            this.itemMasterRecord.treatInventoryAsSingleItem = "F";
        }
        this.dataChanged();
    }

    getCommodityCode() {
        if (!this.isNullOrEmptyString(this.itemMasterRecord.commRefNum)) {
            let self = this;
            let params = {
                "commodityCode": this.itemMasterRecord.commRefNum.toUpperCase(),
                "businessUnit":  this.userData.businessUnit,
            };
            this.itemMasterPartNumberService.getCommodityCode(params).then(data => {
                if (data.message) {
                    self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.commodityCodeList && data.commodityCodeList.length > 0) {
                        self.itemMasterRecord.receivingOpportunityCount = data.commodityCodeList[0].opportunityCount;
                    } else {
                        self.itemMasterRecord.receivingOpportunityCount = null;
                    }
                }
            });
        }
    }

    addDataSegment() {
        this.findFormLoaded.dataSegment = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {
                "appliesTo":                 "IM",
                "disableAppliesToOperation": true
            };
            openDataSegmentFindForm(this, false, findFormParams, this.timeout);
        }, 0);
    }

    dataSegmentFindFormGridClickOK(selectedRow) {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById[selectedElements[i].elementId];
                if (duplicateElement) {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd = angular.copy(selectedElements[i]);
                    this.prepareElementToDisplay(newElementToAdd, true);
                    this.adminDrawerView.push(newElementToAdd);
                    this.lookUpUIElementById[newElementToAdd.id] = newElementToAdd;
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.scope.$emit('ITEM_MASTER_UI_CONFIG_EDITED');
                }
            }
        }
    }

    loadCustomElements() {
        let params = {
            "moduleFk":     this.uiConfig.acItemMasterUiConfigPk,
            "moduleRev":    this.uiConfig.uiConfigRev,
            "moduleSn":     !this.objectIsEmpty(this.itemMasterRecord) ? this.itemMasterRecord.gitemMasterPk : "",
            "businessUnit": !this.objectIsEmpty(this.itemMasterRecord) ? this.itemMasterRecord.businessUnit : "",
            "moduleName":   "IM",
            "screenName":   this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return this.itemMasterPartNumberService.getAllCustomElements(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.elements && data.elements.length > 0) {
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = false;
                    for (let i = 0; i < data.elements.length; i++) {
                        this.prepareElementToDisplay(data.elements[i]);
                        this.adminDrawerView.push(data.elements[i]);
                    }
                }
            });
        }
    }

    prepareElementToDisplay(elementToView, isFieldReadOnly = false) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.isScreenReadOnly || isFieldReadOnly || this.isFromUIConfig;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        elementToView.canFlowOver = elementToView.canFlowOver === "T" ? true : false;
        //copy original value forcanFlowOver
        elementToView.orignalCanFlowOver = angular.copy(elementToView.canFlowOver);

        if (this.isFromUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateUiConfig(this);
            };
            elementToView.isFlowOverIconVisible = true;
            elementToView.isFlowOverIconDisabled = !this.userData.isWebAdmin || this.itemmasteruiconfigdomain.viewOnly;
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
        elementToView.ngChangeEventName = "dataChanged";
        elementToView.zoomMemoEventName = "openZoomMemoForm";
        elementToView.bindValue = elementToView.elementId;
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
            //this.customElementData[elementToView.bindValue4] = elementToView.maxLimitTc;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = () => {
                this[elementToView.ngChangeEventName]();
            };
        }

        if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.isScreenReadOnly,
            "moduleType":          "G",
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

    loadCustomElementsData() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (var key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }

        if (this.itemMasterRecord && this.itemMasterRecord.gitemMasterPk && elementIdList.length > 0) {
            let params = {
                "elementIdList": elementIdList,
                "moduleSn":      this.itemMasterRecord.gitemMasterPk,
                "screenName":    this.name,
                "businessUnit":  this.itemMasterRecord.businessUnit
            };
            return this.itemMasterPartNumberService.getSavedCustomElementDataForIm(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.customElementsData) {
                    this.assignCustomDataToElement(data.customElementsData);
                }
            });
        }
    }

    assignCustomDataToElement ( dataFromDb ) {
        if ( dataFromDb && dataFromDb.length > 0 ) {
            for ( let i = 0; i < dataFromDb.length; i++ ) {
                for ( let key in this.lookUpUIElementById ) {
                    if ( dataFromDb[i].elementId == this.lookUpUIElementById[key].elementId ) {
                        switch ( this.lookUpUIElementById[key].elementType ) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if ( dataFromDb[i].textMtsn ) {
                                    this.getMemoText( dataFromDb[i].textMtsn, "G" ).then( data => {
                                        this.customElementData[ dataFromDb[i].elementId ] = data.text;
                                        this.lookUpUIElementById[key].memoTextOriginal = angular.copy(this.customElementData[ dataFromDb[i].elementId ]);
                                    });
                                } else {
                                    this.customElementData[ dataFromDb[i].elementId ] = "";
                                }
                                if ( dataFromDb[i].attachmentGrp ) {
                                    this.lookUpUIElementById[key].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[ dataFromDb[i].elementId ] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.customElementData[ dataFromDb[i].elementId ] = this.frmtDateToDate( dataFromDb[i].dateValue );
                                break;
                            case 'timeControlled':
                                this.customElementData[ dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[ dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate( dataFromDb[i].startTime, true );
                                this.customElementData[ dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate( dataFromDb[i].endTime, true );
                                break;
                            default:
                                break;
                        }
                        break;
                    }
                }
            }
        }
    }

    saveCustomElementsData(itemMasterRecord) {
        let deferred = this.$q.defer();
        let dataToSave = this.createCustomElemenetDataDto();
        if (itemMasterRecord && itemMasterRecord.gitemMasterPk) {
            let params = {
                "customElementsData": dataToSave,
                "loginId":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "moduleSn":           itemMasterRecord.gitemMasterPk,
                "screenName":         this.name,
            };
            this.itemMasterPartNumberService.saveImCustomElementData(params).then(data => {
                let message = this.getVariMessage(data.message);
                if (message) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                deferred.resolve();
            });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }

    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        if (this.customElementData) {
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data = {};
                    data.elementId = key;
                    data.guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
                    switch (this.lookUpUIElementById[key].elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[key];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById[key].memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById[key].attachmentSettings && this.lookUpUIElementById[key].attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById[key].attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[key]);
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[key] ? this.frmtDateDetailedToDate(this.customElementData[key], true) : null;
                            break;
                        default:
                            break;
                    }
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation() {
        let elementSpecData = [];
        for (let element in this.lookUpUIElementById) {
            if (this.lookUpUIElementById[element].isCustomElement) {
                let spec = {};
                spec.elementId = this.lookUpUIElementById[element].elementId;
                spec.isRequired = this.lookUpUIElementById[element].isRequired ? "T" : "F";
                spec.canFlowOver = this.lookUpUIElementById[element].canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params = {
                "enableDataCapture": true,
                "moduleFk":          this.uiConfig.acItemMasterUiConfigPk,
                "moduleRev":         this.uiConfig.uiConfigRev,
                "moduleName":        "IM",
                "loginId":           this.userData.loginId,
                "elementSpecData":   elementSpecData,
                "screenName":        this.name,
                "businessUnit":      this.userData.businessUnit
            };
            this.itemMasterPartNumberService.updateRecordsToElementsRelation(params).then(data => {
                let message = this.getVariMessage(data.message);
                if (message) {
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    startStampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                    this.dataChanged();
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.dataChanged();
            }
        }
    }

    loadIntervalControl () {
        if (this.itemMasterRecord && this.itemMasterRecord.partNumber && this.itemMasterRecord.businessUnit) {
            let params = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber":   this.itemMasterRecord.partNumber
            };
            this.dataService.getIntervalControl(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.intervalControlList.forEach(intervalControl => {
                        intervalControl.lifeLimited = intervalControl.lifeLimited == 'T';
                    });
                    this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length, ...data.intervalControlList);
                    this.updateIntervalControlMapSource();
                }
                this.updateIntervalControlEnabled();
                this.resetIntervalControlListGridData();
            });
        } else {
            this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length);
            this.updateIntervalControlMapSource();
            this.updateIntervalControlEnabled();
            this.resetIntervalControlListGridData();
        }
    }

    resetIntervalControlListGridData () {
        if (this.lookUpUIElementById && this.lookUpUIElementById.intervalControl) {
            this.lookUpUIElementById.intervalControl.results = this.domain.intervalControlListGridData;
        }
        let dataGrid = getGridInstance(this.domain.intervalControlListGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    saveIntervalControl () {
        let intervalControlList = angular.copy(this.domain.intervalControlListGridData);
        intervalControlList.forEach(intervalControl => {
            intervalControl.lifeLimited = intervalControl.lifeLimited ? 'T' : 'F';
        });
        let params = {
            "partNumber":          this.itemMasterRecord.partNumber,
            "businessUnit":        this.itemMasterRecord.businessUnit,
            "intervalControlList": intervalControlList
        };
        this.dataService.saveUpdateIntervalControl(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateIntervalControlEnabled () {
        this.timeout(() => {
            if (this.lookUpUIElementById && this.lookUpUIElementById.intervalControl) {
                let dataGrid = getGridInstance(this.domain.intervalControlListGridContainer);
                this.lookUpUIElementById.intervalControl.isReadOnly = this.itemMasterRecord.traceBySerialNumber != 'T';
                this.lookUpUIElementById.intervalControl.isGridDisabled = this.lookUpUIElementById.intervalControl.isReadOnly || this.itemMasterRecord.intervalControlledItem != 'T';
                this.lookUpUIElementById.intervalControl.isGridCanEdit = !this.lookUpUIElementById.intervalControl.isGridDisabled;
                this.lookUpUIElementById.intervalControl.isAvailableForMtbfReportingEnabled = this.itemMasterRecord.intervalControlledItem == 'T';
                this.lookUpUIElementById.intervalControl.isAddEnabled = this.itemMasterRecord.intervalControlledItem == 'T' && this.domain.intervalControlListGridData.length < 2;
                if (dataGrid) {
                    let data = dataGrid.getSelectedRowsData();
                    this.lookUpUIElementById.intervalControl.isDeleteEnabled = this.itemMasterRecord.intervalControlledItem == 'T' && data && data.length > 0;
                }
            }
        }, 0);
    }

    intervalControlUpdated () {
        this.timeout(() => {
            if (this.itemMasterRecord.intervalControlledItem == 'F') {
                this.itemMasterRecord.availableForMtbfReporting = 'F';
            }
            this.updateIntervalControlEnabled();
        }, 0);
        this.dataChanged();
    }

    addIntervalControl () {
        if (this.domain.intervalControlListGridData.length < 2) {
            let item = {
                "controlType":     'Hours',
                "interval":        null,
                "warnAt":          null,
                "lifeLimited":     false,
                "lifeLimit":       null,
                "lifeLimitWarnAt": null
            };
            let index = this.domain.intervalControlListGridData.findIndex(item => {
                return item.controlType == 'Hours';
            });
            if (index != -1) {
                item.controlType = 'Use';
            }
            this.domain.intervalControlListGridData.push(item);
            this.updateIntervalControlEnabled();
            this.timeout(() => {
                let dataGrid = getGridInstance(this.domain.intervalControlListGridContainer);
                dataGrid.selectRows(item, false);
            }, 0);
        }
    }

    deleteIntervalControl () {
        let dataGrid = getGridInstance(this.domain.intervalControlListGridContainer);
        let data = dataGrid.getSelectedRowsData();
        if (data && data.length > 0) {
            let index = this.domain.intervalControlListGridData.indexOf(data[0]);
            this.domain.intervalControlListGridData.splice(index, 1);
            dataGrid.selectRowsByIndexes(0);
            this.dataChanged();
            this.updateIntervalControlEnabled();
        }
    }
}

export default ItemMasterPartNumber;
