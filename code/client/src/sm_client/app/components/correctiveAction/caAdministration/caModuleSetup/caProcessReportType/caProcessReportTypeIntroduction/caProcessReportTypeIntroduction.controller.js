// LINT_TAG 1CFBD285A48077CF0468752931CDF6CB7DE6A074DD054EB662972059ED574459
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller'

class CaProcessReportTypeIntroductionController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeIntroductionService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeIntroduction", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caProcessReportTypeIntroductionService = caProcessReportTypeIntroductionService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.headerLoading = false;
        let headerEditable = document.getElementById('headerMemo');
        headerEditable.addEventListener('input', () => { this.updateCaProcessReportTypeHeaderText(); });
        this.loadCaProcessReportTypeHeader();
        
        this.introLoading = false;
        let introEditable = document.getElementById('introMemo');
        introEditable.addEventListener('input', () => { this.updateCaProcessReportTypeIntroText(); });
        this.loadCaProcessReportTypeIntro();
        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadCaProcessReportTypeHeader();
            this.loadCaProcessReportTypeIntro();
        });
    }

    updateCaProcessReportTypeIntroText() {
        if(!this.introLoading && $('#introMemo').html() != this.domain.currentSelectedRecord.introText) {
            this.domain.currentSelectedRecord.introTextUpdated = true;
            this.domain.currentSelectedRecord.introText = $('#introMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaProcessReportTypeIntro() {
        $('#introMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introTextUpdated) {
            let caProcessReportTypeIntroRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypeIntroRequestDto.mtsn != null && caProcessReportTypeIntroRequestDto.mtsn != 0) {
                this.caProcessReportTypeIntroductionService.getMemoText( caProcessReportTypeIntroRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.introLoading = true;
                        this.domain.currentSelectedRecord.introTextUpdated = false;
                        this.domain.currentSelectedRecord.introText = data.memoHtml;
                        $('#introMemo').html(data.memoHtml);
                        setTimeout(() => { this.introLoading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageHeaderTextUpdated = false;
                this.domain.currentSelectedRecord.introText = '';
                $('#introMemo').html('');
            }
        }
    }

    updateCaProcessReportTypeHeaderText() {
        if(!this.headerLoading && $('#headerMemo').html() != this.domain.currentSelectedRecord.pageHeaderText) {
            this.domain.currentSelectedRecord.pageHeaderTextUpdated = true;
            this.domain.currentSelectedRecord.pageHeaderText = $('#headerMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaProcessReportTypeHeader() {
        $('#headerMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageHeaderTextUpdated) {
            let caProcessReportTypeHeaderRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageHeaderMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypeHeaderRequestDto.mtsn != null && caProcessReportTypeHeaderRequestDto.mtsn != 0) {
                this.caProcessReportTypeIntroductionService.getMemoText( caProcessReportTypeHeaderRequestDto ).then( data => {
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && goingToState.includes("app.caprocessreporttype.caprocessreporttypelist")) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CaProcessReportTypeIntroductionController;