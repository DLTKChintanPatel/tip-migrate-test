// LINT_TAG 96645A778450E2A76F89BF25F0EF9D172D1DCF320CC0A321C77E11B5DC5D8C21
'use strict';
import $log from 'hlog';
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

    getDMTypeList ( refresh ) {
        //Clear domain data
        if (!this.domain.dmTypeListGridData || this.domain.dmTypeListGridData.length == 0 || !this.$state.previousState.name.includes("app.dmtype") || refresh) {
            this.dmTypeListService.getDMTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        if (data.dmTypeList.length > 0) {
                            this.dmTypeListGridData = data.dmTypeList;
                            this.domain.dmTypeListGridData = data.dmTypeList;
                        } else {
                            this.dmTypeListGridData = [];
                            this.domain.dmTypeListGridData = [];
                            this.domain.dmType = {};
                        }
                        this.domain.firstLoad = true;
                    }
                } );
        } else {
            this.dmTypeListGridData = this.domain.dmTypeListGridData;
            this.domain.firstLoad = true;
            // this.mapSource = new DevExpress.data.DataSource({
            //     store: this.domain.dmTypeListGridData,
            //     paginate: false
            // });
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
                let rowData = e.component.getSelectedRowsData(0)[0];
                // $log.info('filter', filter);
                //let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.dmType;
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
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.setDMType( e.data );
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
