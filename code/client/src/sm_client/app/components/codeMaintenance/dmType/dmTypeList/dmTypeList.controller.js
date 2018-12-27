// LINT_TAG AA73F092185603AACB096D22E9B5FC19434CDB778F6EDEED0BBEEBBFD83EE663
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';


class dmTypeListController extends dmTypeController {
    constructor(dmTypeListService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout){
        super('dmTypeList', dataService, dmtypedomain, dmTypeListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeListService = dmTypeListService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;

        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType;
        }
        this.dmtypelistGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmtypelistGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.dmtypelistGridConfig = null;
        this.$state = $state;
        this.getDMTypeList();
        //this.getNcTypeList();

        let self1 = this;
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
        })
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.dmtypelistGridData,
            paginate: false
        });
    }

    getDMTypeList ( refresh ) {
        //Clear domain data
        this.dmtypelistGridConfig = this.getDmTypeListGridConfigs();
        if(!this.domain.dmtypelistGridData || this.domain.dmtypelistGridData.length == 0 || !this.$state.previousState.name.includes("app.dmtype") || refresh){
            this.dmTypeListService.getDMTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        // this.domain.dmTypeNameList = data.dmtypelist.map(x => x.typeCode);
                        //self.getDMTypeList();
                        this.dmtypeListGridData = data.dmTypeList;
                        this.domain.dmtypelistGridData = data.dmTypeList;
                        // self.dmtypeListGridData = data.dmTypeList;
                        // this.domain.dmTypeNameList = data.dmtypelist.map(x => x.typeCode);
                        this.domain.firstLoad = true;
                        // this.domain.dmType = {};
                        // this.mapSource = new DevExpress.data.DataSource({
                        //     store: this.domain.dmtypelistGridData,
                        //     paginate: false
                        // });
                    }
                } );
        }
        else{
            this.dmtypelistGridData = this.domain.dmtypelistGridData;
            this.domain.firstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                store: this.domain.dmtypelistGridData,
                paginate: false
            });
        }
    }

    getDmTypeListGridConfigs () {

        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeListService.getDMTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.dmType;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    // if(rowData){
                    //     this.domain.currentRecordIndex = 0;
                    //     this.domain.setDMType(rowData);
                    //     this.getDispositionCodes();
                    //     this.isDMTypeModuleViewOnly();
                    // }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                // self.mapSource.filter(filter ? filter: null);
                // self.mapSource.sort(sortOptions ? sortOptions:null);

                // self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                // if (filter || sortOptions){
                //     self_.mapSource.load()
                //     .done(function (items) {
                //         $log.info('My filtered datasource', items);
                //         self_.domain.originalGridData = items;
                //         if(!self_.domain.firstLoad){
                //             self_.domain.currentRecordIndex = 0;
                //             self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                //             self_.changeSelectedRow();
                //         }
                //         else{
                //             self_.domain.firstLoad = false;
                //         }
                //     });
                // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.setDMType( e.data );
            this.domain.currentRecordIndex = this.domain.dmtypelistGridData.indexOf(e.data);
            if(gridDoubleClick(e)) {
                this.getDispositionCodes().then(() => {
                    this.$state.go("app.dmtype.dmtypeactivation.general");
                });
            } else {
                setTimeout(() => { this.getDispositionCodes(); }, 400);
            }
        };
        return gridConfig;
        // let self = this;
        // let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        // gridConfig.columns = this.dmTypeListService.getDMTypeListGridColumns( this.vari[0] );
        // let superOnContentReady = gridConfig.onContentReady;
        // gridConfig.onContentReady = ( e ) => {
        //     $log.info( 'onContentReady', e );
        //     superOnContentReady(e); 
        //     let dataGrid = e.component;
        //     if(this.domain.dmtypelistGridData.length > 0) {
        //         let filter = dataGrid.getCombinedFilter();
        //         $log.info('filter', filter);
        //         let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

        //         let lastSelectedRow = self.domain.dmType;
        //         let keys = dataGrid.getSelectedRowKeys();
        //         if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
        //             e.component.selectRowsByIndexes(0);
        //             let rowData = e.component.getSelectedRowsData(0)[0];
        //             // if(rowData){
        //             //     this.domain.currentRecordIndex = 0;
        //             //     this.domain.setDMType(rowData);
        //             //     this.getDispositionCodes();
        //             //     this.isDMTypeModuleViewOnly();
        //             // }
        //         } else if ( lastSelectedRow ) {
        //             this.changeSelectedRow();
        //         }

        //         // self.mapSource.filter(filter ? filter: null);
        //         // self.mapSource.sort(sortOptions ? sortOptions:null);

        //         // self.domain.originalGridData = self.mapSource.store()._array;

        //         let self_ = this;
        //         // if (filter || sortOptions){
        //         //     self_.mapSource.load()
        //         //     .done(function (items) {
        //         //         $log.info('My filtered datasource', items);
        //         //         self_.domain.originalGridData = items;
        //         //         if(!self_.domain.firstLoad){
        //         //             self_.domain.currentRecordIndex = 0;
        //         //             self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
        //         //             self_.changeSelectedRow();
        //         //         }
        //         //         else{
        //         //             self_.domain.firstLoad = false;
        //         //         }
        //         //     });
        //         // }
        //     }
        // };
        // gridConfig.onRowClick = (e) => {
        //     $log.info('onRowClick', e);
        //     this.domain.setDMType( e.data );
        //     this.domain.currentRecordIndex = this.domain.dmtypelistGridData.indexOf(e.data);
        //     if(gridDoubleClick(e)) {
        //         this.getDispositionCodes().then(() => {
        //             this.$state.go("app.dmtype.dmtypeactivation.general");
        //         });
        //     } else {
        //         setTimeout(() => { this.getDispositionCodes(); }, 400);
        //     }
        // }
        // gridConfig.stateStoring = initGridStateStoring(self, self.dmtypelistGridContainer, self.dmtypelistGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.dmtypelistGridContainer, self.dmtypelistGenericName, self.gridConfigList, self.vari[0]);
        //     //Add refresh button
        //     let mr = {
        //         "location": "after",
        //         "widget":   "dxButton",
        //         "options":  {
        //             "hint":    self.vari[0].REFRESH,
        //             "icon":    "refresh",
        //             "onClick": () => {
        //                 self.getDMTypeList(true);
        //             }
        //         }
        //     };
        //     e.toolbarOptions.items.push( mr );
        // }
        // return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmtypelistGridContainer);
        dataGrid.selectRows(this.domain.dmType, false);
        this.getDispositionCodes();
        this.isDMTypeModuleViewOnly();
    }

    getDispositionCodes(){
        let defer = $.Deferred();
        if(this.domain.dmType && this.domain.dmType.typeCode){
            let params = {
                dmType: this.domain.dmType.typeCode,
                businessUnit: this.domain.dmType.businessUnit
            }
            this.dataService.getDispositionCodeListForDMType(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element( "#dmtypelistWarningMess" ).modal( "show" );
                }
                else{
                    this.domain.dispositionCodeList = data.data.gDMTypeToDispCodeList ? data.data.gDMTypeToDispCodeList : (data.data.gDispCodes ? data.data.gDispCodes : []);
                }
                defer.resolve([]);
            });
        }
        return defer.promise();
    }

}

export default dmTypeListController;