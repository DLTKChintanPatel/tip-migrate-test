// LINT_TAG 619D222BB46198C19DC23A793409CAC5C2A72D1756D1EE57B57AC7A750BBE20E
'use strict';
import $log from 'hlog';
import DataSegmentController from './../dataSegment.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

class DataSegmentDetailController extends DataSegmentController {
    constructor(dataSegmentDetailService, dataService, $state, datasegmentdomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice, messageDialogBoxService) {
        super('dataSegmentDetail', dataService, datasegmentdomain, dataSegmentDetailService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dataSegmentDetailService = dataSegmentDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;
        this.dataSegmentHistoryGridContainer = this.enums.DATA_SEGMENT_HISTORY_GRID_CONTAINER;
        this.dataSegmentHistoryGenericName = this.enums.DATA_SEGMENT_HISTORY_GENERIC_NAME;
        this.invItemNumberGridContainer = this.enums.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = this.enums.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME; 
        this.invItemNumberGridData = [];
        this.currentInvItemNumberSelectedRecord = {};
        this.submitData = {};
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        this.methods = ['%', 'F'];
        this.methodDescs = { '%': this.vari[0].PERCENTAGE, 'F': this.vari[0].FIXED_SIZE }
        this.methodDesc = '';
        super.activate();
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.loadData();
        this.setUserAccess();
        this.redirectToState = $stateParams.redirectToState;
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
            self.segmentTypeList = self.dataSegmentService.getSegmentTypeList(self.vari[0]);
        } );
        $scope.$on( 'SEGMENT_RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.addCustomElement();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
        } );
        $scope.$on( 'CREATE_SEGMENT', function ( event, arg ) {
            self.initNew();
        } );
        $scope.$on( 'DELETE_SEGMENT', function ( event, arg ) {
            self.deleteCustomElement();
        } );

        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true
        };
    }

    getListInvItemNumberGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dataSegmentDetailService.getInvItemNumberGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
       
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if(self.invItemNumberGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentInvItemNumberSelectedRecord;
                if(keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))){
                    e.component.selectRowsByIndexes(0);
                    self.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
                } else{
                    e.component.selectRows(this.currentInvItemNumberSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
        };
        return gridConfig;
    }

    getInvItemNumberGridDataList(){
        let params = {
            inventoryItemNumber: this.submitData.invItemNumber,
            businessUnit: this.userData.businessUnit
        };
        this.dataSegmentDetailService.getInventoryItemNumberRecords(params).then(result => {
            if(result.message){
                let msg = result.message;
                let warningMessage = this.vari[0].msg ? this.vari[0].msg : msg;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if(this.objectIsEmpty(result.inventoryRecords)){
                this.showWarningMessage(this.vari[0].PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else{
                this.invItemNumberGridData = result.inventoryRecords;
            }
            this.clearInventoryItemNumber();
        });
        
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    clearInventoryItemNumber(){
        this.submitData.invItemNumber = '';
    }

    methodChanged() {
        this.methodDesc = this.segmentRecord && this.segmentRecord.method && this.methodDescs[this.segmentRecord.method] ? this.methodDescs[this.segmentRecord.method] : '';
    }

    filterSegmentTypeList() {
        if(this.segmentRecord.appliesToOperation == 'T' &&
           this.segmentRecord.appliesToNc != 'T' &&
           this.segmentRecord.appliesToRi != 'T' &&
           this.segmentRecord.appliesToIp != 'T' &&
           this.segmentRecord.appliesToCh != 'T') {
            return this.segmentTypeList;
        } else {
            return this.segmentTypeList.filter(segmentType => segmentType.id != 'spcDataEntry');
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if(this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
        } else {
            this.screenIsViewOnly = true;
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = this.screenIsViewOnly? true : false;
        this.domain.saveDataDisable = true;
    }
    
    loadData () {
        if (this.domain.currentSelectedDataSegment) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedDataSegment);
            this.selectedElementType = this.segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
            //Convert String to JSON object
            if (this.segmentRecord.attributes) {
                let lData = JSON.parse(this.segmentRecord.attributes);
                for (var key in lData) {
                    this.segmentRecord[key] = lData[key];
                }
            }
            this.segmentRecord.radioGroupOptions = this.segmentRecord.radioGroupOptions && this.segmentRecord.radioGroupOptions.length > 0 ? this.segmentRecord.radioGroupOptions.join() : "";
            this.segmentRecord.dropDownOptions = this.segmentRecord.dropdownselection && this.segmentRecord.dropdownselection.length > 0 ? this.segmentRecord.dropdownselection.join() : "";
            this.updatePreviewElement();
            this.methodChanged();
        } else {
            this.segmentRecord = {};
        }
        this.newRecord = false;
    }

    updatePreviewElement() {
        if(this.selectedElementType) {
            this.customDataCaptureView = [];
            this.previewElement = angular.copy(this.segmentRecord);
            this.previewElement.elementType = this.selectedElementType.id;
            this.previewElement.isReadOnly = true;
            this.previewElement.isVisible = true;
            this.previewElement.canDelete = false;
            if (this.previewElement.elementType === 'timeControlled') {
                this.previewElement.width = 'col-xs-12 col-sm-12 col-md-12';
            }
            this.customDataCaptureView.push(this.previewElement);
        }
    }

    initNew () {
        this.segmentRecord = {};
        this.segmentRecord.guiElementsPk = 0;
        this.segmentRecord.radioGroupOptions = "";
        this.segmentRecord.dropDownOptions = "";
        this.segmentRecord.mruCapable = "F";
        this.segmentRecord.appliesToOperation = "F";
        this.segmentRecord.appliesToNc = "F";
        this.segmentRecord.appliesToCh = "F";
        this.segmentRecord.appliesToRi = "F";
        this.segmentRecord.appliesToIp = "F";
        this.screenIsViewOnly = false;
        this.newRecord = true;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    cancelChanges () {
        this.domain.saveDataDisable = true;
        this.loadData();
    }

    deleteCustomElement (confirm) {
        let params = {
            "guiElementsPk": this.segmentRecord.guiElementsPk,
            "loginId": this.userData.loginId,
            "businessUnit": this.segmentRecord.businessUnit
        };
        if ( confirm ) {
            this.dataSegmentService.deleteCustomElement( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element( '#warningModal' ).modal( 'show' );
                } else {
                    if ( data.success ) {
                        this.domain.currentSelectedDataSegment = "";
                        if(this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
                            for ( var i = 0; i < this.domain.dataSegmentGridData.length; i++ ) {
                                if ( this.domain.dataSegmentGridData[i] && this.domain.dataSegmentGridData[i].guiElementsPk === this.segmentRecord.guiElementsPk ) {
                                    this.domain.dataSegmentGridData.splice( i, 1 );
                                    break;
                                }
                            }
                        }
                        this.$state.go("app.datasegment.datasegmentlist");
                    }
                }
                angular.element( '#customElementDeleteConfirm' ).modal( 'hide' );
            } );
        } else {
            angular.element( '#customElementDeleteConfirm' ).modal( 'show' );
        }
    }

    addCustomElement () {
        if(this.selectedElementType.id == 'spcDataEntry') {
            let newElement = {};
            newElement.moduleName = "SN";
            newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
            newElement.loginId = this.userData.loginId;
            newElement.elementType = this.selectedElementType.id;
            newElement.label = this.segmentRecord.label;
            newElement.isVisible = true;
            newElement.canDelete = true;
            newElement.mruCapable = this.segmentRecord.mruCapable;
            newElement.appliesToOperation = this.segmentRecord.appliesToOperation;
            newElement.appliesToNc = this.segmentRecord.appliesToNc;
            newElement.appliesToCh = this.segmentRecord.appliesToCh;
            newElement.appliesToRi = this.segmentRecord.appliesToRi;
            newElement.appliesToIp = this.segmentRecord.appliesToIp;
            //Prepare data to send to server-- start
            let params = angular.copy(newElement);
            //create clob---Start
            let customAttributes = {};
            customAttributes.minimum = this.segmentRecord.minimum;
            customAttributes.target = this.segmentRecord.target;
            customAttributes.maximum = this.segmentRecord.maximum;
            customAttributes.method = this.segmentRecord.method;
            customAttributes.units2 = this.segmentRecord.units2;
            customAttributes.sampleSize = this.segmentRecord.sampleSize;
            params.attributes = JSON.stringify(customAttributes);
            //create clob---End
            params.businessUnit = this.userData.businessUnit;
            params.minimum = this.segmentRecord.minimum;
            params.target = this.segmentRecord.target;
            params.maximum = this.segmentRecord.maximum;
            params.method = this.segmentRecord.method;
            params.sampleSize = this.segmentRecord.sampleSize;
            params.units2 = this.segmentRecord.units2;
            params.isNew = this.newRecord;
            this.dataSegmentDetailService.updateSaveSfeSpcDataEntry(params).then(data => {
                if(data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        if(data.message == 'INVALID_SFE_CRIT_CODE') {
                            setTimeout(() => { $('#label').focus(); }, 0);
                        } else if(data.message == 'INVALID_MINIMUM') {
                            setTimeout(() => { $('#spcMinimum').focus(); }, 0);
                        } else if(data.message == 'INVALID_TARGET') {
                            setTimeout(() => { $('#spcTarget').focus(); }, 0);
                        } else if(data.message == 'INVALID_MAXIMUM') {
                            setTimeout(() => { $('#spcMaximum').focus(); }, 0);
                        } else if(data.message == 'INVALID_SAMPLE_SIZE') {
                            setTimeout(() => { $('#spcSampleSize').focus(); }, 0);
                        }
                    });
                } else {
                    if (data.element) {
                        this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                        this.segmentRecord.dateModified = data.element.dateModified;
                        this.segmentRecord.dateModified = data.element.dateModified;
                        this.segmentRecord.whoModified = data.element.whoModified;
                        this.segmentRecord.revision = data.element.revision;
                        this.segmentRecord.spcCritSn = data.element.spcCritSn;
                        this.domain.currentSelectedDataSegment = angular.copy(this.segmentRecord);
                        this.newRecord = false;
                    }
                    this.domain.saveDataDisable = true;
                    //Redirect to previsous state when needed
                    if (this.redirectToState) {
                        this.$state.go(this.redirectToState);
                    }
                }
            });
        } else {
            this.continueCreateOrUpdateCustomElement();
        }
    }

    continueCreateOrUpdateCustomElement () {
        let newElement = {};
        newElement.moduleName = "SN";
        newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.segmentRecord.label;
        newElement.isVisible = true;
        newElement.canDelete = true;
        newElement.mruCapable = this.segmentRecord.mruCapable;
        newElement.appliesToOperation = this.segmentRecord.appliesToOperation;
        newElement.appliesToNc = this.segmentRecord.appliesToNc;
        newElement.appliesToCh = this.segmentRecord.appliesToCh;
        newElement.appliesToRi = this.segmentRecord.appliesToRi;
        newElement.appliesToIp = this.segmentRecord.appliesToIp;
        //Prepare data to send to server-- start
        let params = angular.copy( newElement );
        //create clob---Start
        let customAttributes = {};
        if ( this.segmentRecord.maxlength ) {
            customAttributes.maxlength = this.segmentRecord.maxlength;
        }
        if ( this.segmentRecord.numMaxValue ) {
            customAttributes.numMaxValue = this.segmentRecord.numMaxValue;
        }
        if ( this.segmentRecord.numMinValue ) {
            customAttributes.numMinValue = this.segmentRecord.numMinValue;
        }
        if ( this.segmentRecord.maxLimitTc || this.segmentRecord.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.segmentRecord.maxLimitTc;
        }
        if ( this.segmentRecord.minLimitTc || this.segmentRecord.minLimitTc == 0) {
            customAttributes.minLimitTc = this.segmentRecord.minLimitTc;
        }
        if ( this.segmentRecord.defaultSelectedOption ) {
            customAttributes.defaultSelectedOption = this.segmentRecord.defaultSelectedOption;
        }
        if ( this.segmentRecord.radioGroupOptions ) {
            customAttributes.radioGroupOptions = this.segmentRecord.radioGroupOptions.split( ',' );
        }
        if ( this.segmentRecord.dropDownOptions ) {
            customAttributes.dropdownselection = this.segmentRecord.dropDownOptions.split( ',' );
        }
        if ( this.segmentRecord.duration || this.segmentRecord.duration == 0) {
            customAttributes.duration = this.segmentRecord.duration;
        }
        // Time controlled new data elements
        if ( this.segmentRecord.minDuration || this.segmentRecord.minDuration == 0) {
            customAttributes.minDuration = this.segmentRecord.minDuration;
        }
        if ( this.segmentRecord.maxDuration || this.segmentRecord.maxDuration == 0) {
            customAttributes.maxDuration = this.segmentRecord.maxDuration;
        }
        if (this.selectedElementType.id == 'timeControlled') {
            customAttributes.requireInventoryItems = this.segmentRecord.requireInventoryItems ? this.segmentRecord.requireInventoryItems : 'F';
            customAttributes.ovenAutoclaveNeeded = this.segmentRecord.ovenAutoclaveNeeded ? this.segmentRecord.ovenAutoclaveNeeded : 'F';
        }

        params.attributes = JSON.stringify( customAttributes );
        //create clob---End
        params.businessUnit = this.userData.businessUnit;
        //Prepare data to send to server-- end
        this.dataSegmentService.createOrUpdateCustomElement( params ).then( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#warningModal' ).modal( 'show' );
            } else {
                if ( data.element ) {
                    this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                    this.segmentRecord.dateModified = data.element.dateModified;
                    this.segmentRecord.dateModified = data.element.dateModified;
                    this.segmentRecord.whoModified = data.element.whoModified;
                    this.segmentRecord.revision = data.element.revision;
                    this.domain.currentSelectedDataSegment = angular.copy(this.segmentRecord);
                    this.newRecord = false;
                }
                this.domain.saveDataDisable = true;
                //Redirect to previsous state when needed
                if (this.redirectToState) {
                    this.$state.go(this.redirectToState);
                }
            }
        } );
    }

    openAuditTrailModal() {
        this.dataSegmentHistoryGridConfig = this.auditTrailGridConfig();
        let params = {
            elementId : this.segmentRecord.elementId
        }
        this.dataSegmentHistoryData = [];
        this.dataSegmentDetailService.customElementAuditTrail( params ).then( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#warningModal' ).modal( 'show' );
            } else {
                if ( data.customElements ) {
                    this.dataSegmentHistoryData = data.customElements;
                    for ( let i=0; i< this.dataSegmentHistoryData.length; i++ ) {
                        if (this.dataSegmentHistoryData[i].attributes) {
                            let lData = JSON.parse(this.dataSegmentHistoryData[i].attributes);
                            for (var key in lData) {
                                this.dataSegmentHistoryData[i][key] = lData[key];
                            }
                        }
                    }
                }
            }
        } );
        angular.element("#customElementAuditTrail").modal('show');
    }

    auditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dataSegmentDetailService.getHistoryGridColumns(this.vari[0], this.segmentTypeList);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.dataSegmentHistoryGridContainer, self.dataSegmentHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dataSegmentHistoryGridContainer, self.dataSegmentHistoryGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( !this.domain.saveDataDisable ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.addCustomElement();
                doLogout = false;
                break;
        }
        return doLogout;
    }
    
  
}

export default DataSegmentDetailController;
