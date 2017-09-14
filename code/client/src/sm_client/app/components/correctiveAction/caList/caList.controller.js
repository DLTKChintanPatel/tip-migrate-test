'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caList', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caListService = caListService;
        this.caListGridContainer = 'caListGridContainer';
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caListgridCanEdit = false;
        this.gridConfigName = "";
        this.caListConfigGenericName = 'calist';
        this.selectedGridLayoutConfig = {};
        this.selectedGridLayoutConfig[this.caListGridContainer] = {};
        this.selectBoxInstance = {};
        this.caListGridConfig = this.getListGridConfig();
        
        if(this.domain.getCAList().length > 0){
            this.caListGridData = this.domain.getCAList();
        }else{
            this.loadCAListGrid();
        }
}
    
  getListGridConfig(){
        this.configList = [];
        this.dataService.getGridLayoutCofigList(super.getUser(), this.caListConfigGenericName).then(data => {
            if(data){
                //Create a configuration list to display in dropdown list
                for(var i = 0; i<data.length; i++){
                    this.configList.push({value: data[i].gUserSettingsPk, text: data[i].configName});
                }   
                //Create map of grid config list where id is primary key of gUserSettings and value is grid config object
                this.configListMap = {};                
                this.tempLayoutArray  = data;
                for(let j = 0 ; j < this.tempLayoutArray.length; j++){
                    this.tempLayoutArray[j].ldata = JSON.parse(this.tempLayoutArray[j].ldata);
                    let canEdit = true;
                    let secGroupCount = 0;
                    for(var securityGroup in this.tempLayoutArray[j].securityGroups){
                        for(let i = 0 ; i < this.userData.secGrpToGridConfig.length; i++ ){
                            if(this.tempLayoutArray[j].securityGroups[securityGroup] === this.userData.secGrpToGridConfig[i].securityGroup && this.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid){
                                secGroupCount++;
                            }
                        }
                    }
                    if(this.tempLayoutArray[j].securityGroups && secGroupCount !== this.tempLayoutArray[j].securityGroups.length ){
                        canEdit = false;
                    }
                    this.tempLayoutArray[j].canEdit = canEdit;
                    this.configListMap[this.tempLayoutArray[j].gUserSettingsPk] = this.tempLayoutArray[j];
                }  
            }
        });
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': false, 
            'editing.allowAdding': false, 
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.caListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.caRowData = e.component.getSelectedRowsData(0)[0];
                if(this.caRowData){
                    let defer = this.getCA(this.caRowData);
                    defer.then(data => {
                        if (!data.message || data.messageType === 'INFO') {
                            this.domain.setDomainData(data);
                            let rowData = data.caResults;
                            super.setHeaderInfo(rowData);
                        }
                    });
                }
            }   
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);  
            //Unlock ca record unselected row
            if(e.currentDeselectedRowKeys.length > 0){
                super.unlockCa(e.currentDeselectedRowKeys[0].casn);                  
            }       
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let defer = this.getCA(e.data);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (data.message && data.messageType === 'ERROR') {                    
                    this.$state.go('error', { data: data.message }); 
                }else{
                    if(data){
                        this.domain.setDomainData(data);
                        this.navigateToIdentificationTab(data.caResults);
                    }
                }
            });
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        gridConfig['stateStoring'] = {
            enabled: true,
            savingTimeout: 5000,
            type: 'custom',
            customLoad: () => {
                return this.dataService.getGridLayout(super.getUser(), this.caListConfigGenericName, null);
            },
            customSave: (e) => {
                return this.dataService.setGridLayout(super.getUser(), this.caListConfigGenericName, null, e);
            }
        }
        gridConfig['onToolbarPreparing'] = (e) => {
            var dataGrid = e.component; 
            e.toolbarOptions.items.unshift( 
                {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        hint: this.vari[0].SAVE_GRID_CONFIG,
                        icon: "save",
                        onClick: function(e) {
                            angular.element('#gridConfig').modal('show');
                        }
                    }
                }, {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        hint: this.vari[0].DELETE_GRID_CONFIG,
                        icon: "trash",
                        onClick: function(e) {
                            if(!self.selectedGridLayoutConfig[self.caListGridContainer].canEdit){
                                $log.warn('You can not delete this public config.');
                                self.warningMessage = 'You can not delete this public config.';
                                angular.element('#warningMess').modal('show');
                                return;
                            }
                            if(self.selectedGridLayoutConfig[self.caListGridContainer].configPk){
                                self.dataService.deleteGridLayoutCofig(self.selectedGridLayoutConfig[self.caListGridContainer].configPk).then(result => {
                                    if(!result.data.message){
                                        self.configList = self.configList.filter(function(el) {
                                            return el.value !== self.selectedGridLayoutConfig[self.caListGridContainer].configPk;
                                        })
                                        self.selectBoxInstance[self.caListGridContainer].option("items", self.configList);
                                    }
                                });
                            }
                        }
                    }
                }, {
                    location: "after",
                    widget: "dxSelectBox",
                    options: {
                        width: 200,
                        items: this.configList,
                        displayExpr: "text",
                        valueExpr: "value",
                        // value: "config1",
                        onInitialized: function(e) {
                            self.selectBoxInstance[self.caListGridContainer] = e.component;
                            //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
                            self.securityGroups = {};
                            for(let i = 0 ; i < self.userData.secGrpToGridConfig.length; i++ ){
                                if(self.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid){
                                    let index = self.selectedGridLayoutConfig[self.caListGridContainer].securityGroups? self.selectedGridLayoutConfig[self.caListGridContainer].securityGroups.indexOf(self.userData.secGrpToGridConfig[i].securityGroup) :-1;
                                    let isEnabled = (index<0)? false : true;
                                    let securityGroup = self.userData.secGrpToGridConfig[i].securityGroup;
                                    self.securityGroups[securityGroup] = isEnabled; 

                                    //Allow user to select grid config as public if permitted  
                                    self.selectedGridLayoutConfig[self.caListGridContainer].canEdit = true;
                                }
                            }
                            self.selectedGridLayoutConfig[self.caListGridContainer].hasSecGroups = !angular.equals(self.securityGroups, {});                          
                        },
                        onValueChanged: function(e) {
                            self.selectedGridLayoutConfig[self.caListGridContainer].configPk = self.configListMap[e.value].gUserSettingsPk;
                            self.selectedGridLayoutConfig[self.caListGridContainer].configName = self.configListMap[e.value].configName;
                            self.selectedGridLayoutConfig[self.caListGridContainer].isPublic = self.configListMap[e.value].isPublic;
                            self.selectedGridLayoutConfig[self.caListGridContainer].securityGroups = self.configListMap[e.value].securityGroups;
                            self.selectedGridLayoutConfig[self.caListGridContainer].canEdit = self.configListMap[e.value].canEdit;
                            //Create a map of security group associated to login id and mark value to true if grid config applies to that securtiy group
                            self.securityGroups = {};
                            for(var i=0; i<self.userData.securityGroups.length; i++){
                                if(self.userData.secGrpToGridConfig[i].alllowMaintainPublicGrid){
                                    let index = self.selectedGridLayoutConfig[self.caListGridContainer].securityGroups? self.selectedGridLayoutConfig[self.caListGridContainer].securityGroups.indexOf(self.userData.secGrpToGridConfig[i].securityGroup) :-1;
                                    let isEnabled = (index<0)? false : true;
                                    let securityGroup = self.userData.secGrpToGridConfig[i].securityGroup;
                                    self.securityGroups[securityGroup] = isEnabled;  
                                }
                            }
                            self.selectedGridLayoutConfig[self.caListGridContainer].hasSecGroups = !angular.equals(self.securityGroups, {});
                            //Get the grid config from map
                            dataGrid.state(self.configListMap[e.value].ldata);
                        }
                    }
                }
            );
        }

        return gridConfig;   
    }

    searchConfig() {
        this.selectedGridLayoutConfig[this.caListGridContainer].configPk = null;
        this.selectedGridLayoutConfig[this.caListGridContainer].isPublic = false;
        this.selectedGridLayoutConfig[this.caListGridContainer].canEdit = true;
    }

    saveGridConfigOkClick(confirm){
        for(let config in this.configListMap){
            if(this.configListMap[config].configName === this.selectedGridLayoutConfig[this.caListGridContainer].configName){
                if(!confirm){
                    angular.element('#warningPrompt').modal('show');
                    return;
                }else{
                    if(!this.configListMap[config].canEdit){
                        this.warningMessage = 'You can not modify this public grid configuration.';
                        angular.element('#warningMess').modal('show');
                        return;
                    }
                }

            }
        }

        let gridSetting = getGridInstance(this.caListGridContainer).state();
        //Create list of security group in which grid config is set as public
        let securityGroups = [];
        for(var element in this.securityGroups){
            if(this.securityGroups[element]){
                securityGroups.push(element);
            }
        }
        if(this.selectedGridLayoutConfig[this.caListGridContainer].isPublic && securityGroups.length == 0){
            this.warningMessage = 'Please select atleast one security group.';
            angular.element('#warningMess').modal('show');
            return;
        }
        //Save the settings in database
        this.dataService.updateGridLayoutCofig(super.getUser(), this.caListConfigGenericName, this.selectedGridLayoutConfig[this.caListGridContainer].configPk, this.selectedGridLayoutConfig[this.caListGridContainer].configName, gridSetting, this.selectedGridLayoutConfig[this.caListGridContainer].isPublic, securityGroups).then(result => {
            if(!result.data.message && result.data.success){
                let newConfig = {
                    configName: this.selectedGridLayoutConfig[this.caListGridContainer].configName,
                    gUserSettingsPk: result.data.gUserSettingsPk,
                    isPublic: this.selectedGridLayoutConfig[this.caListGridContainer].isPublic,
                    ldata: gridSetting,
                    canEdit: this.selectedGridLayoutConfig[this.caListGridContainer].canEdit,
                    securityGroups: securityGroups
                }
                //Update the map with changed configuration
                delete this.configListMap[result.data.gUserSettingsPk];
                this.configListMap[result.data.gUserSettingsPk] = newConfig;
                this.selectedGridLayoutConfig[this.caListGridContainer].configPk = result.data.gUserSettingsPk;

                //If created config is new then add it in dropdown selection list
                let found = false;
                for(var element in this.configList){
                    if(this.configList[element].value === this.selectedGridLayoutConfig[this.caListGridContainer].configPk){
                        found = true;
                    }
                }
                if(!found){
                    this.configList.push({
                        value: this.selectedGridLayoutConfig[this.caListGridContainer].configPk, 
                        text: this.selectedGridLayoutConfig[this.caListGridContainer].configName
                    });
                    //Update the selectbox datasource 
                    this.selectBoxInstance[this.caListGridContainer].option("items", this.configList);
                    //Set current config as active in select box
                    this.selectBoxInstance[this.caListGridContainer].option("value", this.selectedGridLayoutConfig[this.caListGridContainer].configPk);
                }
            }
        });
    }

    getCaTypeListGrid() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getCaTypeListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.caTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }       
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        return gridConfig;
    }

     loadCAListGrid() {
        this.caListGridData = this.caListService.getCAListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.caListGridData = data.caresponseDTO;
                    this.caPwadmin = data.caPwadmin;
                    this.domain.setCaPwadmin(this.caPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getCA(rowData){
        return this.caListService.getCaData(rowData); 
    }

    createCA(){
        //Clear domain data
        this.caTypeListGridConfig = this.getCaTypeListGrid();
        this.caListService.getCaTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.caTypeListGridData = data.caTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#CaTypeSelect').modal('show');
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();  
    };

    navigateToIdentificationTab(caRecord) {
        super.setHeaderInfo(caRecord);
        this.navigateToIdentification();
    }

    caTypeSelectOKClick() {
        $log.info('Submit CA type');
        let newCaRecord = {
            revision: 1,
            caStatus: 'NA',
            whoModified: 'NA',
            dateModified: 'NA',
            caWhoResp: this.userData.loginId,
            caSupplier: this.userData.restrictSupplier,
            siteCode: this.userData.restrictSupplierSite,
            businessUnit: this.businessUnit,
            modLinkFrom: '',
            canumber: 'CA-NEW'
        }
        super.setHeaderInfo(newCaRecord);
        let dataGrid = getGridInstance(this.caTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        angular.element('#CaTypeSelect').modal('hide');
        if(selectedRows.length > 0){
            let caType = selectedRows[0];
            this.domain.clear();
            this.domain.setCaType(caType);

            this.navigateToIdentification();
        }
    }
}

export default CaListController;
