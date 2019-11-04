// LINT_TAG 6E513C5190FEE621B1D8500D7F7BC5D00A2EDD1B65439A52660C1E5DCF7B030D
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';

class TmClassSchedulingController extends ComponentController {
    constructor ( name, dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout ) {
    //constructor(tmclassschedulingservice, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile) {
        //super('tmClassScheduling', dataService, tmclassschedulingdomain, $state, $stateParams, $q, $scope, $compile);
        super( name, dataService, $state, $q, $scope );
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

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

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
        if (record) {
            record.classPurpose = this.removeHeadAndBodyTagsFromHTML(record.classPurpose);
            record.instructorComments = this.removeHeadAndBodyTagsFromHTML(record.instructorComments);
            this.convertDateBackToDbCompatible(record);
            let params = {
                "isNew":                 this.domain.newRecord,
                "tmClassScheduleDTO":    record,
                "businessUnit":          this.userData.businessUnit,
                "isClassUpdated":        true,
                "isClassPurposeRevised": record.isClassPurposeRevised,
                "isInstCommentsRevised": record.isInstCommentsRevised
            };

            this.saveUpdateClassScheduling( params )
                .then( data => {
                    $log.info( 'saveUpdateClassScheduling: ', data );
                    if ( data.message ) {
                        this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#warningMessTmClassScheduling").modal("show");
                    } else {
                        this.domain.currentSelectedRecord = data.tmClassScheduleDTO[0];
                        if ( this.domain.newRecord == true ) {
                            this.domain.originalGridData.push( data.tmClassScheduleDTO[0] );
                            this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                            this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                        } else {
                            this.domain.originalGridData[this.domain.currentRecordIndex] = data.tmClassScheduleDTO[0];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('RECORD_CHANGED');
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
    }

    createNewSegment() {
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
        this.$state.go( "app.trainingmanagement.tmclassscheduling.tmclass", {},  { "reload": 'app.trainingmanagement.tmclassscheduling.tmclass' } );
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
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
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
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex, 1);
                    if (this.domain.originalGridData.length > 0) {
                        if (this.domain.currentRecordIndex == 0) {
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        } else {
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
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
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        record.plannedStartDate = this.frmtDateToDate( record.plannedStartDate );
        record.plannedEndDate = this.frmtDateToDate( record.plannedEndDate );
        record.dateModified = this.frmtDateToDate( record.dateModified );
        this.domain.currentSelectedRecord = record;
        this.originalRecord = angular.copy(this.domain.currentSelectedRecord);
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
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
        return isReadOnly;
    }
}

export default TmClassSchedulingController;
