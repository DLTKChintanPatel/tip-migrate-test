// LINT_TAG A8680939A0823F59BAA0FFAD21FEE76AAAEB545F657E9FE83A16E0236B54D0BB
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';


class ncTypeSetupNcTypeListController extends ncTypeSetupController {
    constructor(ncTypeSetupNcTypeListService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupNcTypeList', dataService, nctypesetupdomain, ncTypeSetupNcTypeListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupNcTypeListService = ncTypeSetupNcTypeListService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$state = $state;

        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType;
        }
        this.ncTypeListGridContainer = this.enums.NC_TYPE_LIST_GRID_CONTAINER;
        this.ncTypeListGenericName = this.enums.NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.ncTypeListGridConfig = null;
        this.$state = $state;
        this.getNcTypeList();

        let self1 = this;
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
        })
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.ncTypeListGridData,
            paginate: false
        });
    }

    getNcTypeList ( refresh ) {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        if(!this.domain.ncTypeListGridData || this.domain.ncTypeListGridData.length == 0 || !this.$state.previousState.name.includes("app.nctypesetup") || refresh){
            this.ncTypeSetupNcTypeListService.getNcTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.ncTypeListGridData = data.ncTypeList;
                        this.domain.ncTypeListGridData = this.ncTypeListGridData;
                        this.domain.ncTypeNameList = data.ncTypeList.map(x => x.typeCode);
                        this.domain.firstLoad = true;
                        this.domain.ncType = {};
                        this.mapSource = new DevExpress.data.DataSource({
                            store: this.domain.ncTypeListGridData,
                            paginate: false
                        });
                    }
                } );
        }
        else{
            this.ncTypeListGridData = this.domain.ncTypeListGridData;
            this.domain.firstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                store: this.domain.ncTypeListGridData,
                paginate: false
            });
        }
    }

    getNcTypeListGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupNcTypeListService.getNcTypeListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            let dataGrid = e.component;
            if(this.domain.ncTypeListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.ncType;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if(rowData){
                        this.domain.currentRecordIndex = 0;
                        this.domain.setNcType(rowData);
                        this.getDispositionCodes();
                        this.isNcTypeModuleViewOnly();
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                // self.mapSource.filter(filter ? filter: null);
                // self.mapSource.sort(sortOptions ? sortOptions:null);

                // self.domain.originalGridData = self.mapSource.store()._array;

                // let self_ = this;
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
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.setNcType( e.data );
            this.domain.currentRecordIndex = this.domain.ncTypeListGridData.indexOf(e.data);
            this.getDispositionCodes();
            // this.$state.go("app.nctypesetup.nctypesetupactivation.general");
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.ncTypeListGridContainer, self.ncTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncTypeListGridContainer, self.ncTypeListGenericName, self.gridConfigList, self.vari[0]);
            //Add refresh button
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": () => {
                        self.getNcTypeList(true);
                    }
                }
            };
            e.toolbarOptions.items.push( mr );
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.ncTypeListGridContainer);
        dataGrid.selectRows(this.domain.ncType, false);
        this.getDispositionCodes();
        this.isNcTypeModuleViewOnly();
    }

    getDispositionCodes(){
        if(this.domain.ncType && this.domain.ncType.typeCode){
            let params = {
                ncType: this.domain.ncType.typeCode,
                businessUnit: this.domain.ncType.businessUnit
            }
            this.dataService.getDispositionCodeListForNcType(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element( "#ncTypeListWarningMess" ).modal( "show" );
                }
                else{
                    this.domain.dispositionCodeList = data.data.gNcTypeToDispCodeList ? data.data.gNcTypeToDispCodeList : (data.data.gDispCodes ? data.data.gDispCodes : []);
                }
            });
        }
    }

}

export default ncTypeSetupNcTypeListController;