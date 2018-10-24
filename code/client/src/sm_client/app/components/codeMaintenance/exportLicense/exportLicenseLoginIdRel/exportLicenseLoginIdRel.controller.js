// LINT_TAG 2229616611126FE5257EA5906353A3885FDAA7552BA46662B5649F837AE6969E
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from './../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class ExportLicenseLoginIdRelController extends ExportLicenseController {
    constructor(exportLicenseLoginIdRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, $compile) {
        super('exportLicenseLoginIdRel', dataService, exportlicensedomain, exportLicenseLoginIdRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.exportLicenseLoginIdRelService = exportLicenseLoginIdRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.$compile = $compile;

        this.loginIdRelationListGridContainer = this.enums.LOGIN_ID_EXPORT_REL_LIST_GRID_CONTAINER;
        this.loginIdRelationListGenericName = this.enums.LOGIN_ID_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.loginIdRelationList = [];
        this.loginIdRelationListGridConfig = null;
        this.initData();

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseLoginIdRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.loadGridData();

    }

    initData(){
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.disableDeleteButton = true;
        this.gridDataKey = {};
        this.isGridDataModified = false;
    }

    loadGridData(){
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        // this.getDispCodeList();
        this.getLoginIdExportRelData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.loginIdRelationListGridConfig = this.loginIdExportRelGetGridConfig( this );
        } 
    }

    manageScreenAccess(){
        this.isScreenReadOnlyGrid = false;
        // this.domain.accessType != "E"
        if(!this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit){
            this.isScreenReadOnlyGrid = true;
        }
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
    }

    getLoginIdExportRelData(){
        this.loginIdRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = angular.copy(this.loginIdRelationList);
    }

    getCountryRecordsFromDomain(element){
        return element.recordType == "L";
    }

    loginIdExportRelGetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseLoginIdRelService.getListGridColumns( this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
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
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            var dataGrid = getGridInstance( self.loginIdRelationListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
                if (!self.loginIdRelationList[0] || self.loginIdRelationList[0].acExportLicenseDetailPk == 0 ) {
                    self.disableDeleteButton = true;
                } else if(self.loginIdRelationList[0].acExportLicenseDetailPk > 0) {
                    self.disableDeleteButton = false;
                }
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
                if (!self.loginIdRelationList[self.newRecIndex] || self.loginIdRelationList[self.newRecIndex].acExportLicenseDetailPk == 0 ) {
                    self.disableDeleteButton = true;
                } else if(self.loginIdRelationList[self.newRecIndex].acExportLicenseDetailPk > 0) {
                    self.disableDeleteButton = false;
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if(col.dataField === 'loginid'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridLoginIdFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'loginid' ) {
                    // e.editorElement.addClass( "uppercase" );
                    e.editorOptions.maxLength = 8;
                    self.columnValueChanged(e, "loginid");
                }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.loginIdRelationList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.acExportLicenseDetailPk == 0 ) ) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            if(e.data && e.data.acExportLicenseDetailPk == 0 && this.domain.currentSelectedRecord.businessUnit == self.userData.businessUnit){
                e.component.columnOption("loginid", "allowEditing", true);
            }
            else {
                e.component.columnOption("loginid", "allowEditing", false);
            }
            // if ( self.isGridDataModified == false) {
                self.newRecIndex = self.loginIdRelationList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            // } else {
            //     e.cancel = true;
            // }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0? e.selectedRowsData[0] : null;
                if(data){
                    self.selectedRelationIndex = self.loginIdRelationList.indexOf(data);

                }
                else{
                    self.selectedRelationIndex = self.loginIdRelationList.length-1;
                }
            // } 
            // else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndex);
            // }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            if ( this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer, e);
                e.cancel = defer.promise();
            }
        };
        // gridConfig.stateStoring = initGridStateStoring( self, self.loginIdRelationListGridContainer, self.loginIdRelationListGenericName );
        // gridConfig.onToolbarPreparing = ( e ) => {
        //     getToolBarConfig( e, self, self.loginIdRelationListGridContainer, self.loginIdRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        //     //Add pivot grid button
        //     activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.loginIdRelationList );
        // };
        return gridConfig;
    }

    columnValueChanged(e, fieldName){
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isUpdated = "T";
            self.dataChangedInGrid();
            self.updateDomainRelationRecords()
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    addRow(){
        let row ={            
            "acExportLicenseDetailPk": 0,
            "detailElsn": 0,
            "elsn": this.domain.currentSelectedRecord.elsn,
            "revision": 0,
            "recordType": "L",
            "partNumber": null,
            "partType": null,
            "loginid": "",
            "permission": "T",
            "countryCode": null,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "dateModified": null,
            "whoModified": this.userData.loginId,
            "isUpdated":                "T",
            // "isDeleted":                "F"
        }
        this.loginIdRelationList.push(row);
        this.selectedRelationIndex = this.loginIdRelationList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.loginIdRelationListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();

    }

    deleteData () {
        let dataGrid = getGridInstance( this.loginIdRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.loginIdRelationListGridContainer, row );
                gridDeleteRow( self.loginIdRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            row.isDelete = "T";
            this.domain.exportLicenseRelations.splice(this.getDomainRelationRecordIndexByPk(row.acExportLicenseDetailPk), 1 );
            this.getLoginIdExportRelData();
        }
    }

    openGridMultipleLoginIdFieldModal(){
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, true);
    }

    openGridLoginIdFieldModal(index){
        if(!this.isScreenReadOnlyGrid){
            let datagrid = getGridInstance(this.loginIdRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this, false);
        }
    }

    loginIdFindFormGridClickOK(selectedRowData){
        angular.element("#loginIdQuery").modal("hide");
        if(selectedRowData && selectedRowData.length == 1){
            if(selectedRowData && selectedRowData[0].loginId){
                this.gridDataKey.loginid = selectedRowData[0].loginId;
                this.gridDataKey.firstname = selectedRowData[0].firstName;
                this.gridDataKey.lastname = selectedRowData[0].lastName;
                this.gridDataKey.isUpdated = "T";
                this.dataChangedInGrid()
                this.updateDomainRelationRecords();
            }
        }
        else if(selectedRowData && selectedRowData.length > 0){
            for(let i = 0;i<selectedRowData.length;i++){
                let row ={            
                    "acExportLicenseDetailPk": 0,
                    "detailElsn": 0,
                    "elsn": this.domain.currentSelectedRecord.elsn,
                    "revision": 0,
                    "recordType": "L",
                    "partNumber": null,
                    "partType": null,
                    "loginid": selectedRowData[i].loginId,
                    "permission": "T",
                    "countryCode": "",
                    "countryName":selectedRowData[i].countryName,
                    "lastname":selectedRowData[0].lastName,
                    "firstname":selectedRowData[0].firstName,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                    "dateModified": null,
                    "whoModified": this.userData.loginId,
                    "isUpdated":                 "T",
                    // "isDeleted":                 "F"
                }
                this.loginIdRelationList.push(row);
            }
            this.selectedRelationIndex = this.loginIdRelationList.length - 1;
            this.newRecIndex = this.selectedRelationIndex;
            let dataGrid = getGridInstance(this.loginIdRelationListGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid()
            this.updateDomainRelationRecords();
        }
    }

    updateDomainRelationRecords(){
        if(this.domain.exportLicenseRelations){
            for(let i=0;i<this.loginIdRelationList.length;i++){
                if(this.loginIdRelationList[i].acExportLicenseDetailPk == 0){
                    this.domain.exportLicenseRelations.push(this.loginIdRelationList[i]);
                }
                else if(this.loginIdRelationList[i].acExportLicenseDetailPk > 0){
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByPk(this.loginIdRelationList[i].acExportLicenseDetailPk)] = this.loginIdRelationList[i];
                }
            }
        }
    }

    getDomainRelationRecordIndexByPk(recordPk){
        for(let i=0;i<this.domain.exportLicenseRelations.length;i++){
            if(recordPk == this.domain.exportLicenseRelations[i].acExportLicenseDetailPk && this.domain.exportLicenseRelations[i].recordType == "L"){
                return i;
            }
        }
    }


    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // if ( this.isGridDataModified) {
                //     event.preventDefault();
                //     this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                //     angular.element( '#loginIdRelWarningMess' ).modal( 'show' );
                // }
                this.updateDomainRelationRecords();
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }


}

export default ExportLicenseLoginIdRelController;
