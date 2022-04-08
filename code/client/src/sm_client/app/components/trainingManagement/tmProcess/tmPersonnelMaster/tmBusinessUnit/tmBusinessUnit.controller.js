// LINT_TAG C7C4EC6F86A6B68658B50D2580806A3DC2297F431A8DC380BC277DD44693B979
'use strict';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from './../../../../grid/grid.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openJobCodeFindForm } from '../../../../common/jobCodeFindForm/jobCodeFindForm.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openPersonnelIdFindForm } from '../../../../common/personnelIdFindForm/personnelIdFindForm.controller';

class TmBusinessUnitController extends TmPersonnelMasterController {
    constructor ( tmBusinessUnitService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmBusinessUnit', dataService, tmpersonnelmasterdomain, tmBusinessUnitService, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmBusinessUnitService = tmBusinessUnitService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.warningMessOkClickAction = null;
        this.tmBusinessUnitListGridContainer = this.enums.TM_PERSONNEL_MASTER_BU_GRID_CONTAINER;
        this.tmBusinessUnitListGenericName = this.enums.TM_PERSONNEL_MASTER_BU_GRID_GENERIC_NAME;
        this.tmBusinessUnitListData = [];
        this.saveJobDataDisable = true;
        this.jobRecordEdited = false;
        //this.domain.currentRecord = {};
        this.findFormLoaded = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.domain.currentRecord = angular.copy(this.domain.currentSelectedRecord);
            this.loadBusinessUnitData();
        }

        // if (this.domain.recordEdited) {
        //     this.domain.currentRecord = {
        //     };
        // }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.domain.currentRecord = angular.copy(self.domain.currentSelectedRecord);
            self.loadBusinessUnitData();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.domain.currentRecord);
            self.domain.recordEdited = false;
        } );
        $scope.$on( 'SAVE_JOB_DATA', function ( ) {
            self.saveJobData();
        } );

        $scope.$on( 'ERROR_ON_SAVE', function ( event, arg ) {
            self.warningMessage = self.vari[0][arg];
        } );

        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.domain.currentRecord = self.domain.newRecord ? [] : angular.copy(self.domain.currentSelectedRecord);
            self.tmBusinessUnitListData = self.domain.newRecord ? [] : angular.copy(self.domain.currentRecord.tmpersonnelJobDTO);
            self.convertDate(self.domain.currentRecord);
            self.cancelData();
            self.scope.$apply();
            self.domain.recordEdited = false;
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.domain.currentRecord = [];
            self.domain.currentRecord = {
                "businessUnit":   self.userData.businessUnit,
                "RStatus":        "A",
                "validDl":        "F",
                "devPlanCreated": "F",
            };
            if (self.domain.tmPwadmin.personnelAccess == 1 && !self.isNullOrEmpty(self.userData.deptResp)) {
                self.domain.currentRecord.deptNum = self.userData.deptResp;
            }
            self.tmBusinessUnitListData = [];
            self.domain.currentSelectedRecord = self.domain.currentRecord;
            self.domain.recordEdited = true;
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.domain.currentRecord = angular.copy(self.domain.currentSelectedRecord);
            self.convertDate(self.domain.currentRecord);
            self.scope.$apply();
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState ) {
            if ( self.domain.recordEdited && !toState.name.includes("app.trainingmanagement.tmpersonnelmaster.personnelmaster")) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessTmClass').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
        this.loadData();
    }

    loadWorkShiftData() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = 'A';
        params.includeChild = false;
        this.dataService.getWorkShiftsForCodeMaintenance(params).then( result => {
            let data = result.data;
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessTmClass').modal('show');
            } else {
                this.workShifts = data.workShiftList.map( item => item.workShift);
            }
        });
    }

    convertDate(record) {
        if (this.domain.currentRecord) {
            this.domain.currentRecord.dateModified = ((record && record.dateModified) ? this.dateToFrmtDateDetailedCorrectHours( record.dateModified ) : null);
        }
    }

    loadBusinessUnitData() {
        //this.domain.currentRecord = angular.copy(this.domain.currentSelectedRecord);
        this.tmBusinessUnitListData = ((this.domain.currentRecord) ? this.domain.currentRecord.tmpersonnelJobDTO : (
            (this.domain.currentSelectedRecord) ?  angular.copy(this.domain.currentSelectedRecord.tmpersonnelJobDTO) : []));
        this.originalTmBusinessUnitListData = angular.copy( this.tmBusinessUnitListData );
        this.convertDate(this.domain.currentRecord);
    }

    loadData() {
        this.loadWorkShiftData();
        this.gridcanedit = this.domain.currentSelectedRecord && !this.domain.viewOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadBusinessUnitData();
        this.tmBusinessUnitListGridConfig = this.tmClassSchedulingSetGridConfig( this );
    }

    tmClassSchedulingSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getTmBusinessUnitGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.allowColumnReordering = true;
        gridConfig.height = 350;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance( self.tmBusinessUnitListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();

            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'jobCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.jobCode) {
                            container.append(`${options.data.jobCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly()) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openJobCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.jobCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.jobRecordEdited = true;
                                    self.saveJobDataDisable = false;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly()) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openJobCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        // gridConfig.onEditingStart = (e) => {
        //     let index = self.tmBusinessUnitListData.indexOf(e.data);
        //     console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
        //     if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.domain.currentSelectedRecord.businessUnit != self.userData.businessUnit) {
        //         e.cancel = true;
        //     }
        // };

        gridConfig.onEditingStart = ( e ) => {
            var index = self.tmBusinessUnitListData.indexOf( e.data );
            if (self.jobRecordEdited == true && index != self.tmBusinessUnitListData.indexOf( self.selectedRelationKey )) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = ( e ) => {
            if (self.jobRecordEdited == false) {
                e.component.selectRowsByIndexes(e.rowIndex);
                if (e.data) {
                    e.component.columnOption("jobCode", "allowEditing", false);
                }
            } else {
                if (e.data) {
                    e.component.columnOption("jobCode", "allowEditing", true);
                }
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            if ( e.dataField == "jobCode"  && e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data.jobCode = args.value;
                    self.jobRecordEdited = true;
                    self.saveJobDataDisable = false;
                };
            }

            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'jobCode' ) {
                    e.editorElement.addClass( "uppercase" );
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if (!self.jobRecordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                self.selectedRelationKey = key;
            } else {
                e.component.selectRowsByIndexes( self.tmBusinessUnitListData.indexOf(self.selectedRelationKey) );
            }
        };
        // gridConfig.onRowRemoved = (e) => {
        //     self.selectedRelationKey = null;
        //     self.deleteRelation(e.data);
        // };
        gridConfig.stateStoring = initGridStateStoring( self, self.tmBusinessUnitListGridContainer, self.tmBusinessUnitListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmBusinessUnitListGridContainer, self.tmBusinessUnitListGenericName, self.tmBusinessUnitListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    //Find Form Start
    openJobCodeFindForm(index) {
        let datagrid = getGridInstance(this.tmBusinessUnitListGridContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.tmBusinessUnitListData);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
        this.findFormLoaded.tipjobcodefindform = true;
        if (this.gridKey && !this.gridKey.tmPersonnelBumJobPk) {
            this.timeout(() => {
                angular.element("#jobCodeQuery").modal('show');
                openJobCodeFindForm(this);
            }, 0);
        }
    }

    jobCodeFindFormGridClickOK(data) {
        angular.element("#jobCodeQuery").modal('hide');
        if (data && data[0]) {
            this.gridKey.jobCode = data[0].jobCode;
            this.gridKey.jobCodeDesc = data[0].jobCodeDesc;
            this.gridKey.origBusinessUnit = data[0].businessUnit;
            this.jobRecordEdited = true;
            this.saveJobDataDisable = false;
        }
    }

    getTmBusinessUnitGridColumns(lang) {
        let columns = [
            {
                "allowEditing":    !this.isScreenReadOnly(),
                "alignment":       'center',
                "dataField":       'jobCode',
                "dataType":        'string',
                "caption":         lang.JOB_CODE,
                "validationRules": this.isJobCodeRequired() ? [ { "type": "required" } ] : undefined,
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'jobCodeDesc',
                "dataType":     'string',
                "caption":      lang.DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "dataType":     'string',
                "caption":      lang.BUSINESS_UNIT
            },

        ];
        return columns;
    }

    isJobCodeRequired() {
        return this.domain.tmSetup && "VL".includes(this.domain.tmSetup.jobCodeValidate);
    }

    createNewRelation () {
        let entry = {
            "jobCode":          this.domain.currentSelectedRecord.jobCode,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit,
            "pisn":             this.domain.currentSelectedRecord.pisn
        };
        this.tmBusinessUnitListData.push(entry);
        this.selectedRelationKey = entry;
        this.newRelation = true;
        this.jobRecordIsEdited();
        let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
        dataGrid.selectRowsByIndexes( this.tmBusinessUnitListData.length - 1 );
    }

    triggerDeleteRelation () {
        // let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
        // let selectedRows = dataGrid.getSelectedRowsData();
        // this.setSelectedDataIndex(selectedRows[0] ? selectedRows[0] : null);
        // if ( selectedRows && this.domain.currentSelectedRecord ) {
        //     let rowKeys = dataGrid.getSelectedRowKeys();
        //     let self = this;
        //     angular.forEach( rowKeys, ( row, key ) => {
        //         let rIndex = gridGetRowIndexByKey( self.tmBusinessUnitListGridContainer, row );
        //         self.jobRecordEdited = true;
        //         gridDeleteRow( self.tmBusinessUnitListGridContainer, rIndex );
        //     } );
        // }
        this.setSelectedDataIndex(this.selectedRelationKey ? this.selectedRelationKey : null);
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (!this.newRelation) {
                        this.deleteRelation(this.selectedRelationKey);
                    } 
                }
            });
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

    saveJobData () {
        if ( this.jobRecordEdited ) {
            let dataGrid = getGridInstance(this.tmBusinessUnitListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let jobList = [];
                jobList.push(keyData);
                let params = {
                    "tmpersonnelJobDTO": jobList,
                    "businessUnit":      this.userData.businessUnit,
                    "loginId":           this.domain.currentSelectedRecord.loginid,
                    "pisn":              this.domain.currentSelectedRecord.pisn
                };
                let repeatCount = 0;
                for (var i = 0; i < this.tmBusinessUnitListData.length; i++) {
                    if (this.tmBusinessUnitListData[i].jobCode == keyData.jobCode) {
                        repeatCount++;
                    }
                }
                if (repeatCount <= 1) {
                    this.savePersonnelToJobCodeRelation(params);
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_JOB_CODE_EXIST;
                    angular.element("#warningMessTmClass").modal("show");
                }
            });
        }
    }

    savePersonnelToJobCodeRelation(params) {
        this.saveOrUpdatePersonnelJobCode(params).then(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                if (data.jobCodeValidationType == "L") {
                    this.messageDialogBoxService.show(message.replace("%1%", "Job Code"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(clickedButton => {
                            if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.savePersonnelToJobCodeRelation({
                                    ...params,
                                    "acceptWarning": true
                                });
                            }
                        });
                } else if (data.jobCodeValidationType) {
                    this.messageDialogBoxService.show(message.replace("%1%", "Job Code"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message == 'WARN_INSERT_PERSONNEL_TO_SKILL_RELATION') {
                        let message = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(clickedButton => {
                                if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.savePersonnelToJobCodeRelation({
                                        ...params,
                                        "acceptInsertSkillRelationWarning": true
                                    });
                                }
                            });
                    } else {
                        this.warningMessage = message;
                        angular.element("#warningMessTmClass").modal("show");
                    }
                }
            } else {
                this.tmBusinessUnitListData = data.tmpersonnelJobDTO;
                this.originalTmBusinessUnitListData = angular.copy(this.tmBusinessUnitListData);
                this.newRelation = false;
                this.saveData(this.domain.currentRecord);
                this.saveCancelJob();
            }
        });
    }

    saveOrUpdatePersonnelJobCode(params) {
        return this.dataService.saveOrUpdatePersonnelJobCode(params).then(result => result.data);
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.tmBusinessUnitListData = angular.copy(this.originalTmBusinessUnitListData);
        this.jobRecordEdited = false;
        this.saveJobDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
        dataGrid.refresh();
    }

    selectRecordAfterDelete() {
        if (this.selectedDataIndex == this.tmBusinessUnitListData.length) {
            this.selectedDataIndex--;
        }
        if (this.selectedDataIndex > -1) {
            this.timeout(()=>{
                let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
                dataGrid.selectRowsByIndexes(this.selectedDataIndex);
                dataGrid.refresh();
            }, 100);
            this.selectedRelationKey = this.tmBusinessUnitListData[ this.selectedDataIndex ];
        } else {
            this.selectedRelationKey = null;
            this.timeout(()=>{
                let dataGrid = getGridInstance( this.tmBusinessUnitListGridContainer );
                dataGrid.refresh();
            }, 100);
        }
    }

    setSelectedDataIndex(record) {
        if (!record) {
            return;
        }
        this.selectedDataIndex = this.tmBusinessUnitListData.findIndex( data => data.tmJobCodePk == record.tmJobCodePk);
    }

    deleteRelation (record) {
        let locList = [];
        locList.push(record);
        let params = {
            "isDeleting":        true,
            "tmpersonnelJobDTO": locList,
            "businessUnit":      this.userData.businessUnit,
            "loginId":           this.domain.currentSelectedRecord.loginid,
            "pisn":              this.domain.currentSelectedRecord.pisn
        };
        this.deletePersonnelJobCode(params);
    }

    deletePersonnelJobCode (params) {
        this.saveOrUpdatePersonnelJobCode(params).then(data => {
            if (data.message == "WARN_DELETE_JOB_CODE") {
                let message = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(clickedButton => {
                        if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.deletePersonnelJobCode({
                                ...params,
                                "acceptDeleteWarning": true
                            });
                        }
                    });
            } else if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element("#warningMessTmClass").modal("show");
            } else {
                this.tmBusinessUnitListData = data.tmpersonnelJobDTO;
                this.originalBinRelationData = angular.copy(this.tmBusinessUnitListData);
                this.domain.currentRecord.tmpersonnelJobDTO = angular.copy(this.originalBinRelationData);
                this.selectRecordAfterDelete(this.selectedDataIndex);
                this.saveData(this.domain.currentRecord);

                //this.selectedRelationKey = null;
                this.newRelation = false;
                this.saveCancelJob();
            }
        });
    }

    valChanged () {
        this.domain.setCurrentModified();
    }

    auditTrailBtnClicked() {
        this.scope.$emit("OPEN_AUDIT_TRAIL");
    }

    openLocationCodeFindForm() {
        this.findFormLoaded.tiplocationfindform = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            let findFormParams = {};
            findFormParams.moduleType = "TM";
            openLocationFindForm(this, findFormParams, false);
        }, 0);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.domain.currentRecord.locationCode = data[0].locateCode;
        this.domain.recordIsEdited();
    }

    openSupplierFindForm() {
        this.findFormLoaded.tipsupplierfindform = true;
        this.timeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.domain.currentRecord.supplier = selectedRow.supplierNumber;
            this.domain.recordIsEdited();
        }
        angular.element('#supplierQuery').modal('hide');
    }

    instructorTypeChanged() {
        this.domain.recordIsEdited();
        this.domain.currentRecord.instructorType != 'E' ? this.domain.currentRecord.supplier = '' : true;
    }
    instructorChanged() {
        this.domain.recordIsEdited();
        this.domain.currentRecord.instructor == 'F' ? this.domain.currentRecord.supplier = '' : true;
    }

    personalMasterFindForm() {
        this.findFormLoaded.tippersonnelidfindform = true;
        this.timeout(() => {
            angular.element('#personnelIdQuery').modal('show');
            openPersonnelIdFindForm(this);
        }, 0);
    }

    personnelIdFindFormGridClickOK(row) {
        if (row.personnelId) {
            this.domain.currentRecord.supervisor = row.personnelId;
            this.domain.recordIsEdited();
        }
        angular.element('#personnelIdQuery').modal('hide');
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        this.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            if (!this.isNullOrEmpty(fieldData) && type != null) {
                let params = {
                    "drilldownValue":  "",
                    "drilldownValue2": fieldData,
                    "businessUnit":    this.userData.businessUnit,
                    "drilldownType":   type
                };
                showInfoDrilldown(this, caption, params);
            }
        }, 0);
    }

    jobRecordIsEdited() {
        this.jobRecordEdited = true;
        this.saveJobDataDisable = false;
    }

    saveCancelJob() {
        this.jobRecordEdited = false;
        this.saveJobDataDisable = true;
    }
}

export default TmBusinessUnitController;
