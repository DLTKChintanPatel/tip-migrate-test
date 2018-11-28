// LINT_TAG 477D1FC594A2BB7CCD517A1846D18DD7E4CBDF81CF914C4542C08CF70321D1B6
'use strict';
import $log from 'hlog';
import DMCategoryController from './../dmCategory.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openNcTaskCodeFindForm } from '../../../common/ncTaskCodeFindForm/ncTaskCodeFindForm.controller';

class DMCategoryFormViewController extends DMCategoryController {
    constructor(dmCategoryFormViewService, dataService, $state, dmcategorydomain, $stateParams, $q, $scope, $location, $timeout, dmcategoryservice) {
        super('dmCategoryFormView', dataService, dmcategorydomain, dmCategoryFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.dmCategoryFormViewService = dmCategoryFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dmCategoryService = dmcategoryservice;
        this.domain = dmcategorydomain;
        this.templateTaskCodeGridData = [];

         // this.gridDataCopyBeforeInserting = [];
         if (this.domain.selectedTemplateName) {
            this.dataObject = this.domain.selectedTemplateName;
            this.dataObject.dateModified = this.frmtDateToDate(this.dataObject.dateModified);
        }
        if (!this.domain.templateNameList) {
            this.domain.templateNameList = [];
        }
        if (this.domain.taskPlanTemplateNameData && this.domain.taskPlanTemplateNameData.length > 0) {
            this.templateTaskCodeGridData = this.domain.taskPlanTemplateNameData;
        } else if(this.domain.selectedTemplateName) {
            this.loadTaskCodeTemplateData();
        }
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        
        super.activate();
        
        let self = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.setUserAccess();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.saveFormData();
            console.log('save: ' + 'dmCategoryFormView');
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.cancelChanges();
            self.templateTaskCodeGridData = self.curruntGridDataCopy;
        } );
        $scope.$on( 'CREATE_RECORD', function ( event, arg ) {
            self.initNew();
        } );
        $scope.$on( 'DELETE_RECORD', function ( event, arg ) {
            // self.deleteCustomElement();
        } );
        $scope.$on('TEMPLATE_NAME_CHANGED', function (event, arg) {
            self.templateTaskCodeGridData = self.domain.taskPlanTemplateNameData;
            if (self.templateTaskCodeGridData && self.templateTaskCodeGridData.length > 0) {
                self.selectedTaskCodeIndex = 0;
                self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedTaskCode, false);
                self.getTaskCodeNotesData(self.selectedTaskCode);
            }
            self.dataObject = self.domain.selectedTemplateName;
            self.dataObject.dateModified = self.frmtDateToDate(self.dataObject.dateModified);
            self.taskCodeDataEdited = false;
        });

        if (this.redirectToState == 'new') {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = false;
        if(this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = this.screenIsViewOnly? true : false;
        } else {
            // empty record
            this.domain.deleteDisable = true;
            if (this.isNew) {
                this.screenIsViewOnly = false;
                this.domain.createNewDisable = true;
                
            } else {
                this.screenIsViewOnly = true;
                this.domain.createNewDisable = false;
            }
        }
        if (this.domain.viewOnly) {
            this.screenIsViewOnly = true;
        }
    }
    saveRecord(record) {
        // let idx = this.domain.saveDmCategoryDataGridData.findIndex( function(elem) {
        //     return (elem.saveDmCategoryData == record.saveDmCategoryData && elem.businessUnit == record.businessUnit);
        // });
        let done = false;
        let params = angular.copy(record);
        return this.dataService.saveDmCategoryData(params).then( data => {
            $log.info("saveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (done) {
                    if (idx < 0) {
                        let newrec = angular.copy(record);
                        this.domain.saveDmCategoryDataGridData.push(newrec);
                        this.domain.currentSelectedRecord = newrec;
                        this.domain.currentRecordIndex = this.domain.saveDmCategoryDataGridData.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = this.domain.saveDmCategoryDataGridData[idx];
                        angular.copy(record, this.domain.currentSelectedRecord);
                        this.domain.currentRecordIndex = idx;
                    }
                } else {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
            }
        });
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.saveDmCategoryDataGridData.findIndex( function(elem) {
            return (elem.saveDmCategoryData == record.saveDmCategoryData && elem.businessUnit == record.businessUnit);
        });
        let done = false;
        let params = angular.copy(record);
        params.rstatus = newStatus;
        this.dataService.updateSaveDmCategoryData(params).then( data => {
            $log.info("updateSaveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element("#agWarningModal").modal("show");
            } else {
                done = data.data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    angular.element("#agWarningModal").modal("show");
                }
                if ( done && idx >= 0 ) {
                    this.domain.saveDmCategoryDataGridData.splice(idx, 1);
                    if (this.domain.saveDmCategoryDataGridData.length > 0) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = this.domain.saveDmCategoryDataGridData[0];
                    } else {
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = {};
                    }
                }
            }
        });
    }
    loadData () {
        $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew () {
        $log.info("initNew");
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.forceLoginidUse = "F";
        this.segmentRecord.sendReminderEmail = "F";
        this.segmentRecord.rstatus = "A";

        this.isNew = true;
        this.setUserAccess();
    }

    saveFormData() {
        if (!this.segmentRecord.dmCategory) {
        } else {
            this.saveRecord(this.segmentRecord).then( () => {
                this.loadData();
                this.setUserAccess();
            });
            
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
    }

    cancelChanges () {
        if (this.isNew) {
            this.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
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
                doLogout = false;
                break;
        }
        return doLogout;
    }

    addRow() {
        this.domain.queryDataRow.push({});
    }
    
    deleteTaskPlanUpperData() {
        let params = {
            "ncTaskPlanTemplateUppPk": this.domain.selectedTemplateName.ncTaskPlanTemplateUppPk,
            "templateUlsn": this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskPlanUpperData(params).then(data => {
            for (let i = 0; i < this.domain.templateNameList.length; i++) {
                if (this.dataObject.templateName === this.domain.templateNameList[i].templateName) {
                    this.domain.templateNameList.splice(i, 1);
                    if (i === 0) {
                        this.domain.selectedTemplateNameIndex = 0;
                    } else {
                        this.domain.selectedTemplateNameIndex = i - 1;
                    }
                    if (this.domain.templateNameList.length > 0) {
                        this.domain.selectedTemplateName = this.domain.templateNameList[this.domain.selectedTemplateNameIndex];
                        this.dataObject = this.domain.selectedTemplateName;
                        this.dateModified = this.frmtDateToDate(this.domain.selectedTemplateName.dateModified);
                        this.loadTaskCodeTemplateData();
                    } else {
                        this.domain.selectedTemplateName = {};
                        this.dataObject = this.domain.selectedTemplateName;
                        this.dateModified = null;
                        this.domain.taskPlanTemplateNameData = [];
                        this.templateTaskCodeGridData = [];
                    }
                    this.domain.disabledNavigationBar = false;
                    break;
                }
            }
        });
        this.DeleteTaskCodeUpperData = false;
    }

    loadTaskCodeTemplateData() {
        if(this.domain.selectedTemplateName) {
            let params = {
                businessUnit: this.userData.businessUnit,
                templateUlsn: this.domain.selectedTemplateName.templateUlsn
            }
            this.dataService.getNcTaskPlanTemplateNameData(params)
                .then(data => {
                    $log.info('getNcTaskPlanTemplateNameData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#taskCodeDataWarningModal').modal('show');
                    }
                    else {
                        this.domain.taskPlanTemplateNameData = data.data.taskPlanTemplateNameData;
                        this.templateTaskCodeGridData = data.data.taskPlanTemplateNameData;
                        getGridInstance(this.gridListContainer).refresh();
                    }
                });
        } else {
            this.domain.taskPlanTemplateNameData = [];
            this.templateTaskCodeGridData = [];
        }
    }

    addTaskCodeData() {
        this.taskCodeDataEdited = true;
        this.templateNameNewRecord = true;
        let params = {
            businessUnit: this.userData.businessUnit,
            ncTaskPlanTemplateLowPk: 0,
            taskSequence: 1,
            preventPriorTaskEditSeq: "N",
            taskPlanType: "B"
        }
        this.templateTaskCodeGridData.push(params);
        this.selectedTaskCodeIndex = this.templateTaskCodeGridData.length - 1;
        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
        this.newRec = this.selectedTaskCodeIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedTaskCodeIndex);
    }

    deleteTaskCodeData() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoTaskCodeWarningModal').modal('show');
    }

    modelClickYes() {
        if (this.DeleteTaskCodeUpperData) {
            this.deleteTaskPlanUpperData();
        } else {
            this.deleteTaskCode();
        }
    }

    deleteTaskCode() {
        let params = {
            "ncTaskPlanTemplateLowPk": this.selectedTaskCode.ncTaskPlanTemplateLowPk,
            "templateUlsn": this.domain.selectedTemplateName.templateUlsn
        };
        this.dataService.deleteTaskCodeTemplateData(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#taskCodeDataWarningModal').modal('show');
            } else {
                this.templateTaskCodeGridData.splice(this.selectedTaskCodeIndex, 1);
                if (this.templateTaskCodeGridData.length > 0) {
                    if (this.selectedTaskCodeIndex == 0) {
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    } else {
                        this.selectedTaskCodeIndex--;
                        this.newRec = this.selectedTaskCodeIndex;
                        this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedTaskCode, false);
                }
                this.templateTaskCodeGridData = data.data.taskPlanTemplateNameData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveTaskCodeData() {
        let data = [];
        let param = {
            "ncTaskPlanTemplateLowPk": 0,
            "taskCode": this.selectedTaskCode.taskCode ? this.selectedTaskCode.taskCode.toUpperCase() : null,
            "businessUnit": this.selectedTaskCode.businessUnit,
            "taskSequence": this.selectedTaskCode.taskSequence ? this.selectedTaskCode.taskSequence : null,
            "taskDesc": this.selectedTaskCode.taskDesc ? this.selectedTaskCode.taskDesc : null,
            "assignTo": this.selectedTaskCode.assignTo ? this.selectedTaskCode.assignTo : null
        };
        data.push(param);
        if (!this.multiSelectTaskCodeFindForm) {
            this.saveNctaskCodeTemplateData(data);
        }
    }

    rowCancelChanges() {
        if (this.templateNameNewRecord == true) {
            this.templateTaskCodeGridData.splice(this.selectedTaskCodeIndex, 1);
            if (this.templateTaskCodeGridData.length > 0) {
                if (this.selectedTaskCodeIndex == 0) {
                    this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                } else {
                    this.selectedTaskCodeIndex--;
                    this.newRec = this.selectedTaskCodeIndex;
                    this.selectedTaskCode = this.templateTaskCodeGridData[this.selectedTaskCodeIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedTaskCode, false);
            }
        } else {
            this.selectedTaskCode = this.selectedTaskCodeCopy;
            this.templateTaskCodeGridData[this.selectedTaskCodeIndex] = this.selectedTaskCodeCopy;
            this.getTaskCodeNotesData(this.selectedTaskCode);
        }

        this.taskCodeDataEdited = false;
        this.templateNameNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.ncTaskPlanTemplateResultService.getListGridColumns(this.vari[0], this.taskPlanTypeList);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedTaskCodeIndex = 0;
                if (self.templateTaskCodeGridData) {
                    self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                }
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.taskCodeDataEdited == false && e.selectedRowsData[0]) {
                self.selectedTaskCodeIndex = self.templateTaskCodeGridData.indexOf(e.selectedRowsData[0]);
                self.selectedTaskCode = self.templateTaskCodeGridData[self.selectedTaskCodeIndex];
                self.getTaskCodeNotesData(self.templateTaskCodeGridData[self.selectedTaskCodeIndex]);
            } else {
                e.component.selectRowsByIndexes(self.selectedTaskCodeIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }

        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("taskCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("taskCode", "allowEditing", true);
            }
            if (self.taskCodeDataEdited == false) {
                self.newRec = self.templateTaskCodeGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedTaskCodeCopy = angular.copy(self.selectedTaskCode);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.templateTaskCodeGridData.indexOf(e.data);
            if (self.taskCodeDataEdited == true && index != self.selectedTaskCodeIndex) {
                e.cancel = true;
            }
            if (e.data.ncTaskPlanTemplateLowPk) {
                self.oldRecord.ncTaskPlanTemplateLowPk = e.data.ncTaskPlanTemplateLowPk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.templateTaskCodeGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'taskCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.taskCode) {
                            container.append(`${options.data.taskCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridTaskCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_TASK_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onRowUpdating = (e) => {
            if(e.oldData.taskCode !== e.newData.taskCode) {
                e.newData.taskCode = e.newData.taskCode.toUpperCase();
            }
        }

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "taskCode") {
                e.editorElement.addClass( "uppercase" );
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.taskCode = args.value ? args.value.toUpperCase() : null;
                    self.taskCodeDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    //Find Form Start
    openTaskCodeFindForm() {
        angular.element('#taskCodeQuery').modal('show');
        this.multiSelectTaskCodeFindForm = true;
        openNcTaskCodeFindForm(this, true);
    }

    openGridTaskCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        //this.gridDataCopyBeforeInserting = angular.copy(this.templateTaskCodeGridData);
        this.oldRecord = this.LocationGridkey;

        angular.element('#taskCodeQuery').modal('show');
        this.multiSelectTaskCodeFindForm = true;
        openNcTaskCodeFindForm(this, false);
    }

    ncTaskCodeFindFormGridClickOK(data) {
        angular.element('#taskCodeQuery').modal('hide');
        if (this.multiSelectTaskCodeFindForm) {
            this.saveNctaskCodeTemplateData(data);
        } else {
            this.LocationGridkey.taskCode = data[0].taskCode;
            this.LocationGridkey.taskDesc = data[0].taskDesc;
            this.LocationGridkey.taskSequence = 1;
            this.LocationGridkey.skillLevel = data[0].skillLevel;
            this.LocationGridkey.preventPriorTaskEditSeq = data[0].preventPriorTaskEditSeq;
            this.LocationGridkey.taskPlanType = data[0].taskPlanType;
            this.LocationGridkey.whoModified = data[0].whoModified;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.taskCodeDataEdited = true;
            this.templateNameNewRecord = true;
        }

    }
    //Find Form End

    saveNctaskCodeTemplateData(data) {
        this.taskCodeDataEdited = false;
        this.templateNameNewRecord = false;
        this.newRec = this.selectedTaskCodeIndex;

        let params = {
            "taskPlanTemplateLowerData": [],
            "templateName": null
        };
        for (var i = 0; i < data.length; i++) {
            // var exists = false;
            // for (var j = 0; j < this.templateTaskCodeGridData.length; j++) {
            //     exists = false;

            //     if (!this.multiSelectTaskCodeFindForm && this.gridDataCopyBeforeInserting[j].taskCode && (this.gridDataCopyBeforeInserting[j].taskCode == data[i].taskCode)) {
            //         exists = true;
            //         break;
            //     } else if (this.templateTaskCodeGridData[j].taskCode == data[i].taskCode) {
            //         exists = true;
            //         break;
            //     }

            // }
            // if (!exists) {
            var taskPlanTaskCodeTemplateLower = {
                "ncTaskPlanTemplateLowPk": 0,
                "templateName": this.domain.selectedTemplateName.templateName,
                "templateUlsn": this.domain.selectedTemplateName.templateUlsn,
                "taskCode": data[i].taskCode,
                "taskDesc": data[i].taskDesc,
                "taskSequence": data[i].taskSequence ? data[i].taskSequence : 1,
                "preventPriorTaskEditSeq": "N",
                "taskPlanType": "B",
                "whoModified": this.userData.loginId,
                "dateModified": this.getCurrentDate(),
                "businessUnit": data[i].businessUnit,
                "assignTo": data[i].assignTo,
                "attachGrpTaskPlan": this.selectedTaskCode.attachGrpTaskPlan,
                "memoText": this.taskCodeNotes
            };
            params.taskPlanTemplateLowerData.push(taskPlanTaskCodeTemplateLower);
            if (this.oldRecord) {
                params.oldRecordKey = this.oldRecord.ncTaskPlanTemplateLowPk ? this.oldRecord.ncTaskPlanTemplateLowPk : 0;
            }
            // } else {
            //     if (data[i].ncTaskPlanTemplateLowPk == 0) {
            //         this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
            //         angular.element('#taskCodeDataWarningModal').modal('show');
            //         this.taskCodeDataEdited = true;
            //         this.templateNameNewRecord = true;

            //     } else {
            //         this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST
            //         angular.element('#taskCodeDataWarningModal').modal('show');
            //     }

            // }
            params.templateUlsn = this.domain.selectedTemplateName.templateUlsn;
        }
        // if (!exists) {
        this.dataService.saveNcTaskPlanTaskCodeTemplate(params).then(result => {
            if (result.data.message) {
                if (result.data.message == "ENTER_VALID_TASK_CODE") {
                    this.warningMessage = this.vari[0].ENTER_VALID_TASK_CODE;
                    angular.element('#taskCodeDataWarningModal').modal('show');
                    if (this.oldRecord.ncTaskPlanTemplateLowPk != 0) {
                        this.loadTaskCodeTemplateData();
                    }
                } else {
                    this.warningMessage = result.data.message;
                    angular.element('#taskCodeDataWarningModal').modal('show');
                }

            } else {
                if (this.multiSelectTaskCodeFindForm) {
                    this.taskCodeDataEdited = false;
                    this.templateNameNewRecord = false;
                    this.multiSelectTaskCodeFindForm = false;
                }
                this.templateTaskCodeGridData = result.data.taskPlanTemplateNameData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
        // }
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getTaskCodeNotesData(data) {
        this.taskCodeAttachSettings.attachmentGrp = data.attachGrpTaskPlan;
        this.taskCodeNotes = data.memoText;
    }

    updateText() {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.memoText = this.taskCodeNotes;
        this.selectedTaskCode.textEdited = true;
        this.taskCodeDataEdited = true;
    }

    saveAttachments(grp) {
        if (this.taskCodeDataEdited == false) {
            this.selectedTaskCodeCopy = angular.copy(this.selectedTaskCode);
        }
        this.selectedTaskCode.attachGrpTaskPlan = grp;
        this.taskCodeDataEdited = true;
    }
}

export default DMCategoryFormViewController;
