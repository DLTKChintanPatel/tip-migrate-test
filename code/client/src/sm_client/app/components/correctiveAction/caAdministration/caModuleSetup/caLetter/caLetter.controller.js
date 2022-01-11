// LINT_TAG 6641503D208F88BC6CAEC67257FE37FB231D7D046FE1E233868D0855B335C23
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class CaLetterController extends ComponentController {
    constructor(caLetterService, dataService, $state, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('caLetter', dataService, $state, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caLetterService = caLetterService;
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.closeLoading = false;
        this.introLoading = false;
        this.complimentaryCloseList = [ 'Sincerely', 'Respectfully' ];
        let self = this;
        this.currentSelectedRecord = {};
        this.recordEdited = false;
        if (this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E') {
            this.isScreenReadOnly = false;
        } else {
            this.isScreenReadOnly = true;
        }
        this.isScreenReadOnly = false;
        this.letterList = [];
        this.currentSelectedRecordIndex = 0;
        this.loadData();

        super.activate();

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

    loadCaLetterIndroductionText() {
        if (this.currentSelectedRecord && this.currentSelectedRecord.introMtsn) {
            let caLetterintroTextRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.currentSelectedRecord.introMtsn,
                "businessUnit": this.currentSelectedRecord.businessUnit
            };
            if (caLetterintroTextRequestDto.mtsn != null && caLetterintroTextRequestDto.mtsn != 0) {
                this.caLetterService.getMemoText( caLetterintroTextRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introLoading = true;
                        this.currentSelectedRecord.introTextUpdated = false;
                        this.currentSelectedRecord.introText = data.memoHtml;
                        setTimeout(() => {
                            this.introLoading = false;
                        }, 300);
                    }
                });
            }
        } else {
            this.currentSelectedRecord.introTextUpdated = false;
            this.currentSelectedRecord.introText = '';
        }
    }

    loadCaLetterCloseText() {
        if (this.currentSelectedRecord && this.currentSelectedRecord.closeMtsn) {
            let caLetterCloseTextRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.currentSelectedRecord.closeMtsn,
                "businessUnit": this.currentSelectedRecord.businessUnit
            };
            if (caLetterCloseTextRequestDto.mtsn != null && caLetterCloseTextRequestDto.mtsn != 0) {
                this.caLetterService.getMemoText( caLetterCloseTextRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.closeLoading = true;
                        this.currentSelectedRecord.closeTextUpdated = false;
                        this.currentSelectedRecord.closeText = data.memoHtml;
                        setTimeout(() => {
                            this.closeLoading = false;
                        }, 300);
                    }
                });
            }
        } else {
            this.currentSelectedRecord.closeTextUpdated = false;
            this.currentSelectedRecord.closeText = '';
        }
    }

    loadData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        let curBusinessUnit = this.userData.businessUnit;
        this.caLetterService.getCaLetterList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList = data.caLetterList;
                let defaultCaLetter = [ 'LTRESPONSE', 'LTACTION' ];
                defaultCaLetter.forEach(item => {
                    if (this.caLetterList.findIndex(item2 => (item2.configName == item && item2.businessUnit === curBusinessUnit) ) == -1) {
                        this.createNewCaLetter(item);
                    }
                });
                this.currentSelectedRecordIndex = 0;
                this.setRecord();
                this.loadCaLetterIndroductionText();
                this.loadCaLetterCloseText();
            }
        });
    }

    createNewCaLetter(configName) {
        this.saveNewCaLetter({
            "configName":       configName,
            "introMtsn":        0,
            "closeMtsn":        0,
            "businessUnit":     this.userData.businessUnit,
            "introText":        null,
            "introTextUpdated": false,
            "closeText":        null,
            "closeTextUpdated": false
        });
    }

    saveNewCaLetter(config) {
        let params = {
            "caLetterRecord": config,
            "businessUnit":   config.businessUnit,
            "isNew":          true
        };

        this.caLetterService.updateSaveCaLetterRecord(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList.push(data.caLetterRecord);
                if (this.currentSelectedRecord == null) {
                    this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
                    this.recordEdited = false;
                }
            }
        });
    }

    dataModified() {
        this.recordEdited = true;
    }

    cancelChanges() {
        this.recordEdited = false;
        this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
        this.loadCaLetterIndroductionText();
        this.loadCaLetterCloseText();
    }

    setRecord() {
        this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
        if (this.userData.menuAccessMap.CAfrmCaLetter416 && this.userData.menuAccessMap.CAfrmCaLetter416.accessType == 'E' && this.userData.businessUnit == this.currentSelectedRecord.businessUnit) {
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
            "caLetterRecord": this.currentSelectedRecord,
            "businessUnit":   this.currentSelectedRecord.businessUnit,
            "isNew":          this.currentSelectedRecord.isNew
        };

        this.caLetterService.updateSaveCaLetterRecord(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caLetterList[this.currentSelectedRecordIndex] = data.caLetterRecord;
                this.currentSelectedRecord = angular.copy(this.caLetterList[this.currentSelectedRecordIndex]);
                this.recordEdited = false;
                this.loadCaLetterCloseText();
                this.loadCaLetterIndroductionText();
            }
        });
    }

    checkShouldPreventStateChange() {
        return this.recordEdited;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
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
        }
        return doLogout;
    }

    getEditorConfigForIntro() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.toolbar.items = this.getJasperSupportedToolbarItems(editorConfig.toolbar);
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.currentSelectedRecord.introTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedRecord.introText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForClose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.toolbar.items = this.getJasperSupportedToolbarItems(editorConfig.toolbar);
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.currentSelectedRecord.closeTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.currentSelectedRecord.closeText',
            "readOnly": 'vm.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isFirstRecord() {
        return (this.caLetterList && this.currentSelectedRecordIndex === 0) || !this.caLetterList;
    }

    isLastRecord() {
        return (this.caLetterList && this.currentSelectedRecordIndex === this.caLetterList.length - 1) || !this.caLetterList;
    }
}

export default CaLetterController;
