'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';

class UpdateLocationController extends AssetManagementController {
    constructor(updateLocationService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('updateLocation', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("UpdateLocationController!");
        this.updateLocationService = updateLocationService;

        this.locationCodes = [];
        this.initVars();

        this.gridContainer = 'locationGridContainer';
        this.gridConfiguration = this.RenderGrid();

        this.activate();
    };
    
    initVars() {              
        this.userMessage = "";
        this.focusId = "";
        
        this.locationCodes = [];
        this.locationCode = "";
        
        this.assets = [];
        this.assetName = "";
        
        this.loginId = this.dataService.getUser().getUserData().loginId;
        this.requestingEmployee = this.loginId;
        this.requestingPassword = "";
        this.passwordAttempts = 0;

        this.gridIndex = 0;

        this.isPlusDisabled = () => {
            return !(this.locationCode !== "" && this.locationCode !== undefined &&
                    this.assetName !== "" && this.assetName !== undefined &&
                    this.requestingEmployee !== "" && this.requestingEmployee !== undefined);
        };

        this.isMinusDisabledbled = () => {return this.assets.length == 0;};
        this.isSaveDisabled = () => {return this.isMinusDisabledbled();};
    };

    containsLocationCode(aLocationCode) {
        return (this.locationCodes.filter(
                function(e) { return e.locateCode == aLocationCode; })
            .length > 0);
    };

    validateLocationCode() {
        if (this.locationCode === "") {
            return;
        };
        
        this.locationCode = lodash.upperCase(this.locationCode);
        if (!this.containsLocationCode(this.locationCode)) {
            this.locationCode = "";
            this.focusId = "txtLocationCode";
            this.showMessage("Location code not found."); 
        };
    };

    containsAsset(anAssetName) {
        return (this.assets.filter(
                    function(e) { return e.toolNum == anAssetName; })
                .length > 0);
    };

    onLocationChange() {
        if (this.locationCode === "") {
            this.assetName = "";
        }
    };

    onEmployeeChange() {
        this.requestingPassword = "";
        this.passwordAttempts = 0;
    };

    onGridContentReady(){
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

        gridSelectRowsByIndexes(this.gridContainer, [this.gridIndex]);
        this.gridIndex = 0;
     };

    clickSave() {
        this.saveAssets();
    };
    
    clickPlus() {
        this.assetName = lodash.upperCase(this.assetName);
        
        if (this.containsAsset(this.assetName)) {
            this.assetName = "";
            this.focusId = "txtToolNumber";
            this.showMessage("Asset already added to grid.");
            return;
        };
        
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let assetRequest = {toolNum: this.assetName,
                            businessUnit: businessUnit,
                            requestingEmployee: this.requestingEmployee, 
                            requestingPassword: this.requestingPassword,
                            loginId: this.loginId,
                            transactionType: "NONE"    
                        };

        this.updateLocationService.getAsset(assetRequest).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    if (data.message.indexOf("password") !== -1 && this.passwordAttempts < 3) {
                        this.getEmployeePassword(data.message);
                    } else {
                        this.showMessage(data.message);
                    }
                } else {
                let assetResponse = {toolNum: data.toolNum, 
                                    toolNumDesc: data.toolNumDesc, 
                                    calDueDate: data.calDueDate,
                                    locationCode: lodash.upperCase(this.locationCode),
                                    gtStatusCode: data.gtStatusCode,
                                    requestingEmployee: lodash.lowerCase(this.requestingEmployee),
                                    loginId: this.loginId
                                };
                    this.addAsset(assetResponse);
                    this.assetName = "";
                    this.passwordAttempts = 0;
                    $("#txtToolNumber").focus();
                };
            }
        });
    };
    
    clickMinus() {
        let rowData = gridGetSelectedRowsData(this.gridContainer);

        let rowAssetName = rowData.toolNum; 

        this.removeAsset(rowAssetName); 
    };
    
    addAsset(anAsset) {
        let lengthOfAssets = this.assets.push(anAsset);
        this.gridIndex = lengthOfAssets - 1;
        $('#changeBU').attr('disabled',true);
    };
    
    removeAsset(anAssetName) {
        this.assets = this.assets.filter(function(ary){return ary.toolNum !== anAssetName});
        if(this.assets.length <= 0 ){
            $('#changeBU').attr('disabled',false);
        }else{
            $('#changeBU').attr('disabled',true);
        }
    };
    
    saveAssets() {
        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let saveReq = {saveRequests: []};

        for (let asset of this.assets) {
            let saveAsset = {};
            saveAsset.locationCode = asset.locationCode;
            saveAsset.toolNum = asset.toolNum;
            saveAsset.requestingEmployee = asset.requestingEmployee;
            saveAsset.gtStatusCode = asset.gtStatusCode;
            saveAsset.toolCriticality = "";
            saveAsset.priority = null;
            saveAsset.stockRoomLocation = "";
            saveAsset.businessUnit = businessUnit;
            saveAsset.loginId = this.loginId;

            saveReq.saveRequests.push(saveAsset);
        };

        this.updateLocationService.updateLocations(saveReq).then(data => {
            if (data) {
                if ((data.message) && data.message !== "") {
                    this.showMessage(data.message);
                } else {
                    this.initVars();
                    this.$state.go("app.assetmanagement.assethome");
                };
            };
        });
    };

    activate() {
        $('#changeBU').attr('disabled',false);
        this.vari = this.dataService.returnLanguage();
        this.$scope.$parent.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });

        let businessUnit = this.$state.$current.locals.globals.user.getBusinessUnit();
        let locationRequest = {appliesToGt: 'T',
                                businessUnit: businessUnit    
                        };
        this.updateLocationService.getLocationCodes(locationRequest).then(data => {
            if (data.locationCodes && data.locationCodes.length) {
                let codes = [];
                for (let i = 0; i < data.locationCodes.length; i++) {
                    codes.push(data.locationCodes[i]);
                }
                this.locationCodes = codes;
                this.locationCode = "";
            }
        });

        $("#txtLocationCode").focus(); 
    };

    RenderGrid(){
        let result = new GridController().getGridDefaultConfig();
        result['bindingOptions'] = {
                dataSource: 'vm.results' 
        }

        result['columns'] = this.updateLocationService.getUpdateLocationColumns();
        result['selection'] = {mode: 'single'}               
        result['paging'] = {pageSize: 9}
        result['searchPanel'] = {visible: true, placeholder: 'Type to search...', width: 200}
        result['columnChooser'] = {enabled: true}
        result['height'] = 322
        result['wordWrapEnabled'] = false
        result['showRowLines'] = true
        result['showColumnLines'] = true
        result['showBorders'] = true

        result['onInitialized'] = (e) => {
            $log.info('Setting updateLocation gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        result['headerFilter'] = {
                visible: false
        }
        result['onContentReady'] = () => {
            this.onGridContentReady()
        }

        return result;
    };

    showMessage(aMessage) {
        if (aMessage !== "") {
            this.userMessage = aMessage;
            angular.element('#userMessage').modal('show');                            
        }
    };

    clickHideMessage() {
        angular.element('#userMessage').modal('hide');
        this.userMessage = "";
        if (this.focusId) {       
            $('#'+this.focusId).focus();
            this.focusId = "";
        }
    };

    getEmployeePassword(aMessage) {
        this.userMessage = aMessage;
        this.passwordAttempts = this.passwordAttempts + 1;
        angular.element('#getPassword').modal('show'); 
    };

    clickHidePassword() {
        angular.element('#getPassword').modal('hide');
        this.userMessage = "";
        this.clickPlus();
    };
}

export default UpdateLocationController;
