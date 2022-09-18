// LINT_TAG 4C13ABCDC1C51D8DC5431DF11CBC0AA5DB5E5CA91FFBA7605E7AF86295B4B0F0
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import { openDMCategoryFindForm } from '../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetSelectedRowsDataAll, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import * as dx from 'DevExpress/dist/js/dx.all';

class dmCategoryController extends dmTypeController {
    constructor(ncTypeSetupTaskPlanTemplateService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('dmCategoryController', dataService, dmtypedomain, ncTypeSetupTaskPlanTemplateService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = dmtypedomain;
        this.ncTypeSetupTaskPlanTemplateService = ncTypeSetupTaskPlanTemplateService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.dmcategoryTypeListGridContainer = this.enums.CATEGORY_DM_TYPE_LIST_GRID_CONTAINER;
        this.dmcategoryTypeListGridGenericName = this.enums.CATEGORY_DM_TYPE_TYPE_LIST_GRID_GENERIC_NAME;
        // this.taskPlanTemplateUpperGridContainer = this.enums.TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        // this.taskPlanTemplateLowerGridContainer = this.enums.TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.categoryDmTypeList = [];
        this.dmcategoryTypeListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.warningMessOkAction = () => {};
        this.isCreatingNewRelation = false;
        let self = this;

        $scope.$on( 'LANGUAGE_READY', () => {
            self.vari = self.dataService.returnLanguage();
            self.dmcategoryTypeListGridConfig = self.getdmcategoryTypeListGridConfig( self );
        });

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
        this.getDmTypeCategoryListData();
        setTimeout( () => {
            this.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.dmcategoryTypeListGridConfig = this.getdmcategoryTypeListGridConfig( this );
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
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    isRowSelected() {
        if (getGridInstance(this.dmcategoryTypeListGridContainer)) {
            return getGridInstance(this.dmcategoryTypeListGridContainer).getSelectedRowKeys().length > 0;
        } else {
            return false;
        }
    }

    getDmTypeCategoryListData() {
        if (this.domain.dmType && this.domain.dmType.dmTypeCode) {
            let params = {
                "dmType":       this.domain.dmType.dmTypeCode,
                "businessUnit": this.domain.dmType.businessUnit,
            };
            this.dataService.getDmTypeToCatRelList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    this.categoryDmTypeList = data.data ? data.data : [];
                    this.orignalGridData = angular.copy(this.categoryDmTypeList);
                }
            });
        }
    }

    warningMessClickOk () {
        let warningMessOkAction = this.warningMessOkAction;
        this.warningMessOkAction = () => {};
        warningMessOkAction();
    }

    getdmcategoryTypeListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTaskPlanTemplateNcTypeListColumn( this.vari[0] );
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
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.dmcategoryTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else if (this.newRecIndex) {
                e.component.selectRowsByIndexes(this.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if (col.dataField === 'dmCategory') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.dmCategory) {
                            container.append(`${options.data.dmCategory} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.dmType.businessUnit == self.userData.businessUnit && !self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openDmCategoryFormView(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.dmCategory,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    let value = e.value ? e.value.toUpperCase() : '';
                                    options.setValue(value);
                                    options.data.isEdited = "T";
                                    self.dataChangedInGrid();
                                    if (!self.isNullOrEmpty(value)) {
                                        self.findCategoryDescription(value);
                                    }
                                }
                            });
                        if (self.domain.dmType.businessUnit == self.userData.businessUnit && !self.isScreenReadOnlyGrid) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openDmCategoryFormView(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                // if ( e.dataField == 'dmCategory' ) {
                //     e.editorElement.addClass( "uppercase" );
                //     // e.editorOptions.maxLength = 3;
                //     self.columnValueChanged(e, "dmCategory");
                // }
                // if ( e.dataField == 'templateName' ) {
                //     e.editorElement.addClass( "uppercase" );
                //     e.editorOptions.maxLength = 30;
                //     self.columnValueChanged(e, "templateName");
                // }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.categoryDmTypeList.indexOf(e.data);
            if ((self.isGridDataModified && index != self.selectedRelationIndex) || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            // $log.info('onCellClick', e);
            // if (e.data && (e.data.businessUnit != this.userData.businessUnit ) ) {
            //     this.disableDeleteButton = true;
            //     e.component.columnOption("disposition", "allowEditing", false);
            //     e.component.columnOption("templateName", "allowEditing", false);
            // } else {
            //     this.disableDeleteButton = false;
            //     e.component.columnOption("disposition", "allowEditing", true);
            //     e.component.columnOption("templateName", "allowEditing", true);
            // }
            if (e.data) {
                let index = self.categoryDmTypeList.indexOf(e.data);
                if (self.isGridDataModified == false) {
                    e.component.selectRowsByIndexes(e.rowIndex);
                    self.selectedRelationIndex = self.categoryDmTypeList.indexOf(e.data);
                } else if (index != self.selectedRelationIndex) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.categoryDmTypeList.indexOf(data);
                } else {
                    if (self.selectedRelationIndex >= 0) {
                        e.component.selectRowsByIndexes(self.selectedRelationIndex);
                    } else {
                        self.selectedRelationIndex = self.categoryDmTypeList.length - 1;
                        e.component.selectRowsByIndexes(self.selectedRelationIndex);
                    }
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            // if ( e.newData.disposition ) {
            //     e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            // }
            // if ( e.newData.templateName ) {
            //     e.newData.templateName = e.newData.templateName ? e.newData.templateName.toUpperCase() : null;
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            let defer = $.Deferred();
            this.deleteRow( e.data, defer, e);
            e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.dmcategoryTypeListGridContainer, self.dmcategoryTypeListGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.dmcategoryTypeListGridContainer, self.dmcategoryTypeListGridGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    openTaskPlanTemplatesGrid (rowIndex) {
        if (this.isScreenReadOnlyGrid) {
            return;
        }
        this.taskPlanTemplateLookupKey = getGridInstance(this.dmcategoryTypeListGridContainer).getKeyByRowIndex(rowIndex);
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

    selectTaskPlanTemplate () {
        $log.info( 'insertTask Template' );
        angular.element( '#taskPlanTemplateSelect' ).modal( 'hide' );
        if (this.taskPlanTemplateUpper) {
            getGridInstance(this.dmcategoryTypeListGridContainer).byKey(this.taskPlanTemplateLookupKey).then(data => {
                data.templateName = this.taskPlanTemplateUpper.templateName;
            });
        }
    }

    getTaskPlanTemplateNcTypeListColumn(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'dmCategory',
                "allowEditing": true,
                "caption":      lang.DM_CATEGORY_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'categoryDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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
        this.categoryDmTypeList = angular.copy(this.orignalGridData);
        let dataGrid = getGridInstance( this.dmcategoryTypeListGridContainer );
        if (this.isCreatingNewRelation) {
            this.selectedRelationIndex = 0;
        }
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.isGridDataModified = false;
        this.newRecIndex = 0;
        this.isCreatingNewRelation = false;
        this.invalidDMCategoryCode = false;
    }

    addRow() {
        let row = {
            "dmTypeToCatRelPk": 0,
            "dmTypeCode":       this.domain.dmType.dmTypeCode,
            "businessUnit":     this.domain.dmType.businessUnit,
            "dmCategory":       "",
        };
        this.categoryDmTypeList.push(row);
        this.selectedRelationIndex = this.categoryDmTypeList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.dmcategoryTypeListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.isCreatingNewRelation = true;
        this.dataChangedInGrid();
    }

    getFilteredTaskPlanTemplateNcTypeList () {
        let dataGrid = getGridInstance(this.dmcategoryTypeListGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.categoryDmTypeList);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    setDelayEditCell(index, dataField) {
        let ncTypeTaskPlanTemplatePk = this.categoryDmTypeList[index].ncTypeTaskPlanTemplatePk;
        let rows = this.getFilteredTaskPlanTemplateNcTypeList();
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].ncTypeTaskPlanTemplatePk === ncTypeTaskPlanTemplatePk) {
                this.warningMessOkAction = () => {
                    getGridInstance(this.dmcategoryTypeListGridContainer).editCell(i, dataField);
                };
            }
        }
    }

    saveDataToDb() {
        let dataGrid = getGridInstance( this.dmcategoryTypeListGridContainer );
        dataGrid.saveEditData().then(() => {
            this.saveData();
        });
    }

    saveData () {
        // let error = false;
        // for(let i = 0;i<this.categoryDmTypeList.length;i++){
        //     if(!this.categoryDmTypeList[i].disposition){
        //         this.warningMessage = this.vari[0].INVALID_DISPOSITION;
        //         this.setDelayEditCell(i, 'disposition');
        //         angular.element( "#warningMess" ).modal( "show" );
        //         error = true;
        //         break;
        //     }
        //     else if(!this.categoryDmTypeList[i].templateName){
        //         this.warningMessage = this.vari[0].INVALID_TASK_PLAN_TEMPLATE;
        //         this.setDelayEditCell(i, 'templateName');
        //         angular.element( "#warningMess" ).modal( "show" );
        //         error = true;
        //         break;
        //     }
        // }
        // if(!error){
        //     for(let i = 0;i<this.categoryDmTypeList.length && !error;i++){
        //         for(let j =0;j<this.orignalGridData.length && this.categoryDmTypeList[i].isEdited == "T" && !error;j++){
        //             if( this.orignalGridData[j].disposition == this.categoryDmTypeList[i].disposition && this.orignalGridData[j].templateName == this.categoryDmTypeList[i].templateName){
        //                 this.warningMessage = this.vari[0].DUPLICATE_RECORD;
        //                 this.setDelayEditCell(i, 'disposition');
        //                 angular.element( "#warningMess" ).modal( "show" );
        //                 error = true;
        //                 break;
        //             }
        //         }
        //     }
        // }  dmTypeToCatRelPk: 0,
        let exist = 0;
        this.categoryDmTypeList.forEach(row => {
            if (row.isEdited == "T") {
                this.categoryDmTypeList.forEach(record => {
                    if (record.dmCategory == row.dmCategory) {
                        exist++;
                    }
                });
            }
        });
        if (exist > 1) {
            this.warningMessage = this.vari[0].DUPLICATE_DMCATEGORY_CODE;
            angular.element( "#warningMess" ).modal( "show" );
            return ;
        }

        let categorylist = [];
        let findIndex = this.categoryDmTypeList.findIndex(record => record.isEdited == "T" || record.dmTypeToCatRelPk == 0);
        if (findIndex > -1) {
            let category = {
                "dmTypeToCatRelPk": this.categoryDmTypeList[findIndex].dmTypeToCatRelPk ? this.categoryDmTypeList[findIndex].dmTypeToCatRelPk : 0,
                "dmTypeCode":       this.domain.dmType.dmTypeCode,
                "businessUnit":     this.domain.dmType.businessUnit,
                "dmCategory":       this.categoryDmTypeList[findIndex].dmCategory,
                "origBusinessUnit": this.categoryDmTypeList[findIndex].origBusinessUnit
            };
            categorylist.push(category);
            if (this.isNullOrEmptyString(category.dmCategory)) {
                this.invalidDMCategoryCode = true;
            }
        }

        if (this.invalidDMCategoryCode) {
            this.messageDialogBoxService.show(this.getVariMessage(this.vari[0].INVALID_DMCATEGORY_CODE), this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }

        if (categorylist.length > 0) {
            let params = {
                "dmTypeCode":         this.domain.dmType.dmTypeCode,
                "businessUnit":       this.domain.dmType.businessUnit,
                "dmTypeToCatRelList": categorylist,
            };
            this.dataService.saveOrUpdateDmTypeToCatRel( params ).then( data =>{
                $log.info( 'Received: ', data );
                data = data.data;
                if ( data.message && data.message != "RECORD_UPDATE") {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    if (data.message === 'INVALID_DISPOSITION') {
                        this.setDelayEditCell(data.errorIndex, 'disposition');
                    } else if (data.message === 'INVALID_TASK_PLAN_TEMPLATE') {
                        this.setDelayEditCell(data.errorIndex, 'templateName');
                    } else if (data.message === 'DUPLICATE_DMCATEGORY_CODE') {
                        //this.setDelayEditCell(data.errorIndex, 'disposition');
                        this.warningMessage = this.vari[0].DUPLICATE_DMCATEGORY_CODE;
                    }
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    let index = this.categoryDmTypeList.findIndex(record => record.dmCategory == categorylist[0].dmCategory);
                    if (index > -1) {
                        this.categoryDmTypeList[index].dmTypeToCatRelPk = data.pkValue;
                        this.categoryDmTypeList[index].isEdited = "F";
                    }
                    this.orignalGridData = angular.copy(this.categoryDmTypeList);
                    this.isGridDataModified = false;
                    this.newRecIndex = 0;
                    this.isCreatingNewRelation = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.dmcategoryTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.dmcategoryTypeListGridContainer, row );
                gridDeleteRow( self.dmcategoryTypeListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            // let taskPlanTemplateList = [];
            // row.isDelete = "T";
            // taskPlanTemplateList.push(row);
            let params = angular.copy(row);
            this.dataService.deleteDmTypeToCatRel( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element( "#warningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.dmcategoryTypeListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openDmCategoryFormView(index) {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        let exist = false;
        for (let j = 0; j < this.categoryDmTypeList.length; j++) {
            if (selectedRows[0].dmCategory === this.categoryDmTypeList[j].dmCategory) {
                exist = true;
                break;
            } else {
                exist = false;
            }
        }
        if (!exist) {
            if (selectedRows != null && selectedRows[0] != null) {
                this.categoryDmTypeList[this.selectedRelationIndex].dmCategory = selectedRows[0].dmCategory;
                this.categoryDmTypeList[this.selectedRelationIndex].categoryDesc = selectedRows[0].dmCategoryDesc;
                this.categoryDmTypeList[this.selectedRelationIndex].origBusinessUnit = selectedRows[0].businessUnit;
                this.dataChangedInGrid();
            }
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_DMCATEGORY_CODE;
            angular.element( "#warningMess" ).modal( "show" );
        }
        console.log(JSON.stringify(selectedRows));
        angular.element('#dmCategoryQuery').modal('hide');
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

    findCategoryDescription(dmCategory) {
        let params = {
            "dmCategory":     dmCategory,
            "dmCategoryDesc": "",
            "rstatus":        "A",
            "businessUnit":   this.userData.businessUnit
        };

        this.dataService.getDmCategoryList(params)
            .then(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.data.dmCategoryList && data.data.dmCategoryList.length > 0) {
                        this.categoryDmTypeList[this.selectedRelationIndex].categoryDesc = data.data.dmCategoryList[0].dmCategoryDesc;
                        this.categoryDmTypeList[this.selectedRelationIndex].origBusinessUnit = data.data.dmCategoryList[0].businessUnit;
                        this.invalidDMCategoryCode = false;
                    } else {
                        this.categoryDmTypeList[this.selectedRelationIndex].categoryDesc = "";
                        this.invalidDMCategoryCode = true;
                    }
                }
            });
    }
}

export default dmCategoryController;
