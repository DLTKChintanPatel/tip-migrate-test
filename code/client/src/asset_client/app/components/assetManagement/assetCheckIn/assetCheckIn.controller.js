// LINT_TAG 18D7B33DE3CE52183218AD5AA686AB038B23000470214FA485BFB557C60F9ACD
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell } from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';

class AssetCheckInController extends AssetManagementController {
    constructor(assetCheckInService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetCheckIn', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);

        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetCheckInController!");
        this.assetCheckInService = assetCheckInService;

        this.locationCodes = [];
        this.initVars();

        this.gridContainer = 'checkInGridContainer';
        this.gridConfiguration = this.RenderGrid();

        this.activate();
    }

    initVars() {
        this.userMessage = "";
        this.focusId = "";

        this.toolStatus = "IE";
        this.toolStatuses = [];

        this.assets = [];
        this.assetName = "";
        this.assetResponse = {};
        this.isAssetValidated = false;

        this.loginId = this.dataService.getUser().getUserData().loginId;
        this.requestingEmployee = this.loginId;
        this.requestingPassword = "";
        this.requestingPassword = "";
        this.passwordAttempts = 0;

        this.stockRoomLocations = [];
        this.stockRoomLocation = "";

        this.priority = "";
        this.priorities = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];

        this.toolCriticality = "";
        this.toolCriticalities = [];

        this.checkInComments = "";

        this.gridIndex = 0;

        this.defaultToolCriticalities = {};
        this.defaultToolCriticality = "";
        this.isPlusDisabled = () => {
            return !(this.toolStatus !== "" && this.toolStatus !== undefined &&
                    this.assetName !== "" && this.assetName !== undefined &&
                    this.toolCriticality !== "" && this.toolCriticality !== undefined &&
                    this.priority !== "" && this.priority !== undefined &&
                    this.stockRoomLocation !== "" && this.stockRoomLocation !== undefined &&
                    this.requestingEmployee !== "" && this.requestingEmployee !== undefined);
        };

        this.isMinusDisabledbled = () => {
            return this.assets.length == 0;
        };
        this.isSaveDisabled = () => {
            return this.isMinusDisabledbled();
        };
        this.isToolStatusDisabled = () => {
            return !this.isAssetValidated;
        };
        this.isToolCriticalityDisabled = () => {
            return this.isToolStatusDisabled();
        };
        this.isPriorityDisabled = () => {
            return this.isToolStatusDisabled();
        };
        this.isStockRoomLocationDisabled = () => {
            return this.isToolStatusDisabled();
        };
    }

    containsLocationCode(aLocationCode) {
        return (this.locationCodes.filter(function(e) {
            return e.locateCode == aLocationCode;
        })
            .length > 0);
    }

    validateAsset() {
        if (this.assetName == this.assetResponse.toolNum) {
            return;
        }

        this.getAsset(this.assetName);
    }

    containsAsset(anAssetName) {
        return (this.assets.filter(function(e) {
            return e.toolNum == anAssetName;
        })
            .length > 0);
    }

    onAssetChange() {
        if (this.assetName.length == 0) {
            // this.initVars();
            // this.getCriticalities();
            return;
        }

        this.assetName = lodash.upperCase(this.assetName);
    }

    onCriticalityChange(e) {
        let currentToolCriticality = this.toolCriticality;
        // let foundCriticality;
        // foundCriticality = this.toolCriticalities.filter(
        //     function(e) {
        //         return e.toolCriticalityCode = defaultToolCriticality;
        //     }
        // );
        let defaultPriority = this.defaultToolCriticalities[currentToolCriticality];
        if (defaultPriority) {
            this.priority = defaultPriority;
        }
    }

    onEmployeeChange() {
        this.requestingPassword = "";
        this.passwordAttempts = 0;
    }

    onGridContentReady() {
        $log.info("onGridContentReady");
        if (this.jumpToPage) {
            let dataGrid = getGridInstance(this.gridContainer);
            this.jumpToPage = false;
            let totalCount = dataGrid.totalCount() + 1;
            let pageSize = dataGrid.pageSize();
            let pageCount = Math.floor(totalCount / pageSize);
            if (pageCount && totalCount % pageSize) {
                dataGrid.pageIndex(pageCount);
            }
        }

        gridSelectRowsByIndexes(this.gridContainer, [ this.gridIndex ]);
        this.gridIndex = 0;
    }

    clickSave() {
        this.saveAssets();
    }

    clickPlus() {
        if (this.containsAsset(this.assetName)) {
            this.assetName = "";
            this.isAssetValidated = false;
            this.assetResponse = {};
            this.focusId = "txtToolNumber";
            this.showMessage("Asset already added to grid.");
            return;
        }

        let assetRecord = {
            "toolNum":            this.assetName,
            "toolNumDesc":        this.assetResponse.toolNumDesc,
            "priority":           this.priority,
            "toolCriticality":    this.toolCriticality,
            "gtStatusCode":       this.toolStatus,
            "stockRoomLocation":  this.stockRoomLocation,
            "requestingEmployee": this.requestingEmployee,
            "checkInComments":    this.checkInComments
        };

        this.addAsset(assetRecord);

        this.assetName = "";
        $("#txtToolNumber").focus();
    }

    clickMinus() {
        let rowData = gridGetSelectedRowsData(this.gridContainer);

        let rowAssetName = rowData.toolNum;

        this.removeAsset(rowAssetName);
    }

    getAsset(anAssetName) {
        if (anAssetName.length == 0) {
            return;
        }

        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let assetRequest = { "toolNum":            anAssetName,
            "businessUnit":       businessUnit,
            "requestingEmployee": this.requestingEmployee,
            "requestingPassword": this.requestingPassword,
            "loginId":            this.loginId,
            "transactionType":    "CHECK_IN_EMPLOYEE"
        };

        this.assetCheckInService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    if (data.message.indexOf("password") !== -1  && this.passwordAttempts < 3) {
                        this.getEmployeePassword(data.message);
                    } else {
                        this.showMessage(data.message);
                        this.assetResponse = {};
                        this.isAssetValidated = false;
                        this.passwordAttempts = 0;
                    }
                } else {
                    if (this.isAssetValidated) {
                        return; //already fetched data, don't overwrite changes. Checking for requesting employee passwork.
                    }

                    this.assetResponse = {
                        "toolNum":             data.toolNum,
                        "toolNumDesc":         data.toolNumDesc,
                        "locationCode":        lodash.upperCase(this.locationCode),
                        "gtStatusCode":        data.gtStatusCode,
                        "requestingEmployee":  lodash.lowerCase(this.requestingEmployee),
                        "loginId":             this.loginId,
                        "toolCriticalityCode": data.toolCriticalityCode,
                        "priority":            data.priority,
                        "gType":               data.gtype,
                        "stockRoom":           data.stockRoom,
                        "stockRoomLocation":   data.stockRoomLocation
                    };

                    this.isAssetValidated = true;
                    this.toolStatus = this.assetResponse.gtStatusCode;
                    if (this.toolCriticality == "" && this.priority == "") {
                        this.toolCriticality = this.assetResponse.toolCriticalityCode;
                        console.log("priority: " + this.assetResponse.priority);
                        this.priority = this.assetResponse.priority;
                    }
                    this.getStockRoomLocations();
                }
            }
        });
    }

    getStockRoomLocations() {
        if (!this.isAssetValidated) {
            return;
        }

        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let locationRequest = {
            "businessUnit": businessUnit,
            "gType":        this.assetResponse.gType,
            "stockRoom":    this.assetResponse.stockRoom
        };

        this.assetCheckInService.getStockRoomLocations(locationRequest).then(data => {
            if (data.stockRoomLocations && data.stockRoomLocations.length) {
                let codes = [];
                for (let i = 0; i < data.stockRoomLocations.length; i++) {
                    codes.push(data.stockRoomLocations[i]);
                }
                this.stockRoomLocations = codes;
                this.stockRoomLocation = this.assetResponse.stockRoomLocation;
            }
        });
    }

    addAsset(anAsset) {
        let lengthOfAssets = this.assets.push(anAsset);

        this.gridIndex = lengthOfAssets - 1;
    }

    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary) {
            return ary.toolNum !== anAssetName;
        });
    }

    saveAssets() {
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let saveReq = { "saveRequests": [] };

        for (let asset of this.assets) {
            let saveAsset = {};
            saveAsset.locationCode = asset.locationCode;
            saveAsset.toolNum = asset.toolNum;
            saveAsset.requestingEmployee = asset.requestingEmployee;
            saveAsset.gtStatusCode = asset.gtStatusCode;
            saveAsset.toolCriticality = asset.toolCriticality;
            saveAsset.priority = asset.priority;
            saveAsset.stockRoomLocation = asset.stockRoomLocation;
            saveAsset.businessUnit = businessUnit;
            saveAsset.loginId = this.loginId;
            saveAsset.checkInComment = asset.checkInComments;

            saveReq.saveRequests.push(saveAsset);
        }

        this.assetCheckInService.checkIn(saveReq).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    this.initVars();
                    this.$state.go("app.assetmanagement.assethome");
                }
            }
        });
    }

    activate() {
        $('#changeBU').attr('disabled', false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG', function(event, arg) {
            this.vari = this.dataService.returnLanguage();
        });

        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let statusRequest = { "businessUnit": businessUnit };

        this.assetCheckInService.getGtStatuses(statusRequest).then(data => {
            if (data.statuses && data.statuses.length) {
                let codes = [];
                for (let i = 0; i < data.statuses.length; i++) {
                    codes.push(data.statuses[i]);
                }
                this.toolStatuses = codes;
                this.toolStatus = "";
            }
        });

        this.getCriticalities();

        $("#txtToolNumber").focus();
    }

    getCriticalities() {
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let criticalityRequest = { "businessUnit": businessUnit };

        this.assetCheckInService.getGtToolCriticalities(criticalityRequest).then(data => {
            if (data.toolCriticalities && data.toolCriticalities.length) {
                let codes = [];
                console.log('criticalityResp: ', data);
                for (let i = 0; i < data.toolCriticalities.length; i++) {
                    codes.push(data.toolCriticalities[i]);
                    this.defaultToolCriticalities[data.toolCriticalities[i].toolCriticalityCode] =  data.toolCriticalities[i].priority;
                    if (data.toolCriticalities[i].isDefault == 'T') {
                        this.toolCriticality = data.toolCriticalities[i].toolCriticalityCode;
                        this.priority = data.toolCriticalities[i].priority;
                    }
                }
                this.toolCriticalities = codes;
                // this.toolCriticality = "";
            }
        });
    }

    RenderGrid() {
        let result = new GridController().getGridDefaultConfig();
        result['bindingOptions'] = {
            "dataSource": 'vm.results'
        };

        result['columns'] = this.assetCheckInService.getAssetCheckInColumns();
        result['selection'] = { "mode": 'single' };
        result['paging'] = { "pageSize": 6 };
        result['searchPanel'] = { "visible": true, "placeholder": 'Type to search...', "width": 200 };
        result['columnChooser'] = { "enabled": true };
        result['height'] = 245;
        result['wordWrapEnabled'] = false;
        result['showRowLines'] = true;
        result['showColumnLines'] = true;
        result['showBorders'] = true;

        result['onInitialized'] = (e) => {
            $log.info('Setting assetCheckIn gridInstance to ', e.component);
            this.gridInstance = e.component;
        };
        result['headerFilter'] = {
            "visible": false
        };
        result['onContentReady'] = () => {
            this.onGridContentReady();
        };

        return result;
    }

    showMessage(aMessage) {
        if (aMessage !== "") {
            this.userMessage = aMessage;
            angular.element('#userMessage').modal('show');
        }
    }

    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        this.userMessage = "";
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    getEmployeePassword(aMessage) {
        this.userMessage = aMessage;
        this.passwordAttempts = this.passwordAttempts + 1;
        angular.element('#getPassword').modal('show');
    }

    clickHidePassword() {
        angular.element('#getPassword').modal('hide');
        this.userMessage = "";
        this.clickPlus();
    }
}

export default AssetCheckInController;
