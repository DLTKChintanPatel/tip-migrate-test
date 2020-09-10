// LINT_TAG CD082F37EA2DBA96962BD3BA98E2880E661CA176E8E152FAC0360BB5BC5D844F
'use strict';
import $log from 'hlog';
import ApqProcessReportTypeController from '../apqProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqProcessReportTypeIntroductionController extends ApqProcessReportTypeController {
    constructor(apqProcessReportTypeIntroductionService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, apqProcessReportTypeService, messageDialogBoxService) {
        super("apqProcessReportTypeIntroduction", apqProcessReportTypeService, dataService, $state, apqProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.apqProcessReportTypeIntroductionService = apqProcessReportTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.headerLoading = false;
        this.loadApqProcessReportTypeHeader();
        this.introLoading = false;
        this.loadApqProcessReportTypeIntro();
        this.scope.$on('APQ_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadApqProcessReportTypeHeader();
            this.loadApqProcessReportTypeIntro();
        });

        this.introTextEdit = () => {
            self.domain.currentSelectedRecord.introTextUpdated = true;
            this.dataModified()
        }; 
    
        this.pageHeaderTextEdit = () => {
            self.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.dataModified()
        };
    }

    loadApqProcessReportTypeIntro() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            let apqProcessReportTypeIntroRequestDto = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (apqProcessReportTypeIntroRequestDto.mtsn != null && apqProcessReportTypeIntroRequestDto.mtsn != 0) {
                this.apqProcessReportTypeIntroductionService.getMemoText( apqProcessReportTypeIntroRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introLoading = true;
                        this.domain.currentSelectedRecord.introTextUpdated = false;
                        this.domain.currentSelectedRecord.introText = data.memoHtml;
                        setTimeout(() => {
                            this.introLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.introText = '';
            }
        }
    }

    loadApqProcessReportTypeHeader() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let apqProcessReportHeaderRequestDto = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageHeaderMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (apqProcessReportHeaderRequestDto.mtsn != null && apqProcessReportHeaderRequestDto.mtsn != 0) {
                this.apqProcessReportIntroductionService.getMemoText( apqProcessReportHeaderRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.headerLoading = true;
                        this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                        this.domain.currentSelectedRecord.pageHeaderText = data.memoHtml;
                        setTimeout(() => {
                            this.headerLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = '';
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

    getEditorConfigForIntro() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.introTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForHeader() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250; 
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.pageHeaderTextEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText ',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.pageHeaderElement = {
            "id":            "pageHeader",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderTextEdit,
        };
        this.zoomElement = this.pageHeaderElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.pageIntroElement = {
            "id":            "pageIntro",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'introText',
            "ngChangeEvent": this.introTextEdit,
        };

        this.zoomElement = this.pageIntroElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default ApqProcessReportTypeIntroductionController;