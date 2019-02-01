// LINT_TAG 63DECC8DAE5BF947E3487EB5EB7B83B42940703E752E29508256256556888A5E
'use strict';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from './../../../../grid/grid.controller';
// import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class TmBusinessUnitController extends TmPersonnelMasterController {
    constructor ( tmBusinessUnitService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'tmBusinessUnit', dataService, tmpersonnelmasterdomain, tmBusinessUnitService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmBusinessUnitService = tmBusinessUnitService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.warningMessOkClickAction = null;
        this.tmBusinessUnitListGridContainer = this.enums.LOCATION_CODE_BIN_LOCATION_GRID_CONTAINER;
        this.tmBusinessUnitListGenericName = this.enums.LOCATION_CODE_BIN_LOCATION_GENERIC_NAME;
        this.tmBusinessUnitListData = [];
        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.tmBusinessUnitListData = angular.copy(this.domain.currentSelectedRecord.tmpersonnelJobDTO);
            this.convertDate(this.record);
        }

        if(this.domain.recordEdited){
            this.record = {
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.tmBusinessUnitListData = angular.copy(self.record.tmpersonnelJobDTO);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record);
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
         } );


        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.tmBusinessUnitListData = angular.copy(self.record.tmpersonnelJobDTO);
            self.convertDate(self.record);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit
            }
            self.tmBusinessUnitListData = [];
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.record);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        this.tmBusinessUnitListGridConfig = this.tmClassSchedulingSetGridConfig( this );
    }

    convertDate(record){
        this.record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        this.record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        this.record.dateModified = this.frmtDateToDate( record.dateModified );
    }

    tmClassSchedulingSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getTmBusinessUnitGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            let dataGrid = getGridInstance( self.tmBusinessUnitListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
           
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
            
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if(col.dataField === 'binLocationCode'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.binLocationCode) {
                            container.append(`${options.data.binLocationCode} `);
                        } else {
                            container.append(` `);
                        }
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited && ${options.rowIndex} != ${selectedRelationIndex})" ng-click="vm.openBinLocationFindForm(${options.rowIndex})"></i>`)(self.$scope));
                    };
                }
            } );
        };
        // gridConfig.onEditingStart = (e) => {
        //     let index = self.tmBusinessUnitListData.indexOf(e.data);
        //     console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
        //     if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.domain.currentSelectedRecord.businessUnit != self.userData.businessUnit) {
        //         e.cancel = true;
        //     }
        // };

        gridConfig.onEditingStart = ( e ) => {
            var index = self.tmBusinessUnitListData.indexOf( e.data );
            if(self.domain.recordEdited == true && index != self.tmBusinessUnitListData.indexOf( self.selectedRelationKey )){
               e.cancel = true;
            }
            
        };

        gridConfig.onCellClick = ( e ) => {
            if(self.domain.recordEdited == false){
                e.component.selectRowsByIndexes(e.rowIndex);
            }else{
                e.cancel = true;
            }
            
        }

        gridConfig.onEditorPreparing = ( e ) => {
            if ( e.dataField == "binLocationCode" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data.binLocationCode = args.value;
                    self.domain.recordEdited = true;
                    self.domain.saveDataDisable = false;
                }
            }

            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'binLocationCode' ) {
                    e.editorElement.addClass( "uppercase" );
                }
            }
        };


        gridConfig.onSelectionChanged = ( e ) => {
            if (!self.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0? e.selectedRowKeys[0] : null;
                self.selectedRelationKey = key;
            }
            else{
                 e.component.selectRowsByIndexes( self.tmBusinessUnitListData.indexOf(self.selectedRelationKey) );
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.deleteRelation(e.data);
        }
        gridConfig.stateStoring = initGridStateStoring( self, self.tmBusinessUnitListGridContainer, self.tmBusinessUnitListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmBusinessUnitListGridContainer, self.tmBusinessUnitListGenericName, self.tmBusinessUnitListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

        
    getTmBusinessUnitGridColumns(lang) {
        let columns = [
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'jobCode',
                caption: lang.JOB_CODE
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'jobCodeDesc',
                caption: lang.DESCRIPTION
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
        
        ];
        return columns;
    }

    createNewRelation () {
        let entry = {
            jobCode: this.domain.currentSelectedRecord.jobCode,
            businessUnit: this.userData.businessUnit,
            origBusinessUnit: this.userData.businessUnit
        }
        this.tmBusinessUnitListData.push(entry);
        this.selectedRelationKey = entry;
        this.newRelation = true;
        this.domain.recordIsEdited();
        let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
        dataGrid.selectRowsByIndexes( this.tmBusinessUnitListData.length - 1 );
}

    valChanged () {
        this.domain.setCurrentModified();
    }

}

export default TmBusinessUnitController;
