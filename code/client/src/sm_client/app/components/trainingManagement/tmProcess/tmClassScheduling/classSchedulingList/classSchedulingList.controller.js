// LINT_TAG 1332DE215DFB5635D6F0618D61DF17438F414748D892C592AA96E70B38356D32
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from '../tmClassScheduling.controller'
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class ClassSchedulingListController extends TmClassSchedulingController {
    constructor ( classSchedulingListService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'classSchedulingList', dataService, tmclassschedulingdomain, classSchedulingListService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.classSchedulingListService = classSchedulingListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = 'tmClassSchedulingGridList';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        if(this.domain.originalGridData){
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );

    } 

    updateGridRow(){
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'locateCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'appliesToAm',
                caption: lang.APPLIES_TO_AM
            },
            {
                alignment: 'center',
                dataField: 'appliesToCa',
                caption: lang.APPLIES_TO_CA
            },
            {
                alignment: 'center',
                dataField: 'appliesToCh',
                caption: lang.APPLIES_TO_CH
            },
            {
                alignment: 'center',
                dataField: 'appliesToDm',
                caption: lang.APPLIES_TO_DM
            },
            {
                alignment: 'center',
                dataField: 'appliesToGt',
                caption: lang.APPLIES_TO_GT
            },
            {
                alignment: 'center',
                dataField: 'appliesToIp',
                caption: lang.APPLIES_TO_IP
            },
            {
                alignment: 'center',
                dataField: 'appliesToNc',
                caption: lang.APPLIES_TO_NC
            },
            {
                alignment: 'center',
                dataField: 'appliesToRi',
                caption: lang.APPLIES_TO_RI
            },
            {
                alignment: 'center',
                dataField: 'appliesToSn',
                caption: lang.APPLIES_TO_SN
            },
            {
                alignment: 'center',
                dataField: 'appliesToTm',
                caption: lang.APPLIES_TO_TM
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'useLocToBinLocRel',
                caption: lang.USE_LOCATION_TO_BIN_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'primaryLocationContact',
                caption: lang.PRIMARY_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'secondaryLocationContact',
                caption: lang.SECONDARY_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'alternateLocationContact',
                caption: lang.ALTERNATE_CONTRACT
            }
        ]
        return columns;
    }
  
}

export default ClassSchedulingListController;
