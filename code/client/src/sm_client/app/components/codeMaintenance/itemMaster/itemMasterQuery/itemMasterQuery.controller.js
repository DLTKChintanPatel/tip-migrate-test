// LINT_TAG 3E1E4EEC46324047F7DE8706C3010F18556E03D700941F19FEC03718F0ED437B
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterQueryController extends ItemMasterController {
    constructor(itemMasterQueryService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, itemmasteruiconfigdomain, messageDialogBoxService) {
        super('itemMasterQuery', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterQueryService = itemMasterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.isFromUIConfig = false;
        var self = this;

        if (this.$state.current.name.includes('uiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
            this.updateUiConfigFromUiConfig();
        }

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };

        $scope.$on('UPDATE_UI_CONFIG', () => {
            this.updateUiConfigFromUiConfig();
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info("itemMasterQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ($stateParams && $stateParams.accessType) {
            this.itemmasterdomain.accessType = $stateParams.accessType;
            this.initializeVariables();
        } else if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.itemmasterdomain.accessType = 'E';
            this.initializeVariables();
        }
        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];
        this.itemmasterdomain.deleteDisable = true;
        this.itemmasterdomain.createNewDisable = true;
        this.itemmasterdomain.saveDataDisable = true;

        this.initUISortingOptions();
        if (!this.isFromUIConfig) {
            this.getUiConfig();
        }
    }

    updateUiConfigFromUiConfig () {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadUILayout();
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
        // this.updateRecordsToElementsRelation();
        let uiConfigRev = this.uiConfig.uiConfigRev;
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let revisionView = this.getViewWithoutDataSources(this.revisionView);
        let durationView = this.getViewWithoutDataSources(this.durationView);
        let traceView = this.getViewWithoutDataSources(this.traceView);
        let extraView = this.getViewWithoutDataSources(this.extraView);
        let riPlanningView = this.getViewWithoutDataSources(this.riPlanningView);
        let softwareTypeView = this.getViewWithoutDataSources(this.softwareTypeView);
        let itemTypeView = this.getViewWithoutDataSources(this.itemTypeView);
        let prvntWoCloseView = this.getViewWithoutDataSources(this.prvntWoCloseView);
        let exportView = this.getViewWithoutDataSources(this.exportView);
        let snControlView = this.getViewWithoutDataSources(this.snControlView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = {
            "generalView":      generalView,
            "revisionView":     revisionView,
            "durationView":     durationView,
            "traceView":        traceView,
            "extraView":        extraView,
            "riPlanningView":   riPlanningView,
            "softwareTypeView": softwareTypeView,
            "itemTypeView":     itemTypeView,
            "prvntWoCloseView": prvntWoCloseView,
            "exportView":       exportView,
            "snControlView":    snControlView,
            "adminDrawerView":  adminDrawerView,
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
            this.loadUILayout();
        });
    }

    installMock() {
        this.uiConfig = {
            "validateQueryPartNumber":                     "O",
            "validateQueryPartRevision":                   "O",
            "validateQueryPartIsOnHold":                   "O",
            "validateQueryPartBuyer":                      "O",
            "validateQueryPartPlanner":                    "O",
            "validateQueryPartDesc":                       "O",
            "validateQueryProdGroup":                      "O",
            "validateQueryProductSubgroup":                "O",
            "validateQueryDrawingNumber":                  "O",
            "validateQueryMslLevel":                       "O",
            "validateQueryPartCriticalityCode":            "O",
            "validateQueryCommRefNum":                     "O",
            "validateQueryModelNumber":                    "O",
            "validateQueryClassCode":                      "O",
            "validateQueryInvCode":                        "O",
            "validateQueryPartGroup":                      "O",
            "validateQueryFactoryCode":                    "O",
            "validateQueryRouteCodeSn":                    "O",
            "validateQueryRouteNumber":                    "O",
            "validateQueryNationalStockNumber":            "O",
            "validateQueryTimeControlledItem":             "O",
            "validateQueryLifeCycleDuration":              "O",
            "validateQueryShelfLife":                      "O",
            "validateQuerySuppressMatAllocToHost":         "O",
            "validateQueryTraceBySerialNumber":            "O",
            "validateQueryTraceByHeatCode":                "O",
            "validateQueryTraceByLotCode":                 "O",
            "validateQueryTraceByTraceCode":               "O",
            "validateQueryTraceByDateCode":                "O",
            "validateQueryTraceByWorkOrder":               "O",
            "validateQueryTraceByReceiverNumber":          "O",
            "validateQueryTraceByUid":                     "O",
            "validateQueryTraceByShelfLife":               "O",
            "validateQueryTraceByInventoryItemNumber":     "O",
            "validateQueryAppliesToFracas":                "O",
            "validateQueryConfigurationRequired":          "O",
            "validateQueryLineReplaceableUnit":            "O",
            "validateQueryHazmatControlled":               "O",
            "validateQueryMsdsNumber":                     "O",
            "validateQueryCotsItem":                       "O",
            "validateQuerySoftwareRequired":               "O",
            "validateQuerySoftwareTypeNa":                 "O",
            "validateQuerySoftwareTypeCsc":                "O",
            "validateQuerySoftwareTypeCsci":               "O",
            "validateQueryWhoModified":                    "O",
            "validateQueryDateModifiedFromTo":             "O",
            "validateQueryItemMake":                       "O",
            "validateQueryItemBuy":                        "O",
            "validateQueryItemCfeGfe":                     "O",
            "validateQueryInspRequired":                   "O",
            "validateQueryRiPlanningRequired":             "O",
            "validateQuerySupplierPartNumber":             "O",
            "validateQueryMfgPartNumber":                  "O",
            "validateQueryPrvntWoCloseOpenIp":             "O",
            "validateQueryPrvntWoCloseOpenNc":             "O",
            "validateQueryPrvntWoCloseMissingConfig":      "O",
            "validateQueryPrvntWoCloseIncompConfig":       "O",
            "validateQueryPrvntWoCloseDeviceConfig":       "O",
            "validateQueryPrvntWoCloseRoutedQty":          "O",
            "validateQueryItemTypeEng":                    "O",
            "validateQueryItemTypeManf":                   "O",
            "validateQueryItemTypePhantom":                "O",
            "validateQueryItemTypeRepair":                 "O",
            "validateQueryProprietary":                    "O",
            "validateQueryTariffCode":                     "O",
            "validateQueryCountryCode":                    "O",
            "validateQueryDesignAuthority":                "O",
            "validateQueryEndUsePartModelNumberLoginId":   "O",
            "validateQueryEmailReceipt":                   "O",
            "validateQueryAutoGenSnOff":                   "O",
            "validateQueryAutoGenSnScreen":                "O",
            "validateQueryAutoGenSnInterface":             "O",
            "validateQueryStartingSerialNumber":           "O",
            "validateQueryLastSerialNumberUsed":           "O",
            "validateQueryEndingSerialNumber":             "O",
            "validateQuerySerialNumUniqnessPn":            "O",
            "validateQuerySerialNumUniqnessSn":            "O",
            "validateQuerySerialNumUniqnessFamily":        "O",
            "validateQueryPartFamily":                     "O",
            "validateQueryPatternNumber":                  "O",
            "validateQueryPromptCustSnInfo":               "O",
            "validateQueryAllowQtyGreaterThanOne":         "O",
            "validateQueryManageByAssetNumber":            "O",
            "validateQueryExternallyManaged":              "O",
            "validateQueryAllowSnSpecialChars":            "O",
            "validateQueryDurationOnlyLabel":              "O",
            "validateQueryRevisionLabel":                  "O",
            "validateQueryTraceByLabel":                   "O",
            "validateQuerySoftwareTypeLabel":              "O",
            "validateQueryRiPlanningLabel":                "O",
            "validateQueryPItemTypeLabel":                 "O",
            "validateQueryItemTypeLabel":                  "O",
            "validateQueryExportControlLabel":             "O",
            "validateQuerySnControlLabel":                 "O",
            "validateQueryAutoGenerateSerialNumbersLabel": "O",
            "validateQuerySnUniqueControlLabel":           "O",
            "validateQuerySnMgmtPeriphLabel":              "O",
        };
    }

    initializeVariables() {
        this.itemmasterdomain.queryObj.activeDeactive = true;

        this.itemmasterdomain.queryObj.partNumber = "";
        this.itemmasterdomain.queryObj.partRevision = "";
        this.itemmasterdomain.queryObj.partIsOnHold = undefined;
        this.itemmasterdomain.queryObj.partBuyer = "";
        this.itemmasterdomain.queryObj.partPlanner = "";
        this.itemmasterdomain.queryObj.partDesc = "";
        this.itemmasterdomain.queryObj.prodGroup = "";
        this.itemmasterdomain.queryObj.productSubgroup = undefined;
        this.itemmasterdomain.queryObj.drawingNumber = "";
        this.itemmasterdomain.queryObj.mslLevel = "";
        this.itemmasterdomain.queryObj.partCriticalityCode = "";
        this.itemmasterdomain.queryObj.commRefNum = "";
        this.itemmasterdomain.queryObj.recevingOpportunityCount = "";
        this.itemmasterdomain.queryObj.timeControlledItem = undefined;
        this.itemmasterdomain.queryObj.lifeCycleDuration = null;
        this.itemmasterdomain.queryObj.traceBySerialNumber = undefined;
        this.itemmasterdomain.queryObj.traceByHeatCode = undefined;
        this.itemmasterdomain.queryObj.traceByLotCode = undefined;
        this.itemmasterdomain.queryObj.traceByTraceCode = undefined;
        this.itemmasterdomain.queryObj.traceByDateCode = undefined;
        this.itemmasterdomain.queryObj.traceByWorkOrder = undefined;
        this.itemmasterdomain.queryObj.traceByUid = undefined;
        this.itemmasterdomain.queryObj.traceByReceiverNumber = undefined;
        this.itemmasterdomain.queryObj.traceByShelfLife = undefined;
        this.itemmasterdomain.queryObj.traceByInventoryItemNumber = undefined;
        this.itemmasterdomain.queryObj.shelfLife = null;
        this.itemmasterdomain.queryObj.modelNumber = "";
        this.itemmasterdomain.queryObj.classCode = "";
        this.itemmasterdomain.queryObj.invCode = "";
        this.itemmasterdomain.queryObj.partGroup = "";
        this.itemmasterdomain.queryObj.factoryCode = "";
        this.itemmasterdomain.queryObj.itemMake = undefined;
        this.itemmasterdomain.queryObj.itemBuy = undefined;
        this.itemmasterdomain.queryObj.itemCfeGfe = undefined;
        this.itemmasterdomain.queryObj.inspRequired = undefined;
        this.itemmasterdomain.queryObj.riPlanningRequired = undefined;
        this.itemmasterdomain.queryObj.appliesToFracas = undefined;
        this.itemmasterdomain.queryObj.configurationRequired = undefined;
        this.itemmasterdomain.queryObj.lineReplaceableUnit = undefined;
        this.itemmasterdomain.queryObj.hazmatControlled = undefined;
        this.itemmasterdomain.queryObj.msdsNumber = "";
        this.itemmasterdomain.queryObj.cotsItem = undefined;
        this.itemmasterdomain.queryObj.softwareRequired = undefined;
        this.itemmasterdomain.queryObj.softwareTypeNa = false;
        this.itemmasterdomain.queryObj.softwareTypeCsc = false;
        this.itemmasterdomain.queryObj.softwareTypeCsci = false;
        this.itemmasterdomain.queryObj.routeCodeSn = "";
        this.itemmasterdomain.queryObj.supplierPartNumber = "";
        this.itemmasterdomain.queryObj.mfgPartNumber = "";
        this.itemmasterdomain.queryObj.nationalStockNumber = "";
        this.itemmasterdomain.queryObj.prvntWoCloseOpenIp = undefined;
        this.itemmasterdomain.queryObj.prvntWoCloseOpenNc = undefined;
        this.itemmasterdomain.queryObj.prvntWoCloseMissingConfig = undefined;
        this.itemmasterdomain.queryObj.prvntWoCloseIncompConfig = undefined;
        this.itemmasterdomain.queryObj.prvntWoCloseDeviceConfig = undefined;
        this.itemmasterdomain.queryObj.prvntWoCloseRoutedQty = undefined;
        this.itemmasterdomain.queryObj.itemTypeEng = false;
        this.itemmasterdomain.queryObj.itemTypeManf = false;
        this.itemmasterdomain.queryObj.itemTypePhantom = false;
        this.itemmasterdomain.queryObj.itemTypeRepair = false;
        this.itemmasterdomain.queryObj.proprietary = undefined;
        this.itemmasterdomain.queryObj.tariffCode = "";
        this.itemmasterdomain.queryObj.countryCode = "";
        this.itemmasterdomain.queryObj.designAuthority = "";
        this.itemmasterdomain.queryObj.endUsePartModelNumberLoginId = "";
        this.itemmasterdomain.queryObj.emailReceipt = undefined;
        this.itemmasterdomain.queryObj.autoGenSnOff = false;
        this.itemmasterdomain.queryObj.autoGenSnScreen = false;
        this.itemmasterdomain.queryObj.autoGenSnInterface = false;
        this.itemmasterdomain.queryObj.startingSerialNumber = "";
        this.itemmasterdomain.queryObj.lastSerialNumberUsed = "";
        this.itemmasterdomain.queryObj.endingSerialNumber = "";
        this.itemmasterdomain.queryObj.serialNumUniqnessPn = false;
        this.itemmasterdomain.queryObj.serialNumUniqnessSn = false;
        this.itemmasterdomain.queryObj.serialNumUniqnessFamily = false;
        this.itemmasterdomain.queryObj.partFamily = "";
        this.itemmasterdomain.queryObj.patternNumber = "";
        this.itemmasterdomain.queryObj.promptCustSnInfo = undefined;
        this.itemmasterdomain.queryObj.allowQtyGreaterThanOne = undefined;
        this.itemmasterdomain.queryObj.manageByAssetNumber = undefined;
        this.itemmasterdomain.queryObj.externallyManaged = undefined;
        this.itemmasterdomain.queryObj.allowSnSpecialChars = undefined;
        this.itemmasterdomain.queryObj.whoModified = "";
        this.itemmasterdomain.queryObj.dateModifiedFrom = null;
        this.itemmasterdomain.queryObj.dateModifiedTo = null;
        this.itemmasterdomain.queryObj.businessUnit = this.userData.businessUnit;
        this.itemmasterdomain.queryObj.RStatus = "A";
        this.itemmasterdomain.queryObj.rStatus = "A";
        this.itemmasterdomain.queryObj.suppressMatAllocToHost = undefined;
        this.itemmasterdomain.queryObj.shelfLifeWip = null;
        this.itemmasterdomain.queryObj.temperatureControlledItem = undefined;
        this.itemmasterdomain.queryObj.roomLifeMinutes = null;
        this.itemmasterdomain.queryObj.coolerLifeMinutes = null;
        this.itemmasterdomain.queryObj.requalificationLimit = null;
        this.itemmasterdomain.queryObj.cureType = null;
    }

    performQuery() {
        let params = {
            "itemMasterQueryObj": angular.copy(this.itemmasterdomain.queryObj)
        };
        params.itemMasterQueryObj.dateModifiedFrom = this.itemmasterdomain.queryObj.dateModifiedFrom ? this.dateToFrmtDate(this.itemmasterdomain.queryObj.dateModifiedFrom) : this.itemmasterdomain.queryObj.dateModifiedFrom;
        params.itemMasterQueryObj.dateModifiedTo = this.itemmasterdomain.queryObj.dateModifiedTo ? this.dateToFrmtDate(this.itemmasterdomain.queryObj.dateModifiedTo) : this.itemmasterdomain.queryObj.dateModifiedTo;
        params.itemMasterQueryObj.maxRecordCount = this.userData.setupObj.maxRecordCount;
        this.convertCheckBoxToValues(params.itemMasterQueryObj);
        this.itemMasterdata = [];
        this.itemMasterQueryService.getItemMasterList(params.itemMasterQueryObj).then(data =>{
            if (data.message && data.messageType != "INFO") {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#warningMess").modal("show");
            } else {
                if (data.message) {
                    this.itemMasterdata = data;
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element("#warningMess").modal("show");
                } else {
                    this.itemmasterdomain.clear();
                    this.itemmasterdomain.itemMasterGridData = data.itemMasterList;
                    this.itemmasterdomain.newQueryExecuted = true;
                    this.itemmasterdomain.modifiedItemMasterRecord = null;
                    // this.itemmasterdomain.clear();
                    this.$state.go( 'app.itemmaster.itemmasterlist' );
                }
            }
        });
    }

    closeWarning() {
        angular.element("#warningMess").modal("hide");
        this.itemmasterdomain.clear();
        this.itemmasterdomain.itemMasterGridData = this.itemMasterdata.itemMasterList;
        this.itemmasterdomain.newQueryExecuted = true;
        this.itemmasterdomain.modifiedItemMasterRecord = null;
        this.itemMasterdata = [];
        // this.itemmasterdomain.clear();
        this.$state.go( 'app.itemmaster.itemmasterlist' );
    }

    convertCheckBoxToValues(queryParam) {
        queryParam.partIsOnHold = (this.itemmasterdomain.queryObj.partIsOnHold == true || this.itemmasterdomain.queryObj.partIsOnHold == false) ? ((this.itemmasterdomain.queryObj.partIsOnHold == true) ? "T" : "F") : undefined;
        queryParam.allowSnSpecialChars = (this.itemmasterdomain.queryObj.allowSnSpecialChars == true || this.itemmasterdomain.queryObj.allowSnSpecialChars == false) ? ((this.itemmasterdomain.queryObj.allowSnSpecialChars == true) ? "T" : "F") : undefined;
        queryParam.traceBySerialNumber = (this.itemmasterdomain.queryObj.traceBySerialNumber == true || this.itemmasterdomain.queryObj.traceBySerialNumber == false) ? ((this.itemmasterdomain.queryObj.traceBySerialNumber == true) ? "T" : "F") : undefined;
        queryParam.traceByLotCode = (this.itemmasterdomain.queryObj.traceByLotCode == true || this.itemmasterdomain.queryObj.traceByLotCode == false) ? ((this.itemmasterdomain.queryObj.traceByLotCode == true) ? "T" : "F") : undefined;
        queryParam.traceByDateCode = (this.itemmasterdomain.queryObj.traceByDateCode == true || this.itemmasterdomain.queryObj.traceByDateCode == false) ? ((this.itemmasterdomain.queryObj.traceByDateCode == true) ? "T" : "F") : undefined;
        queryParam.traceByReceiverNumber = (this.itemmasterdomain.queryObj.traceByReceiverNumber == true || this.itemmasterdomain.queryObj.traceByReceiverNumber == false) ? ((this.itemmasterdomain.queryObj.traceByReceiverNumber == true) ? "T" : "F") : undefined;
        queryParam.traceByHeatCode = (this.itemmasterdomain.queryObj.traceByHeatCode == true || this.itemmasterdomain.queryObj.traceByHeatCode == false) ? ((this.itemmasterdomain.queryObj.traceByHeatCode == true) ? "T" : "F") : undefined;
        queryParam.traceByTraceCode = (this.itemmasterdomain.queryObj.traceByTraceCode == true || this.itemmasterdomain.queryObj.traceByTraceCode == false) ? ((this.itemmasterdomain.queryObj.traceByTraceCode == true) ? "T" : "F") : undefined;
        queryParam.traceByWorkOrder = (this.itemmasterdomain.queryObj.traceByWorkOrder == true || this.itemmasterdomain.queryObj.traceByWorkOrder == false) ? ((this.itemmasterdomain.queryObj.traceByWorkOrder == true) ? "T" : "F") : undefined;
        queryParam.traceByUid = (this.itemmasterdomain.queryObj.traceByUid == true || this.itemmasterdomain.queryObj.traceByUid == false) ? ((this.itemmasterdomain.queryObj.traceByUid == true) ? "T" : "F") : undefined;
        queryParam.traceByInventoryItemNumber = (this.itemmasterdomain.queryObj.traceByInventoryItemNumber == true || this.itemmasterdomain.queryObj.traceByInventoryItemNumber == false) ? ((this.itemmasterdomain.queryObj.traceByInventoryItemNumber == true) ? "T" : "F") : undefined;
        queryParam.itemMake = (this.itemmasterdomain.queryObj.itemMake == true || this.itemmasterdomain.queryObj.itemMake == false) ? ((this.itemmasterdomain.queryObj.itemMake == true) ? "T" : "F") : undefined;
        queryParam.itemBuy = (this.itemmasterdomain.queryObj.itemBuy == true || this.itemmasterdomain.queryObj.itemBuy == false) ? ((this.itemmasterdomain.queryObj.itemBuy == true) ? "T" : "F") : undefined;
        queryParam.itemCfeGfe = (this.itemmasterdomain.queryObj.itemCfeGfe == true || this.itemmasterdomain.queryObj.itemCfeGfe == false) ? ((this.itemmasterdomain.queryObj.itemCfeGfe == true) ? "T" : "F") : undefined;
        queryParam.inspRequired = (this.itemmasterdomain.queryObj.inspRequired == true || this.itemmasterdomain.queryObj.inspRequired == false) ? ((this.itemmasterdomain.queryObj.inspRequired == true) ? "T" : "F") : undefined;
        queryParam.riPlanningRequired = (this.itemmasterdomain.queryObj.riPlanningRequired == true || this.itemmasterdomain.queryObj.riPlanningRequired == false) ? ((this.itemmasterdomain.queryObj.riPlanningRequired == true) ? "T" : "F") : undefined;
        queryParam.appliesToFracas = (this.itemmasterdomain.queryObj.appliesToFracas == true || this.itemmasterdomain.queryObj.appliesToFracas == false) ? ((this.itemmasterdomain.queryObj.appliesToFracas == true) ? "T" : "F") : undefined;
        queryParam.configurationRequired = (this.itemmasterdomain.queryObj.configurationRequired == true || this.itemmasterdomain.queryObj.configurationRequired == false) ? ((this.itemmasterdomain.queryObj.configurationRequired == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenIp = (this.itemmasterdomain.queryObj.prvntWoCloseOpenIp == true || this.itemmasterdomain.queryObj.prvntWoCloseOpenIp == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseOpenIp == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseOpenNc = (this.itemmasterdomain.queryObj.prvntWoCloseOpenNc == true || this.itemmasterdomain.queryObj.prvntWoCloseOpenNc == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseOpenNc == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseMissingConfig = (this.itemmasterdomain.queryObj.prvntWoCloseMissingConfig == true || this.itemmasterdomain.queryObj.prvntWoCloseMissingConfig == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseMissingConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseIncompConfig = (this.itemmasterdomain.queryObj.prvntWoCloseIncompConfig == true || this.itemmasterdomain.queryObj.prvntWoCloseIncompConfig == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseIncompConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseDeviceConfig = (this.itemmasterdomain.queryObj.prvntWoCloseDeviceConfig == true || this.itemmasterdomain.queryObj.prvntWoCloseDeviceConfig == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseDeviceConfig == true) ? "T" : "F") : undefined;
        queryParam.prvntWoCloseRoutedQty = (this.itemmasterdomain.queryObj.prvntWoCloseRoutedQty == true || this.itemmasterdomain.queryObj.prvntWoCloseRoutedQty == false) ? ((this.itemmasterdomain.queryObj.prvntWoCloseRoutedQty == true) ? "T" : "F") : undefined;
        queryParam.allowQtyGreaterThanOne = (this.itemmasterdomain.queryObj.allowQtyGreaterThanOne == true || this.itemmasterdomain.queryObj.allowQtyGreaterThanOne == false) ? ((this.itemmasterdomain.queryObj.allowQtyGreaterThanOne == true) ? "T" : "F") : undefined;
        queryParam.manageByAssetNumber = (this.itemmasterdomain.queryObj.manageByAssetNumber == true || this.itemmasterdomain.queryObj.manageByAssetNumber == false) ? ((this.itemmasterdomain.queryObj.manageByAssetNumber == true) ? "T" : "F") : undefined;
        queryParam.externallyManaged = (this.itemmasterdomain.queryObj.externallyManaged == true || this.itemmasterdomain.queryObj.externallyManaged == false) ? ((this.itemmasterdomain.queryObj.externallyManaged == true) ? "T" : "F") : undefined;
        queryParam.serialNumUniqnessPn = (this.itemmasterdomain.queryObj.serialNumUniqnessPn == true || this.itemmasterdomain.queryObj.serialNumUniqnessPn == false) ? ((this.itemmasterdomain.queryObj.serialNumUniqnessPn == true) ? "P" : "") : undefined;
        queryParam.serialNumUniqnessSn = (this.itemmasterdomain.queryObj.serialNumUniqnessSn == true || this.itemmasterdomain.queryObj.serialNumUniqnessSn == false) ? ((this.itemmasterdomain.queryObj.serialNumUniqnessSn == true) ? "S" : "") : undefined;
        queryParam.serialNumUniqnessFamily = (this.itemmasterdomain.queryObj.serialNumUniqnessFamily == true || this.itemmasterdomain.queryObj.serialNumUniqnessFamily == false) ? ((this.itemmasterdomain.queryObj.serialNumUniqnessFamily == true) ? "F" : "") : undefined;
        queryParam.autoGenSnOff = (this.itemmasterdomain.queryObj.autoGenSnOff == true || this.itemmasterdomain.queryObj.autoGenSnOff == false) ? ((this.itemmasterdomain.queryObj.autoGenSnOff == true) ? "O" : "") : undefined   ;
        queryParam.autoGenSnScreen = (this.itemmasterdomain.queryObj.autoGenSnScreen == true || this.itemmasterdomain.queryObj.autoGenSnScreen == false) ? ((this.itemmasterdomain.queryObj.autoGenSnScreen == true) ? "S" : "") : undefined;
        queryParam.autoGenSnInterface = (this.itemmasterdomain.queryObj.autoGenSnInterface == true || this.itemmasterdomain.queryObj.autoGenSnInterface == false) ? ((this.itemmasterdomain.queryObj.autoGenSnInterface == true) ? "I" : "") : undefined;
        queryParam.softwareTypeNa = (this.itemmasterdomain.queryObj.softwareTypeNa == true || this.itemmasterdomain.queryObj.softwareTypeNa == false) ? ((this.itemmasterdomain.queryObj.softwareTypeNa == true) ? "N" : "") : undefined  ;
        queryParam.softwareTypeCsc = (this.itemmasterdomain.queryObj.softwareTypeCsc == true || this.itemmasterdomain.queryObj.softwareTypeCsc == false) ? ((this.itemmasterdomain.queryObj.softwareTypeCsc == true) ? "C" : "") : undefined;
        queryParam.softwareTypeCsci = (this.itemmasterdomain.queryObj.softwareTypeCsci == true || this.itemmasterdomain.queryObj.softwareTypeCsci == false) ? ((this.itemmasterdomain.queryObj.softwareTypeCsci == true) ? "I" : "") : undefined ;
        queryParam.itemTypeEng = (this.itemmasterdomain.queryObj.itemTypeEng == true || this.itemmasterdomain.queryObj.itemTypeEng == false) ? ((this.itemmasterdomain.queryObj.itemTypeEng == true) ? "E" : "") : undefined  ;
        queryParam.itemTypeManf = (this.itemmasterdomain.queryObj.itemTypeManf == true || this.itemmasterdomain.queryObj.itemTypeManf == false) ? ((this.itemmasterdomain.queryObj.itemTypeManf == true) ? "M" : "") : undefined;
        queryParam.itemTypePhantom = (this.itemmasterdomain.queryObj.itemTypePhantom == true || this.itemmasterdomain.queryObj.itemTypePhantom == false) ? ((this.itemmasterdomain.queryObj.itemTypePhantom == true) ? "P" : "") : undefined;
        queryParam.itemTypeRepair = (this.itemmasterdomain.queryObj.itemTypeRepair == true || this.itemmasterdomain.queryObj.itemTypeRepair == false) ? ((this.itemmasterdomain.queryObj.itemTypeRepair == true) ? "R" : "") : undefined ;
        queryParam.traceByShelfLife = (this.itemmasterdomain.queryObj.traceByShelfLife == true || this.itemmasterdomain.queryObj.traceByShelfLife == false) ? ((this.itemmasterdomain.queryObj.traceByShelfLife == true) ? "T" : "F") : undefined ;
        queryParam.timeControlledItem = (this.itemmasterdomain.queryObj.timeControlledItem == true || this.itemmasterdomain.queryObj.timeControlledItem == false) ? ((this.itemmasterdomain.queryObj.timeControlledItem == true) ? "T" : "F") : undefined;
        queryParam.softwareRequired = (this.itemmasterdomain.queryObj.softwareRequired == true || this.itemmasterdomain.queryObj.softwareRequired == false) ? ((this.itemmasterdomain.queryObj.softwareRequired == true) ? "T" : "F") : undefined;
        queryParam.hazmatControlled = (this.itemmasterdomain.queryObj.hazmatControlled == true || this.itemmasterdomain.queryObj.hazmatControlled == false) ? ((this.itemmasterdomain.queryObj.hazmatControlled == true) ? "T" : "F") : undefined;
        queryParam.cotsItem = (this.itemmasterdomain.queryObj.cotsItem == true || this.itemmasterdomain.queryObj.cotsItem == false) ? ((this.itemmasterdomain.queryObj.cotsItem == true) ? "T" : "F") : undefined;
        queryParam.lineReplaceableUnit = (this.itemmasterdomain.queryObj.lineReplaceableUnit == true || this.itemmasterdomain.queryObj.lineReplaceableUnit == false) ? ((this.itemmasterdomain.queryObj.lineReplaceableUnit == true) ? "T" : "F") : undefined;
        queryParam.RStatus = this.itemmasterdomain.queryObj.activeDeactive ? "A" : "I";
        queryParam.rStatus = this.itemmasterdomain.queryObj.activeDeactive ? "A" : "I";
        queryParam.suppressMatAllocToHost = (this.itemmasterdomain.queryObj.suppressMatAllocToHost == true || this.itemmasterdomain.queryObj.suppressMatAllocToHost == false) ? ((this.itemmasterdomain.queryObj.suppressMatAllocToHost == true) ? "T" : "F") : undefined;
        queryParam.temperatureControlledItem = (this.itemmasterdomain.queryObj.temperatureControlledItem == true || this.itemmasterdomain.queryObj.temperatureControlledItem == false) ? ((this.itemmasterdomain.queryObj.temperatureControlledItem == true) ? "T" : "F") : undefined;
    }

    clear() {
        this.initializeVariables();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateUiConfig(self);
            },
            "update": () => {
                if (receiving) {
                    view.map(function (i) {
                        if (i.isLocked) {
                            i.isLocked = false;
                            self.updateUiConfig(self);
                        }
                    });
                    receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.generalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.revisionView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsDurationView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.durationView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsTraceView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.traceView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsExtraView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.extraView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsRiPlanningView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.riPlanningView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsSoftwareTypeView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.softwareTypeView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsItemTypeView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.itemTypeView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsExportView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.exportView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsSnControlView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.snControlView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsPrvntWoCloseView = {
            "connectWith": '#ItemMasterQueryParentId .tipitem',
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
                    this.prvntWoCloseView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateUiConfig(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromUIConfig) {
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
            this.sortableOptionsRiPlanningView = {
                "disabled": true
            };
            this.sortableOptionsSoftwareTypeView = {
                "disabled": true
            };
            this.sortableOptionsItemTypeView = {
                "disabled": true
            };
            this.sortableOptionsExportView = {
                "disabled": true
            };
            this.sortableOptionsSnControlView = {
                "disabled": true
            };
            this.sortableOptionsPrvntWoCloseView = {
                "disabled": true
            };
        }
    }

    updateViews() {
        $log.info('updateViews');
        // this.formatDate();
        // this.populateCodes(this.lookUpUIElementById);
        // this.queryObjOrig = angular.copy(this.itemMaster);
        this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView);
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
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        // if (this.ncData.message) {
        //     this.warningMessage = this.ncData.message;
        //     angular.element('#warningMessNcIdent').modal('show');
        // }
    }

    // isElementValid(element) {
    //     $log.info("isElementValid --> " + element);

    //     if (element.isRequired &&
    //         ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
    //             (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.ncRecord[element.id])) ||
    //             (
    //                 !element.isCustomElement && element.elementType == 'number' &&
    //                 (
    //                     ((element.minimum == null || element.minimum == undefined) && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] <= 0)) ||
    //                     (typeof element.minimum === 'number' && (this.ncRecord[element.bindValue] == undefined || this.ncRecord[element.bindValue] < element.minimum))
    //                 )))) {
    //         this.lookUpUIElementById[element.id].drawRedBorder = true;
    //         this.validData = false;
    //         if (this.focusId == "") {
    //             if (element.elementType == 'number') {
    //                 this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
    //             } else {
    //                 this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
    //             }
    //             if (element.isCustomElement) {
    //                 this.warningMessage = this.warningMessage.replace("%1%", element.label);
    //             } else {
    //                 this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
    //             }
    //             this.focusId = element.id;
    //         }
    //     } else {
    //         this.lookUpUIElementById[element.id].drawRedBorder = false;
    //     }
    // }

    // validateRequiredFields() {
    //     return this.$q((resolve, reject) => {
    //         this.validData = true;
    //         this.focusId = "";

    //         this.generalView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         this.revisionView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         this.durationView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         this.traceView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         this.extraView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         this.riPlanningView.forEach(element => {
    //             this.isElementValid(element);
    //         });

    //         if (!this.validData) {
    //             this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
    //                 resolve(false);
    //             });
    //         } else {
    //             resolve(true);
    //         }
    //     });
    // }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        //let self = this;
        this.defaultUiFields();
        let securityGroup;
        if (this.isFromUIConfig) {
            securityGroup = this.itemmasteruiconfigdomain.securityGroup;
        } else {
            securityGroup = this.userData.primarySecurityGroup;
        }
        // let loadCustomElementPromise = this.loadCustomElements();
        // Promise.all([ loadCustomElementPromise ]).then(() => {
        Promise.resolve([]).then(() => {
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
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.revisionView, uiLayoutObj.durationView, uiLayoutObj.traceView, uiLayoutObj.extraView, uiLayoutObj.riPlanningView, uiLayoutObj.softwareTypeView, uiLayoutObj.itemTypeView, uiLayoutObj.prvntWoCloseView, uiLayoutObj.exportView, uiLayoutObj.snControlView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView, this.itemTypeView, this.prvntWoCloseView, this.exportView, this.snControlView, this.adminDrawerView ]);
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
                        if (uiLayoutObj.riPlanningView) {
                            this.riPlanningView = this.mergeUiLayout(uiLayoutObj.riPlanningView, this.riPlanningView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.softwareTypeView) {
                            this.softwareTypeView = this.mergeUiLayout(uiLayoutObj.softwareTypeView, this.softwareTypeView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.itemTypeView) {
                            this.itemTypeView = this.mergeUiLayout(uiLayoutObj.itemTypeView, this.itemTypeView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.prvntWoCloseView) {
                            this.prvntWoCloseView = this.mergeUiLayout(uiLayoutObj.prvntWoCloseView, this.prvntWoCloseView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.exportView) {
                            this.exportView = this.mergeUiLayout(uiLayoutObj.exportView, this.exportView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.snControlView) {
                            this.snControlView = this.mergeUiLayout(uiLayoutObj.snControlView, this.snControlView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                }
                this.assignViewDataSources(this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.manageScreenAccess();
                this.enableDisableFields();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup(); //Only for UiConfig maintenance
                }
                // this.loadCustomElementsData();
                this.updateViews();
                // this.showHideQtySection();
            });
        });
    }

    manageScreenAccess() {
        this.isScreenReadOnly = false;
        if (this.isFromUIConfig) {
            this.isScreenReadOnly = true;
        }
        // this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord || this.itemmasterdomain.recordCreationInProcess ? false : true;
        // if (this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
        //     this.isScreenReadOnly = true;
        //     this.itemmasterdomain.deleteDisable = true;
        //     if (this.itemmasterdomain.accessType != "E") {
        //         this.itemmasterdomain.createNewDisable = true;
        //         this.itemmasterdomain.deleteDisable = true;
        //     }
        // } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
        //     this.itemmasterdomain.createNewDisable = true;
        //     this.itemmasterdomain.deleteDisable = true;
        // }
    }

    // Look at code starting from here on Friday
    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        if (readOnlyValue == 'T' || this.isScreenReadOnly) {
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
                this.riPlanningView = this.riPlanningView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        this.setElementState("partNumber", "F", this.uiConfig.validateQueryPartNumber, "F");
        this.setElementState("partRevision", "F", this.uiConfig.validateQueryPartRevision, "F");
        this.setElementState("partIsOnHold", "F", this.uiConfig.validateQueryPartIsOnHold, "F");
        this.setElementState("partBuyer", "F", this.uiConfig.validateQueryPartBuyer, "F");
        this.setElementState("partPlanner", "F", this.uiConfig.validateQueryPartPlanner, "F");
        this.setElementState("partDesc", "F", this.uiConfig.validateQueryPartDesc, "F");
        this.setElementState("prodGroup", "F", this.uiConfig.validateQueryProdGroup, "F");
        this.setElementState("productSubgroup", "F", this.uiConfig.validateQueryProductSubgroup, "F");
        this.setElementState("drawingNumber", "F", this.uiConfig.validateQueryDrawingNumber, "F");
        this.setElementState("mslLevel", "F", this.uiConfig.validateQueryMslLevel, "F");
        this.setElementState("partCriticalityCode", "F", this.uiConfig.validateQueryPartCriticalityCode, "F");
        // this.setElementState("unitOfMeasure", "F", this.uiConfig.validateQueryUnitOfMeasure, "F");
        this.setElementState("commRefNum", "F", this.uiConfig.validateQueryCommRefNum, "F");
        // this.setElementState("recevingOpportunityCount", "F", this.uiConfig.validateQueryRecevingOpportunityCount, "F");
        // this.setElementState("partStdCost", "F", this.uiConfig.validateQueryPartStdCost, "F");
        this.setElementState("modelNumber", "F", this.uiConfig.validateQueryModelNumber, "F");
        this.setElementState("classCode", "F", this.uiConfig.validateQueryClassCode, "F");
        this.setElementState("invCode", "F", this.uiConfig.validateQueryInvCode, "F");
        this.setElementState("partGroup", "F", this.uiConfig.validateQueryPartGroup, "F");
        this.setElementState("factoryCode", "F", this.uiConfig.validateQueryFactoryCode, "F");
        this.setElementState("routeCodeSn", "F", this.uiConfig.validateQueryRouteCodeSn, "F");
        this.setElementState("routeNumber", "F", this.uiConfig.validateQueryRouteNumber, "F");
        this.setElementState("nationalStockNumber", "F", this.uiConfig.validateQueryNationalStockNumber, "F");
        // this.setElementState("manufacturingPlanRequired", "F", this.uiConfig.validateQueryManufacturingPlanRequired, "F");
        // this.setElementState("planningApprovalType", "F", this.uiConfig.validateQueryPlanningApprovalType, "F");
        // this.setElementState("limitEditUserToChangeInventoryStatusOnly", "F", this.uiConfig.validateQueryLimitEditUserToChangeInventoryStatusOnly, "F");
        this.setElementState("timeControlledItem", "F", this.uiConfig.validateQueryTimeControlledItem, "F");
        this.setElementState("lifeCycleDuration", "F", this.uiConfig.validateQueryLifeCycleDuration, "F");
        this.setElementState("shelfLife", "F", this.uiConfig.validateQueryShelfLife, "F");
        // this.setElementState("shelfLifeWarningDays", "F", this.uiConfig.validateQueryShelfLifeWarningDays, "F");
        // this.setElementState("shelfLifeDaysWip", "F", this.uiConfig.validateQueryShelfLifeDaysWip, "F");
        // this.setElementState("lifeLimitDays", "F", this.uiConfig.validateQueryLifeLimitDays, "F");
        // this.setElementState("requireManufactureDate", "F", this.uiConfig.validateQueryRequireManufactureDate, "F");
        // this.setElementState("warnDaysPastManufacture", "F", this.uiConfig.validateQueryWarnDaysPastManufacture, "F");
        // this.setElementState("temperatureControlledItem", "F", this.uiConfig.validateQueryTemperatureControlledItem, "F");
        // this.setElementState("roomLifeMinutes", "F", this.uiConfig.validateQueryRoomLifeMinutes, "F");
        // this.setElementState("roomLifeWarningMinutes", "F", this.uiConfig.validateQueryRoomLifeWarningMinutes, "F");
        // this.setElementState("coolerLifeMinutes", "F", this.uiConfig.validateQueryCoolerLifeMinutes, "F");
        // this.setElementState("minimumWarmupMinutes", "F", this.uiConfig.validateQueryMinimumWarmupMinutes, "F");
        // this.setElementState("requalificationLimit", "F", this.uiConfig.validateQueryRequalificationLimit, "F");
        this.setElementState("suppressMatAllocToHost", "F", this.uiConfig.validateQuerySuppressMatAllocToHost, "F");
        // this.setElementState("cureType", "F", this.uiConfig.validateQueryCureType, "F");
        this.setElementState("traceBySerialNumber", "F", this.uiConfig.validateQueryTraceBySerialNumber, "F");
        this.setElementState("traceByHeatCode", "F", this.uiConfig.validateQueryTraceByHeatCode, "F");
        this.setElementState("traceByLotCode", "F", this.uiConfig.validateQueryTraceByLotCode, "F");
        this.setElementState("traceByTraceCode", "F", this.uiConfig.validateQueryTraceByTraceCode, "F");
        this.setElementState("traceByDateCode", "F", this.uiConfig.validateQueryTraceByDateCode, "F");
        this.setElementState("traceByWorkOrder", "F", this.uiConfig.validateQueryTraceByWorkOrder, "F");
        this.setElementState("traceByReceiverNumber", "F", this.uiConfig.validateQueryTraceByReceiverNumber, "F");
        this.setElementState("traceByUid", "F", this.uiConfig.validateQueryTraceByUid, "F");
        this.setElementState("traceByShelfLife", "F", this.uiConfig.validateQueryTraceByShelfLife, "F");
        this.setElementState("traceByInventoryItemNumber", "F", this.uiConfig.validateQueryTraceByInventoryItemNumber, "F");
        // this.setElementState("itemType", "F", this.uiConfig.validateQueryItemType, "F");
        this.setElementState("appliesToFracas", "F", this.uiConfig.validateQueryAppliesToFracas, "F");
        this.setElementState("configurationRequired", "F", this.uiConfig.validateQueryConfigurationRequired, "F");
        this.setElementState("lineReplaceableUnit", "F", this.uiConfig.validateQueryLineReplaceableUnit, "F");
        this.setElementState("hazmatControlled", "F", this.uiConfig.validateQueryHazmatControlled, "F");
        this.setElementState("msdsNumber", "F", this.uiConfig.validateQueryMsdsNumber, "F");
        this.setElementState("cotsItem", "F", this.uiConfig.validateQueryCotsItem, "F");
        // this.setElementState("customerReportable", "F", this.uiConfig.validateQueryCustomerReportable, "F");
        this.setElementState("softwareRequired", "F", this.uiConfig.validateQuerySoftwareRequired, "F");
        this.setElementState("softwareTypeNa", "F", this.uiConfig.validateQuerySoftwareTypeNa, "F");
        this.setElementState("softwareTypeCsc", "F", this.uiConfig.validateQuerySoftwareTypeCsc, "F");
        this.setElementState("softwareTypeCsci", "F", this.uiConfig.validateQuerySoftwareTypeCsci, "F");
        this.setElementState("whoModified", "F", this.uiConfig.validateQueryWhoModified, "F");
        this.setElementState("dateModifiedFromTo", "F", this.uiConfig.validateQueryDateModifiedFromTo, "F");
        this.setElementState("itemMake", "F", this.uiConfig.validateQueryItemMake, "F");
        this.setElementState("itemBuy", "F", this.uiConfig.validateQueryItemBuy, "F");
        this.setElementState("itemCfeGfe", "F", this.uiConfig.validateQueryItemCfeGfe, "F");
        this.setElementState("inspRequired", "F", this.uiConfig.validateQueryInspRequired, "F");
        this.setElementState("riPlanningRequired", "F", this.uiConfig.validateQueryRiPlanningRequired, "F");
        this.setElementState("supplierPartNumber", "F", this.uiConfig.validateQuerySupplierPartNumber, "F");
        this.setElementState("mfgPartNumber", "F", this.uiConfig.validateQueryMfgPartNumber, "F");
        this.setElementState("prvntWoCloseOpenIp", "F", this.uiConfig.validateQueryPrvntWoCloseOpenIp, "F");
        this.setElementState("prvntWoCloseOpenNc", "F", this.uiConfig.validateQueryPrvntWoCloseOpenNc, "F");
        this.setElementState("prvntWoCloseMissingConfig", "F", this.uiConfig.validateQueryPrvntWoCloseMissingConfig, "F");
        this.setElementState("prvntWoCloseIncompConfig", "F", this.uiConfig.validateQueryPrvntWoCloseIncompConfig, "F");
        this.setElementState("prvntWoCloseDeviceConfig", "F", this.uiConfig.validateQueryPrvntWoCloseDeviceConfig, "F");
        this.setElementState("prvntWoCloseRoutedQty", "F", this.uiConfig.validateQueryPrvntWoCloseRoutedQty, "F");
        this.setElementState("itemTypeEng", "F", this.uiConfig.validateQueryItemTypeEng, "F");
        this.setElementState("itemTypeManf", "F", this.uiConfig.validateQueryItemTypeManf, "F");
        this.setElementState("itemTypePhantom", "F", this.uiConfig.validateQueryItemTypePhantom, "F");
        this.setElementState("itemTypeRepair", "F", this.uiConfig.validateQueryItemTypeRepair, "F");
        this.setElementState("proprietary", "F", this.uiConfig.validateQueryProprietary, "F");
        this.setElementState("tariffCode", "F", this.uiConfig.validateQueryTariffCode, "F");
        this.setElementState("countryCode", "F", this.uiConfig.validateQueryCountryCode, "F");
        this.setElementState("designAuthority", "F", this.uiConfig.validateQueryDesignAuthority, "F");
        this.setElementState("endUsePartModelNumberLoginId", "F", this.uiConfig.validateQueryEndUsePartModelNumberLoginId, "F");
        this.setElementState("emailReceipt", "F", this.uiConfig.validateQueryEmailReceipt, "F");
        this.setElementState("autoGenSnOff", "F", this.uiConfig.validateQueryAutoGenSnOff, "F");
        this.setElementState("autoGenSnScreen", "F", this.uiConfig.validateQueryAutoGenSnScreen, "F");
        this.setElementState("autoGenSnInterface", "F", this.uiConfig.validateQueryAutoGenSnInterface, "F");
        this.setElementState("startingSerialNumber", "F", this.uiConfig.validateQueryStartingSerialNumber, "F");
        this.setElementState("lastSerialNumberUsed", "F", this.uiConfig.validateQueryLastSerialNumberUsed, "F");
        this.setElementState("endingSerialNumber", "F", this.uiConfig.validateQueryEndingSerialNumber, "F");
        this.setElementState("serialNumUniqnessPn", "F", this.uiConfig.validateQuerySerialNumUniqnessPn, "F");
        this.setElementState("serialNumUniqnessSn", "F", this.uiConfig.validateQuerySerialNumUniqnessSn, "F");
        this.setElementState("serialNumUniqnessFamily", "F", this.uiConfig.validateQuerySerialNumUniqnessFamily, "F");
        this.setElementState("partFamily", "F", this.uiConfig.validateQueryPartFamily, "F");
        this.setElementState("patternNumber", "F", this.uiConfig.validateQueryPatternNumber, "F");
        this.setElementState("promptCustSnInfo", "F", this.uiConfig.validateQueryPromptCustSnInfo, "F");
        this.setElementState("allowQtyGreaterThanOne", "F", this.uiConfig.validateQueryAllowQtyGreaterThanOne, "F");
        this.setElementState("manageByAssetNumber", "F", this.uiConfig.validateQueryManageByAssetNumber, "F");
        this.setElementState("externallyManaged", "F", this.uiConfig.validateQueryExternallyManaged, "F");
        this.setElementState("allowSnSpecialChars", "F", this.uiConfig.validateQueryAllowSnSpecialChars, "F");

        this.setElementState("durationOnlyLabel", "F", this.uiConfig.validateQueryDurationOnlyLabel, "F");
        this.setElementState("revisionLabel", "F", this.uiConfig.validateQueryRevisionLabel, "F");
        this.setElementState("traceByLabel", "F", this.uiConfig.validateQueryTraceByLabel, "F");
        this.setElementState("softwareTypeLabel", "F", this.uiConfig.validateQuerySoftwareTypeLabel, "F");
        this.setElementState("riPlanningLabel", "F", this.uiConfig.validateQueryRiPlanningLabel, "F");
        this.setElementState("prvntWoCloseLabel", "F", this.uiConfig.validateQueryPItemTypeLabel, "F");
        this.setElementState("itemTypeLabel", "F", this.uiConfig.validateQueryItemTypeLabel, "F");
        this.setElementState("exportControlLabel", "F", this.uiConfig.validateQueryExportControlLabel, "F");
        this.setElementState("snControlLabel", "F", this.uiConfig.validateQuerySnControlLabel, "F");
        this.setElementState("autoGenerateSerialNumbersLabel", "F", this.uiConfig.validateQueryAutoGenerateSerialNumbersLabel, "F");
        this.setElementState("snUniqueControlLabel", "F", this.uiConfig.validateQuerySnUniqueControlLabel, "F");
        this.setElementState("snMgmtPeripLabel", "F", this.uiConfig.validateQuerySnMgmtPeriphLabel, "F");
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for UiConfig setup, it doesn't update the actual value in UiConfig object. So we have to manualy update the UiConfig in domain object */
    updateUiConfig(scope) {
        let self = scope;
        // self.updateCustomElementValidations(self);

        self.uiConfig.validateQueryPartNumber = self.lookUpUIElementById.partNumber.validationType;
        self.uiConfig.validateQueryPartRevision = self.lookUpUIElementById.partRevision.validationType;
        self.uiConfig.validateQueryPartIsOnHold = self.lookUpUIElementById.partIsOnHold.validationType;
        self.uiConfig.validateQueryPartBuyer = self.lookUpUIElementById.partBuyer.validationType;
        self.uiConfig.validateQueryPartPlanner = self.lookUpUIElementById.partPlanner.validationType;
        self.uiConfig.validateQueryPartDesc = self.lookUpUIElementById.partDesc.validationType;
        self.uiConfig.validateQueryProdGroup = self.lookUpUIElementById.prodGroup.validationType;
        self.uiConfig.validateQueryProductSubgroup = self.lookUpUIElementById.productSubgroup.validationType;
        self.uiConfig.validateQueryDrawingNumber = self.lookUpUIElementById.drawingNumber.validationType;
        self.uiConfig.validateQueryMslLevel = self.lookUpUIElementById.mslLevel.validationType;
        self.uiConfig.validateQueryPartCriticalityCode = self.lookUpUIElementById.partCriticalityCode.validationType;
        // self.uiConfig.validateQueryUnitOfMeasure = self.lookUpUIElementById.unitOfMeasure.validationType;
        self.uiConfig.validateQueryCommRefNum = self.lookUpUIElementById.commRefNum.validationType;
        // self.uiConfig.validateQueryRecevingOpportunityCount = self.lookUpUIElementById.recevingOpportunityCount.validationType;
        // self.uiConfig.validateQueryPartStdCost = self.lookUpUIElementById.partStdCost.validationType;
        self.uiConfig.validateQueryModelNumber = self.lookUpUIElementById.modelNumber.validationType;
        self.uiConfig.validateQueryClassCode = self.lookUpUIElementById.classCode.validationType;
        self.uiConfig.validateQueryInvCode = self.lookUpUIElementById.invCode.validationType;
        self.uiConfig.validateQueryPartGroup = self.lookUpUIElementById.partGroup.validationType;
        self.uiConfig.validateQueryFactoryCode = self.lookUpUIElementById.factoryCode.validationType;
        self.uiConfig.validateQueryRouteCodeSn = self.lookUpUIElementById.routeCodeSn.validationType;
        self.uiConfig.validateQueryRouteNumber = self.lookUpUIElementById.routeNumber.validationType;
        self.uiConfig.validateQueryNationalStockNumber = self.lookUpUIElementById.nationalStockNumber.validationType;
        // self.uiConfig.validateQueryManufacturingPlanRequired = self.lookUpUIElementById.manufacturingPlanRequired.validationType;
        // self.uiConfig.validateQueryPlanningApprovalType = self.lookUpUIElementById.planningApprovalType.validationType;
        // self.uiConfig.validateQueryLimitEditUserToChangeInventoryStatusOnly = self.lookUpUIElementById.limitEditUserToChangeInventoryStatusOnly.validationType;
        self.uiConfig.validateQueryTimeControlledItem = self.lookUpUIElementById.timeControlledItem.validationType;
        self.uiConfig.validateQueryLifeCycleDuration = self.lookUpUIElementById.lifeCycleDuration.validationType;
        self.uiConfig.validateQueryShelfLife = self.lookUpUIElementById.shelfLife.validationType;
        // self.uiConfig.validateQueryShelfLifeWarningDays = self.lookUpUIElementById.shelfLifeWarningDays.validationType;
        // self.uiConfig.validateQueryShelfLifeDaysWip = self.lookUpUIElementById.shelfLifeDaysWip.validationType;
        // self.uiConfig.validateQueryLifeLimitDays = self.lookUpUIElementById.lifeLimitDays.validationType;
        // self.uiConfig.validateQueryRequireManufactureDate = self.lookUpUIElementById.requireManufactureDate.validationType;
        // self.uiConfig.validateQueryWarnDaysPastManufacture = self.lookUpUIElementById.warnDaysPastManufacture.validationType;
        // self.uiConfig.validateQueryTemperatureControlledItem = self.lookUpUIElementById.temperatureControlledItem.validationType;
        // self.uiConfig.validateQueryRoomLifeMinutes = self.lookUpUIElementById.roomLifeMinutes.validationType;
        // self.uiConfig.validateQueryRoomLifeWarningMinutes = self.lookUpUIElementById.roomLifeWarningMinutes.validationType;
        // self.uiConfig.validateQueryCoolerLifeMinutes = self.lookUpUIElementById.coolerLifeMinutes.validationType;
        // self.uiConfig.validateQueryMinimumWarmupMinutes = self.lookUpUIElementById.minimumWarmupMinutes.validationType;
        // self.uiConfig.validateQueryRequalificationLimit = self.lookUpUIElementById.requalificationLimit.validationType;
        self.uiConfig.validateQuerySuppressMatAllocToHost = self.lookUpUIElementById.suppressMatAllocToHost.validationType;
        // self.uiConfig.validateQueryCureType = self.lookUpUIElementById.cureType.validationType;
        self.uiConfig.validateQueryTraceBySerialNumber = self.lookUpUIElementById.traceBySerialNumber.validationType;
        self.uiConfig.validateQueryTraceByHeatCode = self.lookUpUIElementById.traceByHeatCode.validationType;
        self.uiConfig.validateQueryTraceByLotCode = self.lookUpUIElementById.traceByLotCode.validationType;
        self.uiConfig.validateQueryTraceByTraceCode = self.lookUpUIElementById.traceByTraceCode.validationType;
        self.uiConfig.validateQueryTraceByDateCode = self.lookUpUIElementById.traceByDateCode.validationType;
        self.uiConfig.validateQueryTraceByWorkOrder = self.lookUpUIElementById.traceByWorkOrder.validationType;
        self.uiConfig.validateQueryTraceByReceiverNumber = self.lookUpUIElementById.traceByReceiverNumber.validationType;
        self.uiConfig.validateQueryTraceByUid = self.lookUpUIElementById.traceByUid.validationType;
        self.uiConfig.validateQueryTraceByShelfLife = self.lookUpUIElementById.traceByShelfLife.validationType;
        self.uiConfig.validateQueryTraceByInventoryItemNumber = self.lookUpUIElementById.traceByInventoryItemNumber.validationType;
        // self.uiConfig.validateQueryItemType = self.lookUpUIElementById.itemType.validationType;
        self.uiConfig.validateQueryAppliesToFracas = self.lookUpUIElementById.appliesToFracas.validationType;
        self.uiConfig.validateQueryConfigurationRequired = self.lookUpUIElementById.configurationRequired.validationType;
        self.uiConfig.validateQueryLineReplaceableUnit = self.lookUpUIElementById.lineReplaceableUnit.validationType;
        self.uiConfig.validateQueryHazmatControlled = self.lookUpUIElementById.hazmatControlled.validationType;
        self.uiConfig.validateQueryMsdsNumber = self.lookUpUIElementById.msdsNumber.validationType;
        self.uiConfig.validateQueryCotsItem = self.lookUpUIElementById.cotsItem.validationType;
        // self.uiConfig.validateQueryCustomerReportable = self.lookUpUIElementById.customerReportable.validationType;
        self.uiConfig.validateQuerySoftwareRequired = self.lookUpUIElementById.softwareRequired.validationType;
        self.uiConfig.validateQuerySoftwareTypeNa = self.lookUpUIElementById.softwareTypeNa.validationType;
        self.uiConfig.validateQuerySoftwareTypeCsc = self.lookUpUIElementById.softwareTypeCsc.validationType;
        self.uiConfig.validateQuerySoftwareTypeCsci = self.lookUpUIElementById.softwareTypeCsci.validationType;
        self.uiConfig.validateQueryWhoModified = self.lookUpUIElementById.whoModified.validationType;
        self.uiConfig.validateQueryDateModifiedFromTo = self.lookUpUIElementById.dateModifiedFromTo.validationType;
        self.uiConfig.validateQueryItemMake = self.lookUpUIElementById.itemMake.validationType;
        self.uiConfig.validateQueryItemBuy = self.lookUpUIElementById.itemBuy.validationType;
        self.uiConfig.validateQueryItemCfeGfe = self.lookUpUIElementById.itemCfeGfe.validationType;
        self.uiConfig.validateQueryInspRequired = self.lookUpUIElementById.inspRequired.validationType;
        self.uiConfig.validateQueryRiPlanningRequired = self.lookUpUIElementById.riPlanningRequired.validationType;
        self.uiConfig.validateQuerySupplierPartNumber = self.lookUpUIElementById.supplierPartNumber.validationType;
        self.uiConfig.validateQueryMfgPartNumber = self.lookUpUIElementById.mfgPartNumber.validationType;
        self.uiConfig.validateQueryPrvntWoCloseOpenIp = self.lookUpUIElementById.prvntWoCloseOpenIp.validationType;
        self.uiConfig.validateQueryPrvntWoCloseOpenNc = self.lookUpUIElementById.prvntWoCloseOpenNc.validationType;
        self.uiConfig.validateQueryPrvntWoCloseMissingConfig = self.lookUpUIElementById.prvntWoCloseMissingConfig.validationType;
        self.uiConfig.validateQueryPrvntWoCloseIncompConfig = self.lookUpUIElementById.prvntWoCloseIncompConfig.validationType;
        self.uiConfig.validateQueryPrvntWoCloseDeviceConfig = self.lookUpUIElementById.prvntWoCloseDeviceConfig.validationType;
        self.uiConfig.validateQueryPrvntWoCloseRoutedQty = self.lookUpUIElementById.prvntWoCloseRoutedQty.validationType;
        self.uiConfig.validateQueryItemTypeEng = self.lookUpUIElementById.itemTypeEng.validationType;
        self.uiConfig.validateQueryItemTypeManf = self.lookUpUIElementById.itemTypeManf.validationType;
        self.uiConfig.validateQueryItemTypePhantom = self.lookUpUIElementById.itemTypePhantom.validationType;
        self.uiConfig.validateQueryItemTypeRepair = self.lookUpUIElementById.itemTypeRepair.validationType;
        self.uiConfig.validateQueryProprietary = self.lookUpUIElementById.proprietary.validationType;
        self.uiConfig.validateQueryTariffCode = self.lookUpUIElementById.tariffCode.validationType;
        self.uiConfig.validateQueryCountryCode = self.lookUpUIElementById.countryCode.validationType;
        self.uiConfig.validateQueryDesignAuthority = self.lookUpUIElementById.designAuthority.validationType;
        self.uiConfig.validateQueryEndUsePartModelNumberLoginId = self.lookUpUIElementById.endUsePartModelNumberLoginId.validationType;
        self.uiConfig.validateQueryEmailReceipt = self.lookUpUIElementById.emailReceipt.validationType;
        self.uiConfig.validateQueryAutoGenSnOff = self.lookUpUIElementById.autoGenSnOff.validationType;
        self.uiConfig.validateQueryAutoGenSnScreen = self.lookUpUIElementById.autoGenSnScreen.validationType;
        self.uiConfig.validateQueryAutoGenSnInterface = self.lookUpUIElementById.autoGenSnInterface.validationType;
        self.uiConfig.validateQueryStartingSerialNumber = self.lookUpUIElementById.startingSerialNumber.validationType;
        self.uiConfig.validateQueryLastSerialNumberUsed = self.lookUpUIElementById.lastSerialNumberUsed.validationType;
        self.uiConfig.validateQueryEndingSerialNumber = self.lookUpUIElementById.endingSerialNumber.validationType;
        self.uiConfig.validateQuerySerialNumUniqnessPn = self.lookUpUIElementById.serialNumUniqnessPn.validationType;
        self.uiConfig.validateQuerySerialNumUniqnessSn = self.lookUpUIElementById.serialNumUniqnessSn.validationType;
        self.uiConfig.validateQuerySerialNumUniqnessFamily = self.lookUpUIElementById.serialNumUniqnessFamily.validationType;
        self.uiConfig.validateQueryPartFamily = self.lookUpUIElementById.partFamily.validationType;
        self.uiConfig.validateQueryPatternNumber = self.lookUpUIElementById.patternNumber.validationType;
        self.uiConfig.validateQueryPromptCustSnInfo = self.lookUpUIElementById.promptCustSnInfo.validationType;
        self.uiConfig.validateQueryAllowQtyGreaterThanOne = self.lookUpUIElementById.allowQtyGreaterThanOne.validationType;
        self.uiConfig.validateQueryManageByAssetNumber = self.lookUpUIElementById.manageByAssetNumber.validationType;
        self.uiConfig.validateQueryExternallyManaged = self.lookUpUIElementById.externallyManaged.validationType;
        self.uiConfig.validateQueryAllowSnSpecialChars = self.lookUpUIElementById.allowSnSpecialChars.validationType;

        self.uiConfig.validateQueryDurationOnlyLabel = self.lookUpUIElementById.durationOnlyLabel.validationType;
        self.uiConfig.validateQueryRevisionLabel = self.lookUpUIElementById.revisionLabel.validationType;
        self.uiConfig.validateQueryTraceByLabel = self.lookUpUIElementById.traceByLabel.validationType;
        self.uiConfig.validateQuerySoftwareTypeLabel = self.lookUpUIElementById.softwareTypeLabel.validationType;
        self.uiConfig.validateQueryRiPlanningLabel = self.lookUpUIElementById.riPlanningLabel.validationType;
        self.uiConfig.validateQueryPItemTypeLabel = self.lookUpUIElementById.prvntWoCloseLabel.validationType;
        self.uiConfig.validateQueryItemTypeLabel = self.lookUpUIElementById.itemTypeLabel.validationType;
        self.uiConfig.validateQueryExportControlLabel = self.lookUpUIElementById.exportControlLabel.validationType;
        self.uiConfig.validateQuerySnControlLabel = self.lookUpUIElementById.snControlLabel.validationType;
        self.uiConfig.validateQueryAutoGenerateSerialNumbersLabel = self.lookUpUIElementById.autoGenerateSerialNumbersLabel.validationType;
        self.uiConfig.validateQuerySnUniqueControlLabel = self.lookUpUIElementById.snUniqueControlLabel.validationType;
        self.uiConfig.validateQuerySnMgmtPeriphLabel = self.lookUpUIElementById.snMgmtPeripLabel.validationType;

        self.scope.$emit('ITEM_MASTER_UI_CONFIG_EDITED');
        // self.itemmasterdomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig);
    }

    assignViewDataSources(generalView, revisionView, durationView, traceView, extraView, riPlanningView, softwareTypeView,  itemTypeView, prvntWoCloseView,  exportView, snControlView, adminDrawerView) {
        this.assignUILayoutDataSources(generalView);
        this.assignUILayoutDataSources(revisionView);
        this.assignUILayoutDataSources(durationView);
        this.assignUILayoutDataSources(traceView);
        this.assignUILayoutDataSources(extraView);
        this.assignUILayoutDataSources(riPlanningView);
        this.assignUILayoutDataSources(softwareTypeView);
        this.assignUILayoutDataSources(itemTypeView);
        this.assignUILayoutDataSources(prvntWoCloseView);
        this.assignUILayoutDataSources(exportView);
        this.assignUILayoutDataSources(snControlView);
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
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partNumber",
            // "ngChangeEventName":       "dataChanged",
            "blurEventName":           "validatePnWhenCreation",
            "maxlength":               50,
            "helpName":                "Part_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partRevision",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partRevision",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               10,
            "helpName":                "Part_Revision",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partIsOnHold",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "ON_HOLD",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partIsOnHold",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "On_Hold_chkbx",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partBuyer",
            "elementType":             "input",
            "displayLabelID":          "BUYER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partBuyer",
            // "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartBuyer",
            "maxlength":               12,
            "helpName":                "Buyer",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partPlanner",
            "elementType":             "input",
            "displayLabelID":          "PLANNER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partPlanner",
            // "ngChangeEventName":       "dataChanged",
            "isDrilldown":             true,
            "drilldownClickEventName": "drilldownPartPlanner",
            "maxlength":               12,
            "helpName":                "Planner",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partDesc",
            "elementType":             "textareaForTextSummary",
            "displayLabelID":          "DESCRIPTION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partDesc",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               240,
            "helpName":                "Description",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prodGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prodGroup",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProdGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "productSubgroup",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               16,
            "helpName":                "Product_Sub_Group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "drawingNumber",
            "elementType":             "input",
            "displayLabelID":          "DRAWING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "drawingNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               30,
            "helpName":                "Drawing_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "mslLevel",
            "elementType":             "dropdown",
            "displayLabelID":          "MOISTURE_SENSITIVITY_LEVEL",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "mslLevel",
            // "ngChangeEventName":       "dataChanged",
            "dropdownselection":       this.mslLevelArray,
            "helpName":                "Moisture_Sensitivity_Lvl",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partCriticalityCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_CRITICALITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partCriticalityCode",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartCriticalityForm",
            "maxlength":               15,
            "helpName":                "Part_Criticality",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "unitOfMeasure",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "UNIT_OF_MEASURE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "unitOfMeasure",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               4,
            "helpName":                "Unit_of_Measure",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "commRefNum",
            "elementType":             "searchableinput",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "commRefNum",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openCommodityCodeFindForm",
            "maxlength":               81,
            "helpName":                "Commodity_Code",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "recevingOpportunityCount",
            "elementType":             "number",
            "displayLabelID":          "RECEIVING_OPPORUNITY_COUNT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "recevingOpportunityCount",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Receiving_Opportunity_Count",
            "numMinValue":             0,
            "numMaxValue":             9999,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partStdCost",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Part_Standard_Cost",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "modelNumber",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "END_USE_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "modelNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "helpName":                "End_Use_Part_Model_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "classCode",
            "elementType":             "input",
            "displayLabelID":          "ITEM_CLASS_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "classCode",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Item_Class_Code",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "invCode",
            "elementType":             "input",
            "displayLabelID":          "INVENTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "invCode",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               6,
            "helpName":                "Inventory_Code",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partGroup",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openPartGroupForm",
            "maxlength":               20,
            "helpName":                "Part_Group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "factoryCode",
            "elementType":             "searchableinput",
            "displayLabelID":          "FACTORY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "factoryCode",
            // "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openFactoryForm",
            "maxlength":               10,
            "helpName":                "Factory_Code",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeCodeSn",
            "elementType":             "searchableinput",
            "displayLabelID":          "ROUTE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "routeCodeSn",
            "ngChangeEventName":       "dataChanged",
            "ngClickEventName":        "openRouteFindForm",
            "maxlength":               32,
            "helpName":                "Route_Code",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "supplierPartNumber",
            "elementType":             "input",
            "displayLabelID":          "ROUTE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "supplierPartNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "helpName":                "Supplier_Part_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },

        {
            "id":                      "mfgPartNumber",
            "elementType":             "input",
            "displayLabelID":          "MANUFACTURING_PART_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "mfgPartNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "routeNumber",
            "elementType":             "number",
            "displayLabelID":          "ROUTING_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "routeNumber",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Routing_Number",
            "numMinValue":             0,
            "numMaxValue":             999999999,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "nationalStockNumber",
            "elementType":             "input",
            "displayLabelID":          "NATIONAL_STOCK_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "nationalStockNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               15,
            "helpName":                "N_Stock_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "endUsePartModelNumberLoginId",
            "elementType":             "lowercaseinput",
            "displayLabelID":          "END_USE_PART_MODEL_NUMBER_LOGIN_ID",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "endUsePartModelNumberLoginId",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               8,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "emailReceipt",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "EMAIL_RECEIPIENT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "emailReceipt",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Email_Recipient",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        // {
        //     "id":                      "manufacturingPlanRequired",
        //     "elementType":             "tristatecheckbox",
        //     "displayLabelID":          "MANUFACTURING_PLAN_REQUIRED_FIELD",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "domain.headerData",
        //     "bindValue":               "manufacturingPlanRequired",
        //     // "ngChangeEventName":       "dataChanged",
        //     "trueValue":               "yes",
        //     "falselValue":             "no",
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "planningApprovalType",
        //     "elementType":             "dropdown",
        //     "displayLabelID":          "PLANNING_APPROVAL_TYPE",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "domain.headerData",
        //     "bindValue":               "planningApprovalType",
        //     // "ngChangeEventName":       "dataChanged",
        //     "dropdownselection":       this.domain.headerData.planningApprovalTypeList,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        ];
        this.durationView = [ {
            "id":                      "durationOnlyLabel",
            "elementType":             "label",
            "displayLabelID":          "DURATION_ONLY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        //  {
        //     "id":                      "limitEditUserToChangeInventoryStatusOnly",
        //     "elementType":             "tristatecheckbox",
        //     "displayLabelID":          "LIMIT_EDIT_USER_TO_CHANGE_INVENTORY_STATUS_ONLY",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "limitEditUserToChangeInventoryStatusOnly",
        //     // "ngChangeEventName":       "dataChanged",
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        {
            "id":                      "timeControlledItem",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "TIME_CONTROLLED_ITEM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "timeControlledItem",
            // "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lifeCycleDuration",
            "elementType":             "number",
            "displayLabelID":          "LIFE_CYCLE_DURATION",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "lifeCycleDuration",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Life_Cycle_Duration",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "shelfLife",
            "elementType":             "number",
            "displayLabelID":          "SHELF_LIFE_DAYS",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "shelfLife",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Days",
            "numMinValue":             -9999999999,
            "numMaxValue":             9999999999,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        // {
        //     "id":                      "shelfLifeWarningDays",
        //     "elementType":             "number",
        //     "displayLabelID":          "SHELF_LIFE_WARNING_DAYS",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "shelfLifeWarningDays",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             -9999999999,
        //     "numMaxValue":             9999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "shelfLifeDaysWip",
        //     "elementType":             "number",
        //     "displayLabelID":          "SHELF_LIFE_DAYS_WIP",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "shelfLifeDaysWip",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             -9999999999,
        //     "numMaxValue":             9999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "lifeLimitDays",
        //     "elementType":             "number",
        //     "displayLabelID":          "LIFE_LIMIT_DAYS_NOTE_NO_LIMIT",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "lifeLimitDays",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             9999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "requireManufactureDate",
        //     "elementType":             "tristatecheckbox",
        //     "displayLabelID":          "REQUIRE_MANUFACTURE_DATE",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "requireManufactureDate",
        //     // "ngChangeEventName":       "dataChanged",
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "warnDaysPastManufacture",
        //     "elementType":             "number",
        //     "displayLabelID":          "DAYS_PAST_MANUFACTURE_TO_WARN",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "warnDaysPastManufacture",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "temperatureControlledItem",
        //     "elementType":             "number",
        //     "displayLabelID":          "TEMPERATURE_CONTROLLED_ITEM",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "temperatureControlledItem",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "roomLifeMinutes",
        //     "elementType":             "number",
        //     "displayLabelID":          "ROOM_LIFE_MINUTES",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "roomLifeMinutes",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             -9999999999,
        //     "numMaxValue":             9999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "roomLifeWarningMinutes",
        //     "elementType":             "number",
        //     "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "roomLifeWarningMinutes",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "roomLifeWarningMinutes",
        //     "elementType":             "number",
        //     "displayLabelID":          "ROOM_LIFE_WARNING_MINUTES",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "roomLifeWarningMinutes",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "coolerLifeMinutes",
        //     "elementType":             "number",
        //     "displayLabelID":          "COOLER_LIFE_MINUTES",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "coolerLifeMinutes",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "minimumWarmupMinutes",
        //     "elementType":             "number",
        //     "displayLabelID":          "MINIMUM_WARMUP_MINUTES",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "minimumWarmupMinutes",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        // {
        //     "id":                      "requalificationLimit",
        //     "elementType":             "number",
        //     "displayLabelID":          "REQUALIFICATION_LIMIT",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "requalificationLimit",
        //     // "ngChangeEventName":       "dataChanged",
        //     "numMinValue":             0,
        //     "numMaxValue":             999999999,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        {
            "id":                      "suppressMatAllocToHost",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "suppressMatAllocToHost",
            // "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        // {
        //     "id":                      "cureType",
        //     "elementType":             "tristatecheckbox",
        //     "displayLabelID":          "CURE_TYPE",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "cureType",
        //     // "ngChangeEventName":       "dataChanged",
        //     "radioGroupOptions":       this.cureTypeArray,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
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
            "isValidationIconVisible": false
        },
        {
            "id":                      "whoModified",
            "elementType":             "lowercaseinput",
            "displayLabelID":          "REVISED_BY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "whoModified",
            "maxlength":               8,
            "helpName":                "Revised_By_or_Reviewed_By",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "dateModifiedFromTo",
            "elementType":             "datetoandfrom",
            "displayLabelID":          "DATE_REVISED_FROM",
            "displayLabelID_2":        "DATE_REVISED_TO",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "dateModifiedFrom",
            "bindValue2":              "dateModifiedTo",
            "helpName":                "Date_Revised_or_Date_Reviewed",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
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
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceBySerialNumber",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByHeatCode",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "HEAT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByHeatCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByLotCode",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "LOT_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByLotCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByTraceCode",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "TRACE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByTraceCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByDateCode",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "DATE_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByDateCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByWorkOrder",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "WORK_ORDER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByWorkOrder",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByReceiverNumber",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "RECEIVER_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByReceiverNumber",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByUid",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "UID",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByUid",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Trace_By_group",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByShelfLife",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "SHELF_LIFE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByShelfLife",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Shelf_Life_Time_Sensitive",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "traceByInventoryItemNumber",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "INVENTORY_ITEM_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              true,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "traceByInventoryItemNumber",
            // "ngChangeEventName":       "dataChanged",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.extraView = [
        // {
        //     "id":                      "itemType",
        //     "elementType":             "radiogroup",
        //     "displayLabelID":          "ITEM_TYPE",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "itemType",
        //     // "ngChangeEventName":       "dataChanged",
        //     "helpName":                "Item_Type_GB",
        //     "radioGroupOptions":       this.itemTypeArray,
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
            {
                "id":                      "appliesToFracas",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "APPLIES_TO_FRACAS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "appliesToFracas",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "Applies_to_FRACAS",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "configurationRequired",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "CONFIGURATION_RECORD_REQUIRED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "configurationRequired",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "Configuration_Record",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lineReplaceableUnit",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "LINE_REPLACEABLE_UNIT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "lineReplaceableUnit",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "Line_Replaceable_Unit",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "hazmatControlled",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "HAZMAT_CONTROLLED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "hazmatControlled",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "Hazmat_Controlled",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "msdsNumber",
                "elementType":             "input",
                "displayLabelID":          "MSDS_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "msdsNumber",
                // "ngChangeEventName":       "dataChanged",
                "maxlength":               10,
                "helpName":                "MSDS_Number",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "cotsItem",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "COTS_ITEM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "cotsItem",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "COTS_Item",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            // {
            //     "id":                      "customerReportable",
            //     "elementType":             "tristatecheckbox",
            //     "displayLabelID":          "CUSTOMER_REPORTABLE",
            //     "isVisible":               true,
            //     "drawRedBorder":           false,
            //     "isReadOnly":              false,
            //     "dataSourceName":          "itemmasterdomain.queryObj",
            //     "bindValue":               "customerReportable",
            //     // "ngChangeEventName":       "dataChanged",
            //     "helpName":                "Customer_Reportable",
            //     "isLockIconVisible":       false,
            //     "isRequiredIconVisible":   false,
            //     "isLookupIconVisible":     false,
            //     "isNullIconVisible":       false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "softwareRequired",
                "elementType":             "tristatecheckbox",
                "displayLabelID":          "SOFTWARE_REQUIRED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "itemmasterdomain.queryObj",
                "bindValue":               "softwareRequired",
                // "ngChangeEventName":       "dataChanged",
                "helpName":                "Software_Required",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        // {
        //     "id":                      "softwareType",
        //     "elementType":             "radiogroup",
        //     "displayLabelID":          "SOFTWARE_TYPE",
        //     "isVisible":               true,
        //     "drawRedBorder":           false,
        //     "isReadOnly":              false,
        //     "dataSourceName":          "itemmasterdomain.queryObj",
        //     "bindValue":               "softwareType",
        //     "radioGroupOptions":       this.itemTypeArray,
        //     // "ngChangeEventName":       "dataChanged",
        //     "helpName":                "Software_Type",
        //     "isLockIconVisible":       false,
        //     "isRequiredIconVisible":   false,
        //     "isLookupIconVisible":     false,
        //     "isNullIconVisible":       false,
        //     "isValidationIconVisible": false
        // },
        ];
        this.softwareTypeView = [ {
            "id":                      "softwareTypeLabel",
            "elementType":             "label",
            "displayLabelID":          "SOFTWARE_TYPE",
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
            "id":                      "softwareTypeNa",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "N_A",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "softwareTypeNa",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareTypeCsc",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "CSC",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "softwareTypeCsc",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "softwareTypeCsci",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "CSCI",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "softwareTypeCsci",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Software_Type",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.riPlanningView = [ {
            "id":                      "riPlanningLabel",
            "elementType":             "label",
            "displayLabelID":          "RI_PLANNING",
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
            "id":                      "itemMake",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "MAKE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemMake",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "RI_Planning_GB",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "itemBuy",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "BUY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemBuy",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "RI_Planning_GB",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "itemCfeGfe",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "CFE_GFE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemCfeGfe",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "RI_Planning_GB",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "inspRequired",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "INSPECTION_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "inspRequired",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "RI_Planning_GB",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "riPlanningRequired",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "RI_PLANNING_REQUIRED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "riPlanningRequired",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "RI_Planning_GB",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.prvntWoCloseView = [ {
            "id":                      "prvntWoCloseLabel",
            "elementType":             "label",
            "displayLabelID":          "PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF",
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
            "id":                      "prvntWoCloseOpenIp",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "OPEN_IP_TRANSACTION_EXIST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseOpenIp",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prvntWoCloseOpenNc",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "OPEN_NCS_EXIST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseOpenNc",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prvntWoCloseMissingConfig",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "PART_REQUIRES_A_CONFIGURATION_AND_NONE_EXIST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseMissingConfig",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prvntWoCloseIncompConfig",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "INCOMPLETE_CONFIGURATIONS_EXIST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseIncompConfig",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prvntWoCloseDeviceConfig",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "DEVICE_APPROVAL_IS_NOT_COMPLETED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseDeviceConfig",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "prvntWoCloseRoutedQty",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "EACH_ROUTED_OPERATION_CODE_DOES_NOT_HAVE_FULL_ORDER_QUANTITY_COMPLETE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "prvntWoCloseRoutedQty",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.itemTypeView = [ {
            "id":                      "itemTypeLabel",
            "elementType":             "label",
            "displayLabelID":          "ITEM_TYPE",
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
            "id":                      "itemTypeEng",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "ENGINEERING",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemTypeEng",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "itemTypeManf",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "MANUFACTURING",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemTypeManf",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "itemTypePhantom",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "PHANTOM",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemTypePhantom",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "itemTypeRepair",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "REPAIR",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "itemTypeRepair",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prevent_Associated_WO_from",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.exportView = [ {
            "id":                      "exportControlLabel",
            "elementType":             "label",
            "displayLabelID":          "EXPORT_CONTROL",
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
            "id":                      "proprietary",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "PROPRITERY_EXPORT_RESTRICTED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "proprietary",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Proprietary_Export_Restricted",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "tariffCode",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "TARIFF_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "tariffCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Tariff_Code",
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "countryCode",
            "elementType":             "input",
            "displayLabelID":          "COUNTRY_CODE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "countryCode",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Country",
            "maxlength":               3,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "designAuthority",
            "elementType":             "input",
            "displayLabelID":          "DESIGN_AUTHORITY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "designAuthority",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Country",
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.snControlView = [ {
            "id":                      "snControlLabel",
            "elementType":             "label",
            "displayLabelID":          "SERIAL_NUMBER_CONTROL",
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
            "id":                      "autoGenerateSerialNumbersLabel",
            "elementType":             "label",
            "displayLabelID":          "AUTO_GENERATE_SERIAL_NUMBERS",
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
            "id":                      "autoGenSnOff",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "OFF",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "autoGenSnOff",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Auto_Generate_Serial_Numbers",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "autoGenSnScreen",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "FROM_SCREEN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "autoGenSnScreen",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Auto_Generate_Serial_Numbers",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "autoGenSnInterface",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "FROM_INTERFACE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "autoGenSnInterface",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Auto_Generate_Serial_Numbers",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "startingSerialNumber",
            "elementType":             "input",
            "displayLabelID":          "STARTING_SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "startingSerialNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               40,
            "helpName":                "Starting_Serial_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "lastSerialNumberUsed",
            "elementType":             "input",
            "displayLabelID":          "LAST_SERIAL_NUMBER_USED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "lastSerialNumberUsed",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               40,
            "helpName":                "Last_Serial_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "endingSerialNumber",
            "elementType":             "input",
            "displayLabelID":          "ENDING_SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "endingSerialNumber",
            // "ngChangeEventName":       "dataChanged",
            "maxlength":               40,
            "helpName":                "Ending_Serial_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "snUniqueControlLabel",
            "elementType":             "label",
            "displayLabelID":          "SERIAL_NUMBER_UNIQUENESS_CONTROL",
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
            "id":                      "serialNumUniqnessPn",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "PART_SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "serialNumUniqnessPn",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Serial_Number_Unqns",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "serialNumUniqnessSn",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "SERIAL_NUMBER_UNIQUE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "serialNumUniqnessSn",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Serial_Number_Unqns",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "serialNumUniqnessFamily",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "FROM_PART_FAMILY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "serialNumUniqnessFamily",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Serial_Number_Unqns",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "partFamily",
            "elementType":             "input",
            "displayLabelID":          "PART_FAMILY",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "partFamily",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Part_Family",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "patternNumber",
            "elementType":             "mixedcaseinput",
            "displayLabelID":          "SN_PATTERN_FORMAT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "patternNumber",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "SN_Pattern_Format",
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "snMgmtPeripLabel",
            "elementType":             "label",
            "displayLabelID":          "SERIAL_NUMBER_MANAGEMENT_PERIPHERAL",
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
            "id":                      "promptCustSnInfo",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "PROMPT_FOR_CUSTOMER_SN_INFO_DURING_SERIAL_NUMBER_ASSIGNMENT",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "promptCustSnInfo",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Prompt_for_Customer_SN_during",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "allowQtyGreaterThanOne",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "ALLOW_QUANTITIES_GREATER_THAN_ONE",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "allowQtyGreaterThanOne",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Allow_Qty_GreaterThan_1",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "manageByAssetNumber",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "MANAGE_BY_ASSET_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "manageByAssetNumber",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Manage_By_Asset_Num",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "externallyManaged",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "EXTERNALLY_MANAGED",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "externallyManaged",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Externally_Managed",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        {
            "id":                      "allowSnSpecialChars",
            "elementType":             "tristatecheckbox",
            "displayLabelID":          "ALLOW_SPECIAL_CHARACTER_SC_TO_BE_EMBEDDED_IN_A_SERIAL_NUMBER",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "itemmasterdomain.queryObj",
            "bindValue":               "allowSnSpecialChars",
            // "ngChangeEventName":       "dataChanged",
            "helpName":                "Allow_Special_Character_in_a_Serial_Number",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        // this.setDefaultWidths();
    }

    // setDefaultWidths () {
    //     let views = [ this.generalView, this.revisionView, this.durationView, this.traceView, this.extraView, this.riPlanningView, this.softwareTypeView,  this.itemTypeView, this.prvntWoCloseView,  this.exportView, this.snControlView, this.adminDrawerView ];
    //     for (let view of views) {
    //         for (let element of view) {
    //             if (!element.width) {
    //                 element.width = "col-md-12";
    //             }
    //         }
    //     }
    // }

    // openOperationFind () {
    //     let findFormParams = {};
    //     findFormParams.appliesTo = [];
    //     findFormParams.appliesTo.push( "APPLIES_TO_IP" );
    //     openOperationFindForm( this, findFormParams );
    //     angular.element( '#operationQuery' ).modal( 'show' );
    // }

    // selectOperationFind ( rowData[0] ) {
    //     angular.element( '#operationQuery' ).modal( 'hide' );
    //     this.itemmasterdomain.queryObj.operationCode = rowData.operationCode;
    // }

    // openProcessCodeFindForm () {
    //     angular.element( '#processCodeQuery' ).modal( 'show' );
    //     openProcessCodeFindForm( this );
    // }

    // processCodeFindFormGridClickOK ( selectedRow ) {
    //     angular.element( '#processCodeQuery' ).modal( 'hide' );
    //     this.itemmasterdomain.queryObj.processCode = selectedRow[0].processCode;
    // }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.itemmasterdomain.queryObj.partFamily = rowData[0].partNumber;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    // openCustomerFindForm () {
    //     angular.element( '#customerQuery' ).modal( 'show' );
    //     openCustomerFindForm( this );
    // }

    // customerFindFormGridClickOK ( selectedRow ) {
    //     angular.element( '#customerQuery' ).modal( 'hide' );
    //     this.itemmasterdomain.queryObj.customer = selectedRow[0].customer;
    // }

    openProdGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm( this );
    }

    productGroupFindFormGridClickOK ( selectedRow ) {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].productGroup) {
            this.itemmasterdomain.queryObj.prodGroup = selectedRow[0].productGroup;
        }
    }

    productGroupFindFormClickCancel() {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
    }

    openProductSubGroupFindForm() {
        angular.element("#productSubGroupQuery").modal('show');
        openProductSubGroupFindForm( this );
    }

    productSubGroupFindFormGridClickOK( selectedRow ) {
        angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.itemmasterdomain.queryObj.productSubgroup = selectedRow[0].productSubgroup;
        }
    }

    openRouteFindForm() {
        angular.element( '#routeCodeQuery' ).modal( 'show' );
        openRouteCodeFindForm( this );
    }

    routeCodeFindFormGridClickOK( selectedRow ) {
        angular.element( '#routeCodeQuery' ).modal( 'hide' );
        if (selectedRow) {
            this.itemmasterdomain.queryObj.routeCodeSn = selectedRow.routeCode;
        }
    }

    openPartGroupForm() {
        angular.element( '#partGroupQuery' ).modal( 'show' );
        openPartGroupFindForm( this );
    }

    partGroupFindFormGridClickOK( selectedRow ) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].partGroup) {
            this.itemmasterdomain.queryObj.partGroup = selectedRow[0].partGroup;
        }
    }

    openFactoryForm() {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].factoryCode) {
            this.itemmasterdomain.queryObj.factoryCode = selectedRow[0].factoryCode;
        }
    }

    factoryFindFormClickCancel() {
        angular.element( '#factoryQuery' ).modal( 'hide' );
    }

    openCommodityCodeFindForm() {
        angular.element( '#commodityQuery' ).modal( 'show' );
        openCommodityFindForm( this );
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].commRefNum) {
            this.itemmasterdomain.queryObj.commRefNum = selectedRow[0].commRefNum;
        }
    }
    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.isFromUIConfig && this.itemmasteruiconfigdomain.uiConfigEdited) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ItemMasterQueryController;
