// LINT_TAG 8B021DCD26181941A6E86F90F7CB4092137AAD3E5241E3D45561DC18465E718F
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
// import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
// import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
// import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
// import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiMasterRelationSamplingController extends RiMasterRelationController {
    constructor(riMasterRelationSamplingService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('riMasterRelationSampling', dataService, rimasterrelationdomain,riMasterRelationSamplingService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationSamplingService = riMasterRelationSamplingService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;


        this.riMasterRelationSamplingListGridContainer = this.enums.RI_MASTER_SAMPLING_LIST_GRID_CONTAINER;
        this.riMasterRelationSamplingListGenericName = this.enums.RI_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME;
        this.riMasterRelationSamplingList = [];
        this.riMasterRelationSamplingListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.gridDataKey = {};
        // this.riSampleType = [{"riSampleType":"AUTO"},{"riSampleType":"Z14"},{"riSampleType":"1916"}]

        
        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationSampling tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.riMasterRelationSamplingListGridConfig = self.approvalGetGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData();
        } );

        $scope.$on( 'SAVE_SAMPLING_DATA', function ( event, arg ) {
            self.saveData();
        } );

        this.loadGridData();
    }

    loadGridData(){
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        // this.getDefectCodeList();
        this.getAutoLevelList();
        this.getRiSampleLevelList();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.riMasterRelationSamplingListGridConfig = this.riSampleLevelGetGridConfig( this );
        } 
    }

    manageScreenAccess(){
        this.isScreenReadOnlyGrid = false;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if(this.isRiMasterViewOnly()){
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid
        }
    }

    getRiSampleLevelList(){
        if(this.domain.selectedListRow && this.domain.selectedListRow.riMasterPk){
            let params ={
                riMasterPk:       this.domain.selectedListRow.riMasterPk,
                businessUnit:   this.domain.selectedListRow.businessUnit
            }
            this.riMasterRelationSamplingService.getRiSampleLevelListForRiMaster(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message
                    angular.element("#riMasterRelationSamplingWarningMess").modal("show");
                }
                else{
                    this.riMasterRelationSamplingList = data.riSmapleLevelList ? data.riSmapleLevelList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.riMasterRelationSamplingList);
                }
            })
        }
        else{
            this.orignalGridData = [];
        }
    }

    getAutoLevelList(){
        this.riMasterRelationSamplingService.getAutoLevelsList().then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#riMasterRelationSamplingWarningMess").modal("show");
            }
            else{
                this.gAutoLevelList =  data.gAutoLevelList;
                // this.autoLevelList = gAutoLevelList.filter(item => item.sampleType == "AUTO");
                // this.z14LevelList = gAutoLevelList.filter(item => item.sampleType == "Z14");
            }
        })
    }

    riSampleLevelGetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationSamplingService.getRiSampleLevelColumnsList( this.vari[0]);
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
            var dataGrid = getGridInstance( self.riMasterRelationSamplingListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'planCode' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'AUTO', "value": 'AUTO' },
                            { "key": 'Z1.4', "value": 'Z14' },
                            { "key": '1916', "value": '1916' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'useAsSamp' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' }],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'currLevel' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                store: self.gAutoLevelList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'autoLevel',
                        "displayExpr": 'autoLevel'
                    };
                }
                if ( col.dataField === 'discontinue' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' }],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                let rowData = e.row.data;
                if ( e.dataField == 'currLevel' ) {
                        let self_ = this;
                        e.editorOptions.dataSource = {
                            store: self_.gAutoLevelList,
                            filter: rowData ? ["sampleType", "=", rowData.planCode] : null
                        };
                        self_.columnValueChanged(e, "currLevel");
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.riMasterRelationSamplingList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data) {
                // self.disableDeleteButton = true;
                e.component.columnOption("currLvlRev", "allowEditing", false);
                e.component.columnOption("changeDate", "allowEditing", false);
                e.component.columnOption("changeId", "allowEditing", false);
                e.component.columnOption("changeDirection", "allowEditing", false);
                if(e.data.riMasterPk >0){
                    e.component.columnOption("palnCode", "allowEditing", false);
                }

            } else {
                // self.disableDeleteButton = false;
                // e.component.columnOption("defectCode", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.riMasterRelationSamplingList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                e.cancel = true;
            }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0? e.selectedRowsData[0] : null;
                if(data){
                    self.selectedRelationIndex = self.riMasterRelationSamplingList.indexOf(data);

                }
                else{
                    self.selectedRelationIndex = self.riMasterRelationSamplingList.length-1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.currLevel ) {
                e.newData.prevLevel = e.oldData.currLevel ? e.oldData.currLevel : null;
            }
        };
        // gridConfig.onRowRemoving = ( e ) => {
        //     $log.info( 'onRowRemoving', e );
        //     // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
        //     //     e.cancel = true;
        //     // } else {
        //         let defer = $.Deferred();
        //         this.deleteRow( e.data, defer, e);
        //         e.cancel = defer.promise();
        //     // }
        // };
        gridConfig.stateStoring = initGridStateStoring( self, self.riMasterRelationSamplingListGridContainer, self.riMasterRelationSamplingListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riMasterRelationSamplingListGridContainer, self.riMasterRelationSamplingListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.riMasterRelationSamplingList );
        };
        return gridConfig;
    }


    columnValueChanged(e, fieldName){
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            e.row.data.changeId = self.userData.loginId;
            if(fieldName == "currLevel"){
                e.row.data.prevLevel = e.row.data.currLevel
            }
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isRiMasterViewOnly() ) {
            this.isGridDataModified = true;
            this.dataModified();
        }
    }

    dataModified () {
        if (!this.isRiMasterViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.selectedListRow.isSamplingModified = true;
        }
    }

    cancelChange(){
        this.riMasterRelationSamplingList = angular.copy(this.orignalGridData);
        getGridInstance(this.riMasterRelationSamplingListGridContainer).refresh();
        this.isGridDataModified = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
    }

    addRow(){
        let row ={            
            "riMasterPk":           0,
            "planCode":             "",
            "currLevel":            "",
            "prevLevel":            "",
            "changeId":             this.userData.loginId,
            "changeDate":           null,
            "changeSource":         "",
            "changeReason":         "",
            "currLvlRev":           1,
            "useAsSamp":            "T",
            "rStatus":              "A",
            "businessUnit":         this.domain.selectedListRow.businessUnit,
            "discontinue":          "T",
            "changeEvent":          null,
            "isEdited":             "F",
            "isNew":                "T"
        }
        this.riMasterRelationSamplingList.push(row);
        this.selectedRelationIndex = this.riMasterRelationSamplingList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.riMasterRelationSamplingListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();

    }



    saveData () {
        let error = false;
        for(let i = 0;i<this.riMasterRelationSamplingList.length;i++){
            if(!this.riMasterRelationSamplingList[i].planCode){
                this.warningMessage = this.vari[0].PLEASE_ENTER_PLAN_CODE;
                angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                error = true;
                break;
            }
            else if(!this.riMasterRelationSamplingList[i].currLevel){
                this.warningMessage = this.vari[0].PLEASE_ENTER_CURRENT_LEVEL_BEFORE_CONTINUING;
                angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if(!error){
            for(let i = 0;i<this.riMasterRelationSamplingList.length && !error;i++){
                for(let j =0;j<this.orignalGridData.length && this.riMasterRelationSamplingList[i].riMasterPk == 0 && !error;j++){
                    if( this.orignalGridData[j].planCode == this.riMasterRelationSamplingList[i].planCode){
                        this.warningMessage = this.vari[0].DUPLICATE_PLAN_CODE_EXIST;
                        angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if(!error){
            let editedSamplingLevelList = this.riMasterRelationSamplingList.filter(item => (item.isEdited =="T" || item.riMasterPk == 0) )
            let params ={
                riMaster: this.domain.selectedListRow,
                isCreatingRiMaster: ( this.domain.selectedListRow.riMasterPk != 0 && this.domain.selectedListRow.riMasterPk > 0 ) ? false : true,
                riSampleLevelList: editedSamplingLevelList,
                businessUnit: this.domain.selectedListRow.businessUnit
            }
            if(params.isCreatingRiMaster && !this.validateHeaderData()){
                this.warningMessage = this.vari[0].ENTER_HEADER_DATA;
                angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                return;
            }
            params.riMaster.firstDate = this.domain.selectedListRow.firstDate ? this.dateToFrmtDate( this.domain.selectedListRow.firstDate ) : null;
            this.riMasterRelationSamplingService.saveUpdateRiSampleLevelList(params).then(data =>{
                if ( data.message == "ACTIVE_RI_MASTER_EXIST" ) {
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                }  else if ( data.message == "DEACTIVE_RI_MASTER_EXIST" ) {
                    this.warningMessage = this.vari[0][data.data.message];
                    angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                } else if(data.message){
                    this.warningMessage = data.message;
                    angular.element( "#riMasterRelationSamplingWarningMess" ).modal( "show" );
                }
                else{
                    if(params.isCreatingRiMaster) {
                        this.domain.riMasterRelGridData.push( data.riMaster );
                        this.domain.currentRiMasterRelRecordIndex = this.domain.riMasterRelGridData.length - 1;
                        this.domain.selectedListRow = data.riMaster;
                        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                        this.domain.recordCreationInProcess = false;
                        this.domain.dataChanged = false;
                        this.domain.deleteDisable =  false;
                        this.domain.createNewDisable =  false;
                        this.domain.saveDataDisable = true;
                    }
                    this.selectedRelationIndex = 0;
                    this.newRecIndex = 0;
                    this.domain.dataChanged = false;
                    this.domain.deleteDisable =  false;
                    this.domain.createNewDisable =  false;
                    this.domain.saveDataDisable = true;
                    this.isGridDataModified = false;
                    this.loadGridData();
                    
                }
            })
        }
    }

    // deleteData () {
    //     let dataGrid = getGridInstance( this.riMasterRelationSamplingListGridContainer );
    //     let selectedRows = dataGrid.getSelectedRowsData();
    //     if ( selectedRows ) {
    //         let rowKeys = dataGrid.getSelectedRowKeys();
    //         let self = this;
    //         angular.forEach( rowKeys, ( row ) => {
    //             $log.info( 'clickDelete row', row );
    //             let rIndex = gridGetRowIndexByKey( self.riMasterRelationSamplingListGridContainer, row );
    //             gridDeleteRow( self.riMasterRelationSamplingListGridContainer, rIndex );
    //         } );
    //     }
    // }

    // deleteRow ( row, defer, e) {
    //     if ( row ) {
    //         let ncTypeToDefectCodeArray = [];
    //         row.isDelete = "T";
    //         ncTypeToDefectCodeArray.push(row);
    //         let params = {
    //             ncTypeToDefectCodeRelationList: ncTypeToDefectCodeArray,
    //             businessUnit: this.domain.ncType.businessUnit,
    //         };
    //         this.ncTypeSetupDefectCodeRelationService.createUpdateDeleteNcTypeToDefectCodeList( params ).then( data =>{
    //             if ( data.message ) {
    //                 this.warningMessage = data.message;
    //                 angular.element( "#defectWarningMess" ).modal( "show" );
    //                 defer.reject( this.warningMessage );
    //                 e.cancel();
    //             } else {
    //                 defer.resolve();
    //                 this.orignalGridData.splice( gridGetRowIndexByKey( this.riMasterRelationSamplingListGridContainer, row), 1 );
    //             }
    //         } );
    //     } else {
    //         defer.reject();
    //         e.cancel();
    //     }
    // }

    // openMultiSelectDefectCodeFindForm(){
    //     angular.element("#defectCodeFindForm").modal("show");
    //     openDefectCodeFindForm(this, "NC", true);
    // }

    // defectCodeFindFormGridClickOK(selectedRowData){
    //     if(selectedRowData && selectedRowData.length > 0){
    //         for(let i = 0;i<selectedRowData.length;i++){
    //             let row ={            
    //                 "ncTypDefCdRelPk":          0,
    //                 "ncType":                   this.domain.ncType.typeCode,
    //                 "defectCode":                selectedRowData[i].defectCode,
    //                 "origBusinessUnit":         selectedRowData[i].businessUnit,
    //                 "businessUnit":             this.domain.ncType.businessUnit,
    //                 "isNew":                    "T",
    //                 "isEdited":                 "F",
    //                 "isDelete":                 "F"
    //             }
    //             this.riMasterRelationSamplingList.push(row);
    //         }
    //         this.selectedRelationIndex = this.riMasterRelationSamplingList.length - 1;
    //         this.newRecIndex = this.selectedRelationIndex;
    //         let dataGrid = getGridInstance(this.riMasterRelationSamplingListGridContainer);
    //         dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    //         this.dataChangedInGrid()
    //         this.saveData(this.riMasterRelationSamplingList);
    //     }
    // }

    getDefectCodeList(){
        if(this.domain.defectCodeList && this.domain.defectCodeList.length == 0){
            let params ={
                defectCode: "",
                defLongDesc: "",
                appliesToNc: 'T',
                businessUnit: this.userData.businessUnit,
            }
            this.dataService.getDefectCodesList(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element('#riMasterRelationSamplingWarningMess').modal('show');
                }
                else{
                    this.domain.defectCodeList = data.data.gDefectCodes ? data.data.gDefectCodes : [];
                }
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.dataChanged) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#riMasterRelationSamplingWarningMess' ).modal( 'show' );
                }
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

export default RiMasterRelationSamplingController;
