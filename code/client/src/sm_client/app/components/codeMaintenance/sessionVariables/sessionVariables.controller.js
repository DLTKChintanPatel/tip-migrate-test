// LINT_TAG 815C4771B045B2CB55FBBAE6D8F8453638E6AF1B4F4259D6CA63DECCBEC119BE
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { openDmTypeFindForm } from '../../common/dmTypeFindForm/dmTypeFindForm.controller.js';

class SessionVariablesController extends ComponentController {
    constructor(sessionVariablesService, dataService, $state, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('sessionVariables', dataService, $state, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.sessionVariablesService = sessionVariablesService;
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.closeLoading = false;
        this.introLoading = false;
        this.complimentaryCloseList = ['Sincerely', 'Respectfully'];
        let introMemoEditable = document.getElementById('introMemo');
        this.frcPassword = null;
        let self = this;
        this.currentSelectedRecord = {};
        this.recordEdited = false;
        if(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E') {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
        this.isScreenReadOnly = false;
        this.letterList = [];
        this.currentSelectedRecordIndex = 0;
        this.loadData();

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    updateCaLetterIndroductionText() {
        if(!this.introLoading && $('#introMemo').html() != this.currentSelectedRecord.introText) {
            this.currentSelectedRecord.introTextUpdated = true;
            this.currentSelectedRecord.introText = $('#introMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    updateCaLetterCloseText() {
        if(!this.closeLoading && $('#closeMemo').html() != this.currentSelectedRecord.closeText) {
            this.currentSelectedRecord.closeTextUpdated = true;
            this.currentSelectedRecord.closeText = $('#closeMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaLetterIndroductionText() {
        $('#introMemo').attr('contenteditable', !this.isScreenReadOnly);
        if (this.currentSelectedRecord && this.currentSelectedRecord.introMtsn) {
            let caLetterintroTextRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.currentSelectedRecord.introMtsn,
                "businessUnit": this.currentSelectedRecord.businessUnit
            };
            if (caLetterintroTextRequestDto.mtsn != null && caLetterintroTextRequestDto.mtsn != 0) {
                this.sessionVariablesService.getMemoText( caLetterintroTextRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introLoading = true;
                        this.currentSelectedRecord.introTextUpdated = false;
                        this.currentSelectedRecord.introText = data.memoHtml;
                        $('#introMemo').html(data.memoHtml);
                        setTimeout(() => { this.introLoading = false; }, 300);
                    }
                });
            }
        } else {
            this.currentSelectedRecord.introTextUpdated = false;
            this.currentSelectedRecord.introText = '';
            $('#introMemo').html('');
        }
    }

    loadCaLetterCloseText() {
        $('#closeMemo').attr('contenteditable', !this.isScreenReadOnly);
        if (this.currentSelectedRecord && this.currentSelectedRecord.closeMtsn) {
            let caLetterCloseTextRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.currentSelectedRecord.closeMtsn,
                "businessUnit": this.currentSelectedRecord.businessUnit
            };
            if (caLetterCloseTextRequestDto.mtsn != null && caLetterCloseTextRequestDto.mtsn != 0) {
                this.sessionVariablesService.getMemoText( caLetterCloseTextRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.closeLoading = true;
                        this.currentSelectedRecord.closeTextUpdated = false;
                        this.currentSelectedRecord.closeText = data.memoHtml;
                        $('#closeMemo').html(data.memoHtml);
                        setTimeout(() => { this.closeLoading = false; }, 300);
                    }
                });
            } 
        } else {
            this.currentSelectedRecord.closeTextUpdated = false;
            this.currentSelectedRecord.closeText = '';
            $('#closeMemo').html('');
        }
    }

    loadData() {
        let params = {
            businessUnit: this.userData.businessUnit
        }
        this.sessionVariablesService.getCaLetterList(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList = data.caLetterList;
                let defaultCaLetter = ['LTRESPONSE', 'LTACTION'];
                defaultCaLetter.forEach(item => {
                    if(this.caLetterList.findIndex(item2 => item2.configName == item) == -1) {
                        this.createNewCaLetter(item);
                    }
                })
                this.currentSelectedRecordIndex = 0;
                this.setRecord();
                this.loadCaLetterIndroductionText();
                this.loadCaLetterCloseText();
            }
        });
    }

    createNewCaLetter(configName) {
        this.saveNewCaLetter({
            configName: configName,
            introMtsn: 0,
            closeMtsn: 0,
            businessUnit: this.userData.businessUnit,
            introText: null,
            introTextUpdated: false,
            closeText: null,
            closeTextUpdated: false
        });
    }

    saveNewCaLetter(config) {
        let params = {
            caLetterRecord: config,
            businessUnit: config.businessUnit,
            isNew: true
        }

        this.sessionVariablesService.updateSaveCaLetterRecord(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList.push(data.caLetterRecord);
                if(this.currentSelectedRecord == null) {
                    this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
                    this.recordEdited = false;
                }
            }
        })
    }

    dataModified() {
        this.recordEdited = true;
    }

    cancelChanges() {
        this.recordEdited = false;
        this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
    }

    setRecord() {
        this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
        if(this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E' && this.userData.businessUnit == this.currentSelectedRecord.businessUnit) {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
        this.loadCaLetterIndroductionText();
        this.loadCaLetterCloseText();
    }

    firstRecord() {
        if (this.caLetterList && this.caLetterList.length > 1) {
            this.currentSelectedRecordIndex = 0;
            this.setRecord();
        }
    }

    prevRecord() {
        if (this.caLetterList && this.caLetterList.length > 1 && this.currentSelectedRecordIndex > 0) {
            this.currentSelectedRecordIndex--;
            this.setRecord();
        }
    }

    nextRecord() {
        if (this.caLetterList && this.caLetterList.length > 1 && this.currentSelectedRecordIndex < this.caLetterList.length - 1) {
            this.currentSelectedRecordIndex++;
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.caLetterList && this.caLetterList.length > 1) {
            this.currentSelectedRecordIndex = this.caLetterList.length - 1;
            this.setRecord();
        }
    }

    saveChanges() {
        let params = {
            caLetterRecord: this.currentSelectedRecord,
            businessUnit: this.currentSelectedRecord.businessUnit,
            isNew: this.currentSelectedRecord.isNew
        }

        this.sessionVariablesService.updateSaveCaLetterRecord(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList[this.currentSelectedRecordIndex] = data.caLetterRecord;
                this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
                this.recordEdited = false;
            }
        })
    }
    confirmVoid() {
        this.warningMessage = this.vari[0].CONFIRM_VOID_NC;
        angular.element('#warningVoidYesNo').modal('show');
    }
    clickWarningYes() {
        angular.element('#warningVoidYesNo').modal('hide');
        //TODO 
        angular.element('#voidCommentModal').modal('show');
    }

    clickWarningNo() {
        angular.element('#warningVoidYesNo').modal('hide');
    }

    voidCommentCancel() {
        angular.element('#voidCommentModal').modal('hide');
        this.query.voidComment = "";
        this.doVoid();
    }

    voidCommentOK() {
        angular.element('#voidCommentModal').modal('hide');
        this.doVoid()
    }
    checkShouldPreventStateChange() {
        return this.recordEdited;
    }


    openDepartmentFindForm() {
        // angular.element('#departmentQuery2').modal('show');
        // openDepartmentFindForm2(this);
    }
    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let shouldPreventStateChange = this.checkShouldPreventStateChange();
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openDmTypeFindForm() {
        angular.element( '#dmTypeFormQuery' ).modal( 'show' );
        openDmTypeFindForm( this, true );
    }

    dmTypeFindFormGridClickOK(data) {
        this.frcPassword = data[0].dmTypeCode;
        angular.element( '#dmTypeFormQuery' ).modal( 'hide' );
    }
}

export default SessionVariablesController;