// LINT_TAG 1E0CB8B54930A0347049CBF9EADE3B4CF7751B345C489E13B5763730A7E82C10
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from './../../../grid/grid.controller';
import {openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';

class ExportLicenseCountryCodeRelController extends ExportLicenseController {
    constructor(exportLicenseCountryCodeRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice, $compile) {
        super('exportLicenseCountryCodeRel', dataService, exportlicensedomain, exportLicenseCountryCodeRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseCountryCodeRelService = exportLicenseCountryCodeRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;
        this.$compile = $compile;

        this.countryCodeRelationListGridContainer = this.enums.COUNTRY_CODE_EXPORT_REL_LIST_GRID_CONTAINER;
        this.countryCodeRelationListGenericName = this.enums.COUNTRY_CODE_EXPORT_REL_LIST_GRID_GENERIC_NAME;
        this.countryCodeRelationList = [];
        this.countryCodeRelationListGridConfig = null;
        this.initData();
        
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initData();
            self.domain.exportLicenseRelations = angular.copy(self.domain.orignialExportLicenseRelations);
            self.loadGridData();
        } );

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseCountryCodeRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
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
        this.getCountryCodeExportRelData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.countryCodeRelationListGridConfig = this.countryCodeExportRelGetGridConfig( this );
        } 
    }

    manageScreenAccess(){
        this.isScreenReadOnlyGrid = false;
        // this.domain.accessType != "E"
        if(this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit){
            this.isScreenReadOnlyGrid = true;
        }
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
    }

    getCountryCodeExportRelData(){
        this.countryCodeRelationList = this.domain.exportLicenseRelations ? this.domain.exportLicenseRelations.filter(this.getCountryRecordsFromDomain) : [];
        this.orignalGridData = [];
        this.orignalGridData = angular.copy(this.countryCodeRelationList);
    }

    getCountryRecordsFromDomain(element){
        return element.recordType == "C";
    }

    countryCodeExportRelGetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getCountryCodeExportRelListColumn( this.vari[0]);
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
            var dataGrid = getGridInstance( self.countryCodeRelationListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
                if (!self.countryCodeRelationList[0] || self.countryCodeRelationList[0].acExportLicenseDetailPk == 0 ) {
                    self.disableDeleteButton = true;
                } else if(self.countryCodeRelationList[0].acExportLicenseDetailPk > 0) {
                    self.disableDeleteButton = false;
                }
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
                if (!self.countryCodeRelationList[self.newRecIndex] || self.countryCodeRelationList[self.newRecIndex].acExportLicenseDetailPk == 0 ) {
                    self.disableDeleteButton = true;
                } else if(self.countryCodeRelationList[self.newRecIndex].acExportLicenseDetailPk > 0) {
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
                if(col.dataField === 'countryCode'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.countryCode) {
                            container.append(`${options.data.countryCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridCountryCodeFieldModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'countryCode' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.maxLength = 3;
                    self.columnValueChanged(e, "countryCode");
                }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.countryCodeRelationList.indexOf(e.data);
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
                e.component.columnOption("countryCode", "allowEditing", true);
            }
            else {
                e.component.columnOption("countryCode", "allowEditing", false);
            }
            // if ( self.isGridDataModified == false) {
                self.newRecIndex = self.countryCodeRelationList.indexOf(e.data);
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
                    self.selectedRelationIndex = self.countryCodeRelationList.indexOf(data);

                }
                else{
                    self.selectedRelationIndex = self.countryCodeRelationList.length-1;
                }
            // } 
            // else {
            //     e.component.selectRowsByIndexes(self.selectedRelationIndex);
            // }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.countryCode ) {
                e.newData.countryCode = e.newData.countryCode ? e.newData.countryCode.toUpperCase() : null;
            }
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
        gridConfig.stateStoring = initGridStateStoring( self, self.countryCodeRelationListGridContainer, self.countryCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.countryCodeRelationListGridContainer, self.countryCodeRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.countryCodeRelationList );
        };
        return gridConfig;
    }

    getCountryCodeExportRelListColumn(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'countryCode',
                "allowEditing": true,
                caption: lang.COUNTRY_CODE,
            },
            {
                alignment: 'center',
                dataField: 'countryName',
                "allowEditing": false,
                caption: lang.COUNTRY_NAME,
                cssClass: 'readonly'
            },
            {
                alignment: 'center',
                dataField: 'revision',
                "allowEditing": false,
                caption: lang.REVISION,
                cssClass: 'readonly',
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                "allowEditing": false,
                caption: lang.DATE_REVISION,
                dataType: 'date',
                cssClass: 'readonly',
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                "allowEditing": false,
                caption: lang.WHO_MODIFIED,
                cssClass: 'readonly',
            }
        ];
        return columns;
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

    // cancelChange(){
    //     this.countryCodeRelationList = angular.copy(this.orignalGridData);
    //     getGridInstance(this.countryCodeRelationListGridContainer).refresh();
    //     this.isGridDataModified = false;
    // }

    addRow(){
        let row ={            
            "acExportLicenseDetailPk": 0,
            "detailElsn": 0,
            "elsn": this.domain.currentSelectedRecord.elsn,
            "revision": 0,
            "recordType": "C",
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
        this.countryCodeRelationList.push(row);
        this.selectedRelationIndex = this.countryCodeRelationList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.countryCodeRelationListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();

    }



    // saveData (countryCodeRelationList) {
    //     let error = false;
    //     for(let i = 0;i<countryCodeRelationList.length;i++){
    //         if(!this.countryCodeRelationList[i].disCode){
    //             this.warningMessage = this.vari[0].PLEASE_ENTER_DEFECT_CODE
    //             angular.element( "#dispCodeWarningMess" ).modal( "show" );
    //             error = true;
    //             break;
    //         }
    //     }
    //     if(!error){
    //         for(let i = 0;i<countryCodeRelationList.length && !error;i++){
    //             for(let j =0;j<this.orignalGridData.length && countryCodeRelationList[i].isEdited == "T" && !error;j++){
    //                 if( this.orignalGridData[j].disCode == countryCodeRelationList[i].disCode){
    //                     this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DEFECT_CODE_EXIST;
    //                     angular.element( "#dispCodeWarningMess" ).modal( "show" );
    //                     error = true;
    //                     break;
    //                 }
    //             }
    //         }
    //     }
    //     if(!error){
    //         let params = {
    //             ncTypeToDispCodeRelationList: countryCodeRelationList,
    //             businessUnit: this.domain.ncType.businessUnit,
    //         };
    //         this.ncTypeSetupDispCodeRelationService.createUpdateDeleteNcTypeToDispCodeList( params ).then( data =>{
    //             $log.info( 'Received: ', data );
    //             if ( data.message ) {
    //                 if ( data.message == "RELATION_EXIST" ) {
    //                     this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_DISP_CODE_EXIST;
    //                 } else if ( data.message == "INVALID_DISP_CODE" ) {
    //                     this.warningMessage = this.vari[0].INVALID_DEFECT_CODE;
    //                 }
    //                 else{
    //                     this.warningMessage = data.message;
    //                 }
    //                 angular.element( "#dispCodeWarningMess" ).modal( "show" );
    //             } else {
    //                 this.getNcTypeToDispCodeTypeListData();
    //                 getGridInstance( this.countryCodeRelationListGridContainer ).refresh();
    //                 this.isGridDataModified = false;
    //             }
    //         } );
    //     }
    // }

    deleteData () {
        let dataGrid = getGridInstance( this.countryCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.countryCodeRelationListGridContainer, row );
                gridDeleteRow( self.countryCodeRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            row.isDelete = "T";
            // this.orignalGridData.splice( gridGetRowIndexByKey( this.countryCodeRelationListGridContainer, row), 1 );
            // this.orignalGridData.splice( gridGetRowIndexByKey( this.countryCodeRelationListGridContainer, row), 1 );
            this.domain.exportLicenseRelations.splice(this.getDomainRelationRecordIndexByPk(row.acExportLicenseDetailPk), 1 );
            this.getCountryCodeExportRelData();
        }
    }

    openGridMultipleCountryCodeFieldModal(){
        angular.element("#countryCodeQuery").modal("show");
        openCountryCodeFindForm(this, true);
    }

    openGridCountryCodeFieldModal(index){
        if(!this.isScreenReadOnlyGrid){
            let datagrid = getGridInstance(this.countryCodeRelationListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            angular.element("#countryCodeQuery").modal("show");
            openCountryCodeFindForm(this, false);
        }
    }

    countryCodeFindFormGridClickOK(selectedRowData){
        angular.element("#countryCodeQuery").modal("hide");
        if(selectedRowData && selectedRowData.length == 1){
            if(selectedRowData && selectedRowData[0].countryCode){
                this.gridDataKey.countryCode = selectedRowData[0].countryCode;
                this.gridDataKey.countryName = selectedRowData[0].countryName;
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
                    "recordType": "C",
                    "partNumber": null,
                    "partType": null,
                    "loginid": "",
                    "permission": "T",
                    "countryCode": selectedRowData[i].countryCode,
                    "countryName":selectedRowData[i].countryName,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                    "dateModified": null,
                    "whoModified": this.userData.loginId,
                    "isUpdated":                 "T",
                    // "isDeleted":                 "F"
                }
                this.countryCodeRelationList.push(row);
            }
            this.selectedRelationIndex = this.countryCodeRelationList.length - 1;
            this.newRecIndex = this.selectedRelationIndex;
            let dataGrid = getGridInstance(this.countryCodeRelationListGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.dataChangedInGrid()
            this.updateDomainRelationRecords();
            // this.saveData(this.countryCodeRelationList);
        }
    }

    updateDomainRelationRecords(){
        if(this.domain.exportLicenseRelations){
            for(let i=0;i<this.countryCodeRelationList.length;i++){
                if(this.countryCodeRelationList[i].acExportLicenseDetailPk == 0){
                    this.domain.exportLicenseRelations.push(this.countryCodeRelationList[i]);
                }
                else if(this.countryCodeRelationList[i].acExportLicenseDetailPk > 0){
                    this.domain.exportLicenseRelations[this.getDomainRelationRecordIndexByPk(this.countryCodeRelationList[i].acExportLicenseDetailPk)] = this.countryCodeRelationList[i];
                }
            }
        }
    }

    getDomainRelationRecordIndexByPk(recordPk){
        for(let i=0;i<this.domain.exportLicenseRelations.length;i++){
            if(recordPk == this.domain.exportLicenseRelations[i].acExportLicenseDetailPk && this.domain.exportLicenseRelations[i].recordType == "C"){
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
                //     angular.element( '#countryCodeRelWarningMess' ).modal( 'show' );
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

export default ExportLicenseCountryCodeRelController;
