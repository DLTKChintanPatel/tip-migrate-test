// LINT_TAG AE7381B36EE36EB0EF7AC67C5BA6CD83A968CB8254A500DF5B0BFE99A01956FA
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
import { openRiMaintenanceSerialNumberModal } from '../riMaintenanceSerialNumber/riMaintenanceSerialNumber.controller';

class ReceivingInspectionTraceableCodesController extends RiMaintenanceController {
    constructor(riMaintenanceTraceableCodesService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService, riParametersDomain, $compile) {
        super("riMaintenanceTraceableCodes", riMaintenanceTraceableCodesService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceTraceableCodesService = riMaintenanceTraceableCodesService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintenanceService = riMaintenanceService;
        this.firstLoad = false;
        this.qyeryButton = false;
        this.riMaintenanceTraceableCodesListGridContainer = this.enums.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GRID_CONTAINER;
        this.riMaintenanceTraceableCodesListGenericName = this.enums.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GENERIC_NAME;
        this.currentSelectedTraceableCode = null;
        this.currentTraceableCodesIndex = 0;
        this.editedTraceableCode = null;
        this.domain.subrecordIsEdited = false;
        this.commentsSaved = false;
        this.origTraceableCode = null;
        this.riMaintenanceTraceableCodesListData = [];
        this.riMaintenanceTraceableCodesListGridConfig = {};
        //this.gridConfig = this.getGridConfig();
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        let self = this;

        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', (event, arg) => {
            this.initializeRiTraceableCodesFields();
        });
        $scope.$on('RI_MAINTENANCE_INITIALIZE_LAYOUT', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_MAINTENANCE_CHANGES', (event, arg) => {
            this.initializeUILayout();
            this.loadRiComment();
        });
        $scope.$on('RI_SETUP_LOADED', () => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.initializeUILayout();
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        });
        $scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.initializeUILayout();
        });
        $scope.$on('SAVE_RI_MAINTENANCE_CHANGES', () => {
            this.initializeUILayout();
            this.updateTraceFromHost();
        });
        this.createMapSource();
        if (this.vari) {
            this.activate(this);
        } else {
            $scope.$on('LANGUAGE_READY', (event, arg) => {
                this.vari = this.dataService.returnLanguage();
                this.activate(this);
            });
        }

        if ($stateParams.focusId) {
            setTimeout(() => {
                $(`#${$stateParams.focusId}`).focus();
            }, 500);
        }
    }

    createMapSource () {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riMaintenanceTraceableCodesListData,
            "paginate": false
        });
    }

    activate() {
        this.initializeUILayout();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.initializeRiTraceableCodesFields();
        }
    }

    initializeRiTraceableCodesFields() {
        this.domain.isFieldsReadOnly = this.domain.isScreenReadOnly || this.domain.isRecordInactive();
        this.riMaintenanceTraceableCodesListData = this.domain.modifiedRiIdentRec.transactList;
        this.createMapSource();
        this.initializeUILayout();
        this.updateTraceFromHost();
    }

    initializeUILayout() {
        this.riMaintenanceTraceableCodesListGridConfig = this.riMaintenanceTraceableCodesSetGridConfig(this);
        if (getGridInstance(this.riMaintenanceTraceableCodesListGridContainer)) {
            getGridInstance(this.riMaintenanceTraceableCodesListGridContainer).refresh();
        }
    }

    riMaintenanceTraceableCodesSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riMaintenanceTraceableCodesListGridContainer);

            if (this.riMaintenanceTraceableCodesListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.currentSelectedTraceableCode;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    this.riMaintenanceTraceableCodesListEntry = e.component.getSelectedRowsData(0)[0];
                    if (this.riMaintenanceTraceableCodesListEntry) {
                        this.currentSelectedTraceableCode = this.riMaintenanceTraceableCodesListEntry;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentTraceableCodesGridResults = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentTraceableCodesGridResults = items;
                            if (!this.firstLoad) {
                                this.setTraceableCode(this.currentTraceableCodesGridResults[0]);
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, (index, col) => {
                if (col.dataField === 'manufacturer') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.manufacturer) {
                            container.append(`${options.data.manufacturer} `);
                        }
                        if ((!this.editedTraceableCode || options.data == this.editedTraceableCode) && !this.domain.isScreenReadOnly && options.data.businessUnit == this.userData.businessUnit && !this.domain.isRecordInactive()) {
                            container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openManufacturerFindForm(${options.rowIndex})"></i>`)(this.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.manufacturer,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        if ((!this.editedTraceableCode || options.data == this.editedTraceableCode) && !this.domain.isScreenReadOnly && options.data.businessUnit == this.userData.businessUnit && !this.domain.isRecordInactive()) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openManufacturerFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if ((this.editedTraceableCode && e.key != this.editedTraceableCode) || e.key.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else if (!this.editedTraceableCode) {
                this.editedTraceableCode = e.key;
                this.domain.subrecordIsEdited = true;
                this.origTraceableCode = angular.copy(e.key);
                this.setTraceableCode(this.editedTraceableCode);
                this.currentTraceableCodesIndex = e.component.getRowIndexByKey(e.key);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.editedTraceableCode) {
                this.setTraceableCode(e.data);
                this.currentTraceableCodesIndex = e.rowIndex;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.riMaintenanceTraceableCodesListGridContainer, self.riMaintenanceTraceableCodesListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riMaintenanceTraceableCodesListGridContainer, self.riMaintenanceTraceableCodesListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'beginningSn',
                "caption":      lang.SERIAL_NUMBER
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "caption":      lang.INVENTORY_ITEM_NUMBER
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang.DATE_CODE
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang.LOT_CODE
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang.HEAT_CODE
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataType":     'date',
                "dataField":    'shelfLifeExpire',
                "caption":      lang.SHELF_LIFE_EXPIRATION
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'manufacturer',
                "caption":      lang.MANUFACTURER
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'manufacturerDesc',
                "caption":      lang.MANUFACTURER_DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'systemLot',
                "caption":      lang.SYSTEM_LOT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'traceCode',
                "caption":      lang.TRACE_CODE
            },
            {
                "allowEditing": this.domain.riPwAdmin ? (this.domain.riPwAdmin.editQtysOnMaint != 'T' ? false : true) : false,
                "alignment":    'center',
                "dataField":    'qtySn',
                "caption":      lang.QUANTITY
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supplierSn',
                "caption":      lang.SUPPLIER_SERIAL_NUMBER
            },
            // {
            //     alignment: 'center',
            //     dataField: 'revisedBy',
            //     caption: lang.REVISED_BY
            // },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'riNcsn',
                "caption":      lang.NC_NUMBER
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'action',
                "caption":      lang.STATUS
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateTransact',
                "dataType":     'date',
                "caption":      lang.DATE_TRANSACTED
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'rawUid',
                "caption":      lang.STORED_UID
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "caption":      lang.CONCATENATED_UID
            },
        ];
        return columns;
    }

    updateTraceFromHost() {
        let datagrid = getGridInstance(this.riMaintenanceTraceableCodesListGridContainer);
        if (datagrid) {
            datagrid.columnOption('dateCode', 'allowEditing', !this.domain.riIdentRec.trace.dateFromHost);
            datagrid.columnOption('lotCode', 'allowEditing', !this.domain.riIdentRec.trace.lotFromHost);
            datagrid.columnOption('heatCode', 'allowEditing', !this.domain.riIdentRec.trace.heatFromHost);
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintenanceTraceableCodesListGridContainer);
        dataGrid.selectRows(this.currentSelectedTraceableCode, false);
    }

    allowFirstTraceableCode() {
        return this.currentTraceableCodesIndex != 0 && this.riMaintenanceTraceableCodesListData.length;
    }

    allowPrevTraceableCode() {
        return this.currentTraceableCodesIndex != 0 && this.riMaintenanceTraceableCodesListData.length;
    }

    allowNextTraceableCode() {
        return this.currentTraceableCodesIndex != this.riMaintenanceTraceableCodesListData.length - 1 && this.riMaintenanceTraceableCodesListData.length;
    }

    allowLastTraceableCode() {
        return this.currentTraceableCodesIndex != this.riMaintenanceTraceableCodesListData.length - 1 && this.riMaintenanceTraceableCodesListData.length;
    }

    prevTraceableCode() {
        if (this.currentTraceableCodesGridResults && this.currentTraceableCodesGridResults.length > 1 && this.currentTraceableCodesIndex > 0) {
            this.currentTraceableCodesIndex--;
            this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
        }
    }

    nextTraceableCode() {
        if (this.currentTraceableCodesGridResults && this.currentTraceableCodesGridResults.length > 1 && this.currentTraceableCodesIndex < this.currentTraceableCodesGridResults.length - 1) {
            this.currentTraceableCodesIndex++;
            this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
        }
    }

    firstTraceableCode() {
        if (this.currentTraceableCodesGridResults && this.currentTraceableCodesGridResults.length > 1) {
            this.currentTraceableCodesIndex = 0;
            this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
        }
    }

    lastTraceableCode() {
        if (this.currentTraceableCodesGridResults && this.currentTraceableCodesGridResults.length > 1) {
            this.currentTraceableCodesIndex = this.currentTraceableCodesGridResults.length - 1;
            this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
        }
    }

    setTraceableCode(record) {
        this.currentSelectedTraceableCode = record;
        if (record) {
            this.changeSelectedRow();
        }
    }

    canDeleteTraceableCode() {
        return this.currentSelectedTraceableCode && !this.editedTraceableCode;
    }

    deleteTraceableCode() {
        if (this.canDeleteTraceableCode()) {
            if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment)) {
                angular.element('#deleteCommentsModel').modal('show');
                return;
            }
            this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "riTransactRecord": this.currentSelectedTraceableCode,
                        "isNew":            false,
                        "businessUnit":     this.userData.businessUnit
                    };
                    delete params.riTransactRecord.manufacturerDesc;
                    params.riTransactRecord.rstatus = 'I';
                    this.riMaintenanceTraceableCodesService.updateSaveRiTransact(params).then(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            for (let i = 0; i < this.riMaintenanceTraceableCodesListData.length; i++) {
                                if (this.riMaintenanceTraceableCodesListData[i].riTransactSn == this.currentSelectedTraceableCode.riTransactSn) {
                                    this.riMaintenanceTraceableCodesListData.splice(i, 1);
                                }
                            }
                            setTimeout(() => {
                                if (this.currentTraceableCodesIndex > 0) {
                                    this.currentTraceableCodesIndex--;
                                }
                                this.commentsSaved = false;
                                this.createMapSource();
                                if (this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]) {
                                    this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
                                } else {
                                    this.currentSelectedTraceableCode = null;
                                }
                            }, 0);
                        }
                    });
                }
            });
        }
    }

    canSaveTraceableCode() {
        return this.editedTraceableCode;
    }

    convertDatesForServer(traceableCode) {
        let newTraceableCode = angular.copy(traceableCode);
        if (traceableCode.dateTransact) {
            newTraceableCode.dateTransact = this.dateToFrmtDateDetailed(traceableCode.dateTransact);
        }
        if (traceableCode.shelfLifeExpire) {
            newTraceableCode.shelfLifeExpire = this.dateToFrmtDateDetailed(traceableCode.shelfLifeExpire);
        }
        return newTraceableCode;
    }

    saveTraceableCodeChanges() {
        if (this.canSaveTraceableCode()) {
            let dataGrid = getGridInstance(this.riMaintenanceTraceableCodesListGridContainer);
            dataGrid.saveEditData().then(() => {
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment)) {
                    angular.element('#saveCommentsModel').modal('show');
                    return;
                }
                let params = {
                    "riTransactRecord": this.convertDatesForServer(this.editedTraceableCode),
                    "isNew":            false,
                    "businessUnit":     this.userData.businessUnit
                };
                delete params.riTransactRecord.manufacturerDesc;
                this.riMaintenanceTraceableCodesService.updateSaveRiTransact(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        for (let i = 0; i < this.riMaintenanceTraceableCodesListData.length; i++) {
                            if (this.riMaintenanceTraceableCodesListData[i].riTransactSn == data.riTransactRecord.riTransactSn) {
                                this.riMaintenanceTraceableCodesListData.splice(i, 1, data.riTransactRecord);
                            }
                        }
                        setTimeout(() => {
                            this.createMapSource();
                            this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
                            this.editedTraceableCode = null;
                            this.domain.subrecordIsEdited = false;
                            this.commentsSaved = false;
                            this.origTraceableCode = null;
                        }, 0);
                    }
                });
            });
        }
    }

    saveComments(eventName) {
        if (this.domain.modifiedRiIdentRec != null && this.domain.modifiedRiIdentRec.riRecord != null) {
            let params = {
                "risn":              this.domain.modifiedRiIdentRec.riRecord.risn,
                "auditCommentsText": this.domain.modifiedRiIdentRec.riRecord.riComment,
                "auditCommentsMtsn": this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn,
                "businessUnit":      this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            };
            this.riMaintenanceTraceableCodesService.saveRiComment(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riCommentOld = this.domain.modifiedRiIdentRec.riRecord.riComment;
                    this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn = data.auditCommentsMtsn;
                    this.domain.riIdentRec.riRecord.auditCommentsMtsn =  data.auditCommentsMtsn;
                    this.commentsSaved = true;
                    if (eventName == 'save') {
                        angular.element('#saveCommentsModel').modal('hide');
                        this.saveTraceableCodeChanges();
                    } else if (eventName == 'delete') {
                        angular.element('#deleteCommentsModel').modal('hide');
                        this.deleteTraceableCode();
                    }
                }
            });
        }
    }

    canCancelTraceableCode() {
        return this.editedTraceableCode;
    }

    cancelTraceableCodeChanges() {
        if (this.canCancelTraceableCode()) {
            if (this.origTraceableCode) {
                for (let i = 0; i < this.riMaintenanceTraceableCodesListData.length; i++) {
                    if (this.riMaintenanceTraceableCodesListData[i].riTransactSn == this.origTraceableCode.riTransactSn) {
                        this.riMaintenanceTraceableCodesListData.splice(i, 1, this.origTraceableCode);
                    }
                }
            } else {
                for (let i = 0; i < this.riMaintenanceTraceableCodesListData.length; i++) {
                    if (!this.riMaintenanceTraceableCodesListData[i].riTransactSn) {
                        this.riMaintenanceTraceableCodesListData.splice(i, 1);
                    }
                }
            }
            setTimeout(() => {
                this.createMapSource();
                this.setTraceableCode(this.currentTraceableCodesGridResults[this.currentTraceableCodesIndex]);
                this.editedTraceableCode = null;
                this.domain.subrecordIsEdited = false;
                this.origTraceableCode = null;
            }, 0);
        }
    }

    openManufacturerFindForm(rowIndex) {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.editableTraceableCode) {
                this.editableTraceableCode = this.currentTraceableCodesGridResults[rowIndex];
                this.origTraceableCode = angular.copy(this.editableTraceableCode);
            } else if (this.editableTraceableCode != this.currentTraceableCodesGridResults[rowIndex]) {
                return;
            }
            this.handleQuery('manufacturerQuery');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(rows) {
        this.editableTraceableCode.manufacturer = this.singleValueFromArray(rows, 'manufacturer');
        this.editableTraceableCode.manufacturerDesc = this.singleValueFromArray(rows, 'manufacturerDesc');
        this.handleOK('manufacturerQuery');
    }

    manufacturerFindFormClickCancel() {
        this.handleCancel('manufacturerQuery');
    }

    handleQuery(id) {
        angular.element(`#${id}`).modal('show');
    }

    handleOK(id) {
        angular.element(`#${id}`).modal('hide');
    }

    handleCancel(id) {
        angular.element(`#${id}`).modal('hide');
    }

    singleValueFromArray(array, field) {
        return array && array.length > 0 && array[0][field] != undefined && array[0][field] != null ? array[0][field] : "";
    }

    defaultAll() {
        if (!this.editedTraceableCode) {
            this.transactList = angular.copy(this.riMaintenanceTraceableCodesListData);
            for (let row of this.transactList) {
                if (!this.domain.modifiedRiIdentRec.trace.dateFromHost) {
                    row.dateCode = this.domain.modifiedRiIdentRec.trace.defaultDateCode;
                }
                if (!this.domain.modifiedRiIdentRec.trace.lotFromHost) {
                    row.lotCode = this.domain.modifiedRiIdentRec.trace.defaultLotCode;
                }
                if (!this.domain.modifiedRiIdentRec.trace.heatFromHost) {
                    row.heatCode = this.domain.modifiedRiIdentRec.trace.defaultHeatCode;
                }
            }
            this.saveRITransactList(true, false).then(res => {
                if (res.yes) {
                    this.reinspectRecord();
                }
                this.fillArray(res.transactList, this.domain.modifiedRiIdentRec.transactList);
                this.createMapSource();
            });
        }
    }

    openRiMaintenanceSerialNumberModal() {
       // openRiMaintenanceSerialNumberModal();
    }

    valueChanged() {
        this.domain.isTraceableCodesTabEdited = true;
        super.valueChanged();
    }

    updateSerialList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(true, true).then(res => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.fillArray(res.transactList, this.domain.modifiedRiIdentRec.transactList);
            this.createMapSource();
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (res.transactList.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (res.transactList.length) ? 'T' : 'F';
            this.valueChanged();
            angular.element('#rimaintenanceserialnumber').modal('hide');
        }).catch(err => {
            this.messageDialogBoxService.show('Error saving serial numbers!', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                angular.element('#rimaintenanceserialnumber').modal('hide');
            });
            // if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
            //     angular.element('#rimaintenanceserialnumber').modal('hide');
            // } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
            //     this.reinspectRecord();
            // }
        });
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        // this.criticalView.forEach(obj => {
        //     if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        // });
        this.valueChanged();
        // this.assignUILayoutDataSources(this.criticalView);
    }

    // cleanup(eventType, event) {
    //     $log.info("cleanup eventType =" + eventType);
    //     var doLogout = true;
    //     switch (eventType) {
    //         case "stateChange":
    //             $log.info("goingtostate=", super.getGoingToState());
    //             if (this.editedTraceableCode) {
    //                 this.removeOrAddListeners(false);
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.openSaveCancelWarningModal();
    //             } else {
    //                 super.cleanup(eventType, event);
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             super.cleanup(eventType, event);
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup(eventType, event);
    //         case "tip:logout":
    //             super.cleanup(eventType, event);
    //             $log.info("unloadHandler");
    //             doLogout = false;
    //             break;
    //     }
    // }
}

export default ReceivingInspectionTraceableCodesController;
