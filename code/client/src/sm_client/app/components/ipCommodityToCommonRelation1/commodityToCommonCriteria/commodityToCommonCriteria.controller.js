// LINT_TAG DC067CEEF53D32BAEF8E06279F71C67F04A30B5D30CA5037D4315AE084591F71
'use strict';
import $log from 'hlog';
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class CommodityToCommonCriteriaController extends IpCommodityToCommonRelationController {
    constructor ( commodityToCommonCriteriaService, dataService, $state, ipcommoditytocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService ) {
        super( 'commodityToCommonCriteria', dataService, ipcommoditytocommonrelationdomain, commodityToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityToCommonCriteriaService = commodityToCommonCriteriaService;
        this.domain = ipcommoditytocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryButton = false;
        this.ipCommodityToCommonCriteriaGridContainer = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.ipCommodityToCommonCriteriaGenericName = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;
        this.ipCommodityToCommonCriteriaGridData = [];
        this.originalIpCommodityToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;

        this.currentCriteriaRecord = {};
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteForIpCriteriaRel = true;
        this.vari = this.dataService.returnLanguage();
        //this.screenIsViewOnly = this.domain.accessType != 'E';
        // if(this.domain.accessType != 'E'){
        //     this.screenIsViewOnly = true;
        // }
        // else{
        //     this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedCommodityRecord.businessUnit);
        // }

        // this.gridCanEdit = !this.screenIsViewOnly;

        this.loadData();
        this.gridClean = true;
        let self1 = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "commodityToCommonCriteria tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self1.dataService.returnLanguage();
        } );
        $scope.$on( 'COMMODITY_RECORD_CHANGED', function ( event, arg ) {
            self1.ipCommodityToCommonCriteriaGridData = [];
            self1.loadData();
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self1.relationDataEdited ) {
                event.preventDefault();
                self1.$scope.$emit("SET_WARNING_MESS", self1.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedCommodityRecord) {
            this.screenIsViewOnly = true;
        }

        this.gridCanEdit = !this.screenIsViewOnly;

        this.gridClean = true;
        this.loadIpCommodityCommonCriteriaList();
        this.ipCommodityToCommonCriteriaGridConfig = this.commodityToCommonCriteriaSetGridConfig( this );
    }

    loadIpCommodityCommonCriteriaList () {
        if ( this.domain.currentSelectedCommodityRecord ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedCommodityRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.commodityToCommonCriteriaService.getIpCommodityToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "commodityToCommonRelWarningModal" ).modal( "show" );
                } else {
                    this.ipCommodityToCommonCriteriaGridData = [];
                    if ( data.ipCommodityToCommonCriteriaList ) {
                        this.ipCommodityToCommonCriteriaGridData = data.ipCommodityToCommonCriteriaList;
                    }
                    this.originalIpCommodityToCommonCriteriaGridData = angular.copy( this.ipCommodityToCommonCriteriaGridData );
                    this.disableDeleteForIpCriteriaRel = this.originalIpCommodityToCommonCriteriaGridData.length > 0;
                    getGridInstance(this.ipCommodityToCommonCriteriaGridContainer).refresh();
                }
            } );
        }
    }

    commodityToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.commodityToCommonCriteriaService.getCriteriaGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
            let lastSelectedRow = self.currentCriteriaRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
        };
        gridConfig.onCellClick = (e) => {
            if (self.relationDataEdited == false) {
                let newRec = self.ipCommodityToCommonCriteriaGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(newRec);
            } else {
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
                if (col.dataField === 'critCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.critCode) {
                            container.append(`${options.data.critCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaForm(true, ${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.critCode,
                                "maxLength": 20,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (self.relationNewRecord && options.component.getKeyByRowIndex(options.rowIndex) == self.currentCriteriaRecord  && !self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCriteriaForm(true, ${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                } else if (col.dataField === 'operationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operationCode) {
                            container.append(`${options.data.operationCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFind(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.operationCode,
                                "maxLength": 15,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                }
                                // "onFocusOut": (e) => {
                                //     let value = e.component.option('value') ? e.component.option('value').toUpperCase() : '';
                                //     options.data.operationCode = value;
                                //     self.relationDataEdited = true;
                                // }
                            });
                        if (!self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openOperationFind(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                } else if (col.dataField === 'warehouse') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.warehouse) {
                            container.append(`${options.data.warehouse} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.warehouse,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.warehouse = e.value ? e.value.toUpperCase() : '';
                                    self.relationDataEdited = true;
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value') ? e.component.option('value').toUpperCase() : '';
                                    if (options.data.warehouse != value && (options.data.warehouse != null && value != "")) {
                                        options.data.warehouse = value;
                                        self.relationDataEdited = true;
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                } else if (col.dataField === 'critCodeOrder') {
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.critCodeOrder,
                                "maxLength":      9,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.relationDataEdited = true;
                                },
                            });
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }

            // if ( e.dataField == "critCode" ) {
            //     e.editorElement.addClass('uppercase');
            //     e.editorOptions.maxLength = 20;
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.critCode = args.value.toUpperCase();
            //         self.relationDataEdited = true;
            //     };
            // } else if (e.dataField == 'operationCode') {
            //     e.editorElement.addClass('uppercase');
            //     e.editorElement.maxLength = 15;
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.operationCode = args.value.toUpperCase();
            //         self.relationDataEdited = true;
            //     };
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        gridConfig.onEditingStart = (e) => {
            if (e.data.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
            if (!this.relationDataEdited || this.currentCriteriaRecord == e.key) {
                this.currentCriteriaRecord = e.key;
            } else if (!this.relationNewRecord && e.column.dataField == 'critCode') {
                e.cancel = true;
            } else {
                e.cancel = true;
            }
            if (e.column && e.column.dataField && (e.column.dataField == 'revisedBy' || e.column.dataField == 'dateRevised' || e.column.dataField == 'originatingBusinessUnit' || e.column.dataField == 'businessUnit'
            || e.column.dataField == 'description')) {
                e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowKeys.length > 0) {
                if (!this.relationDataEdited) {
                    this.currentCriteriaRecord = e.selectedRowKeys[0];
                } else if (this.currentCriteriaRecord != e.selectedRowKeys[0]) {
                    e.component.selectRows([ this.currentCriteriaRecord ], false);
                }
            }
        };
        return gridConfig;
    }

    addCommodityCommonCrit() {
        const newCommodityToCommonCrit = {
            "commRefNum":       this.domain.currentSelectedCommodityRecord.commRefNum,
            "businessUnit":     this.userData.businessUnit,
            "loginId":          this.userData.loginId,
            "critCode":         '',
            "description":      '',
            "operationCode":    '',
            "origBusinessUnit": this.userData.businessUnit,
        };
        this.ipCommodityToCommonCriteriaGridData.push(newCommodityToCommonCrit);
        this.currentCriteriaRecord = newCommodityToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.timeout(() => {
            getGridInstance(this.ipCommodityToCommonCriteriaGridContainer).selectRows([ newCommodityToCommonCrit ], false);
        }, 0);
        getGridInstance(this.ipCommodityToCommonCriteriaGridContainer).refresh();
    }

    rowCancelChanges() {
        this.ipCommodityToCommonCriteriaGridData = angular.copy(this.originalIpCommodityToCommonCriteriaGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.ipCommodityToCommonCriteriaGridData.length) {
            this.currentCriteriaRecord = this.ipCommodityToCommonCriteriaGridData[0];
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
        dataGrid.selectRows(this.currentCriteriaRecord, false);
    }

    saveCommodityToCommonCritData () {
        if (this.relationDataEdited && this.currentCriteriaRecord) {
            this.saveRow(this.currentCriteriaRecord);
        }
    }

    saveRow ( row ) {
        let params = {
            "ipCommToCritPk": row.ipCommToCritPk ? row.ipCommToCritPk : 0,
            "commRefNum":     this.domain.currentSelectedCommodityRecord.commRefNum,
            "operationCode":  row.operationCode,
            "critCode":       row.critCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "warehouse":      row.warehouse ? row.warehouse : null,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId,
            "isNew":          this.relationNewRecord
        };
        return this.$q((resolve, reject) => {
            this.commodityToCommonCriteriaService.saveOrUpdateIpCommToCommonCriteria(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "RELATION_EXIST") {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.critCode = "";
                    } else if (data.message == "INVALID_CRITERIA") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.critCode = "";
                    } else if (data.message == "INVALID_OPERATION") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        row.operationCode = "";
                    } else if (data.message == "WAREHOUSE_EXIST") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_WAREHOUSE;
                        row.warehouse = "";
                    } else {
                        this.warningMessage = data.message;
                    }
                    reject([]);
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    angular.element("#commodityToCommonRelWarningModal").modal("show");
                    this.loadIpCommodityCommonCriteriaList();
                } else {
                    resolve([]);
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.loadIpCommodityCommonCriteriaList();
                    getGridInstance(this.ipCommodityToCommonCriteriaGridContainer).refresh();
                    this.disableDeleteForIpCriteriaRel = false;
                }
            });
        });
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.relationNewRecord) {
                        this.deleteRow(this.currentCriteriaRecord);
                    } else {
                        this.rowCancelChanges();
                    }
                }
            });
    }

    deleteRow ( row ) {
        let params = {
            "commRefNum":    this.domain.currentSelectedCommodityRecord.commRefNum,
            "critCode":      row.critCode,
            "businessUnit":  row.businessUnit,
            "loginId":       this.userData.loginId,
            "operationCode": row.operationCode,
            "warehouse":     row.warehouse
        };
        return this.$q((resolve, reject) => {
            this.commodityToCommonCriteriaService.deleteIpCommToCommonCriteria(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#commodityToCommonRelWarningModal").modal("show");
                    reject([]);
                } else {
                    this.loadIpCommodityCommonCriteriaList();
                    resolve([]);
                }
            });
        });
    }

    openOperationFind(index) {
        $log.info("openOperationFind: ", index);
        let datagrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.screenIsViewOnly || ((this.relationDataEdited || this.relationNewRecord) && this.currentCriteriaRecord != this.gridKey)) {
            return;
        }
        let findFormParams = {};
        findFormParams.appliesTo = [ 'APPLIES_TO_IP' ];
        openOperationFindForm(this, findFormParams, false);
        angular.element('#OperationFind').modal('show');
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.gridKey.operationCode = rowData[0].operationCode;
            this.relationDataRecord = true;
            this.relationDataEdited = true;
        }
    }

    openCommonCriteriaForm ( isSingleSelection, index, critCode ) {
        let dataGrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if (this.screenIsViewOnly || ((this.relationDataEdited || this.relationNewRecord) && this.currentCriteriaRecord != this.locationGridKey)) {
            return;
        }
        if ( isSingleSelection ) {
            if (!critCode) {
                let datagrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
                this.gridKey = datagrid.getKeyByRowIndex(index);
                datagrid.selectRowsByIndexes(index);
                angular.element( '#commonCriteriaQuery' ).modal( 'show' );
                this.fromGrid = true;
                openCommonCriteriaFindForm( this, "IP", false );
            }
        } else {
            angular.element( '#commonCriteriaQuery' ).modal( 'show' );
            openCommonCriteriaFindForm( this, "IP", true );
        }
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( data ) {
            if ( this.fromGrid ) {
                this.fromGrid = false;
                let exists = false;
                for (let j = 0; j < this.ipCommodityToCommonCriteriaGridData.length; j++) {
                    if (this.ipCommodityToCommonCriteriaGridData[j].criteriaCode == data[0].critCode) {
                        if (this.ipCommodityToCommonCriteriaGridData[j] != this.currentCriteriaRecord) {
                            exists = true;
                            break;
                        }
                    }
                }
                if (exists) {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    angular.element("#commodityToCommonRelWarningModal").modal("show");
                } else {
                    this.gridKey.critCode = data[0].critCode;
                    this.gridKey.description = data[0].critDesc;
                    this.relationDataEdited = true;
                }
            } else {
                this.insertMutipleRecords( data );
            }
        }
    }

    insertMutipleRecords ( data ) {
        let params = {
            "ipCommToCritList": []
        };
        for ( var i = 0; i < data.length; i++ ) {
            let exists = false;
            for ( var j = 0; j < this.ipCommodityToCommonCriteriaGridData.length; j++ ) {
                exists = false;
                if ( this.ipCommodityToCommonCriteriaGridData[j].critCode == data[i].critCode ) {
                    exists = true;
                    break;
                }
            }
            if ( !exists ) {
                var opToCrit = {
                    "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                    "critCode":     data[i].critCode,
                    "warehouse":    data[i].warehouse,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.ipCommToCritList.push( opToCrit );
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                return;
            }
        }
        this.commodityToCommonCriteriaService.saveMultipleIpCommToCommonCriteria( params ).then( data2 =>{
            if ( data2.message ) {
                if ( data2.message == "RELATION_EXIST" ) {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                } else if ( data2.message == "INVALID_CRITERIA" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                } else if ( data2.message == "INVALID_OPERATION" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                } else {
                    this.warningMessage = data2.message;
                }
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
            } else {
                this.loadIpCommodityCommonCriteriaList();
                getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
            }
        } );
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ( this.screenIsViewOnly || ((this.relationDataEdited || this.relationNewRecord) && this.currentCriteriaRecord != this.locationGridKey)) {
            return;
        }
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData) {
            this.currentCriteriaRecord.warehouse = rowData.warehouse;
            this.relationDataEdited = true;
        }
    }
}

export default CommodityToCommonCriteriaController;
