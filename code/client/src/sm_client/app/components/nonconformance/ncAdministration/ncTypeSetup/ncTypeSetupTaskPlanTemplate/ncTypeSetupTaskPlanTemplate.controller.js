// LINT_TAG FCE8BC8C5F9B7646DD47B9981146A2A758FF2AE6E53F591B651EB486D6D000FF
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetSelectedRowsDataAll, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import * as dx from 'DevExpress/dist/js/dx.all';

class ncTypeSetupTaskPlanTemplateController extends ncTypeSetupController {
    constructor(ncTypeSetupTaskPlanTemplateService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('ncTypeSetupTaskPlanTemplate', dataService, nctypesetupdomain, ncTypeSetupTaskPlanTemplateService, $state, $stateParams, $q, $scope, $timeout, $compile);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupTaskPlanTemplateService = ncTypeSetupTaskPlanTemplateService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.taskPlanTemplateNcTypeListGridContainer = this.enums.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_CONTAINER;
        this.taskPlanTemplateNcTypeListGenericName = this.enums.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.taskPlanTemplateUpperGridContainer = this.enums.TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = this.enums.TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.taskPlanTemplateNcTypeList = [];
        this.taskPlanTemplateNcTypeListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.warningMessOkAction = () => {};

        let self = this;

        $scope.$on( 'LANGUAGE_READY', () => {
            self.vari = self.dataService.returnLanguage();
            self.taskPlanTemplateNcTypeListGridConfig = self.getTaskPlanTemplateNcTypeListGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED', ( event, arg ) => {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        $scope.$on( 'CANCEL_DATA', ( event, arg ) => {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        $scope.$on( 'SAVE_DATA', ( event, arg ) => {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        this.loadGridData(this.domain.ncType);

        this.initAttachmentBars();
    }

    loadGridData() {
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getTaskPlanTemplateNcTypeListData();
        setTimeout( () => {
            this.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.taskPlanTemplateNcTypeListGridConfig = this.getTaskPlanTemplateNcTypeListGridConfig( this );
        }
    }

    initAttachmentBars () {
        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.ncTaskTemplateCodeAttachSettings );
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.ncType.businessUnit) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    isRowSelected() {
        if (getGridInstance(this.taskPlanTemplateNcTypeListGridContainer)) {
            return getGridInstance(this.taskPlanTemplateNcTypeListGridContainer).getSelectedRowKeys().length > 0;
        } else {
            return false;
        }
    }

    getTaskPlanTemplateNcTypeListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "ncType":       this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupTaskPlanTemplateService.getTaskPlanTemplateListForNcType(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    this.taskPlanTemplateNcTypeList = data.taskPlanTemplateList ? data.taskPlanTemplateList : [];
                    this.orignalGridData = angular.copy(this.taskPlanTemplateNcTypeList);
                }
            });
        }
    }

    warningMessClickOk () {
        let warningMessOkAction = this.warningMessOkAction;
        this.warningMessOkAction = () => {};
        warningMessOkAction();
    }

    getTaskPlanTemplateNcTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.getTaskPlanTemplateNcTypeListColumn( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": self.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.taskPlanTemplateNcTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !self.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(self.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if (col.dataField === 'disposition') {
                    if (self.domain.dispositionCodeList && self.domain.dispositionCodeList.length > 0) {
                        col.lookup = {
                            "dataSource": function (options) {
                                var dataSourceConfiguration = {
                                    "store": self.domain.dispositionCodeList
                                };
                                return dataSourceConfiguration;
                            },
                            "valueExpr":   'disCode',
                            "displayExpr": 'disCode'
                        };
                    }
                } else if (col.dataField === 'templateName') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.templateName) {
                            container.append(`${options.data.templateName} `);
                        } else {
                            container.append(` `);
                        }
                        if (self.domain.ncType.businessUnit === self.userData.businessUnit && !self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openTaskPlanTemplatesGrid(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.templateName,
                                "maxLength": 30,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.isEdited = "T";
                                    self.dataChangedInGrid();
                                }
                            });
                        if (self.domain.ncType.businessUnit == self.userData.businessUnit && !self.isScreenReadOnlyGrid) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openTaskPlanTemplatesGrid(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'disposition' ) {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.maxLength = 3;
                self.columnValueChanged(e, "disposition");
            }
            // if ( e.dataField == 'templateName' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 30;
            //     self.columnValueChanged(e, "templateName");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.taskPlanTemplateNcTypeList.indexOf(e.data);
            if (index != self.selectedRelationIndex || self.domain.ncType.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("disposition", "allowEditing", false);
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("disposition", "allowEditing", true);
                e.component.columnOption("templateName", "allowEditing", true);
            }

            if (self.isGridDataModified == false) {
                self.newRecIndex = e.rowIndex;
            }
            e.component.selectRowsByIndexes(e.rowIndex);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.taskPlanTemplateNcTypeList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.taskPlanTemplateNcTypeList.length - 1;
                }
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.disposition ) {
                e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            }
            if ( e.newData.templateName ) {
                e.newData.templateName = e.newData.templateName ? e.newData.templateName.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            let defer = $.Deferred();
            self.deleteRow( e.data, defer, e);
            e.cancel = defer.promise();
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.taskPlanTemplateNcTypeListGridContainer, self.taskPlanTemplateNcTypeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.taskPlanTemplateNcTypeListGridContainer, self.taskPlanTemplateNcTypeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    openTaskPlanTemplatesGrid (rowIndex) {
        if (this.isScreenReadOnlyGrid) {
            return;
        }
        this.taskPlanTemplateLookupKey = getGridInstance(this.taskPlanTemplateNcTypeListGridContainer).getKeyByRowIndex(rowIndex);
        this.taskPlanTemplates = [];
        this.taskPlanTemplateLower = null;
        this.taskPlanTemplateUpper = null;
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "ncType":       this.domain.ncType.typeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.taskPlanTemplates = this.ncTypeSetupTaskPlanTemplateService.getTaskPlanTemplate( request )
            .then( data => {
                $log.info( 'Received: taskPlanTemplates', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            } );
        angular.element( '#taskPlanTemplateSelect' ).modal( 'show' );
    }

    getTaskPlanTemplateUpperGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTaskPlanGridTemplateUpperColumns( this.vari[0] );
        gridConfig.height = 250;
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = gridGetSelectedRowsDataAll( this.taskPlanTemplateUpperGridContainer );
                this.taskPlanTemplateUpper = rows[0].ncTaskPlanTemplateUpper;
                this.taskPlanTemplateLower = rows[0].ncTaskPlanTemplateLower;
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTaskPlanGridTemplateLowerColumns( this.vari[0] );
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.taskPlanTemplateLowerGridContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let ncTaskCodeRowData = e.component.getSelectedRowsData( 0 )[0];
                $log.info( 'onContentRead Template', ncTaskCodeRowData );
                if ( ncTaskCodeRowData ) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                lcThis.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged Template', e );
            this.loadNcTaskTemplateCodeMemoText( e );
        };

        return gridConfig;
    }

    loadNcTaskTemplateCodeMemoText ( e ) {
        var self = this;
        e.currentSelectedRowKeys.forEach( function ( rowData ) {
            let ncTaskTemplateCodeTextReqDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": self.userData.businessUnit
            };
            if ( ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0 ) {
                self.ncTypeSetupTaskPlanTemplateService.getMemoText( ncTaskTemplateCodeTextReqDto )
                    .then( data => {
                        rowData.ncTaskCodeText = data.text;
                        self.ncTaskTemplateCodeText = data.text;
                    } );
            } else {
                self.ncTaskTemplateCodeText = '';
                rowData.ncTaskCodeText = '';
            }
        } );
    }

    selectTaskPlanTemplate () {
        $log.info( 'insertTask Template' );
        angular.element( '#taskPlanTemplateSelect' ).modal( 'hide' );
        if (this.taskPlanTemplateUpper) {
            getGridInstance(this.taskPlanTemplateNcTypeListGridContainer).byKey(this.taskPlanTemplateLookupKey).then(data => {
                data.templateName = this.taskPlanTemplateUpper.templateName;
            });
        }
    }

    getTaskPlanTemplateNcTypeListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'disposition',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'templateName',
                "allowEditing": true,
                "caption":      lang.TASK_PLAN_TEMPLATE_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     "date",
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateUpperColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateName',
                "caption":   lang.TASK_PLAN_TEMPLATES_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.templateDesc',
                "caption":   lang.TASK_PLAN_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'ncTaskPlanTemplateUpper.businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getTaskPlanGridTemplateLowerColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'taskCode',
                "caption":   lang.CORRECTIVE_ACTION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'taskDesc',
                "caption":   lang.CORRECTIVE_ACTION_CODE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'taskSequence',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.TASK_SEQUENCE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            e.row.data.isEdited = "T";
            this.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    cancelChange() {
        this.taskPlanTemplateNcTypeList = angular.copy(this.orignalGridData);
        getGridInstance(this.taskPlanTemplateNcTypeListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "ncTypeTaskPlanTemplatePk": 0,
            "ncType":                   this.domain.ncType.typeCode,
            "businessUnit":             this.domain.ncType.businessUnit,
            "disposition":              "",
            "templateName":             "",
            "dateModified":             null,
            "whoModified":              this.userData.loginId,
            "isNew":                    "T",
            "isEdited":                 "F",
            "isDelete":                 "F"
        };
        this.taskPlanTemplateNcTypeList.push(row);
        this.selectedRelationIndex = this.taskPlanTemplateNcTypeList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.taskPlanTemplateNcTypeListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    getFilteredTaskPlanTemplateNcTypeList () {
        let dataGrid = getGridInstance(this.taskPlanTemplateNcTypeListGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.taskPlanTemplateNcTypeList);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    setDelayEditCell(index, dataField) {
        let ncTypeTaskPlanTemplatePk = this.taskPlanTemplateNcTypeList[index].ncTypeTaskPlanTemplatePk;
        let rows = this.getFilteredTaskPlanTemplateNcTypeList();
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].ncTypeTaskPlanTemplatePk === ncTypeTaskPlanTemplatePk) {
                this.warningMessOkAction = () => {
                    getGridInstance(this.taskPlanTemplateNcTypeListGridContainer).editCell(i, dataField);
                };
            }
        }
    }

    saveData () {
        let error = false;
        for (let i = 0;i < this.taskPlanTemplateNcTypeList.length;i++) {
            if (!this.taskPlanTemplateNcTypeList[i].disposition) {
                this.warningMessage = this.vari[0].INVALID_DISPOSITION;
                this.setDelayEditCell(i, 'disposition');
                angular.element( "#warningMess" ).modal( "show" );
                error = true;
                break;
            } else if (!this.taskPlanTemplateNcTypeList[i].templateName) {
                this.warningMessage = this.vari[0].INVALID_TASK_PLAN_TEMPLATE;
                this.setDelayEditCell(i, 'templateName');
                angular.element( "#warningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.taskPlanTemplateNcTypeList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && this.taskPlanTemplateNcTypeList[i].isEdited == "T" && !error;j++) {
                    if ( this.orignalGridData[j].disposition == this.taskPlanTemplateNcTypeList[i].disposition && this.orignalGridData[j].templateName == this.taskPlanTemplateNcTypeList[i].templateName) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD;
                        this.setDelayEditCell(i, 'disposition');
                        angular.element( "#warningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "taskPlanTemplateList": this.taskPlanTemplateNcTypeList,
                "businessUnit":         this.domain.ncType.businessUnit,
            };
            this.ncTypeSetupTaskPlanTemplateService.updateTaskPlanTemplateListForNcType( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (data.message === 'INVALID_DISPOSITION') {
                        this.setDelayEditCell(data.errorIndex, 'disposition');
                    } else if (data.message === 'INVALID_TASK_PLAN_TEMPLATE') {
                        this.setDelayEditCell(data.errorIndex, 'templateName');
                    } else if (data.message === 'DUPLICATE_RECORD') {
                        this.setDelayEditCell(data.errorIndex, 'disposition');
                    }
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    this.getTaskPlanTemplateNcTypeListData();
                    getGridInstance( this.taskPlanTemplateNcTypeListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.taskPlanTemplateNcTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.taskPlanTemplateNcTypeListGridContainer, row );
                gridDeleteRow( self.taskPlanTemplateNcTypeListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let taskPlanTemplateList = [];
            row.isDelete = "T";
            taskPlanTemplateList.push(row);
            let params = {
                "taskPlanTemplateList": taskPlanTemplateList,
                "businessUnit":         this.domain.ncType.businessUnit
            };
            this.ncTypeSetupTaskPlanTemplateService.updateTaskPlanTemplateListForNcType( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element( "#warningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.taskPlanTemplateNcTypeListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openGridDispositionCode(index) {
        let datagrid = getGridInstance(this.taskPlanTemplateNcTypeListGridContainer);
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        angular.element("#dispositionCodeQuery").modal("show");
        openDispositionCodeFindForm(this);
    }

    dispositionCodeFindFormGridClickOK(selectedRowData) {
        angular.element('#dispositionCodeQuery').modal('hide');
        if (selectedRowData && selectedRowData.disCode) {
            this.gridDataKey.disposition = selectedRowData.disCode;
            this.gridDataKey.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isGridDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'vm.ncTaskTemplateCodeText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default ncTypeSetupTaskPlanTemplateController;
