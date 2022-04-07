// LINT_TAG 4B38F57BEE28B683C5D8063649DBEFB05BC800A6B44E9067D26B0EEBC2C5CB46
'use strict';
import $log from 'hlog';
import { openExpiredSkillSearchForm } from '../../../../common/expiredSkillSearchForm/expiredSkillSearchForm.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';
import TmClassSchedulingController from '../tmClassScheduling.controller';
import GridController, { getGridInstance, getToolBarConfig, gridDeleteRow, gridGetRowIndexByKey, initGridStateStoring } from './../../../../grid/grid.controller';

class TmSchedulingController extends TmClassSchedulingController {
    constructor ( tmSchedulingService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmScheduling', dataService, tmclassschedulingdomain, tmSchedulingService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService );
        super.activate();
        this.tmSchedulingService = tmSchedulingService;
        this.domain = tmclassschedulingdomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.tmClassSchedulingListGridContainer = this.enums.TM_CLASS_SCHEDULING_LIST_GRID_CONTAINER;
        this.tmClassSchedulingListGenericName = this.enums.TM_SCHEDULING_LIST_GENERIC_NAME;
        this.tmClassSchedulingListData = [];
        this.newlyCreatedTmClassSchedulingListData = [];
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clickOkAction = null;
        this.$scope = $scope;
        this.selectedRelationOriginalData = {};
        this.findFormLoaded = {};
        console.log(`$compile ${JSON.stringify($compile)}`);
        this.$compile = $compile;

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadClassSchedulingList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#tmClassSchedulingWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.gridcanedit = this.isClassScheduleEditAllowed();
        this.loadClassSchedulingList();
        this.tmClassSchedulingListGridConfig = this.tmClassSchedulingSetGridConfig( this );
    }

    isReadOnlyScheduledConfirmedAttandenceColumn() {
        return this.domain.tmPwadmin && this.domain.tmPwadmin.editScaFields == 'F';
    }

    tmClassSchedulingSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getLocationCodeBinLocationGridColumns( this.vari[0], this.isReadOnlyScheduledConfirmedAttandenceColumn());
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info( 'onContentReady' );
            let dataGrid = getGridInstance( self.tmClassSchedulingListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();

            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if (col.dataField === 'personnelId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.personnelId) {
                            container.append(`${options.data.personnelId} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.gridcanedit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited)" ng-click="vm.openPersonnelIdFindFormModal(${options.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, cellInfo) => {
                        $("<div class='cell-findform-editbox'>")
                            .dxTextBox({
                                "value":          cellInfo.data.personnelId,
                                "onValueChanged": function(e) {
                                    let params = {
                                        "personnelId":  e.value,
                                        "businessUnit": self.userData.businessUnit,
                                        "ignoreFld":    ""
                                    };
                                    self.dataService.findPersonnelIdList(params).then(data =>{
                                        if (data.data.message) {
                                            self.warningMessage = data.data.message;
                                            self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                        } else {
                                            let personnelIdListGridData = data.data.personnelIdList ? data.data.personnelIdList.filter(element => element.personnelId) : [];
                                            if (personnelIdListGridData.length > 0) {
                                                let personnelIdData = personnelIdListGridData[0];
                                                cellInfo.data.personnelId = personnelIdData.personnelId;
                                                cellInfo.data.firstname = personnelIdData.firstname;
                                                cellInfo.data.lastname = personnelIdData.lastname;
                                                cellInfo.data.supervisor = personnelIdData.supervisor;
                                                cellInfo.data.loginId = personnelIdData.loginId;
                                            }
                                            self.domain.recordEdited = true;
                                            self.domain.saveDataDisable = false;
                                        }
                                    });
                                },
                            })
                            .appendTo(cellElement);
                        if (self.gridcanedit) {
                            cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited )" ng-click="vm.openPersonnelIdFindFormModal(${cellInfo.rowIndex})"></i>`)(self.$scope));
                        }
                    };
                }
                if ( col.dataField === 'attendance' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'A', "value": 'A' },
                            { "key": 'P', "value": 'P' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'testResults' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'P', "value": 'P' },
                            { "key": 'F', "value": 'F' },
                            { "key": 'N', "value": 'N' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'scheduled' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'confirmed' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        // gridConfig.onEditingStart = (e) => {
        //     $log.info('onEditingStart', e);
        //     let index = self.tmClassSchedulingListData.indexOf(e.data);
        //     console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
        //     if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.domain.currentSelectedRecord.businessUnit != self.userData.businessUnit) {
        //         e.cancel = true;
        //     }
        // };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let index = self.tmClassSchedulingListData.indexOf( e.data );
            if (self.domain.recordEdited == false) {
                self.selectedRelationOriginalData = angular.copy(self.tmClassSchedulingListData.indexOf( self.selectedRelationKey ));
            }
            if (self.domain.recordEdited == true && index != self.tmClassSchedulingListData.indexOf( self.selectedRelationKey )) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = ( e ) => {
            if ( e.rowType == 'data' ) {
                let index = self.tmClassSchedulingListData.indexOf( e.data );
                if (self.domain.recordEdited == true && index != self.tmClassSchedulingListData.indexOf( self.selectedRelationKey )) {
                    e.cancel = true;
                } else {
                    if (e.data) {
                        self.selectedRelationKey = e.data;
                        e.component.selectRows(e.data, false);
                    }
                }
                if (self.gridcanedit == true) {
                    self.disableDeleteButton = false;
                    if (this.domain.tmPwadmin.personnelAccess != 1) {
                        e.component.columnOption("personnelId", "allowEditing", this.newRelation);
                    }
                    e.component.columnOption("scheduled", "allowEditing", true);
                    e.component.columnOption("confirmed", "allowEditing", true);
                    e.component.columnOption("attendance", "allowEditing", true);
                    e.component.columnOption("testResults", "allowEditing", true);
                    e.component.columnOption("dateClassTaken", "allowEditing", true);
                    e.component.columnOption("testScore", "allowEditing", true);
                    e.component.columnOption("dateTested", "allowEditing", true);
                    this.allowEditingScheduledConfirmedAttandenceColumn(e);
                } else {
                    self.disableDeleteButton = true;
                    e.component.columnOption("personnelId", "allowEditing", false);
                    e.component.columnOption("scheduled", "allowEditing", false);
                    e.component.columnOption("confirmed", "allowEditing", false);
                    e.component.columnOption("attendance", "allowEditing", false);
                    e.component.columnOption("testResults", "allowEditing", false);
                    e.component.columnOption("dateClassTaken", "allowEditing", false);
                    e.component.columnOption("testScore", "allowEditing", false);
                    e.component.columnOption("dateTested", "allowEditing", false);
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );

            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'personnelId' ) {
                    e.editorElement.addClass( "uppercase" );
                }
            }

            e.editorOptions.disabled = e.parentType == "dataRow" && e.dataField == "reasonForAbsence" && e.row.data.attendance != "A";
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info('onValueChanged', args);
                    if (e.dataField == "personnelId") {
                        e.row.data.personnelId = args.value;
                    } else if (e.dataField == 'scheduled') {
                        e.row.data.scheduled = args.value;
                    } else if (e.dataField == 'confirmed') {
                        e.row.data.confirmed = args.value;
                    } else if (e.dataField == "attendance") {
                        e.row.data.attendance = args.value;
                    } else if (e.dataField == 'dateClassTaken') {
                        e.row.data.dateClassTaken = args.value;
                    } else if (e.dataField == 'testScore') {
                        e.row.data.testScore = args.value;
                    } else if (e.dataField == "dateTested") {
                        e.row.data.dateTested = args.value;
                    } else if (e.dataField == 'testResults') {
                        e.row.data.testResults = args.value;
                    } else if (e.dataField == 'reasonForAbsence') {
                        e.row.data.reasonForAbsence = args.value;
                    }
                    if (self.domain.recordEdited == false) {
                        self.selectedRelationKey = e.row.data;
                        e.component.selectRows(self.selectedRelationKey, false);
                    }
                    self.domain.recordEdited = true;
                    self.domain.saveDataDisable = false;
                };
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
            $log.info( 'onSelectionChanged', e );
            if (!self.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                self.selectedRelationKey = key;
            } else {
                e.component.selectRowsByIndexes( self.tmClassSchedulingListData.indexOf(self.selectedRelationKey) );
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = true;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.deleteRelation(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.tmClassSchedulingListGridContainer, self.tmClassSchedulingListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmClassSchedulingListGridContainer, self.tmClassSchedulingListGenericName, self.tmClassSchedulingListGridConfig, self.vari[0], self.qyeryButton, gridConfig.columns );
        };
        return gridConfig;
    }

    loadClassSchedulingList () {
        this.screenIsViewOnly = false;
        if (this.domain.currentSelectedRecord) {
            this.tmClassSchedulingListData = angular.copy( this.domain.currentSelectedRecord.tmSchedulingDTO );
        }
        this.originalClassSchedulingData = angular.copy( this.tmClassSchedulingListData );
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||  this.domain.viewOnly ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        this.updateHeaderData();
    }

    // openBinLocationFindForm(rowIndex) {
    //     let grid = getGridInstance(this.tmClassSchedulingListGridContainer);
    //     let binKey = grid.getKeyByRowIndex(rowIndex);
    //     if (!this.domain.recordEdited || binKey == this.selectedRelationKey) {
    //         this.binKey = binKey;
    //         this.findFormLoaded.tipbinlocationfindform = true;
    //         this.timeout(() => {
    //             angular.element("#binLocationQuery").modal("show");
    //             openBinLocationFindForm(this);
    //         }, 0);
    //     }
    // }

    // binLocFindFormGridClickOK(selectedRow) {
    //     angular.element('#binLocationQuery').modal('hide');
    //     if (selectedRow && selectedRow[0].binLocationCode) {
    //         let grid = getGridInstance(this.tmClassSchedulingListGridContainer);
    //         let rows = grid.getVisibleRows();
    //         rows[grid.getRowIndexByKey(this.binKey)].data.binLocationCode = selectedRow[0].binLocationCode;
    //     }
    // }

    createNewRelation (record) {
        let entry = {
            "businessUnit":    this.userData.businessUnit,
            "dateAdded":       new Date(),
            "personnelId":     record ? record.personnelId : "",
            "lastname":        record ? record.lastname : "",
            "firstname":       record ? record.firstname : "",
            "trainingClassSn": this.domain.currentSelectedRecord.trainingClassSn,
            "scheduled":       "F",
            "confirmed":       "F",
            "attachmentGrp":   0,
            "classScheduleSn": 0,
            "reasonModified":  "I",
            "revision":        0
        };
        this.tmClassSchedulingListData.push(entry);
        this.newlyCreatedTmClassSchedulingListData.push(entry);
        this.selectedRelationKey = entry;
        this.newRelation = true;
        this.domain.recordIsEdited();
        let dataGrid = getGridInstance( this.tmClassSchedulingListGridContainer );
        dataGrid.selectRowsByIndexes( this.tmClassSchedulingListData.length - 1 );
    }

    saveData() {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.tmClassSchedulingListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let locList = [];
                locList.push(keyData);
                if (!this.selectedRelationKey.dateAdded) {
                    this.selectedRelationKey.dateAdded = new Date();
                }
                if (this.objectIsEmpty(this.newlyCreatedTmClassSchedulingListData)) {
                    this.domain.currentSelectedRecord.tmSchedulingDTO = [ this.selectedRelationKey ];
                } else {
                    this.domain.currentSelectedRecord.tmSchedulingDTO = this.newlyCreatedTmClassSchedulingListData;
                }
                this.domain.currentSelectedRecord.numRegistered = this.tmClassSchedulingListData.length;
                this.domain.currentSelectedRecord.newRelationInserted = this.newRelation;
                let params = {
                    "tmClassScheduleDTO": this.domain.currentSelectedRecord,
                    "businessUnit":       this.userData.businessUnit,
                    "isClassUpdated":     false
                };
                let repeatCount = 0;
                let personnelPresentWithReasonForAbsence = false;
                for (var i = 0; i < this.tmClassSchedulingListData.length; i++) {
                    if (this.tmClassSchedulingListData[i].personnelId == keyData.personnelId) {
                        repeatCount++;
                    }
                    if (this.tmClassSchedulingListData[i].attendance == 'P' && !this.isNullOrEmpty(this.tmClassSchedulingListData[i].reasonForAbsence)) {
                        personnelPresentWithReasonForAbsence = true;
                    }
                }
                if (repeatCount <= 1 && keyData.personnelId && keyData.personnelId != "") {
                    if (personnelPresentWithReasonForAbsence) {
                        this.warningMessage = this.vari[0].REASON_FOR_ABSENCE_ONLY_ALLOWED_IF_PERSONNEL_IS_ABSENT_FROM_THE_CLASS;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    }
                    this.convertDateBackToDbCompatible(params.tmClassScheduleDTO);
                    this.saveUpdateClassScheduling(params).then(data => {
                        if (data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                            if (data.message != 'CANCELING_DUPLICATE_PERSONNEL_ID_EXIST' && data.message != 'PLEASE_ENTER_A_VALID_PERSONNEL_ID') {
                                this.tmClassSchedulingListData = angular.copy(this.originalClassSchedulingData);
                                this.domain.recordEdited = false;
                                this.domain.saveDataDisable = true;
                                this.newlyCreatedTmClassSchedulingListData = [];
                            } else if (data.message == 'CANCELING_DUPLICATE_PERSONNEL_ID_EXIST') {
                                this.tmClassSchedulingListData = angular.copy(data.tmClassScheduleDTO[0].tmSchedulingDTO);
                                this.originalClassSchedulingData = angular.copy(this.tmClassSchedulingListData);
                                this.domain.recordEdited = false;
                                this.domain.saveDataDisable = true;
                                this.newlyCreatedTmClassSchedulingListData = [];
                                this.selectedRelationKey = null;
                                this.newRelation = false;
                                this.updateHeaderData();
                                this.domain.currentGridResults[this.domain.currentRecordIndex] = angular.copy(data.tmClassScheduleDTO[0]);
                            }
                        } else {
                            this.tmClassSchedulingListData = angular.copy(data.tmClassScheduleDTO[0].tmSchedulingDTO);
                            this.originalClassSchedulingData = angular.copy(this.tmClassSchedulingListData);
                            this.domain.recordEdited = false;
                            this.domain.saveDataDisable = true;
                            this.newlyCreatedTmClassSchedulingListData = [];
                            this.selectedRelationKey = null;
                            this.newRelation = false;
                            this.updateHeaderData();
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = angular.copy(data.tmClassScheduleDTO[0]);
                        }
                        this.domain.currentSelectedRecord.tmSchedulingDTO = angular.copy(this.originalClassSchedulingData);
                        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                    });
                } else if (repeatCount > 1) {
                    this.warningMessage = this.vari[0].DUPLICATE_PERSONNEL_ID_EXIST;
                    angular.element("#tmClassSchedulingWarningModal").modal("show");
                    this.domain.currentSelectedRecord.tmSchedulingDTO = angular.copy(this.originalClassSchedulingData);
                } else if (!keyData.personnelId || keyData.personnelId == "") {
                    this.warningMessage = this.vari[0].PERSONNEL_ID_CAN_NOT_BE_BLANK;
                    angular.element("#tmClassSchedulingWarningModal").modal("show");
                    this.domain.currentSelectedRecord.tmSchedulingDTO = angular.copy(this.originalClassSchedulingData);
                }
            });
        }
    }

    triggerDeleteRelation () {
        let dataGrid = getGridInstance( this.tmClassSchedulingListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.tmClassSchedulingListGridContainer, row );
                gridDeleteRow( self.tmClassSchedulingListGridContainer, rIndex );
            } );
        }
    }

    deleteRelation (record) {
        if (this.domain.recordEdited) {
            this.domain.currentSelectedRecord.tmSchedulingDTO = [ record ];
            let params = {
                "isDeleting":         true,
                "tmClassScheduleDTO": this.domain.currentSelectedRecord,
                "businessUnit":       this.userData.businessUnit,
                "isClassUpdated":     false
            };
            this.saveUpdateClassScheduling(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#tmClassSchedulingWarningModal").modal("show");
                } else {
                    this.domain.currentSelectedRecord.tmSchedulingDTO = data.tmClassScheduleDTO[0].tmSchedulingDTO;
                    this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                    this.tmClassSchedulingListData = data.tmClassScheduleDTO[0].tmSchedulingDTO;
                    this.originalClassSchedulingData = angular.copy(this.tmClassSchedulingListData);
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = null;
                    this.newRelation = false;
                    this.updateHeaderData();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.tmClassSchedulingListData = angular.copy(this.originalClassSchedulingData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.newlyCreatedTmClassSchedulingListData = [];
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.tmClassSchedulingListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    saveUpdateClassScheduling(params) {
        return this.dataService.saveUpdateClassScheduling(params).then(result => result.data);
    }

    getLocationCodeBinLocationGridColumns(lang, readOnlyScaFields) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'personnelId',
                "dataType":     'string',
                "caption":      lang.PERSONNEL_ID,
                "allowEditing": this.domain.tmPwadmin.personnelAccess != 1
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'lastname',
                "dataType":     'string',
                "caption":      lang.LAST_NAME
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'firstname',
                "dataType":     'string',
                "caption":      lang.FIRST_NAME
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateAdded',
                "dataType":     'date',
                "caption":      lang.DATE_ADDED
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'scheduled',
                "dataType":     'string',
                "caption":      lang.SCHEDULED
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'confirmed',
                "dataType":     'string',
                "caption":      lang.CONFIRM
            },
            {
                "allowEditing": !readOnlyScaFields,
                "alignment":    'center',
                "dataField":    'attendance',
                "dataType":     'string',
                "caption":      lang.ATTENDANCE
            },
            {
                "alignment":    'center',
                "dataField":    'reasonForAbsence',
                "dataType":     'string',
                "caption":      lang.REASON_FOR_ABSENCE,
                "allowEditing": this.domain.tmPwadmin && this.domain.tmPwadmin.editReasonForAbsence == 'T' && this.userData.menuAccessMap.TMtsScheduling671 && this.userData.menuAccessMap.TMtsScheduling671.accessType === 'E'
            },
            {
                "alignment": 'center',
                "dataField": 'dateClassTaken',
                "dataType":  'date',
                "caption":   lang.DATE_CLASS_TAKEN
            },
            {
                "alignment": 'center',
                "dataField": 'testScore',
                "dataType":  'string',
                "caption":   lang.TEST_SCORE
            },
            {
                "alignment": 'center',
                "dataField": 'dateTested',
                "dataType":  'date',
                "caption":   lang.DATE_TESTED
            },
            {
                "alignment": 'center',
                "dataField": 'testResults',
                "dataType":  'string',
                "caption":   lang.TEST_RESULTS
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supervisor',
                "dataType":     'string',
                "caption":      lang.SUPERVISOR
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateSkillObtained',
                "dataType":     'date',
                "caption":      lang.DATE_SKILL_OBTAINED
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateSkillExpires',
                "dataType":     'date',
                "caption":      lang.DATE_SKILL_EXPIRES
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateExtended',
                "dataType":     'date',
                "caption":      lang.DATE_EXTENDED
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang.BUSINESS_UNIT,
            }
        ];
        return columns;
    }

    updateHeaderData() {
        this.numRegisted = 0;
        this.numScheduled = 0;

        if (this.tmClassSchedulingListData) {
            this.numRegisted = this.tmClassSchedulingListData.length;
            this.numScheduled = this.tmClassSchedulingListData.filter(row => row.scheduled == 'T').length;
        }
    }

    openPersonnelIdFindFormModal(index) {
        if (this.newRelation && (this.domain.recordEdited == false || index === this.tmClassSchedulingListData.indexOf( this.selectedRelationKey ))) {
            this.findFormLoaded.tippersonnelidfindform = true;
            this.timeout(() => {
                let datagrid = getGridInstance(this.tmClassSchedulingListGridContainer);
                this.gridDataKey = datagrid.getKeyByRowIndex(index);

                angular.element("#personnelIdQuery").modal("show");
                openPersonnelIdFindForm(this, false);
            }, 0);
        }
    }

    personnelIdFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.gridDataKey.personnelId = selectedRow.personnelId;
            this.gridDataKey.firstname = selectedRow.firstname;
            this.gridDataKey.lastname = selectedRow.lastname;
            this.gridDataKey.loginId = selectedRow.loginId;
            this.gridDataKey.supervisor = selectedRow.supervisor;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        }
    }

    openExpiredSkillSearchFormModal() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.skillLevel) {
            this.findFormLoaded.tipexpiredskillsearchform = true;
            this.timeout(() => {
                angular.element("#expiredSkillSearchQuery").modal("show");
                openExpiredSkillSearchForm(this, this.domain.currentSelectedRecord.skillLevel, this.domain.currentSelectedRecord.skillDesc, this.domain.currentSelectedRecord.businessUnit, true);
            }, 0);
        } else {
            this.warningMessage = this.vari[0].SKILL_LEVEL_MUST_BE_ENTERTED_ON_CLASS_TAB;
            angular.element("#tmClassSchedulingWarningModal").modal("show");
        }
    }

    expiredSkillSearchFormGridClickOK(selectedListRow) {
        this.newlyCreatedTmClassSchedulingListData = [];
        if (selectedListRow) {
            for (let i = 0; i < selectedListRow.length; i++) {
                this.createNewRelation(selectedListRow[i]);
            }
        }
        angular.element("#expiredSkillSearchQuery").modal("hide");
    }

    isClassScheduleEditAllowed() {
        return !this.isScreenReadOnly() && this.userData.menuAccessMap.TMtsScheduling671 && this.userData.menuAccessMap.TMtsScheduling671.accessType === 'E';
    }

    allowEditingReasonForAbsence (e) {
        if (e.data && e.rowType == 'data' && e.column.dataField == 'reasonForAbsence') {
            let hasEditAccess = this.domain.tmPwadmin && this.domain.tmPwadmin.editReasonForAbsence == 'T';
            e.component.columnOption("reasonForAbsence", "allowEditing", ((e.data.attendance == 'A') && hasEditAccess));
        }
    }

    isScheduledConfirmedOrAttendanceColumn(columnName) {
        return columnName == 'scheduled' || columnName == 'confirmed' || columnName == 'attendance';
    }

    allowEditingScheduledConfirmedAttandenceColumn (e) {
        if (e.data && e.rowType === 'data' && this.isReadOnlyScheduledConfirmedAttandenceColumn()
            && (this.isScheduledConfirmedOrAttendanceColumn(e.column.dataField))) {
            e.component.columnOption(e.column.dataField, "allowEditing", false);
        }
    }
}

export default TmSchedulingController;
