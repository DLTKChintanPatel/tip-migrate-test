// LINT_TAG 598FFEB60A9F38C24D6A58020DD01F0B08A9E0BC62C98E1A0BFBC98F5C02A877
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
import { openPartGroupFindForm } from '../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openFactoryFindForm } from '../../../common/factoryFindForm/factoryFindForm.controller';
import { openCommodityFindForm } from '../../../common/commodityFindForm/commodityFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterQueryController extends ItemMasterController {
    constructor(itemMasterQueryService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('itemMasterQuery', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterQueryService = itemMasterQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        var self = this;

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
        }
        this.mslLevelArray = [ '', '1', '2', '3', '3a', '4', '5', '5a', '6' ];
        this.itemmasterdomain.deleteDisable = true;
        this.itemmasterdomain.createNewDisable = true;
        this.itemmasterdomain.saveDataDisable = true;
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
        this.itemmasterdomain.queryObj.routeCodeSn = ""; //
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
}

export default ItemMasterQueryController;
