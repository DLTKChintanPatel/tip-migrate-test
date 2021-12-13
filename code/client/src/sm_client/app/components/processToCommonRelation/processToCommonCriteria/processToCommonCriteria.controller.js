// LINT_TAG 4810973BE2A48838E416F7C46F4ED29E329307BDF8F63F983466567845C402E1
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from '../processToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class ProcessToCommonCriteriaController extends ProcessToCommonRelationController {
    constructor ( processToCommonCriteriaService, dataService, $state, processtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService ) {
        super( 'processToCommonCriteria', dataService, processtocommonrelationdomain, processToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.processToCommonCriteriaService = processToCommonCriteriaService;
        this.domain = processtocommonrelationdomain;
        this.queryButton = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridContainer = this.enums.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.gridGenericName = this.enums.PROCESS_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.selectedRelation = {};
        this.warningMessage = "";
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectMultipleRelation = false;
        this.domain.createNewDisable = true;
        this.warehouseSelectedRowIndex = -1;
        //this.screenIsViewOnly = this.domain.accessType != "E";
        if (this.domain.accessType != 'E') {
            this.relationIsScreenReadOnly = true;
        } else {
            this.relationIsScreenReadOnly = false;
        }

        this.currentRowIndex = null;
        this.loadData();
        this.gridClean = true;
        let self1 = this;
        this.criteriaFindFormOpen = null;

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PROCESS_RECORD_CHANGED', function ( event, arg ) {
            self1.loadProcessCommonCriteriaList();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    loadData () {
        this.loadProcessCommonCriteriaList();
        this.gridConfig = this.getGridConfig();
    }

    loadProcessCommonCriteriaList () {
        if ( this.domain.currentSelectedProcessRecord ) {
            let params = {
                "processCode":          this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProcessRecord.businessUnit : this.userData.businessUnit,
                "screenOrModule":       "IP",
                "isActivatedCriterias": true,
                "queryLbu":             this.domain.usingChildren
            };
            this.processToCommonCriteriaService.getProcessToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "warningModal" ).modal( "show" );
                } else {
                    if ( data.criteriaList ) {
                        this.processToCommonCriteriaGridData = data.criteriaList;
                        this.gridData = angular.copy( this.processToCommonCriteriaGridData );
                    } else {
                        this.gridData = angular.copy( this.processToCommonCriteriaGridData );
                    }
                }
            } );
        }
    }

    processToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.processToCommonCriteriaService.getCriteriaGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.errorRowEnabled = false;
        gridConfig.editable = false;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.enableAppearanceFocusedRow = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance(this.gridContainer);
            let lastSelectedRow = self.selectedRelation;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'criteriaCode' ) {
                    e.editorOptions.maxLength = 20;
                }
                if ( e.dataField == 'critCodeOrder' ) {
                    e.editorOptions.maxLength = 10;
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );

            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                this.currentCriteriaRecord.operationCode = e.data.operationCode;
                this.currentCriteriaRecord.critCodeOrder = e.data.critCodeOrder;
                e.component.columnOption( "statusCode", "allowEditing", false );
            }
        };
        gridConfig.onRowInserted = ( e ) => {
            this.gridClean = false;
            this.warehouseSelectedRowIndex = -1;
        };
        gridConfig.onRowDeleted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdated = ( e ) =>{
            let defer = $.Deferred();
            this.saveRow( e.key, defer, e );
            e.cancel = defer.promise();
            this.gridClean = false;
            this.warehouseSelectedRowIndex = -1;
        };
        gridConfig.onInitNewRow = ( e ) =>{
            $log.info( 'onInitNewRow', e );
            e.component.columnOption( "criteriaCode", "allowEditing", true );
        };
        gridConfig.onCellPrepared = ( e ) =>{
            if ( e.rowType == "data" && e.column.command == "edit" ) {
                var $links = e.cellElement.find( ".dx-link" );
                if ( e.row.data.originatingBusinessUnit != this.userData.businessUnit ) {
                    $links.filter( ".dx-link-edit" ).remove();
                    $links.filter( ".dx-link-delete" ).remove();
                }
            }

            if ( e.rowType != "data" || !e.row.isEditing ) {
                return;
            }
            if ( e.column.dataField === 'criteriaCode') {
                if (!e.row.isNewRow ) {
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    e.cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openCommonCriteriaFindFormSingle()"></i>`)(self.$scope));
                }
            }
            if ( e.column.dataField === 'warehouse') {
                col.cellTemplate = (container, options) => {
                    if (options.data.warehouse) {
                        container.append(`${options.data.warehouse} `);
                    } else {
                        container.append(`${""} `);
                    }
                    if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.$scope));
                    }
                };
                col.editCellTemplate = (cellElement, options) => {
                    $('<div>')
                        .appendTo(cellElement)
                        .dxTextBox({
                            "value":          options.data.warehouse,
                            "onValueChanged": (e) => {
                                options.setValue(e.value ? e.value.toUpperCase() : '');
                                self.relationDataEdited = true;
                            }
                        });
                    if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.$scope));
                    }
                };
            }
            if ($links) {
                $links.filter(".dx-link-cancel").on("click", function(args) {
                    console.log("cancel_clicked");
                    self.warehouseSelectedRowIndex = -1;
                });
            }
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            e.data.criteriaCode = e.data.criteriaCode ? e.data.criteriaCode.toUpperCase() : null;

            let defer = $.Deferred();
            this.insertRow( e.data, defer, e );
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = ( e ) => {
            e.component.columnOption( "criteriaCode", "allowEditing", false );
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer );
                e.cancel = defer.promise();
            }
        };
        return gridConfig;
    }

    saveRow ( row, defer, e ) {
        let params = {
            "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
            "criteriaCode":  row.criteriaCode,
            "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":  this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProcessRecord.businessUnit : this.userData.businessUnit,
            "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
            "loginId":       this.userData.loginId,
            "warehouse":     row.warehouse ? row.warehouse : null,
        };
        this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                row.operationCode = this.currentCriteriaRecord.operationCode;
                defer.reject('');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let params2 = {
                    "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                    "criteriaCode": row.criteriaCode.toUpperCase(),
                    "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProcessRecord.businessUnit : this.userData.businessUnit,
                    "queryLbu":     this.domain.usingChildren
                };
                defer.resolve();
                this.processToCommonCriteriaService.getProcessToCommonCriteria( params2 ).then( data2 =>{
                    $log.info( 'getting full row data:', data2 );
                    let element = this.processToCommonCriteriaGridData.find( function ( item ) {
                        return item.criteriaCode == data2.criteriaCode;
                    } );

                    element.criteriaCode = data2.criteriaCode;
                    element.description = data2.description;
                    element.critCodeOrder = data2.critCodeOrder;
                    element.revisedBy = data2.revisedBy;
                    element.dateRevised = data2.dateRevised;
                    element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    element.businessUnit = data2.businessUnit;

                    getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                } );
            }
        } );
    }

    insertRow ( row, defer, e ) {
        if (!row.criteriaCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "processCode":       this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "criteriaCode":      row.criteriaCode.toUpperCase(),
                "critCodeOrder":     row.critCodeOrder ? row.critCodeOrder : null,
                "operationCode":     row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":      this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProcessRecord.businessUnit : this.userData.businessUnit,
                "loginId":           this.userData.loginId,
                "isNew":             this.isCreatingNewRelation,
                "ipProcessToCritPk": row.ipProcessToCritPk ? row.ipProcessToCritPk : 0,
                "warehouse":         row.warehouse ? row.warehouse : null,
            };
            this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // let params2 = {
                    //     "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                    //     "criteriaCode":  row.criteriaCode.toUpperCase(),
                    //     "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                    //     "businessUnit":  this.userData.businessUnit
                    // };
                    this.loadProcessCommonCriteriaList();
                    getGridInstance(this.gridContainer).refresh();
                    // this.processToCommonCriteriaService.getProcessToCommonCriteria( params2 ).then( data2 =>{
                    //     $log.info( 'getting full row data' );
                    //     let element = this.processToCommonCriteriaGridData.find( function ( item ) {
                    //         return item.criteriaCode == data2.criteriaCode;
                    //     } );

                    //     element.criteriaCode = data2.criteriaCode;
                    //     element.description = data2.description;
                    //     element.critCodeOrder = data2.critCodeOrder;
                    //     element.operationCode = data2.operationCode;
                    //     element.revisedBy = data2.revisedBy;
                    //     element.dateRevised = data2.dateRevised;
                    //     element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    //     element.businessUnit = data2.businessUnit;

                    //     getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                    // } );
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            } );
        }
    }

    deleteRow (  ) {
        let row = this.selectedRelation;
        let params = {
            "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
            "criteriaCode": row.criteriaCode,
            "businessUnit": row.businessUnit,
            "warehouse":    row.warehouse,
            "loginId":      this.userData.loginId
        };
        this.processToCommonCriteriaService.deleteProcessToCommonCriteria( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        } );
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRow();
                }
            });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index !== -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    this.selectedRelation = this.gridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.processToCommonCriteriaService.getCriteriaGridColumns(this.vari[0], this.relationIsScreenReadOnly);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelation, false);
                }

                if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.relationIsScreenReadOnly || !self.selectedRelation) {
                    self.disableDeleteButton = true;
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    self.disableDeleteButton = false;
                    e.component.columnOption("criteriaCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if (self.relationIsScreenReadOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("criteriaCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("criteriaCode", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRelation, false);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            }
            if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField && (e.column.dataField == 'revisedBy' || e.column.dataField == 'dateRevised' || e.column.dataField == 'originatingBusinessUnit' ||
            e.column.dataField == 'businessUnit' || e.column.dataField == 'description')) {
                e.cancel = true;
            }
            if (e.column && e.column.dataField && e.column.dataField == 'criteriaCode' && this.isCreatingNewRelation != true) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'criteriaCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.criteriaCode) {
                            container.append(`${options.data.criteriaCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.isCreatingNewRelation && !self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaFindFormSingle(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.criteriaCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCriteriaFindFormSingle(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].PLEASE_ENTER_VALID_CRITERIA
                        },
                    ];
                }
                if ( col.dataField === 'warehouse') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.warehouse) {
                            container.append(`${options.data.warehouse} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.warehouse,
                                "onValueChanged": (e) => {
                                    let value = e.value ? e.value.toUpperCase() : '';
                                    value = (value.length > 8) ? value.substring(0, 8) : value;
                                    options.setValue(value);
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.relationIsScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "critCodeOrder") {
                let valueChangedSuper = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged =  (args) => {
                    $log.info('onValueChanged', args);
                    self.domain.relationDataEdited = true;
                    valueChangedSuper(args);
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfig, self.vari[0]);
        };

        return gridConfig;
    }

    openCommonCriteriaFormMultiple () {
        this.selectMultipleRelation = true;
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP", this.selectMultipleRelation );
    }

    openCommonCriteriaFindFormSingle ( rowIndex ) {
        this.currentRowIndex = rowIndex;
        this.selectMultipleRelation = false;
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP", this.selectMultipleRelation );
    }

    checkDuplicatedRecordExist( data ) {
        let recordExist = false;
        for (let i = 0; i < data.length; i++) {
            for (let j = 0; j < this.gridData.length; j++) {
                if (this.gridData[j].criteriaCode === data[i].critCode) {
                    recordExist = true;
                    break;
                }
            }
            if ( recordExist ) {
                return true;
            }
        }
        return false;
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( this.criteriaFindFormOpen == "single") {
            // add to row
            let gi = getGridInstance( this.processToCommonCriteriaGridContainer );
            gi.cellValue(0, 'criteriaCode', data[0].critCode);
            gi.cellValue(0, 'description', data[0].critDesc);
        } else {
            if (data && data.length) {
                let recordAlreadyExist = this.checkDuplicatedRecordExist(data);
                if (recordAlreadyExist) {
                    let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                if (!this.selectMultipleRelation) {
                    this.addSingleCriteriaRelationToGrid(data[0]);
                } else {
                    this.addMultipleCriteriaRelationToGrid(data);
                }
            }
        }
    }

    addMultipleCriteriaRelationToGrid(data) {
        let params = {
            "processToCritList": []
        };
        for (let i = 0; i < data.length; i++) {
            let processToCrit = {
                "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "criteriaCode": data[i].critCode,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            params.processToCritList.push(processToCrit);
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedProcessRecord.businessUnit : this.userData.businessUnit;
        }
        this.processToCommonCriteriaService.saveMultipleProcessToCommonCriteria(params).then(data2 => {
            if (data2.message) {
                this.warningMessage = data2.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loadProcessCommonCriteriaList();
                getGridInstance(this.processToCommonCriteriaGridContainer).refresh();
            }
        });
    }

    addSingleCriteriaRelationToGrid(data) {
        if (data && data.critCode) {
            this.selectedRelation.criteriaCode = data.critCode;
            this.selectedRelation.originatingBusinessUnit = data.businessUnit;
            this.selectedRelation.description = data.critDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "chType":           this.domain.currentSelectedProcessRecord.processCode,
            "criteriaCode":     null,
            "description":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
        //this.openCommonCriteriaFindFormSingle(index);
    }

    saveRelationChanges() {
        this.insertRow(this.selectedRelation);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelation = this.gridData[0];
            }
        } else {
            let index = this.gridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectMultipleRelation = false;
    }

    openWarehouseFindFormModal() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData) {
            this.selectedRelation.warehouse = rowData.warehouse;
            // let gridInstance = getGridInstance( this.gridContainer );
            // gridInstance.cellValue(this.warehouseSelectedRowIndex, 'warehouse', rowData.warehouse);
            this.domain.relationDataEdited = true;
        }
    }
}

export default ProcessToCommonCriteriaController;
