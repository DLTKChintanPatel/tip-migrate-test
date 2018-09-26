// LINT_TAG AE3256F32DA6E89E8E6F4BBEA9E2821CF7186308318EC76268BF5B5BC542FFAE
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class loginIdListController extends LoginIdController {
    constructor(loginIdListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginidlist', dataService, loginIdDomain, loginIdListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.loginIdListService = loginIdListService;
        this.parentScope = $scope.$parent.$parent;
        this.loginIdListGridContainer = this.enums.LOGIN_ID_LIST_GRID_CONTAINER;
        this.loginIdListGenericName = this.enums.LOGIN_ID_LIST_GENERIC_NAME;
        let self = this;
        this.loadData();

        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdList tip:logout");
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

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.loginIdGridData.slice(),
            paginate: false
        })

        $scope.$on('LOGIN_ID_RECORD_CHANGED', function(event,arg){
            self.changeSelectedRow();
         });
    }

    loadData() {
        if(this.domain.loginIdGridData) {
            this.loginIdGridData = this.domain.loginIdGridData;
        } else {
            this.loginIdGridData = [];
        }
        this.loginIdListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        gridConfig.selection = {
            mode: 'multiple'
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.loginIdListGridContainer);

            if(this.domain.loginIdGridData.length > 0){
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedLoginIdRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.loginIdRowData = e.component.getSelectedRowsData(0)[0];
                    if(self.loginIdRowData){
                        this.domain.currentSelectedLoginIdRecord = self.loginIdRowData
                    }
                } else if ( lastSelectedRow ){
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.currentLoginIdGridResults = self.mapSource.store()._array;

                if (filter || sortOptions){
                    self.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self.domain.currentLoginIdGridResults = items;
                        if(!self.domain.firstLoad){
                            self.domain.currentRecordIndex = 0;
                            self.setRecord(( self.domain.currentLoginIdGridResults[self.domain.currentRecordIndex]));
                            self.changeSelectedRow();
                        }
                        else{
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedLoginIdRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
            this.domain.currentSelectedLoginIdDetail = {};
            this.domain.loginIdCountryCodeGridData = [];
            this.$state.go("app.accesscontrol.loginid.loginiddetails");
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdListGridContainer, self.loginIdListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdListGridContainer, self.loginIdListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.loginIdListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedLoginIdRecord, false);
    }

}

export default loginIdListController;
