// LINT_TAG 5E4A648C65B7A0740915478758B21FF6FC83DF8922FF1E93345B4015151674EF
'use strict';
import $log from 'hlog';
import LocationCodeController from '../locationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openBinLocationFindForm } from '../../../common/binLocationFindForm/binLocationFindForm.controller';

class LocationCodeBinLocationController extends LocationCodeController {
    constructor(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, locationcodeservice, messageDialogBoxService) {
        super(locationCodeBinLocationService, dataService, $state, locationcodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        super.activate();
        this.locationCodeBinLocationService = locationCodeBinLocationService;
        this.domain = locationcodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.locationCodeBinLocationListGridContainer = this.enums.LOCATION_CODE_BIN_LOCATION_GRID_CONTAINER;
        this.locationCodeBinLocationListGenericName = this.enums.LOCATION_CODE_BIN_LOCATION_GENERIC_NAME;
        this.locationCodeBinLocationListData = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clickOkAction = null;
        this.$scope = $scope;
        console.log(`$compile ${JSON.stringify($compile)}`);

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadLocationCodeBinLocationList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#locationCodeBinLocationWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadLocationCodeBinLocationList();
        this.locationCodeBinLocationListGridConfig = this.locationCodeBinLocationSetGridConfig( this );
    }

    locationCodeBinLocationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getLocationCodeBinLocationGridColumns( this.vari[0] );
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
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            let dataGrid = getGridInstance( self.locationCodeBinLocationListGridContainer );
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
                if (col.dataField === 'binLocationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.binLocationCode) {
                            container.append(`${options.data.binLocationCode} `);
                        } else {
                            container.append(` `);
                        }
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        if (!(self.domain.viewOnly || self.domain.currentSelectedRecord.RStatus == 'I' || (self.currentSelectedRecord && self.currentSelectedRecord.businessUnit !== self.userData.businessUnit) || (self.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openBinLocationFindForm(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.binLocationCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.domain.recordEdited = true;
                                    self.domain.saveDataDisable = false;
                                }
                            });
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        if (!(self.domain.viewOnly || self.domain.currentSelectedRecord.RStatus == 'I' || (self.currentSelectedRecord && self.currentSelectedRecord.businessUnit !== self.userData.businessUnit) || (self.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openBinLocationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                }
            } );
        };
        // gridConfig.onEditingStart = (e) => {
        //     $log.info('onEditingStart', e);
        //     let index = self.locationCodeBinLocationListData.indexOf(e.data);
        //     console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
        //     if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.domain.currentSelectedRecord.businessUnit != self.userData.businessUnit) {
        //         e.cancel = true;
        //     }
        // };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            var index = self.locationCodeBinLocationListData.indexOf( e.data );
            if (self.domain.recordEdited == true && index != self.locationCodeBinLocationListData.indexOf( self.selectedRelationKey )) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = ( e ) => {
            if (self.domain.recordEdited == false) {
                e.component.selectRowsByIndexes(e.rowIndex);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.dataField == "binLocationCode" ) {
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         e.row.data.binLocationCode = args.value;
            //         self.domain.recordEdited = true;
            //         self.domain.saveDataDisable = false;
            //     };
            // }

            // if ( e.parentType == 'dataRow' ) {
            //     if ( e.dataField == 'binLocationCode' ) {
            //         e.editorElement.addClass( "uppercase" );
            //     }
            // }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!self.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                self.selectedRelationKey = key;
            } else {
                e.component.selectRowsByIndexes( self.locationCodeBinLocationListData.indexOf(self.selectedRelationKey) );
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.deleteRelation(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.locationCodeBinLocationListGridContainer, self.locationCodeBinLocationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.locationCodeBinLocationListGridContainer, self.locationCodeBinLocationListGenericName, self.locationCodeBinLocationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadLocationCodeBinLocationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||  this.domain.viewOnly ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode ) {
            let params = {
                "locationCode": this.domain.currentSelectedRecord.locateCode,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.listLocationCodeBinLocations( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#locationCodeBinLocationWarningModal" ).modal( "show" );
                } else {
                    if ( data.locToBinLocRel ) {
                        this.locationCodeBinLocationListData = data.locToBinLocRel;
                    } else {
                        this.locationCodeBinLocationListData = [];
                    }
                    this.originalBinRelationData = angular.copy( this.locationCodeBinLocationListData );
                }
            } );
        }
    }

    openBinLocationFindForm(rowIndex) {
        let grid = getGridInstance(this.locationCodeBinLocationListGridContainer);
        let binKey = grid.getKeyByRowIndex(rowIndex);
        if (!this.domain.recordEdited || binKey == this.selectedRelationKey) {
            this.binKey = binKey;
            angular.element("#binLocationQuery").modal("show");
            openBinLocationFindForm(this);
        }
    }

    binLocFindFormGridClickOK(selectedRow) {
        angular.element('#binLocationQuery').modal('hide');
        if (selectedRow && selectedRow[0].binLocationCode) {
            let grid = getGridInstance(this.locationCodeBinLocationListGridContainer);
            let rows = grid.getVisibleRows();
            rows[grid.getRowIndexByKey(this.binKey)].data.binLocationCode = selectedRow[0].binLocationCode;
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode) {
            let entry = {
                "locateCode":      this.domain.currentSelectedRecord.locateCode,
                "binLocationCode": '',
                "businessUnit":    this.userData.businessUnit,
            };
            this.locationCodeBinLocationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.domain.recordIsEdited();
            let dataGrid = getGridInstance( this.locationCodeBinLocationListGridContainer );
            dataGrid.selectRowsByIndexes( this.locationCodeBinLocationListData.length - 1 );
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.locationCodeBinLocationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let locList = [];
                locList.push(keyData);
                let params = {
                    "isDeleting":     false,
                    "locationCode":   this.domain.currentSelectedRecord,
                    "locToBinLocRel": locList,
                    "businessUnit":   this.userData.businessUnit
                };
                let repeatCount = 0;
                for (var i = 0; i < this.locationCodeBinLocationListData.length; i++) {
                    if (this.locationCodeBinLocationListData[i].binLocationCode == keyData.binLocationCode) {
                        repeatCount++;
                    }
                }
                if (repeatCount <= 1) {
                    this.saveUpdateLocationCodeBinLocation(params).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element("#locationCodeBinLocationWarningModal").modal("show");
                        } else {
                            this.locationCodeBinLocationListData = data.locToBinLocRel;
                            this.originalBinRelationData = angular.copy(this.locationCodeBinLocationListData);
                            this.domain.recordEdited = false;
                            this.domain.saveDataDisable = true;
                            this.selectedRelationKey = null;
                            this.newRelation = false;
                        }
                    });
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_BIN_LOCATION;
                    angular.element("#locationCodeBinLocationWarningModal").modal("show");
                }
            });
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#warningDelete').modal('show');
    }

    triggerDeleteRelation () {
        let dataGrid = getGridInstance( this.locationCodeBinLocationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.locationCodeBinLocationListGridContainer, row );
                gridDeleteRow( self.locationCodeBinLocationListGridContainer, rIndex );
            } );
        }
    }

    deleteRelation (record) {
        if (this.domain.recordEdited) {
            let locList = [];
            locList.push(record);
            let params = {
                "isDeleting":     true,
                "locationCode":   this.domain.currentSelectedRecord,
                "locToBinLocRel": locList,
                "businessUnit":   this.userData.businessUnit
            };
            this.saveUpdateLocationCodeBinLocation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#locationCodeBinLocationWarningModal").modal("show");
                } else {
                    this.locationCodeBinLocationListData = data.locToBinLocRel;
                    this.originalBinRelationData = angular.copy(this.locationCodeBinLocationListData);
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = null;
                    this.newRelation = false;
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.locationCodeBinLocationListData = angular.copy(this.originalBinRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.locationCodeBinLocationListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listLocationCodeBinLocations(params) {
        return this.dataService.listLocationCodeBinLocations(params).then(result => result.data);
    }

    saveUpdateLocationCodeBinLocation(params) {
        return this.dataService.saveUpdateLocationCodeBinLocation(params).then(result => result.data);
    }

    getLocationCodeBinLocationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'binLocationCode',
                "caption":      lang.BIN_LOCATION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

export default LocationCodeBinLocationController;
