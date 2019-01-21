// LINT_TAG 855D323DA06323B2B983AD1211EA2FDEED13B39801D17B49F01B2E9A7B22A9BD
'use strict';
import $log from 'hlog';
import ChProcessReportTypeController from '../chProcessReportType.controller'

class ChProcessReportTypeIntroductionController extends ChProcessReportTypeController {
    constructor(chProcessReportTypeIntroductionService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, chProcessReportTypeService, messageDialogBoxService) {
        super("chProcessReportTypeIntroduction", chProcessReportTypeService, dataService, $state, chProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chProcessReportTypeIntroductionService = chProcessReportTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.headerLoading = false;
        let headerEditable = document.getElementById('headerMemo');
        headerEditable.addEventListener('input', () => { this.updateChProcessReportTypeHeaderText(); });
        this.loadChProcessReportTypeHeader();
        
        this.introductionLoading = false;
        let introductionEditable = document.getElementById('introductionMemo');
        introductionEditable.addEventListener('input', () => { this.updateChProcessReportTypeIntroductionText(); });
        this.loadChProcessReportTypeIntroduction();
        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadChProcessReportTypeHeader();
            this.loadChProcessReportTypeIntroduction();
        });
    }

    updateChProcessReportTypeIntroductionText() {
        if(!this.introductionLoading && $('#introductionMemo').html() != this.domain.currentSelectedRecord.introductionText) {
            this.domain.currentSelectedRecord.introductionTextUpdated = true;
            this.domain.currentSelectedRecord.introductionText = $('#introductionMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadChProcessReportTypeIntroduction() {
        $('#introductionMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introductionTextUpdated) {
            let chProcessReportTypeIntroductionRequestDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introductionMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (chProcessReportTypeIntroductionRequestDto.mtsn != null && chProcessReportTypeIntroductionRequestDto.mtsn != 0) {
                this.chProcessReportTypeIntroductionService.getMemoText( chProcessReportTypeIntroductionRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introductionLoading = true;
                        this.domain.currentSelectedRecord.introductionTextUpdated = false;
                        this.domain.currentSelectedRecord.introductionText = data.memoHtml;
                        $('#introductionMemo').html(data.memoHtml);
                        setTimeout(() => { this.introductionLoading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.introductionText = '';
                $('#introductionMemo').html('');
            }
        }
    }

    updateChProcessReportTypeHeaderText() {
        if(!this.headerLoading && $('#headerMemo').html() != this.domain.currentSelectedRecord.pageHeaderText) {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRecord.pageHeaderText = $('#headerMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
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
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.headerLoading = true;
                        this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                        this.domain.currentSelectedRecord.pageHeaderText = data.memoHtml;
                        $('#headerMemo').html(data.memoHtml);
                        setTimeout(() => { this.headerLoading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.pageHeaderText = '';
                $('#headerMemo').html('');
            }
        }
    }
}

export default ChProcessReportTypeIntroductionController;