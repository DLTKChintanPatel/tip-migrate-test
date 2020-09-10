// LINT_TAG 6122155A6EBCF90BD3F630BD77FC5EAFEC57271136F3F3A7CB21BD9B9241224B
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqProcessReportTypeBodyAndClosingController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeBodyAndClosingService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeBodyAndClosing", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.apqProcessReportTypeBodyAndClosingService = apqProcessReportTypeBodyAndClosingService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.pageFooterLoading = false;
        this.loadApqProcessReportTypePageFooter();
        this.closeLoading = false;
        this.loadApqProcessReportTypeClose();

        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadApqProcessReportTypePageFooter();
            this.loadApqProcessReportTypeClose();
        });

        this.closeTextEdit = () => {
            self.domain.currentSelectedRecord.closeTextUpdated = true;
            this.dataModified()
        }; 
    
        this.pageFooterTextEdit = () => {
            self.domain.currentSelectedRecord.pageFooterTextUpdated = true;
            this.dataModified()
        };
    }

    loadApqProcessReportTypeClose() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closeTextUpdated) {
            let apqProcessReportTypeCloseRequestDto = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.closeMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (apqProcessReportTypeCloseRequestDto.mtsn != null && apqProcessReportTypeCloseRequestDto.mtsn != 0) {
                this.apqProcessReportTypeBodyAndClosingService.getMemoText( apqProcessReportTypeCloseRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.closeLoading = true;
                        this.domain.currentSelectedRecord.closeTextUpdated = false;
                        this.domain.currentSelectedRecord.closeText = data.memoHtml;
                        setTimeout(() => {
                            this.closeLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.closeTextUpdated = false;
                this.domain.currentSelectedRecord.closeText = '';
            }
        }
    }

    loadApqProcessReportTypePageFooter() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            let apqProcessReportTypePageFooterRequestDto = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageFooterMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (apqProcessReportTypePageFooterRequestDto.mtsn != null && apqProcessReportTypePageFooterRequestDto.mtsn != 0) {
                this.apqProcessReportTypeBodyAndClosingService.getMemoText( apqProcessReportTypePageFooterRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pageFooterLoading = true;
                        this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                        this.domain.currentSelectedRecord.pageFooterText = data.memoHtml;
                        setTimeout(() => {
                            this.pageFooterLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = '';
            }
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && (goingToState.includes("app.apqprocessreporttype.apqprocessreporttypelist") || !goingToState.includes("app.apqprocessreporttype"))) {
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

    getEditorConfigForClose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.closeTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.closeText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForFooter() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.pageFooterTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageFooterText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.closeTextElement = {
            "id":            "pageHeader",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'closeText',
            "ngChangeEvent": this.closeTextEdit,
        };

        this.zoomElement = this.closeTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.pageFooterElement = {
            "id":            "pageIntro",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageFooterText',
            "ngChangeEvent": this.pageFooterTextEdit,
        };

        this.zoomElement = this.pageFooterElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default ApqProcessReportTypeBodyAndClosingController;