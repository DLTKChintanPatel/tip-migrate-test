// LINT_TAG 26C0D3F64BA0D36BAD6F10E82FD4781D8025C9FCC63B7E76599CDDBF50E21504
'use strict';
import $log from 'hlog';
import _ from 'lodash';
import dmTypeController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class dmTypeListController extends dmTypeController {
    constructor(dmTypeListService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTypeList', dataService, dmtypedomain, dmTypeListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.dmTypeListService = dmTypeListService;
        this.$state = $state;
        this.userData = this.dataService.getUser().getUserData();
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.dmTypeListGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.dmTypeListGridConfig = this.getDmTypeListGridConfigs();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });
        this.getDMTypeList();

        let self1 = this;
        $scope.$on('RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });
        // this.mapSource = new DevExpress.data.DataSource({
        //     store: this.domain.dmTypeListGridData,
        //     paginate: false
        // });
    }

    getDMTypeList(refresh) {
        //Clear domain data
        if (!this.domain.dmTypeListGridData || this.domain.dmTypeListGridData.length == 0 || !this.$state.previousState.name.includes("app.dmtype") || refresh) {
            this.dmTypeListService.getDMTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        if (data.dmTypeList.length > 0) {
                            this.dmTypeListGridData = _.cloneDeep(data.dmTypeList);
                            this.domain.dmTypeListGridData = _.cloneDeep(data.dmTypeList);
                            this.domain.originalGridData = _.cloneDeep(data.dmTypeList);
                        } else {
                            this.dmTypeListGridData = [];
                            this.domain.dmTypeListGridData = [];
                            this.domain.originalGridData = [];
                            this.domain.dmType = {};
                        }
                        this.domain.firstLoad = true;
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.domain.originalGridData,
                            "paginate": false
                        });
                    }
                });
        } else {
            this.dmTypeListGridData = this.domain.dmTypeListGridData;
            this.domain.firstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.originalGridData,
                "paginate": false
            });
        }
    }

    getDmTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeListService.getDMTypeListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.domain.dmType;
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                let rowData = e.component.getSelectedRowsData(0)[0];
                // $log.info('filter', filter);
                //let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                // let lastSelectedRow = this.domain.dmType;
                if (this.domain.dmType.businessUnit != this.userData.businessUnit) {
                    lastSelectedRow = null;
                }
                if (lastSelectedRow && rowData && lastSelectedRow.dmTypeCode != rowData.dmTypeCode) {
                    lastSelectedRow = null;
                }
                //let keys = dataGrid.getSelectedRowKeys();
                if ((lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.setDMType(rowData);
                        this.formatDate();
                        this.getDispositionCodes();
                        this.isDMTypeModuleViewOnly();
                    }
                }
                //  else if ( lastSelectedRow ) {
                //     this.changeSelectedRow();
                // }
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }

            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource().sort();

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.dmTypeListGridData = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done((items) => {
                            this.domain.dmTypeListGridData = items;
                            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.findIndex(x => x.dmTypePk === lastSelectedRow.dmTypeExt.dmTypePk);
                            if (this.domain.currentRecordIndex === -1) {
                                this.domain.currentRecordIndex = 0;
                            }
                            this.domain.setDMType(this.domain.dmTypeListGridData[this.domain.currentRecordIndex]);
                            this.changeSelectedRow();
                        });
                } else {
                    if ( lastSelectedRow ) {
                        this.domain.currentRecordIndex = this.domain.dmTypeListGridData.findIndex(x => x.dmTypePk === lastSelectedRow.dmTypeExt.dmTypePk);
                    } else {
                        this.domain.currentRecordIndex = -1;
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.dmTypeListGridContainer, this.dmTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.dmTypeListGridContainer, this.dmTypeListGenericName, this.dmTypeListGridConfig, this.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.dmTypeListGridData.indexOf(e.data);
                this.domain.dmType = this.domain.dmTypeListGridData[this.domain.currentRecordIndex];
                this.domain.dmTypeOriginal = angular.copy(this.domain.dmType);
                this.manageScreenAccess();
                this.formatDate();
                if (gridDoubleClick(e)) {
                    this.$state.go("app.dmtype.dmtypeactivation");
                }
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmTypeListGridContainer);
        dataGrid.selectRows(this.domain.dmType, false);
        this.getDispositionCodes();
        this.isDMTypeModuleViewOnly();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    getDispositionCodes() {
        let defer = $.Deferred();
        if (this.domain.dmType && this.domain.dmType.typeCode) {
            let params = {
                "dmType":       this.domain.dmType.typeCode,
                "businessUnit": this.domain.dmType.businessUnit
            };
            this.dataService.getDispositionCodeListForDMType(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element( "#dmtypelistWarningMess" ).modal( "show" );
                } else {
                    this.domain.dispositionCodeList = data.data.gDMTypeToDispCodeList ? data.data.gDMTypeToDispCodeList : (data.data.gDispCodes ? data.data.gDispCodes : []);
                }
                defer.resolve([]);
            });
        }
        return defer.promise();
    }
}

export default dmTypeListController;
