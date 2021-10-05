// LINT_TAG 749418893502C84DDF098F9F71C0517BA22F8F3FEC5CC8B4D1DD40A82726CAF6
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class CaProcessReportTypeIntroductionController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeIntroductionService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeIntroduction", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caProcessReportTypeIntroductionService = caProcessReportTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.headerLoading = false;
        this.loadCaProcessReportTypeHeader();
        this.introLoading = false;
        this.loadCaProcessReportTypeIntro();
        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadCaProcessReportTypeHeader();
            this.loadCaProcessReportTypeIntro();
        });

        this.introTextEdit = () => {
            self.domain.currentSelectedRecord.introTextUpdated = true;
            this.dataModified();
        }; 
    
        this.pageHeaderTextEdit = () => {
            self.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.dataModified();
        };
    }

    loadCaProcessReportTypeIntro() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            let caProcessReportTypeIntroRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypeIntroRequestDto.mtsn != null && caProcessReportTypeIntroRequestDto.mtsn != 0) {
                this.caProcessReportTypeIntroductionService.getMemoText( caProcessReportTypeIntroRequestDto ).then( data => {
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

    loadCaProcessReportTypeHeader() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let caProcessReportTypeHeaderRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageHeaderMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypeHeaderRequestDto.mtsn != null && caProcessReportTypeHeaderRequestDto.mtsn != 0) {
                this.caProcessReportTypeIntroductionService.getMemoText( caProcessReportTypeHeaderRequestDto ).then( data => {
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
                if (this.domain.recordEdited && (goingToState.includes("app.caprocessreporttype.caprocessreporttypelist") || !goingToState.includes("app.caprocessreporttype"))) {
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
        editorConfig.readOnly = 'vm.isReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introText ',
            "readOnly": 'vm.isReadOnly()',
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
        editorConfig.readOnly = 'vm.isReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText ',
            "readOnly": 'vm.isReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isReadOnly() {
        return this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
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

export default CaProcessReportTypeIntroductionController;