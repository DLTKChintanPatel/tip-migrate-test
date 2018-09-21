// LINT_TAG 8B82A7B410A9D703A4FF9F4C7F73EE6808A8A209871D884A2407EB7FC5EFB36E
'use strict';
import $log from 'hlog';
import ProgramCodeController from '../programCode.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class ProgramCodeListController extends ProgramCodeController {
    constructor(programCodeListService, dataService, $state, programcodedomain, $stateParams, $q, $scope, $location, $timeout, programcodeservice) {
        super(programCodeListService, dataService, $state, programcodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.programCodeListService = programCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.programCodeService = programcodeservice;
        this.domain = programcodedomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        if(this.domain.originalGridData){
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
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
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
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
            self.navToFormViewTab(); 
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'programCode',
               caption: lang.PROGRAM_CODE
           }, 
           {            
                alignment: 'center',
                dataField: 'programDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: lang.APPLIES_TO_FRACAS,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true)? true: false;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'useAutogenTraceInRi',
                caption: lang.AUTO_GENERATED_TRACE_CODES_WILL_BE_APPLIED_TO_RECEIVERS,
                calculateCellValue: function (data) {
                    let cellvalue = (data.useAutogenTraceInRi == 'T' || data.useAutogenTraceInRi == true)? true: false;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'useProgramMrbAppr',
                caption: lang.USE_PROGRAM_TO_NCR_RELATION_FOR_APPROVING_THIS_PROGRAM,
                calculateCellValue: function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true)? true: false;
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }
  
}

export default ProgramCodeListController;
