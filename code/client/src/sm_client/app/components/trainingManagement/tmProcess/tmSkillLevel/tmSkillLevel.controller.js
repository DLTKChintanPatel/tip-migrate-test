// LINT_TAG FA363178A83AFBB519BD51B5A016E4261983F304DDB14B2BC8C5D2C82FAA04DA
'use strict';
import $log from 'hlog';
//import TrainingManagementController from '../../trainingManagement.controller';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class TmSkillLevelController extends ComponentController {
    constructor ( name, dataService, tmskillleveldomain, tmskilllevelservice, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = tmskillleveldomain;
        if (!this.domain.startMs) {
            this.domain.startMs = dataService.getStartMs();
        }
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.parentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmskilllevelservice = tmskilllevelservice;
        this.vari = this.dataService.returnLanguage();
        this.getSetupParams();
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.allAttachmentBarSettings = [];
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.validateUnAuthorizedAccess("TMfrmGInspSkillLevel571");
        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.skillLevelHistoryListGridContainer = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER;
        this.skillLevelHistoryListGenericName = this.enums.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME;
        this.domain.skillLevelHistoryList = [];

        super.activate();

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

        $scope.$on('OPEN_AUDIT_TRAIL', function ( ) {
            self.getSkillLevelHistoryList();
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    setRecord ( record, scope ) {
        // this.domain.modifiedCritRecord = null;
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.recordCreationInProcess = false;
        this.domain.dataChanged = false;
        this.domain.deleteDisable =  false;
        this.domain.createNewDisable =  false;
        this.domain.saveDataDisable = true;
        // this.domain.headerDisable = false;
        this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmSkillLevelRecordIndex > 0 ) {
                this.domain.currentTmSkillLevelRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentTmSkillLevelRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentTmSkillLevelRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmSkillLevelRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentTmSkillLevelRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex], this.Scope );
            }
        }
    }

    deleteWarning() {
        this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element( "#tmSkillLevelYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord;
    }

    reactivateWarning() {
        this.warningYesNoMessage = this.vari[0].SKILL_REACTIVATE_CONFIRM;
        angular.element( "#tmSkillLevelYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.reactivateSkillLevel;
    }

    deleteRecord() {
        this.saveDataToDb(true, false);
    }

    reactivateSkillLevel() {
        this.saveDataToDb(false, true);
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmSkillLevelRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentTmSkillLevelRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    isTmSkillLevelViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit || this.domain.selectedListRow.rstatus == 'I') {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    saveDataToDb (isDeleting, isReactivating) {
        $log.info( "saveDataToDb" );
        if (this.domain.selectedListRow) {
            saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.domain.selectedListRow.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.commentText);
                this.domain.selectedListRow.trainingText = this.removeHeadAndBodyTagsFromHTML(this.domain.selectedListRow.trainingText);
                let params = {
                    "gInspSkillLevel":             this.domain.selectedListRow,
                    "businessUnit":                this.domain.selectedListRow.businessUnit,
                    "isCreating":                  ( this.domain.selectedListRow.ginspSkillLevelPk != 0 && this.domain.selectedListRow.ginspSkillLevelPk > 0 ) ? false : true,
                    "isUpdating":                  !isDeleting && this.domain.selectedListRow.ginspSkillLevelPk > 0 ? true : false,
                    "isDeleting":                  isDeleting ? true : false,
                    "isReactivating":              isReactivating ? true : false,
                    "isAppicableProcModified":     this.domain.isGridDataModifiedApplicableGrid,
                    "isPreqReqSkillModified":      this.domain.isGridDataModifiedPreReqGrid,
                    "isCourseIdModified":          this.domain.isGridDataModifiedCourseTempGrid,
                    "tmSkillToProcList":           this.domain.applicableProcList,
                    "tmSkillToPrereqSkillList":    this.domain.preqSkillsReqList,
                    "tmSkillToCourseTemplateList": this.domain.courseTempList
                };
                params.userAcceptedWarnings = this.userAcceptedAllWarnings ? true : false;
                if ((params.isCreating || params.isUpdating) && !this.validateData()) {
                    return;
                }
                this.dataService.saveUpdateDeleteSkillLevelRecord( params ).then( data =>{
                    $log.info( "saveDataToDb result: ", data );
                    if ( data.data.message ) {
                        this.handleValidationErrors(data.data.message);
                        // this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        // angular.element( "#tmSkillLevelParentWarningModal" ).modal( "show" );
                    } else {
                        let index = -1;
                        if (this.domain.tmSkillLevelGridData && this.domain.tmSkillLevelGridData.length > 0) {
                            index = this.domain.tmSkillLevelGridData.findIndex(row => row.skillLevel == this.domain.selectedListRow.skillLevel && row.revision == this.domain.selectedListRow.revision && row.businessUnit == this.domain.selectedListRow.businessUnit);
                        }
                        if (params.isUpdating && !params.isReactivating) {
                            if (index != -1) {
                                this.domain.tmSkillLevelGridData[index] = data.data.gInspSkillLevel;
                            }
                            this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex] = data.data.gInspSkillLevel;
                        } else if (params.isCreating) {
                            this.domain.tmSkillLevelGridData.push(data.data.gInspSkillLevel);
                            this.domain.currentGridResults.push(data.data.gInspSkillLevel);
                            this.domain.currentTmSkillLevelRecordIndex = this.domain.currentGridResults.length - 1;
                        } else if (params.isDeleting || params.isReactivating) {
                            if (index != -1) {
                                this.domain.tmSkillLevelGridData.splice(index, 1);
                            }
                            if (this.domain.currentGridResults.length > 0) {
                                this.domain.currentGridResults.splice(this.domain.currentTmSkillLevelRecordIndex, 1);
                                if (this.domain.currentTmSkillLevelRecordIndex > 0) {
                                    this.domain.currentTmSkillLevelRecordIndex--;
                                }
                            }

                            if (this.domain.tmSkillLevelGridData.length == 0) {
                                this.setRecord(null, this.Scope);
                                this.$state.go("app.trainingmanagement.tmskilllevel.tmskilllevelquery");
                            }

                            this.setRecord(this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex], this.Scope);
                            this.parentScope.$broadcast('DATA_DELETED_OR_REACTIVATED');

                            return;
                        }
                        this.userAcceptedAllWarnings = false;
                        this.setRecord(data.data.gInspSkillLevel, this.Scope);
                    }
                });
            });
        }
    }

    validateGridData() {
        let valid = true;
        if (!this.domain.applicableProcList.every(item => item.appProcedure && item.appProcedure != undefined && item.appProcedure != "")
            || !this.domain.preqSkillsReqList.every(item => item.prereqSkill && item.prereqSkill != undefined && item.prereqSkill != "")
            || !this.domain.courseTempList.every(item => item.courseId && item.courseId != undefined && item.courseId != "") ) {
            valid = false;
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_NON_NULL_VALUES_IN_GRID, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return valid;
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
                    this.showNextWarningMessage(savedDataWarningMsgs);
                }
            }
        }
    }

    getElementByBindValueForValidationOnly(bindValue) {
        if (bindValue == "trainingType") {
            return this.vari[0].TRAINING_TYPE;
        }
        if (bindValue == "skillClassification") {
            return this.vari[0].SKILL_CLASSIFICATION;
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
            this.saveDataToDb();
        }
    }

    createNewRecord() {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.gInspSkillLevelPk = 0;
        this.domain.selectedListRow.ginspSkillLevelPk = 0;
        this.domain.selectedListRow.isAttachmentRevised = "F";
        this.domain.selectedListRow.isCommentTextRevised = "F";
        this.domain.selectedListRow.isTrainingTextRevised = "F";
        this.domain.selectedListRow.rstatus = "A";
        this.domain.selectedListRow.appliesToIp = "T";
        this.domain.selectedListRow.appliesToGt = "T";
        this.domain.selectedListRow.frequencyType = "N";
        this.domain.selectedListRow.revision = 1;
        this.domain.selectedListRow.appliesToCa = "T";
        this.domain.selectedListRow.appliesToTm = "T";
        this.domain.selectedListRow.classesReq = "F";
        this.domain.selectedListRow.gradeReq = "F";
        this.domain.selectedListRow.certificateReq = "F";
        this.domain.selectedListRow.testingReq = "F";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedListRow.appliesToNc = "T";
        this.domain.selectedListRow.appliesToRi = "T";
        this.domain.selectedListRow.attachmentGrp2 = 0;
        this.domain.selectedListRow.appliesToSn = "T";
        this.domain.selectedListRow.attachmentGrp = 0;
        this.domain.selectedListRow.appliesToAm = "T";
        this.domain.selectedListRow.skillLevel = "";
        this.domain.selectedListRow.commentText = "";
        this.domain.selectedListRow.trainingText = "";

        this.$state.go( "app.trainingmanagement.tmskilllevel.tmskillleveldetail", {},  { "reload": 'app.trainingmanagement.tmskilllevel.tmskillleveldetail' } );
    }

    cancelEdit () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.recordCreationInProcess = false;
            this.domain.dataChanged = false;
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex] = angular.copy(this.domain.originalRecord);
            this.domain.selectedListRow.isAttachmentRevised = "F";
            this.domain.selectedListRow.isCommentTextRevised = "F";
            this.domain.selectedListRow.isTrainingTextRevised = "F";
            this.parentScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    validateData() {
        let isValid = true;
        this.warningMessage = "";
        if (!this.domain.selectedListRow.skillLevel) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_LEVEL;
        } else if ((this.domain.tmSetup && this.domain.tmSetup.trainingTypeValidate == 'V' ) && !this.domain.selectedListRow.trainingType) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_TRAINING_TYPE;
        } else if ((this.domain.tmSetup && this.domain.tmSetup.skillClassValidate == 'V' ) && !this.domain.selectedListRow.skillClass) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_SKILL_CLASSIFICATION;
        }

        if (!this.validateGridData()) {
            isValid = false;
        }

        if (this.warningMessage) {
            isValid = false;
            angular.element( "#tmSkillLevelParentWarningModal" ).modal( "show" );
        }
        return isValid;
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#tmSkillLevelParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    getSkillLevelHistoryList() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.ginspSkillLevelPk > 0 ) {
            let params = {
                "skillLevel":   this.domain.selectedListRow.skillLevel,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.dataService.getSkillLevelHistoryList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#tmSkillLevelParentWarningModal").modal("show");
                } else {
                    angular.element("#skillLevelAuditModal").modal("show");
                    this.skillLevelHistoryListGridConfig = this.getSkillLevelHistoryListGridConfig();
                    this.domain.skillLevelHistoryList = data.data.skillLevelHistoryList;
                    getGridInstance(this.skillLevelHistoryListGridContainer).refresh();
                }
            });
        }
    }

    getSkillLevelHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSkillLevelHistoryListGridColumns( this.vari[0] );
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
        gridConfig.stateStoring = initGridStateStoring( this, this.skillLevelHistoryListGridContainer, this.skillLevelHistoryListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.skillLevelHistoryListGridContainer, this.skillLevelHistoryListGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    getSkillLevelHistoryListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'skillDesc',
                "caption":   lang.SKILL_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.SKILL_DESC
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToAm',
                "caption":            lang.APPLIES_TO_AM,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToAm == 'T' || data.appliesToAm == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToCa == 'T' || data.appliesToCa == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToGt',
                "caption":            lang.APPLIES_TO_GT,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToGt == 'T' || data.appliesToGt == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToIp == 'T' || data.appliesToIp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToNc == 'T' || data.appliesToNc == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            lang.APPLIES_TO_RI,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToRi == 'T' || data.appliesToRi == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSn',
                "caption":            lang.APPLIES_TO_SN,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToSn == 'T' || data.appliesToSn == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTm',
                "caption":            lang.APPLIES_TO_TM,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.appliesToTm == 'T' || data.appliesToTm == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'skillSortCode',
                "caption":   lang.SKILL_SORT_CODE,

            },
            {
                "alignment":          'center',
                "dataField":          'certificateReq',
                "caption":            lang.CERTIFICATE_REQ,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.certificateReq == 'T' || data.certificateReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'gradeParams',
                "caption":   lang.GRADE_PARAMS
            },
            {
                "alignment":          'center',
                "dataField":          'gradeReq',
                "caption":            lang.GRADE_REQUIRED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.gradeReq == 'T' || data.gradeReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'refreshReq',
                "caption":   lang.REFRESH_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'testingReq',
                "caption":            lang.TESTING_REQUIRED,
                "dataType":           "boolean",
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.testingReq == 'T' || data.testingReq == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'trainingType',
                "caption":   lang.TRAINING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'trainingTypeCode',
                "caption":   lang.TRAINING_TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   lang.SKILL_CLASSIFICATION
            }
        ];
        return columns;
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
}

export default TmSkillLevelController;
