// LINT_TAG FE00E19E7CC16C6A27F4C3FF9D0B8135BC94122C538E2345E20B542A9BD59E44
'use strict';
import $log from 'hlog';
import ChProcessReportTypeController from '../chProcessReportType.controller';
import { openZoomMemoForm } from '../../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ChProcessReportTypeIntroductionController extends ChProcessReportTypeController {
    constructor(chProcessReportTypeIntroductionService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, chProcessReportTypeService, messageDialogBoxService) {
        super("chProcessReportTypeIntroduction", chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chProcessReportTypeIntroductionService = chProcessReportTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.headerLoading = false;
        this.loadChProcessReportTypeHeader();

        this.introductionLoading = false;
        this.loadChProcessReportTypeIntroduction();
        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadChProcessReportTypeHeader();
            this.loadChProcessReportTypeIntroduction();
        });

        this.pageHeaderEdit = () => {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.dataModified();
        };
    
        this.introductionTextEdit = () => {
            this.domain.currentSelectedRecord.introductionTextUpdated = true;
            this.dataModified();
        };
    }

    loadChProcessReportTypeIntroduction() {
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introductionTextUpdated) {
            let chProcessReportTypeIntroductionRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introductionMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chProcessReportTypeIntroductionRequestDto.mtsn != null && chProcessReportTypeIntroductionRequestDto.mtsn != 0) {
                this.chProcessReportTypeIntroductionService.getMemoText( chProcessReportTypeIntroductionRequestDto ).then( data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introductionLoading = true;
                        this.domain.currentSelectedRecord.introductionTextUpdated = false;
                        this.domain.currentSelectedRecord.introductionText = data.memoHtml;
                        setTimeout(() => {
                            this.introductionLoading = false;
                        }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.introductionText = '';
            }
        }
    }

    loadChProcessReportTypeHeader() {
        $('#headerMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let chProcessReportTypeHeaderRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageHeaderMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chProcessReportTypeHeaderRequestDto.mtsn != null && chProcessReportTypeHeaderRequestDto.mtsn != 0) {
                this.chProcessReportTypeIntroductionService.getMemoText( chProcessReportTypeHeaderRequestDto ).then( data => {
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
                    self.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.pageHeaderText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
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
                    self.domain.currentSelectedRecord.introductionTextUpdated = true;
                    self.dataModified();
                }
            });
        };
        editorConfig.readOnly = 'vm.idomain.isScreenReadOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introductionText',
            "readOnly": 'vm.domain.isScreenReadOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.pageHeaderTextElement = {
            "id":            "pageHeaderText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'pageHeaderText',
            "ngChangeEvent": this.pageHeaderEdit,
        };

        this.zoomElement = this.pageHeaderTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.introductionTextElement = {
            "id":            "introductionText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'introductionText',
            "ngChangeEvent": this.introductionTextEdit,
        };

        this.zoomElement = this.introductionTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default ChProcessReportTypeIntroductionController;