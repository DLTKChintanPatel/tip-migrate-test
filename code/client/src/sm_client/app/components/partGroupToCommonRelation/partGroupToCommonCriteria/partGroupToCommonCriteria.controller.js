// LINT_TAG 94F4A94C591C017CC5D26449CD114400807DB31A42152B4DDCB5BAEE2D387908
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../partGroupToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class PartGroupToCommonCriteriaController extends PartGroupToCommonRelationController {
    constructor ( partGroupToCommonCriteriaService, dataService, $state, partgrouptocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService ) {
        super( 'partGroupToCommonCriteria', dataService, partgrouptocommonrelationdomain, partGroupToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.partGroupToCommonCriteriaService = partGroupToCommonCriteriaService;
        this.domain = partgrouptocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.queryButton = false;
        this.partGroupToCommonCriteriaGridContainer = this.enums.PART_GROUP_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.partGroupToCommonCriteriaGenericName = this.enums.PART_GROUP_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.partGroupToCommonCriteriaGridCanEdit = false;
        this.partGroupToCommonCriteriaGridData = [];
        this.originalPartGroupToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.currentCriteriaRecord = {};
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.loadData();
        this.gridClean = true;
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PART_GROUP_RECORD_CHANGED', function ( event, arg ) {
            self1.partGroupToCommonCriteriaGridData = [];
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

        $scope.$on( 'tip:logout', () => {
            $log.info( "pgrpToCommonCriteria tip:logout" );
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
    }

    isSaveBtnEnable() {
        return this.relationDataEdited || this.relationNewRecord;
    }

    loadData () {
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedPartGroupRecord) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.currentCriteriaRecord = {};
        this.gridClean = true;
        this.loadPartGroupCommonCriteriaList();
        this.partGroupToCommonCriteriaGridConfig = this.partGroupToCommonCriteriaSetGridConfig( this );
    }

    loadPartGroupCommonCriteriaList () {
        this.currentCriteriaRecord = {};
        if ( this.domain.currentSelectedPartGroupRecord ) {
            let params = {
                "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedPartGroupRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "warningModal" ).modal( "show" );
                } else {
                    if ( data.criteriaList ) {
                        this.partGroupToCommonCriteriaGridData = data.criteriaList;
                        this.originalPartGroupToCommonCriteriaGridData = angular.copy( this.partGroupToCommonCriteriaGridData );
                    } else {
                        this.originalPartGroupToCommonCriteriaGridData = angular.copy( this.partGroupToCommonCriteriaGridData );
                    }
                    getGridInstance(this.partGroupToCommonCriteriaGridContainer).refresh();
                    if (this.partGroupToCommonCriteriaGridData && this.partGroupToCommonCriteriaGridData.length > 0) {
                        this.currentCriteriaRecord = this.partGroupToCommonCriteriaGridData[0];
                        this.changeSelectedRow();
                    }
                }
            } );
        }
    }

    partGroupToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.partGroupToCommonCriteriaService.getCriteriaGridColumns( this.vari[0] );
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
            "mode": 'cell',
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if (this.partGroupToCommonCriteriaGridData && this.partGroupToCommonCriteriaGridData.length > 0) {
                let selectedRowKeys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.currentCriteriaRecord;
                if (selectedRowKeys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    this.currentCriteriaRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.currentCriteriaRecord, false);
                }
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
                        if (!self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaForm(true, ${options.rowIndex})"></i>`)(self.$scope));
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
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.component.getKeyByRowIndex(options.rowIndex) == self.currentCriteriaRecord && !self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCriteriaForm(${options.rowIndex})">`;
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
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(self.$scope));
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
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value').toUpperCase();
                                    if (options.data.operationCode != value && (options.data.operationCode != null && value != "")) {
                                        options.data.operationCode = value;
                                        self.relationDataEdited = true;
                                    }
                                }
                            });
                        if (!self.screenIsViewOnly && options.data.businessUnit == self.userData.businessUnit) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openOperationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                } else if (col.dataField === 'warehouse') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.warehouse) {
                            container.append(`${options.data.warehouse}`);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly && !self.screenIsViewOnly) {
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

            // if ( e.dataField == "criteriaCode" ) {
            //     e.editorElement.addClass('uppercase');
            //     e.editorOptions.maxLength = 20;
            //     e.editorOptions.onValueChanged = function ( args ) {
            //         $log.info( 'onValueChanged', args );
            //         e.row.data.criteriaCode = args.value.toUpperCase();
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
            // }
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        gridConfig.onEditingStart = (e) => {
            if (!this.relationDataEdited || this.currentCriteriaRecord == e.key) {
                this.currentCriteriaRecord = e.key;
                this.changeSelectedRow();
            } else if (!this.relationNewRecord && e.column.dataField == 'criteriaCode') {
                e.cancel = true;
            } else {
                e.cancel = true;
            }
            if (this.currentCriteriaRecord.businessUnit != this.userData.businessUnit) {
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

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (!this.isSaveBtnEnable() && e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentCriteriaRecord = e.data;
                this.changeSelectedRow();
            }
        };
        return gridConfig;
    }

    addPartGroupCommonCrit() {
        const newPartGroupToCommonCrit = {
            "criteriaCode":     '',
            "description":      '',
            "operationCode":    '',
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit,
        };
        this.partGroupToCommonCriteriaGridData.push(newPartGroupToCommonCrit);
        this.currentCriteriaRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.timeout(() => {
            getGridInstance(this.partGroupToCommonCriteriaGridContainer).selectRows([ newPartGroupToCommonCrit ], false);
        }, 0);
        getGridInstance(this.partGroupToCommonCriteriaGridContainer).refresh();
    }

    rowCancelChanges() {
        this.partGroupToCommonCriteriaGridData = angular.copy(this.originalPartGroupToCommonCriteriaGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        if (this.partGroupToCommonCriteriaGridData.length) {
            this.currentCriteriaRecord = this.partGroupToCommonCriteriaGridData[0];
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.partGroupToCommonCriteriaGridContainer);
        dataGrid.selectRows(this.currentCriteriaRecord, false);
    }

    savePartGroupToCommonCritData () {
        if (this.relationDataEdited && this.currentCriteriaRecord) {
            this.saveRow(this.currentCriteriaRecord);
        }
    }

    saveRow ( row ) {
        let params = {
            "partGroup":      this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode":   row.criteriaCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":   this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedPartGroupRecord.businessUnit : this.userData.businessUnit,
            "operationCode":  row.operationCode ? row.operationCode.toUpperCase() : null,
            "warehouse":      row.warehouse ? row.warehouse : null,
            "loginId":        this.userData.loginId,
            "isNew":          this.relationNewRecord,
            "ipPgrpToCritPk": row.ipPgrpToCritPk
        };
        return this.$q((resolve, reject) => {
            this.partGroupToCommonCriteriaService.saveOrUpdatePartGroupToCommonCriteria( params ).then( data =>{
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message == "No Operation Exists") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        //this.warningMessage = data.message; //update for vari[0] message;
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                    }
                    // row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                    // row.operationCode = this.currentCriteriaRecord.operationCode;
                    // this.relationDataEdited = false;
                    // this.relationNewRecord = false;
                    // reject([]);
                    angular.element("#pgrpToCommonRelWarningModal").modal("show");
                } else {
                    // let params2 = {
                    //     "partGroup": this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                    //     "criteriaCode": row.criteriaCode.toUpperCase(),
                    //     "businessUnit": this.userData.businessUnit
                    // };
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    resolve([]);
                    this.loadPartGroupCommonCriteriaList();
                    // this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteria(params2).then(data2 => {
                    //     $log.info('getting full row data:', data2);
                    //     let element = this.partGroupToCommonCriteriaGridData.find(function (item) {
                    //         return item.criteriaCode == data2.criteriaCode;
                    //     });

                    //     element.criteriaCode = data2.criteriaCode;
                    //     element.description = data2.description;
                    //     element.critCodeOrder = data2.critCodeOrder;
                    //     element.revisedBy = data2.revisedBy;
                    //     element.dateRevised = data2.dateRevised;
                    //     element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    //     element.businessUnit = data2.businessUnit;

                    //     getGridInstance(this.partGroupToCommonCriteriaGridContainer).refresh();
                    // });
                }
            });
        } );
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
            "partGroup":      this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode":   row.criteriaCode,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId,
            "ipPgrpToCritPk": row.ipPgrpToCritPk
        };
        return this.$q((resolve, reject) => {
            this.partGroupToCommonCriteriaService.deletePartGroupToCommonCriteria(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    reject([]);
                    angular.element("#pgrpToCommonRelWarningModal").modal("show");
                } else {
                    this.loadPartGroupCommonCriteriaList();
                    resolve([]);
                }
            });
        });
    }

    openCommonCriteriaForm(isNew, rowIndex) {
        this.rowIndex = rowIndex;
        let criteriaFindFormRow = getGridInstance(this.partGroupToCommonCriteriaGridContainer).getKeyByRowIndex(rowIndex);
        if (this.isSaveBtnEnable() && this.currentCriteriaRecord != criteriaFindFormRow) {
            return;
        }
        getGridInstance(this.partGroupToCommonCriteriaGridContainer).editRow(rowIndex);
        this.isNewRow = isNew;
        angular.element('#commonCriteriaQuery').modal('show');
        if (isNew) {
            openCommonCriteriaFindForm(this, "IP", false);
        } else {
            openCommonCriteriaFindForm(this, "IP", true);
        }
    }

    commonCriteriaFindFormGridClickOK(data) {
        angular.element('#commonCriteriaQuery').modal('hide');
        let params = {
            "pgToCritList": []
        };
        if (this.isNewRow) {
            this.currentCriteriaRecord.criteriaCode = data[0].critCode;
            this.currentCriteriaRecord.description = data[0].critDesc;
            this.relationDataEdited = true;
        } else {
            if (!this.isValidForMultipleInsert(data)) {
                return;
            }

            for (let i = 0; i < data.length; i++) {
                var opToCrit = {
                    "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                    "criteriaCode": data[i].critCode,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.pgToCritList.push(opToCrit);
            }
            this.partGroupToCommonCriteriaService.saveMultiplePartGroupToCommonCriteria(params).then(data2 => {
                if (data2.message) {
                    if (data2.messageType == "WARNING") {
                        this.loadPartGroupCommonCriteriaList();
                    }
                    this.warningMessage = this.getVariMessage(data2.message);
                    angular.element("#pgrpToCommonRelWarningModal").modal("show");
                } else {
                    this.loadPartGroupCommonCriteriaList();
                }
            });
        }
    }

    openOperationFindForm (rowIndex) {
        this.rowIndex = rowIndex;
        this.operationFindFormRow = getGridInstance(this.partGroupToCommonCriteriaGridContainer).getKeyByRowIndex(rowIndex);
        if (this.isSaveBtnEnable() && this.currentCriteriaRecord != this.operationFindFormRow) {
            return;
        }
        getGridInstance(this.partGroupToCommonCriteriaGridContainer).editRow(rowIndex);
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element('#OperationFind').modal('hide');
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
            this.operationFindFormRow.operationCode = rowData[0].operationCode;
            this.relationDataRecord = true;
            this.relationDataEdited = true;
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = getGridInstance(this.partGroupToCommonCriteriaGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentCriteriaRecord != this.locationGridKey) {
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

    disableComCritRelDelete() {
        return (!this.domain.currentSelectedPartGroupRecord || this.relationDataEdited  || this.isScreenReadOnly || this.screenIsViewOnly || this.objectIsEmpty(this.currentCriteriaRecord) || this.currentCriteriaRecord.businessUnit != this.userData.businessUnit);
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        let exist = relationList.some(item => this.partGroupToCommonCriteriaGridData.some(item2 => item2.criteriaCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }
}

export default PartGroupToCommonCriteriaController;
