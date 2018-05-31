'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, activatePivotGrid, updatePivotGridConfig} from '../../grid/grid.controller';
import PivotGridController from '../../pivotGrid/pivotGrid.controller';

class CaListController extends CorrectiveActionController {
    constructor(caListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('caList', dataService, correctiveactiondomain,caListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.caListService = caListService;
        this.pivotGridConfig =  null;
        this.caListGridContainer = 'caListGridContainer';
        // this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.caListgridCanEdit = false;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        this.firstLoad = true;
        this.caListGridData = [];


        this.queryArg = {
            queryType: 'CA', 
            accessName: '', 
            useDefault: false, 
            loadFunction: this.loadCAList, 
            autoLoad: this.domain.getCaGridList().length > 0? false: true,
            ctx: this
        };

        if(this.internalUser && this.userData.suppliers.length == 0){
            this.queryArg.autoLoad = false;
        }

        // if(this.internalUser){
        //     this.qyeryButton = true;
        // }else{
        //     this.qyeryButton = false;
        // }
        this.qyeryButton = false;

        this.parentScope = $scope.$parent.$parent.vm;
        this.gridConfigName = "";
        this.caListConfigGenericName = this.enums.CORRECTIVE_ACTION_LIST_GENERIC_NAME;
        this.caTypeListConfigGenericName = 'catypelist';

        var self = this;

        $scope.$on('tip:logout', (event) => {
            $log.info("caList tip:logout");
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

        if (this.vari){
        //    $log.info("this.vari", this.vari );
            this.caListGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.caListGridConfig = self.getListGridConfig(self.vari);
            });       
        }        
        this.domain.setIsStateFromCaUIConfig(false);
        if(this.domain.getCaGridList().length > 0){
            this.caListGridData = this.domain.getCaGridList();
            this.pivotGridConfig = updatePivotGridConfig(this.caListGridData);
            this.mapSource = new DevExpress.data.DataSource({
                store: this.caListGridData,
                paginate: false
            });
        } else {
           this.refreshData();
        }


        
        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('CA_RECORD_CHANGED', function(event,arg){
            self.changeSelectedRow();
         });
}
    
  getListGridConfig(vari){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.caListService.getListGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': false, 
            'editing.allowAdding': false, 
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);
 
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.caListGridContainer);
            // var keys = dataGrid.getSelectedRowKeys();
            // if(keys.length == 0){
            //     e.component.selectRowsByIndexes(0);
            //     this.caRowData = e.component.getSelectedRowsData(0)[0];
            //     if(this.caRowData){
                    
            //         this.caRowData.isCaViewOnly = true; 
                    
                    // let defer = this.getCA(this.caRowData);
                    // defer.then(data => {
                    //     if (!data.message || data.messageType === 'INFO') {
                    //         this.domain.setDomainData(data);
                    //         let rowData = data.caResults;
                    //         super.setHeaderInfo(rowData, this.parentScope);
                    //     }
                        
                    //     this.caRowData.isCaViewOnly = false; 
                    // });
            //     }
            // }
            if(this.domain.getCaGridList().length > 0){
                let filter =  dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions =  dataGrid.getDataSource().sort();
                // if(filter){
                //     this.domain.setSelectedListRow(null);
                // }

                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null){
                    e.component.selectRowsByIndexes(0);
                    if (e.component.getSelectedRowsData(0)[0]) {
                        self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                        this.caRowData = e.component.getSelectedRowsData(0)[0];
                        this.caRowData.isCaViewOnly = true;
                        let defer = this.getCA(this.caRowData);
                        defer.then(data => {
                            if (!data.message || data.messageType === 'INFO') {
                                this.domain.setDomainData(data);
                                let rowData = data.caResults;
                                super.setHeaderInfo(rowData, this.parentScope);
                            }
                            
                            this.caRowData.isCaViewOnly = false; 
                        });
                    }
                } else if (lastSelectedRow){
                    this.changeSelectedRow()
                } 


                this.mapSource.filter(filter ? filter: null);
                this.mapSource.sort(sortOptions ? sortOptions:null);

                this.domain.setCurrentGridResults(this.mapSource.store()._array);

                let self_ = this
                    if (filter || sortOptions){
                        this.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.setCurrentGridResults(items);
                            if(!self_.firstLoad){
                                self_.domain.currentCaRecordIndex = 0;
                             self_.setRecord((self_.domain.getCurrentGridResults()[self_.domain.currentCaRecordIndex]), self_.parentScope);
                              self.changeSelectedRow();
                            }
                            else{
                                self_.firstLoad = false;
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
                        this.domain.currentCaRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                        this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentCaRecordIndex];
                        this.domain.setDomainData(data);
                        this.navigateToIdentificationTab(data.caResults);
                    }
                }
            });
        }        
        gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
            //Add refresh button
            let mr = {
                location: "after",
                widget: "dxButton",
                options: {
                    hint: self.vari[0].REFRESH,
                    icon: "refresh",
                    onClick: function (e) {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);  
            //Add pivot grid button
            activatePivotGrid(e, this.vari[0], this.pivotGridConfig, this.caListGridData);
        }
        return gridConfig;   
    }

    // getCaTypeListGrid() {
    //     let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    //     gridConfig['columns'] = this.caListService.getCaTypeListGridColumns(this.vari[0]);
    //     gridConfig['editing'] =  {
    //         mode: 'row'
    //     }
    //     gridConfig['onContentReady'] = (e) => {    
    //         $log.info('onContentReady', e);
    //         var dataGrid = getGridInstance(this.caTypeListGridContainer);
    //         var keys = dataGrid.getSelectedRowKeys();
    //         if(keys.length == 0){
    //             e.component.selectRowsByIndexes(0);
    //             // this.caType = e.component.getSelectedRowsData(0)[0];
    //             // if(this.caType){
    //             //     this.getCA(this.caType);
    //             // }
    //         }       
    //     }
    //     gridConfig['onSelectionChanged'] = (e) => {    
    //         $log.info('onSelectionChanged', e);           
    //     }
    //     gridConfig['onRowClick'] = (e) => {
    //         if ( gridDoubleClick(e) ) {
    //             this.caTypeSelectOKClick();
    //         }
    //     }
    //     gridConfig['onKeyDown'] = (e) => {
    //         $log.info('onKeyDown', e.jQueryEvent.key);
    //         switch ( e.jQueryEvent.key ) {
    //             case "Enter":
    //                 e.handled = true;
    //                 this.caTypeSelectOKClick();
    //                 break;
    //             case "Escape":
    //                 e.handled = true;
    //                 angular.element('#CaTypeSelect').modal('hide');
    //                 break;
    //         }
    //     }
    //     gridConfig['stateStoring'] = initGridStateStoring(this, this.caTypeListGridContainer, this.caTypeListConfigGenericName);                                                    
    //     gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caTypeListGridContainer, this.caTypeListConfigGenericName, this.gridConfigList, this.vari[0]);

    //     return gridConfig;
    // }

    loadCAList(params) {
        this.domain.currentCaRecordIndex = 0;
        this.domain.query = params;
        this.caListGridData = this.dataService.queryCAList(params)
            .then(data => {
                $log.info('loadCAList Received: ', data);
                if (data.data.message) {
                    this.$state.go('error', { data: data.data.message });                    
                }else{
                    $log.info("loadCAList.messageType: " + data.data.messageType);
                    this.caListGridData = data.data.caresponseDTO;
                    this.pivotGridConfig = updatePivotGridConfig(this.caListGridData);
                    this.domain.setSelectedListRow(null);
                    this.domain.setCaGridList(data.data.caresponseDTO);
                    this.caPwadmin = data.data.caPwadmin;
                    this.domain.setCaPwadmin(this.caPwadmin);
                    this.mapSource = new DevExpress.data.DataSource({
                        store: this.caListGridData,
                        paginate: false
                    }); 
                    //this.domain.setCAList(this.caListGridData);
                }
            });
    }
    refreshData(){
            var params;
            if ( this.domain.query ) {
                this.queryArg.autoLoad = false;
                params = this.domain.query;
                this.loadCAList(params);
            }
    }
    
    //  loadCAListGrid() {
    //     this.caListGridData = this.caListService.getCAListData()
    //         .then(data => {
    //             $log.info('loadCAListGrid Received: ', data);
    //             if (data.message) {
    //                 this.$state.go('error', { data: data.message });                    
    //             }else{
    //                 $log.info("loadCAListGrid.messageType: " + data.messageType);
    //                 this.caListGridData = data.caresponseDTO;
    //                 this.caPwadmin = data.caPwadmin;
    //                 this.domain.setCaPwadmin(this.caPwadmin);
    //                 this.domain.setCAList(this.caListGridData);
    //             }
    //         });
    // }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getCA(rowData){
        return this.caListService.getCaData(rowData); 
    }

    // createCA(){
    //     //Clear domain data
    //     this.caTypeListGridConfig = this.getCaTypeListGrid();
    //     this.caListService.getCaTypeList()
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.message) {
    //                 this.$state.go('error', { data: data.message });                    
    //             }else{
    //                 this.caTypeListGridData = data.caTypes;
    //                 // this.domain.setCAList(this.caListGridData);
    //             }
    //         });
    //     angular.element('#CaTypeSelect').modal('show');
    //     // this.domain.setDomainData([]);
    //     // this.navigateToIdentificationTab();  
    // };

    navigateToIdentificationTab(caRecord) {
        super.setHeaderInfo(caRecord, this.parentScope);
        this.navigateToIdentification();
    }

    // caTypeSelectOKClick() {
    //     $log.info('Submit CA type');
    //     let newCaRecord = {
    //         revision: 1,
    //         caStatus: 'NA',
    //         whoModified: 'NA',
    //         dateModified: 'NA',
    //         caWhoResp: this.userData.loginId,
    //         caSupplier: this.userData.restrictSupplier,
    //         siteCode: this.userData.restrictSupplierSite,
    //         businessUnit: this.businessUnit,
    //         modLinkFrom: '',
    //         canumber: 'CA-NEW'
    //     }
    //     super.setHeaderInfo(newCaRecord, this.parentScope);
    //     let dataGrid = getGridInstance(this.caTypeListGridContainer);
    //     let selectedRows = dataGrid.getSelectedRowsData(0);
    //     angular.element('#CaTypeSelect').modal('hide');
    //     if(selectedRows.length > 0){
    //         let caType = selectedRows[0];
    //         this.domain.clear();
    //         this.domain.setCaType(caType);

    //         this.navigateToIdentification();
    //     }
    // }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.caListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
    }
}

export default CaListController;
