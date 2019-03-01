// LINT_TAG 2837C3C58C0E7EA5889EA96F6BC5AEF4036063992081CC71A0DFE43006BD7E1C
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
        this.dmTypeListGridContainer = this.enums.DM_TYPE_LIST_GRID_CONTAINER;
        this.dmTypeListGenericName = this.enums.DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.dmTypeListGridConfig = null;
        this.$state = $state;
        this.getDMTypeList();

        let self1 = this;
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
        })
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.dmTypeListGridData,
            paginate: false
        });
    }

    getDMTypeList ( refresh ) {
        //Clear domain data
        this.dmTypeListGridConfig = this.getDmTypeListGridConfigs();
        if(!this.domain.dmTypeListGridData || this.domain.dmTypeListGridData.length == 0 || !this.$state.previousState.name.includes("app.dmtype") || refresh){
            this.dmTypeListService.getDMTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.dmTypeListGridData = data.dmTypeList;
                        this.domain.dmTypeListGridData = data.dmTypeList;
                        this.domain.firstLoad = true;
                        //getGridInstance(this.dmTypeListGridContainer).refresh();
                    }
                } );
        }
        else{
            this.dmTypeListGridData = this.domain.dmTypeListGridData;
            this.domain.firstLoad = true;
            this.mapSource = new DevExpress.data.DataSource({
                store: this.domain.dmTypeListGridData,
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
                // $log.info('filter', filter);
                //let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = this.domain.dmType;
                //let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if(rowData){
                        this.domain.currentRecordIndex = 0;
                        this.domain.setDMType(rowData);
                        this.formatDate();
                        this.getDispositionCodes();
                        this.isDMTypeModuleViewOnly();
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.setDMType( e.data );
            this.domain.currentRecordIndex = this.domain.dmTypeListGridData.indexOf(e.data);
            this.domain.dmType = this.domain.dmTypeListGridData[this.domain.currentRecordIndex];
            this.formatDate();
            if(gridDoubleClick(e)) {
                this.$state.go("app.dmtype.dmtypeactivation.general");  
            }
        };
        return gridConfig;

    }

    formatDate(){
        this.domain.dmType.revisionDate = this.domain.dmType.revisionDate ? this.frmtDateToDate( this.domain.dmType.revisionDate ) : null;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dmTypeListGridContainer);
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