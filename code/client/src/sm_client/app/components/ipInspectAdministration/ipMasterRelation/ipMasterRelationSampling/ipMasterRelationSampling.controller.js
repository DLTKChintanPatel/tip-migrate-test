// LINT_TAG 8A1F7BCA2E294CA87289D76387C2FA0FCC57F2DE01B44D287E19EB338B905406
'use strict';
import $log from 'hlog';
import GridController, { activatePivotGrid, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import IpMasterRelationController from '../ipMasterRelation.controller';

class IpMasterRelationSamplingController extends IpMasterRelationController {
    constructor(ipMasterRelationSamplingService, dataService, $state, ipmasterrelationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipMasterRelationSampling', dataService, ipmasterrelationdomain, ipMasterRelationSamplingService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = ipmasterrelationdomain;
        this.ipMasterRelationSamplingService = ipMasterRelationSamplingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        var self = this;

        this.ipMasterRelationSamplingListGridContainer = this.enums.IP_MASTER_SAMPLING_LIST_GRID_CONTAINER;
        this.ipMasterRelationSamplingListGenericName = this.enums.IP_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME;
        this.ipMasterRelationSamplingList = [];
        this.ipMasterRelationSamplingListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.gridDataKey = {};

        this.samplingHistoryListGridContainer = this.enums.IP_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER;
        this.samplingHistoryListGenericName = this.enums.IP_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME;
        this.samplingHistoryList = [];

        $scope.$on( 'tip:logout', () => {
            $log.info("ipMasterRelationSampling tip:logout");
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
            self.ipMasterRelationSamplingListGridConfig = self.approvalGetGridConfig( self );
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

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getAutoLevelList();
        this.getIpSampleLevelList();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.ipMasterRelationSamplingListGridConfig = this.ipSampleLevelGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        this.gridCanEdit = true;
        if (this.isIpMasterViewOnly()) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    getIpSampleLevelList() {
        if (this.domain.selectedIpMasterRec && this.domain.selectedIpMasterRec.ipMasterPk) {
            let params = {
                "ipMasterPk":   this.domain.selectedIpMasterRec.ipMasterPk,
                "businessUnit": this.domain.selectedIpMasterRec.businessUnit
            };
            this.ipMasterRelationSamplingService.getIpSampleLevelListForIpMaster(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ipMasterRelationSamplingList = data.ipSampLevelList ? data.ipSampLevelList : [];
                    this.orignalGridData = [];
                    this.orignalGridData = angular.copy(this.ipMasterRelationSamplingList);
                }
            });
        } else {
            this.orignalGridData = [];
        }
    }

    getAutoLevelList() {
        this.ipMasterRelationSamplingService.getAutoLevelsList().then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#ipMasterRelationSamplingWarningMess").modal("show");
            } else {
                this.gAutoLevelList =  data.gAutoLevelList;
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916R" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916N" });
                this.gAutoLevelList.push({ "sampleType": "1916Custom", "autoLevel": "1916T" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14R" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14N" });
                this.gAutoLevelList.push({ "sampleType": "Z14Custom", "autoLevel": "Z14T" });
            }
        });
    }

    ipSampleLevelGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipMasterRelationSamplingService.getIpSampleLevelColumnsList( this.vari[0]);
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
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.ipMasterRelationSamplingListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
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
                            { "key": 'Z14', "value": 'Z14' },
                            { "key": '1916', "value": '1916' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'useAsSamp' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'currLevel' ) {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.gAutoLevelList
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
                            { "key": 'F', "value": 'F' } ],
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
                let filterValue  = null;
                if (rowData) {
                    if (rowData.planCode == "Z14") {
                        filterValue = [ "sampleType", "=", "Z14Custom" ];
                    } else if (rowData.planCode == "1916") {
                        filterValue = [ "sampleType", "=", "1916Custom" ];
                    } else {
                        filterValue = [ "sampleType", "=", rowData.planCode ];
                    }
                }
                if ( e.dataField == 'currLevel' ) {
                    let self_ = this;
                    e.editorOptions.dataSource = {
                        "store":  self_.gAutoLevelList,
                        "filter": filterValue
                    };
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.ipMasterRelationSamplingList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.selectedIpMasterRec.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data) {
                e.component.columnOption("currLvlRev", "allowEditing", false);
                e.component.columnOption("changeDate", "allowEditing", false);
                e.component.columnOption("changeId", "allowEditing", false);
                e.component.columnOption("changeDirection", "allowEditing", false);
                if (e.data.ipMasterPk > 0) {
                    e.component.columnOption("planCode", "allowEditing", false);
                } else {
                    e.component.columnOption("planCode", "allowEditing", true);
                }
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.ipMasterRelationSamplingList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                e.cancel = true;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.ipMasterRelationSamplingList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.ipMasterRelationSamplingList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.oldData.currLevel ) {
                e.newData.prevLevel = e.oldData.currLevel ? e.oldData.currLevel : null;
            }
            e.newData.isEdited = 'T';
            this.isGridDataModified = true;
        };

        gridConfig.stateStoring = initGridStateStoring( self, self.ipMasterRelationSamplingListGridContainer, self.ipMasterRelationSamplingListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ipMasterRelationSamplingListGridContainer, self.ipMasterRelationSamplingListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ipMasterRelationSamplingList );
        };
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            e.row.data.changeId = self.userData.loginId;
            if (fieldName == "currLevel") {
                e.row.data.prevLevel = e.row.data.currLevel;
            }
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isIpMasterViewOnly() ) {
            this.isGridDataModified = true;
            this.dataModified();
        }
    }

    dataModified () {
        if (!this.isIpMasterViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.recordModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.selectedIpMasterRec.isSamplingModified = true;
        }
    }

    cancelChange() {
        this.ipMasterRelationSamplingList = angular.copy(this.orignalGridData);
        getGridInstance(this.ipMasterRelationSamplingListGridContainer).refresh();
        this.isGridDataModified = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
    }

    addRow() {
        let row = {
            "ipMasterPk":      0,
            "planCode":        "",
            "currLevel":       "",
            "prevLevel":       "",
            "changeId":        this.userData.loginId,
            "changeDate":      null,
            "changeSource":    "",
            "changeReason":    "",
            "currLvlRev":      1,
            "useAsSamp":       "T",
            "rStatus":         "A",
            "businessUnit":    this.domain.selectedIpMasterRec.businessUnit,
            "discontinue":     "T",
            "changeEvent":     null,
            "isEdited":        "F",
            "isNew":           "T",
            "changeDirection": "R"
        };
        this.ipMasterRelationSamplingList.push(row);
        this.selectedRelationIndex = this.ipMasterRelationSamplingList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.ipMasterRelationSamplingListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    deleteRow () {
        if (this.selectedRelationIndex !== undefined && this.selectedRelationIndex !== null) {
            this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(result => {
                if (result == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.domain.selectedIpMasterRec.ipMasterPk) {
                        this.ipMasterRelationSamplingList.splice(this.selectedRelationIndex, 1);
                    } else {
                        let deletedRow = angular.copy(this.ipMasterRelationSamplingList[this.selectedRelationIndex]);
                        deletedRow.rStatus = 'I';
                        let params = {
                            "ipMaster":           this.domain.selectedIpMasterRec,
                            "isCreatingIpMaster": false,
                            "ipSampLevelList":    [ deletedRow ],
                            "businessUnit":       this.domain.selectedIpMasterRec.businessUnit
                        };
                        this.ipMasterRelationSamplingService.saveUpdateIpSampleLevelList(params).then(data => {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element("#ipMasterRelationSamplingWarningMess").modal("show");
                            } else {
                                this.ipMasterRelationSamplingList.splice(this.selectedRelationIndex, 1);
                                this.selectedRelationIndex = this.selectedRelationIndex > 0 ? this.selectedRelationIndex - 1 : 0;
                                this.newRecIndex = 0;
                                this.orignalGridData = angular.copy(this.ipMasterRelationSamplingList);
                            }
                        });
                    }
                }
            });
        }
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let validData = true;
            let str = "";
            let errorMsg = "";
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    validData = false;
                    let element = this.getElementByBindValueForValidationOnly(errors[i].fieldName);
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", element) + '\n';
                } else if (errors[i].validationType == 'L') {
                    savedDataWarningMsgs.push( errors[i].fieldName );
                }
            }

            if (!validData) {
                // If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];
                this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // If there are Warnings, user must accept them to continue
                if (savedDataWarningMsgs && savedDataWarningMsgs.length) {
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "partNumber") {
            return this.vari[0].PART_NUMBER;
        }
        if (bindValue == "operationCode") {
            return this.vari[0].OPERATION_CODE;
        }
        return {};
    }

    showNextWarningMessage(savedDataWarningMsgs) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.vari[0].YES_NO_VARIABLE;
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
        }
    }

    saveData() {
        let dataGrid = getGridInstance( this.ipMasterRelationSamplingListGridContainer );
        let self = this;
        dataGrid.saveEditData().then( () => {
            self.saveToDatabase();
        });
    }

    validateSamplingData() {
        for (let i = 0;i < this.ipMasterRelationSamplingList.length;i++) {
            if (!this.ipMasterRelationSamplingList[i].planCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_PLAN_CODE;
                angular.element( "#ipMasterRelationSamplingWarningMess" ).modal( "show" );
                return false;
            } else if (!this.ipMasterRelationSamplingList[i].currLevel) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_CURRENT_LEVEL_BEFORE_CONTINUING;
                angular.element( "#ipMasterRelationSamplingWarningMess" ).modal( "show" );
                return false;
            } else if (!this.ipMasterRelationSamplingList[i].changeReason) {
                this.warningMessage = this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
        }
        return true;
    }

    checkForDuplicateSampling() {
        for (let i = 0;i < this.ipMasterRelationSamplingList.length;i++) {
            for (let j = 0;j < this.orignalGridData.length && this.ipMasterRelationSamplingList[i].ipMasterPk == 0;j++) {
                if ( this.orignalGridData[j].planCode == this.ipMasterRelationSamplingList[i].planCode) {
                    this.warningMessage = this.vari[0].DUPLICATE_PLAN_CODE_EXIST;
                    angular.element( "#ipMasterRelationSamplingWarningMess" ).modal( "show" );
                    return true;
                }
            }
        }
    }

    saveToDatabase () {
        let error = !this.validateSamplingData();
        if (!error) {
            error = this.checkForDuplicateSampling();
        }

        if (!error) {
            let editedSamplingLevelList = this.ipMasterRelationSamplingList.filter(item => (item.isEdited == "T" || item.ipMasterPk == 0) );
            let params = {
                "ipMaster":             this.domain.selectedIpMasterRec,
                "isCreating":           ( this.domain.selectedIpMasterRec.ipMasterPk != 0 && this.domain.selectedIpMasterRec.ipMasterPk > 0 ) ? false : true,
                "ipSampLevelList":      editedSamplingLevelList,
                "businessUnit":         this.domain.selectedIpMasterRec.businessUnit,
                "userAcceptedWarnings": this.userAcceptedAllWarnings
            };
            this.ipMasterRelationSamplingService.saveUpdateIpSampleLevelList(params).then(data =>{
                if ( data.message) {
                    if (data.message == 'ACTIVE_IP_MASTER_EXIST' || data.message == 'DEACTIVE_IP_MASTER_EXIST') {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element( "#ipMasterRelationSamplingWarningMess" ).modal( "show" );
                    } else {
                        this.handleValidationErrors(data.message);
                    }
                } else {
                    if (params.isCreating) {
                        this.domain.ipMasterRelGridData.push( data.ipMaster );
                        this.domain.currentIpMasterRelRecordIndex = this.domain.ipMasterRelGridData.length - 1;
                        this.domain.selectedIpMasterRec = data.ipMaster;
                        this.domain.originalRecord = angular.copy(this.domain.selectedIpMasterRec);
                        this.domain.recordCreationInProcess = false;
                        this.domain.dataChanged = false;
                        this.domain.deleteDisable =  false;
                        this.domain.createNewDisable =  false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationIndex = 0;
                        this.isGridDataModified = false;
                        this.newRecIndex = 0;
                    } else {
                        this.domain.dataChanged = false;
                        this.domain.deleteDisable =  false;
                        this.domain.createNewDisable =  false;
                        this.domain.saveDataDisable = true;
                        this.isGridDataModified = false;
                        this.loadGridData();
                    }
                    this.userAcceptedAllWarnings = false;
                }
            });
        }
    }

    getSamplingHistory() {
        if (this.domain.selectedIpMasterRec && this.domain.selectedIpMasterRec.ipMasterPk) {
            let params = {
                "ipMasterPk":   this.domain.selectedIpMasterRec.ipMasterPk,
                "businessUnit": this.domain.selectedIpMasterRec.businessUnit
            };
            this.ipMasterRelationSamplingService.getIpSampleLevelHistoryList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#ipMasterRelationSamplingWarningMess').modal('show');
                } else {
                    this.ipMasterRelationSamplingHistListGridConfig = this.samplingHistoryListGetGridConfig(this);
                    this.samplingHistoryList = data.ipSampleLevelHistList;
                    angular.element('#samplingAuditModal').modal('show');
                }
            });
        }
    }

    samplingHistoryListGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipMasterRelationSamplingService.getIpSampleLevelColumnsList( this.vari[0] );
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
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.samplingHistoryListGridContainer, self.samplingHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.samplingHistoryListGridContainer, self.samplingHistoryListGenericName, self.gridConfigList, self.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.samplingHistoryList );
        };
        return gridConfig;
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.ipmasterrelation.ipmasterrelationsampling") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordCreationInProcess && this.checkGoingToStateToSaveModifiedData()) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}

export default IpMasterRelationSamplingController;
