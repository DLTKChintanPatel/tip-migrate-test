// LINT_TAG 8B876146D7B80ED5B3539B6E2D20F5875D42EA7A433A0392E914A56EA161A941
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';
import GridController, { getGridInstance, gridDeleteRow, gridDoubleClick, gridGetRowIndexByKey, gridGetSelectedRowsData, gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class TmClassSchedulingController extends ComponentController {
    constructor ( name, dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService ) {
    //constructor(tmclassschedulingservice, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile) {
        //super('tmClassScheduling', dataService, tmclassschedulingdomain, $state, $stateParams, $q, $scope, $compile);
        super( name, dataService, $state, $q, $scope, tmclassschedulingdomain );
        this.domain = tmclassschedulingdomain;
        if (!this.domain.startMs) {
            this.domain.startMs = dataService.getStartMs();
        }
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmClassSchedulingService = tmclassschedulingservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.allAttachmentBarSettings = [];
        this.name = name;
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        this.getSetupParams();
        this.loadTmPwAdmin();
        super.activate();

        // if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
        //     this.domain.viewOnly = false;
        // }else{
        //     this.domain.viewOnly = true;
        // }

        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("TmClassSchedulingController tip:logout");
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
    }

    loadTmPwAdmin() {
        if (!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getTmPwadmin(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmPwadmin = data.data.tmPwadmin;
                }
            });
        }
    }

    triggerSave() {
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    convertDateBackToDbCompatible(record) {
        record.plannedStartDate = this.dateToFrmtDate( record.plannedStartDate );
        record.plannedEndDate = this.dateToFrmtDate( record.plannedEndDate );
        record.dateCompleted = this.dateToFrmtDate( record.dateCompleted );
        // record.dateModified = this.dateToFrmtDate( record.dateModified );
    }

    saveData(record) {
        if (record && this.validateData(record)) {
            if (record.minAttendees && record.maxAttendees) {
                if (record.minAttendees > record.maxAttendees) {
                    let warningMessage = this.vari[0].MAX_ATTENDEES_MUST_BE_GREATER_THAN_OR_EQUAL_TO_MIN_ATTENDEES;
                    this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                record.classPurpose = this.removeHeadAndBodyTagsFromHTML(record.classPurpose);
                record.instructorComments = this.removeHeadAndBodyTagsFromHTML(record.instructorComments);
                this.convertDateBackToDbCompatible(record);
                record.trainingClassDesc = angular.copy(record.courseDesc);
                let params = {
                    "isNew":                 this.domain.newRecord,
                    "tmClassScheduleDTO":    record,
                    "businessUnit":          this.userData.businessUnit,
                    "isClassUpdated":        true,
                    "isClassPurposeRevised": record.isClassPurposeRevised,
                    "isInstCommentsRevised": record.isInstCommentsRevised,
                    "userAcceptedWarnings":  this.userAcceptedAllWarnings
                };

                this.saveUpdateClassScheduling( params )
                    .then( data => {
                        $log.info( 'saveUpdateClassScheduling: ', data );
                        if ( data.message ) {
                            this.handleValidationErrors(data.message, record);
                            // this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            // angular.element("#warningMessTmClassScheduling").modal("show");
                        } else {
                            let oldIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                            this.domain.currentSelectedRecord = data.tmClassScheduleDTO[0];
                            this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                            if ( this.domain.newRecord == true ) {
                                this.domain.originalGridData.push( data.tmClassScheduleDTO[0] );
                                this.domain.currentGridResults.push( data.tmClassScheduleDTO[0] );
                                this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                            } else {
                                this.domain.originalGridData[oldIndex] = data.tmClassScheduleDTO[0];
                                this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmClassScheduleDTO[0];
                            }
                            this.userAcceptedAllWarnings = false;
                            this.domain.saveCancel();
                            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                        }
                    } );
            });
        }
    }

    validateData(record) {
        let isValid = true;
        let msgList = [];
        if ((this.domain.tmSetup && this.domain.tmSetup.trainingMethodValidate == 'V' ) && !record.trainingMethod) {
            let warningMessage = this.vari[0].PLEASE_ENTER_TRAINING_METHOD;
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.roomSetupValidate == 'V' ) && !record.roomSetup) {
            let warningMessage = this.vari[0].PLEASE_ENTER_ROOM_SETUP;
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.surveyFreqValidate == 'V' ) && !record.surveyFreq) {
            let warningMessage = this.vari[0].PLEASE_ENTER_SURVEY_FREQUENCY;
            msgList.push(warningMessage);
        }
        if (record.testingReq == 'T' && record.dateCompleted) {
            if (record && record.tmSchedulingDTO && record.tmSchedulingDTO.length) {
                for (let i = 0; i < record.tmSchedulingDTO.length; i++) {
                    let row = record.tmSchedulingDTO[i];
                    if (!row.dateTested && row.attendance != 'A') {
                        let warningMessage = this.vari[0].DATE_TESTED_REQUIRED_PER_MEMBER;
                        msgList.push(warningMessage);
                        break;
                    }
                }
            }
        }
        if (record.gradeReq == 'T' && record.dateCompleted) {
            if (record && record.tmSchedulingDTO && record.tmSchedulingDTO.length) {
                for (let i = 0; i < record.tmSchedulingDTO.length; i++) {
                    let row = record.tmSchedulingDTO[i];
                    if (!row.testScore && row.attendance != 'A') {
                        let warningMessage = this.vari[0].TEST_SCORE_REQUIRED_PER_MEMBER;
                        msgList.push(warningMessage);
                        break;
                    }
                }
            }
        }

        if (msgList.length > 0) {
            isValid = false;
            this.messageDialogBoxService.show(msgList.join("\n"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    handleValidationErrors(message, record) {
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

                    // element.drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", element) + '\n';
                    // if (this.focusId == "") {
                    //     this.focusId = errors[i].fieldName;
                    // }
                } else {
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
                    this.showNextWarningMessage(savedDataWarningMsgs, record);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "trainingMethod") {
            return this.vari[0].TRAINING_METHOD;
        }
        if (bindValue == "roomSetup") {
            return this.vari[0].ROOM_SETUP;
        }
        if (bindValue == "surveyFreq") {
            return this.vari[0].FOLLOWUP_FREQUENCY;
        }
        return {};
    }

    showNextWarningMessage(savedDataWarningMsgs, record) {
        if (savedDataWarningMsgs.length) {
            let fieldName = savedDataWarningMsgs.pop();
            let errorMsg = this.vari[0].YES_NO_VARIABLE;
            errorMsg = errorMsg.replace("%1%", this.getElementByBindValueForValidationOnly(fieldName));
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs, record);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData(record);
        }
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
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
        });
    }

    createNewSegment() {
        this.$state.go( "app.trainingmanagement.tmclassscheduling.tmclass", {},  { "reload": 'app.trainingmanagement.tmclassscheduling.tmclass' } );
        this.domain.createRecord();
        let record = {
            "businessUnit":                 this.userData.businessUnit,
            "updatePersonnelToSkillRel":    'F',
            "followupSurveyReq":            'F',
            "refresherCourseOnly":          'F',
            "certificateReq":               'F',
            "gradeReq":                     'F',
            "testingReq":                   'F',
            "registrationNotificationSent": 'F',
            "attachmentGrp2":               0,
            "budgetApproved":               'F',
            "trainingClassSn":              0,
            "tmTrainingClassPk":            0,
            "attachmentGrp":                0,
            "surveyReq":                    'F',
            "RStatus":                      'A'
        };
        this.domain.currentSelectedRecord = record;
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment() {
        let params = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "I";

        this.saveUpdateClassScheduling( params )
            .then( data => {
                $log.info( 'saveUpdateClassScheduling: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessTmClassScheduling').modal('show');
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
                        this.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment() {
        let params = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "A";

        this.saveUpdateClassScheduling( params )
            .then( data => {
                $log.info( 'saveUpdateClassScheduling: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessTmClassScheduling').modal('show');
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
                        this.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = null;
                        this.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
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
        record.dateModified = this.frmtDateToDate( record.dateModified );
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.getInstructorsDeptNum();
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    getInstructorsDeptNum() {
        this.domain.deptNumList = [];
        if (this.domain.currentSelectedRecord) {
            let params = {
                "personnelId":  this.domain.currentSelectedRecord.instructorId,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.dataService.getPersonnelIdDeptNum(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.deptNumList = data.data.deptNumList ? data.data.deptNumList : [];
                    this.domain.deptNumList.forEach(deptNum => {
                        deptNum = lodash.toUpper(deptNum);
                    });
                }
            });
        }
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.$state.go('app.trainingmanagement.tmclassscheduling.classschedulinglist');
    }

    navToQueryTab() {
        this.$state.go('app.trainingmanagement.tmclassscheduling.classschedulingquery');
    }

    navToFormViewTab() {
        this.$state.go('app.trainingmanagement.tmclassscheduling.tmclass');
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

    saveUpdateClassScheduling(params) {
        return this.dataService.saveUpdateClassScheduling(params).then(result => result.data);
    }

    isScreenReadOnly() {
        let isReadOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus != 'A' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
            isReadOnly = true;
        }
        //need to check screen specific access type
        if ((this.name === 'tmClass' && this.domain.classAccessType != 'E') || (this.name === 'tmScheduling' && this.domain.schedulingAccessType != 'E')) {
            isReadOnly = true;
        }

        return isReadOnly;
    }

    getSetupParams() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getTmParameters(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#tmSkillLevelParentWarningModal").modal("show");
            } else {
                this.domain.tmSetup = data.data.setup;
            }
        });
    }

    trainingClassAuditDisabled() {
        return !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.trainingClassSn;
    }

    trainingClassAudit() {
        this.tmTrainingClassHistInstructorMemo = "";
        this.tmTrainingClassHistPurposeMemo = "";
        this.instructorHistCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.instructorHistCommentsAttachSettings );

        this.classPurposeHistAttachments = {
            "isViewOnly":          true,
            "moduleType":          "TM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.classPurposeHistAttachments );

        let params = {
            "trainngClassSn": this.domain.currentSelectedRecord.trainingClassSn,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.dataService.getTmTrainingClassHist(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#tmSkillLevelParentWarningModal").modal("show");
            } else {
                this.tmTrainingClassHistList = data.data.classHist;
                this.tmTrainingClassAuditContainer = "tmTrainingClassAuditContainer";
                this.tmTrainingClassAuditGridConfig = this.getTrainingClassAuditGridConfig();
                angular.element("#tmTrainingClassAudit").modal("show");
            }
        });
    }

    getTrainingClassAuditGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmClassSchedulingService.getClassAuditColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.tmTrainingClassAuditContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.setAuditMemo(e.component.getSelectedRowsData( 0 )[0]);
            } else {
                this.setAuditMemo( e.component.getSelectedRowsData( 0 ) );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setAuditMemo( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        return gridConfig;
    }

    setAuditMemo(record) {
        this.classPurposeHistAttachments.attachmentGrp = record.attachmentGrp;
        this.instructorHistCommentsAttachSettings.attachmentGrp = record.attachmentGrp2;
        if (record.tiMtsn && record.tiMtsn != 0) {
            let params = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         record.tiMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.tmClassSchedulingService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( this.vari[0][data.message] ) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( '#tmSkillLevelParentWarningModal' ).modal( 'show' );
                } else {
                    this.tmTrainingClassHistInstructorMemo = data.text;
                }
            } );
        } else {
            this.tmTrainingClassHistInstructorMemo = "";
        }
        if (record.tcMtsn && record.tcMtsn != 0) {
            let params = {
                "moduleType":   "TM",
                "rStatus":      "A",
                "mtsn":         record.tcMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.tmClassSchedulingService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( this.vari[0][data.message] ) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( '#tmSkillLevelParentWarningModal' ).modal( 'show' );
                } else {
                    this.tmTrainingClassHistPurposeMemo = data.text;
                }
            } );
        } else {
            this.tmTrainingClassHistPurposeMemo = "";
        }
    }

    getEditorConfigForRemarksHist() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.tmTrainingClassHistInstructorMemo',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForClassPurposeHist() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.tmTrainingClassHistPurposeMemo',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default TmClassSchedulingController;
