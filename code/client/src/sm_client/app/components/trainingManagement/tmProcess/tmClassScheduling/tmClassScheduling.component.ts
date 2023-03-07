'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TmClassSchedulingService } from './tmClassScheduling.service';
import { TmClassSchedulingDomain } from './tmClassSchedulingAngular.domain';
import { TmClassSchedulingCommonController } from './tmClassSchedulingCommon.controller';
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import lodash from 'lodash';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TmTrainingClassHist } from 'src/sm_client/app/common/dataservice/domain/tmTrainingClassHist.model';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TmClassHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmClassHistRequestDTO.model';

@Component({
    selector: 'tm-class-scheduling',
    templateUrl: './tmClassScheduling.html'
})
export class TmClassSchedulingComponent extends TmClassSchedulingCommonController  implements OnInit, OnDestroy {
    tmTrainingClassAuditContainer: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassAuditGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    tmTrainingClassAuditGridConfig: TipGridConfig<TmTrainingClassHist>;
    tmTrainingClassHistList: TmTrainingClassHist[];
    instructorHistCommentsAttachSettings: TipAttachmentSettings;
    classPurposeHistAttachments: TipAttachmentSettings;
    tmTrainingClassHistInstructorMemo: string;
    tmTrainingClassHistPurposeMemo: string;
    userAcceptedAllWarnings: boolean;

	@ViewChild(GridComponent) auditDataGrid: GridComponent;
    @ViewChild("classPurposeHistContainer") classPurposeHistContainer: DxHtmlEditorComponent;
    @ViewChild("instructorCommentsHistContainer") instructorCommentsHistContainer: DxHtmlEditorComponent;
    
    constructor(tmClassSchedulingService: TmClassSchedulingService, domain: TmClassSchedulingDomain, tipSharedService: TipSharedService) {
        super('tmClassScheduling', domain, tmClassSchedulingService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.tmTrainingClassAuditContainer = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_AUDIT_GRID_CONTAINER;
        this.tmTrainingClassAuditGenericName = GRID_CONTAINERS_GENERIC_NAMES.TM_TRAINING_CLASS_AUDI_GRID_GENERIC_NAME;
        this.domain.allAttachmentBars = [];
        if (!this.domain.startMs) {
            this.domain.startMs = this.tipSharedService.dataService.getStartMs();
        }
        this.getSetupParams();
        this.loadTmPwAdmin();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        // this.tmTrainingClassAuditGridHelper = new GridHelper(this.dataService, this.tmTrainingClassAuditContainer, this.tmTrainingClassAuditGenericName, this.auditDataGrid.getGridInstance());
        this.setEditorConfigForRemarksHist();
        this.setEditorConfigForClassPurposeHist();
    }

    loadTmPwAdmin(): void {
        if (!this.domain.tmPwadmin || !this.domain.tmPwadmin.businessUnit) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.tmClassSchedulingService.getTmPwadmin(params).subscribe(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.tmPwadmin = data.tmPwadmin;
                }
            });
        }
    }

    triggerSave() {
        // this.domain.dispatchEvent('SAVE_DATA');
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }

    convertDateBackToDbCompatible(record) {
        record.plannedStartDate = dateToFrmtDate(record.plannedStartDate);
        record.plannedEndDate = dateToFrmtDate(record.plannedEndDate);
        record.dateCompleted = dateToFrmtDate(record.dateCompleted);
        //// record.dateModified = dateToFrmtDate(record.dateModified);
    }

    saveData(record) {
        if (record && this.validateData(record)) {
            if (record.minAttendees && record.maxAttendees) {
                if (record.minAttendees > record.maxAttendees) {
                    let warningMessage = this.vari[0].MAX_ATTENDEES_MUST_BE_GREATER_THAN_OR_EQUAL_TO_MIN_ATTENDEES;
                    this.showMessageBox(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK);
                    return;
                }
            }
            TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
                record.classPurpose = this.removeHeadAndBodyTagsFromHTML(record.classPurpose);
                record.instructorComments = this.removeHeadAndBodyTagsFromHTML(record.instructorComments);
                this.convertDateBackToDbCompatible(record);
                record.trainingClassDesc = lodash.cloneDeep(record.courseDesc);
                let params = {
                    "isNew":                 this.domain.newRecord,
                    "tmClassScheduleDTO":    record,
                    "businessUnit":          this.userData.businessUnit,
                    "isClassUpdated":        true,
                    "isClassPurposeRevised": record.isClassPurposeRevised,
                    "isInstCommentsRevised": record.isInstCommentsRevised,
                    "userAcceptedWarnings":  this.userAcceptedAllWarnings
                };

                this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
                    $log.info('saveUpdateClassScheduling: ', data);
                    if (data.message) {
                        this.handleValidationErrors(data.message, record);
                        //// this.parentScope.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        //// angular.element("#warningMessTmClassScheduling").modal("show");
                    } else {
                        let oldIndex = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        this.domain.currentSelectedRecord = data.tmClassScheduleDTO[0];
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                        if (this.domain.newRecord == true) {
                            this.domain.originalGridData.push(data.tmClassScheduleDTO[0]);
                            this.domain.currentGridResults.push(data.tmClassScheduleDTO[0]);
                            this.domain.currentRecordIndex = (this.domain.currentGridResults.length - 1);
                        } else {
                            this.domain.originalGridData[oldIndex] = data.tmClassScheduleDTO[0];
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.tmClassScheduleDTO[0];
                        }
                        this.userAcceptedAllWarnings = false;
                        this.domain.saveCancel();
                        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
                    }
                });
            });
        }
    }

    validateData(record) {
        let isValid = true;
        let msgList = [];
        if ((this.domain.tmSetup && this.domain.tmSetup.trainingMethodValidate == 'V') && !record.trainingMethod) {
            let warningMessage = this.vari[0].PLEASE_ENTER_TRAINING_METHOD;
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.roomSetupValidate == 'V') && !record.roomSetup) {
            let warningMessage = this.vari[0].PLEASE_ENTER_ROOM_SETUP;
            msgList.push(warningMessage);
        }
        if ((this.domain.tmSetup && this.domain.tmSetup.surveyFreqValidate == 'V') && !record.surveyFreq) {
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
            this.showMessageBox(msgList.join("\n"), MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    handleValidationErrors(message, record) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.showMessageBox(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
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

                    //// element.drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", element) + '\n';
                    //// if (this.focusId == "") {
                    ////     this.focusId = errors[i].fieldName;
                    //// }
                } else {
                    savedDataWarningMsgs.push(errors[i].fieldName);
                }
            }

            if (!validData) {
                //// If there are Errors, user cannot continue.
                savedDataWarningMsgs = [];
                this.showMessageBox(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.OK);
            } else {
                //// If there are Warnings, user must accept them to continue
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
            this.showMessageBox(this.getVariMessage(errorMsg), MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.showNextWarningMessage(savedDataWarningMsgs, record);
                    }
                });
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData(record);
        }
    }

    cancelData() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBars).then(() => {
            if (this.domain.newRecord) {
                if (this.domain.currentSelectedRecord) {
                    this.domain.saveCancel();
                    // this.domain.dispatchEvent('CANCEL_DATA');
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
                } else {
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            } else {
                this.domain.saveCancel();
                // this.domain.dispatchEvent('CANCEL_DATA');
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
            }
        });
    }

    createNewSegment() {
        this.tipSharedService.uiRouter.stateService.go("app.trainingmanagement.tmclassscheduling.tmclass", {},  { "reload": 'app.trainingmanagement.tmclassscheduling.tmclass' });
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
        this.showMessageBox("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSegment();
            }
        });
    }

    deleteSegment() {
        let params = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "I";

        this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
            $log.info('saveUpdateClassScheduling: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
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
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    // this.domain.dispatchEvent('DELETE_DATA');
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
    }

    reactivateSegment() {
        let params = {
            "isNew":              false,
            "tmClassScheduleDTO": this.domain.currentSelectedRecord,
            "businessUnit":       this.userData.businessUnit,
            "isClassUpdated":     true
        };
        params.tmClassScheduleDTO.RStatus = "A";

        this.tmClassSchedulingService.saveUpdateClassScheduling(params).subscribe(data => {
            $log.info('saveUpdateClassScheduling: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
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
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    // this.domain.dispatchEvent('DELETE_DATA');
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                } else {
                    this.domain.currentSelectedRecord = null;
                    this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                    this.navToQueryTab();
                }
            }
        });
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
        record.plannedStartDate =frmtDateToDate(record.plannedStartDate);
        record.plannedEndDate =frmtDateToDate(record.plannedEndDate);
        record.dateModified =frmtDateToDate(record.dateModified);
        this.domain.currentSelectedRecord = record;
        this.domain.originalRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        this.getInstructorsDeptNum();
        // this.domain.dispatchEvent('RECORD_CHANGED');
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    allowPrev () {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0) ? true : false;
    }

    allowNext () {
        return (this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1)) ? true : false;
    }

    // isScreenReadOnly() {
    //     let isReadOnly = false;
    //     if (this.domain.accessType != 'E' || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus != 'A' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
    //         isReadOnly = true;
    //     }
    //     ////need to check screen specific access type
    //     if ((this.name === 'tmClass' && this.domain.classAccessType != 'E') || (this.name === 'tmScheduling' && this.domain.schedulingAccessType != 'E')) {
    //         isReadOnly = true;
    //     }

    //     return isReadOnly;
    // }

    getSetupParams() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.tmClassSchedulingService.getTmParameters(params).subscribe(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tmSetup = data.setup;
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

        this.setupAttachBars(this.instructorHistCommentsAttachSettings);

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

        this.setupAttachBars(this.classPurposeHistAttachments);

        let params: TmClassHistRequestDTO = {
            "trainngClassSn": this.domain.currentSelectedRecord.trainingClassSn,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.tmClassSchedulingService.getTmTrainingClassHist(params).subscribe(data =>{
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tmTrainingClassHistList = data.classHist;
                this.tmTrainingClassAuditGridConfig = this.getTrainingClassAuditGridConfig();
                showModal("#tmTrainingClassAudit");
            }
        });
    }

    getTrainingClassAuditGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.tmTrainingClassAuditContainer); ////Load default config from Grid Component
        gridConfig.columns = this.tmClassSchedulingService.getClassAuditColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.setAuditMemo(e.component.getSelectedRowsData()[0]);
            } else {
                this.setAuditMemo(e.component.getSelectedRowsData());
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setAuditMemo(e.data);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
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

            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tmTrainingClassHistInstructorMemo = data.text;
                }
            });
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

            this.tmClassSchedulingService.getMemoText(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tmTrainingClassHistPurposeMemo = data.text;
                }
            });
        } else {
            this.tmTrainingClassHistPurposeMemo = "";
        }
    }

    setEditorConfigForRemarksHist() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        setHtmlConfigToComponent(this.instructorCommentsHistContainer, editorConfig);
    }

    setEditorConfigForClassPurposeHist() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        setHtmlConfigToComponent(this.classPurposeHistContainer, editorConfig);
    }
}