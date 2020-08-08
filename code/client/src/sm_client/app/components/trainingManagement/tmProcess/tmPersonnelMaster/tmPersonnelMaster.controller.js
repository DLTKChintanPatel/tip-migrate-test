// LINT_TAG ABD77C3F3871A2397DFF28D790A0D74BA6F0FDE027ED191E259377C8AB8E7DB7
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';
import { showPersonnelToSkillRelPromptModal } from '../../../common/personnelToSkillRelPrompt/personnelToSkillRelPrompt.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class TmPersonnelMasterController extends ComponentController {
    constructor ( name, dataService, tmpersonnelmasterdomain, tmpersonnelmasterservice, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope, $compile );
        this.domain = tmpersonnelmasterdomain;
        if (!this.domain.startMs) {
            this.domain.startMs = dataService.getStartMs();
        }
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmPersonnelMasterService = tmpersonnelmasterservice;
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;
        this.tmPmHistoryListGridContainer = "tmPmHistoryListGridContainer";
        this.tmPmHistoryListGenericName = "tmPmHistoryListGenericName";
        this.commentSectionShow = true;
        this.tmPmModalHeaderLable = "";
        this.messageDialogBoxService = messageDialogBoxService;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("TmPersonnelMasterController tip:logout");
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

        $scope.$on('OPEN_AUDIT_TRAIL', function ( ) {
            self.loadTmPmHistoryData();
        });

        this.getDepartmentList();
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    convertDateBack(record) {
        record.plannedStartDate = this.dateToFrmtDate( record.plannedStartDate );
        record.plannedEndDate = this.dateToFrmtDate( record.plannedEndDate );
        record.dateAssessed = this.dateToFrmtDate(record.dateAssessed);
        record.dateHired = this.dateToFrmtDate(record.dateHired);
        record.nextAssessmentDate = this.dateToFrmtDate(record.nextAssessmentDate);
        record.dateAssigned = this.dateToFrmtDate(record.dateAssigned);
        record.dateModified = this.frmtDateDetailedToDate(record.dateModified);
    }

    saveData(record) {
        if (record) {
            let recordToSave = angular.copy(record);

            this.convertDateBack(recordToSave);

            let params = {
                "isNew":          this.domain.newRecord,
                "tmPersonnelDTO": recordToSave,
                "businessUnit":   this.userData.businessUnit
            };
            this.saveOrUpdatePersonnelMaster( params )
                .then( data => {
                    $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                    if ( data.message ) {
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#warningMessTmPersonnelMaster").modal("show");
                    } else {
                    //DDD 2/15/19: this creating and updating code does not work, when it is fixed the code for prompting user to skill relation update will be working
                        if (this.domain.loginIdModified && !this.domain.newRecord) {
                            let oldRecord = this.domain.currentSelectedRecord;
                            this.showPersonnelToSkillRelPrompt(oldRecord, params.tmPersonnelDTO);
                        }
                        let oldIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord = data.tmPersonnelDTO;
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmPersonnelDTO );
                            this.domain.currentGridResults.push( data.tmPersonnelDTO );
                            this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                        } else {
                            if (oldIndex != -1) {
                                this.domain.originalGridData[oldIndex] = data.tmPersonnelDTO;
                            }
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmPersonnelDTO;
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                        this.domain.loginIdModified = false;
                    }
                } );
        }
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
        this.domain.loginIdModified = false;
    }

    createNewSegment() {
        // DDD 4/27/2019: Reverting back to Andand's orginal code. I do not have enought time to fix this as of now
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
        // this.$state.go( "app.trainingmanagement.tmpersonnelmaster.personnelmaster", {},  { "reload": 'app.trainingmanagement.tmpersonnelmaster.personnelmaster' } );
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let recordToDelete = angular.copy(this.domain.currentSelectedRecord);
        this.convertDateBack(recordToDelete);

        let params = {
            "isNew":          false,
            "tmPersonnelDTO": recordToDelete,
            "businessUnit":   this.userData.businessUnit
        };
        params.tmPersonnelDTO.RStatus = "I";

        this.saveOrUpdatePersonnelMaster( params )
            .then( data => {
                $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessTmPersonnelMaster').modal('show');
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1);
                    }
                    this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.currentGridResults.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PERSONNEL_MASTER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let recordToReactivate = angular.copy(this.domain.currentSelectedRecord);
                    this.convertDateBack(recordToReactivate);

                    let params = {
                        "isNew":          false,
                        "tmPersonnelDTO": recordToReactivate,
                        "businessUnit":   this.userData.businessUnit
                    };
                    params.tmPersonnelDTO.RStatus = "A";

                    this.saveOrUpdatePersonnelMaster( params )
                        .then( data => {
                            $log.info( 'saveOrUpdatePersonnelMaster: ', data );
                            if ( data.message ) {
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                angular.element('#warningMessTmPersonnelMaster').modal('show');
                            } else {
                                let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                                if (index != -1) {
                                    this.domain.originalGridData.splice(index, 1);
                                }
                                this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
                                if (this.domain.currentGridResults.length > 0) {
                                    if (this.domain.currentRecordIndex == 0) {
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    } else {
                                        this.domain.currentRecordIndex--;
                                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                                    }
                                    this.domain.saveCancel();
                                    this.segmentScope.$broadcast('DELETE_DATA');
                                } else {
                                    this.domain.currentSelectedRecord = null;
                                    this.domain.saveCancel();
                                    this.navToQueryTab();
                                }
                            }
                        } );
                }
            } );
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        // record.dateModified = this.frmtDateToDate( record.dateModified );
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist');
    }

    navToQueryTab() {
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist');
    }

    navToFormViewTab() {
        this.$state.go('app.trainingmanagement.tmpersonnelmaster.personnelmaster');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveOrUpdatePersonnelMaster(params) {
        return this.dataService.saveOrUpdatePersonnelMaster(params).then(result => result.data);
    }

    showPersonnelToSkillRelPrompt(oldRecord, newRecord) {
        showPersonnelToSkillRelPromptModal(this, oldRecord, newRecord);
    }

    isScreenReadOnly() {
        let isReadOnly = true;
        if (this.domain &&
            this.domain.accessType == 'E' &&
            ((this.domain.currentSelectedRecord &&
            this.domain.currentSelectedRecord.rstatus == 'A' &&
            this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) ||
            (this.domain.newRecord))) {
            isReadOnly = false;
        }
        return isReadOnly;
    }

    loadTmPmHistoryData() {
        let fromScreen = this.$state.current.name == "app.trainingmanagement.tmpersonnelmaster.personnelmaster" ? "TM_PM" : "TM_PM_BUM";
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.pisn > 0) {
            let params = {
                "pisn":                this.domain.currentSelectedRecord.pisn,
                "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
                "isFromTmPmBumScreen": fromScreen == "TM_PM_BUM" ? true : false
            };

            this.dataService.getTmPmHistoryList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element('#warningMessTmPersonnelMaster').modal('show');
                } else {
                    let gridData = [];
                    if (fromScreen == "TM_PM_BUM") {
                        gridData = data.data.tmPersonnelBumAuditList || [];
                    } else {
                        gridData = data.data.tmPersonnelAuditList || [];
                    }
                    this.openTmPmHistoryModal(fromScreen, gridData);
                }
            });
        }
    }

    openTmPmHistoryModal(fromScreen, gridData) {
        this.commentSectionShow = true;
        this.tmPmModalHeaderLable = "";
        this.showTmPmAuditModal = true;
        $("#commentAudit").html("");
        angular.element("#tmPmHistoryModal").modal("show");
        this.tmPmHistoryListGridConfig = this.getTmPmHistoryGridConfig(fromScreen);
        this.tmPmHistoryList = [];
        this.tmPmHistoryList = gridData;
        if (fromScreen == "TM_PM") {
            this.tmPmModalHeaderLable = this.vari[0].PERSONNEL_MASTER_AUDIT_TRAIL;
        } else if (fromScreen == "TM_PM_BUM") {
            this.tmPmModalHeaderLable = this.vari[0].PERSONNEL_MASTER_BUM_AUDIT_TRAIL;
            this.commentSectionShow = false;
        }

        getGridInstance(this.tmPmHistoryListGridContainer).refresh();
    }

    getTmPmHistoryGridConfig(fromScreen) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        if (fromScreen == "TM_PM") {
            gridConfig.columns = this.getTmPmRecHistoryListGridColumns( this.vari[0] );
        } else if (fromScreen == "TM_PM_BUM") {
            gridConfig.columns = this.getTmPmBumHistoryListGridColumns( this.vari[0] );
        }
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
            'dataSource': 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) =>{
            if (fromScreen == "TM_PM") {
                this.loadCommentText(e);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.tmPmHistoryListGridContainer, this.tmPmHistoryListGenericName );
        return gridConfig;
    }

    loadCommentText(e) {
        this.commentText = e.data ? e.data.commentsTextString : "";
        $("#commentAudit").html(this.commentText);
    }

    getTmPmRecHistoryListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang.PERSONNEL_ID,

            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "caption":   lang.FIRST_INITIAL
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "caption":   lang.PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "caption":   lang.PHONE_EXTENSION
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "caption":   lang.EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'dateHired',
                "caption":   lang.DATE_HIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssigned',
                "caption":   lang.DATE_ASSIGNED
            },
            {
                "alignment": 'center',
                "dataField": 'assessedBy',
                "caption":   lang.ASSESSED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssessed',
                "caption":   lang.DATE_ASSESSED
            },
            {
                "alignment": 'center',
                "dataField": 'nextAssessmentDate',
                "caption":   lang.DATE_NEXT_ASSESSMENT
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "caption":   lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "caption":   lang.PERSONNEL_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'devPlanCreated',
                "caption":            lang.DE_PLAN_CREATED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.devPlanCreated == 'T' || data.devPlanCreated == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'validDl',
                "caption":            lang.VALID_DRIVERS_LICENSE,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.validDl == 'T' || data.validDl == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   lang.PERSONNEL_NUMBER
            },
        ];
        return columns;
    }

    getTmPmBumHistoryListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   lang.DEPARTMENT_NUMBER,
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   lang.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang.WORK_SHIFT
            },
            {
                "alignment":          'center',
                "dataField":          'allowBuAccess',
                "caption":            lang.ALLOW_BUSINESS_UNIT_ACCESS,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.allowBuAccess == 'T' || data.allowBuAccess == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "caption":   lang.PERSONNEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'instructor',
                "caption":   lang.INSTRUCTOR
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "caption":   lang.INSTRUCTOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
        ];
        return columns;
    }

    getDepartmentList() {
        $log.info( 'departmentList' );
        if (!this.domain.departmentList || this.domain.departmentList.length == 0) {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit,
                "includeChild": false
            };
            this.dataService.getDepartmentListForCodeMaintenance( params )
                .then( data => {
                    $log.info( 'departmentList: ', data.data );
                    if ( data.data.message ) {
                        this.warningMessage = data.data.message;
                        angular.element('#warningMessTmPersonnelMaster').modal('show');
                    } else {
                        this.domain.departmentList = data.data.departmentList;
                        this.domain.departmentList.sort((a, b) => {
                            if (a.deptNumber ===  b.deptNumber) {
                                return a.deptCode > b.deptCode ? 1 : -1;
                            }
                            return a.deptNumber > b.deptNumber ? 1 : -1;
                        });
                    }
                } );
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.commentText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    tmPmAuditOkClicked() {
        this.showTmPmAuditModal = false;
    }
}

export default TmPersonnelMasterController;
