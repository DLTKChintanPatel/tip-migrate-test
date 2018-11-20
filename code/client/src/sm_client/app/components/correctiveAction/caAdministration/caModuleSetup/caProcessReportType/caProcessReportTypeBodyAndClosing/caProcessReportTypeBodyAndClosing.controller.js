// LINT_TAG DBEC0386019DAE212ED7A7E7499E7071F203912D58384466FBA6F4CEEBE7B976
'use strict';
import $log from 'hlog';
import CaProcessReportTypeController from '../caProcessReportType.controller'

class CaProcessReportTypeBodyAndClosingController extends CaProcessReportTypeController {
    constructor(caProcessReportTypeBodyAndClosingService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $location, $timeout, caProcessReportTypeService, messageDialogBoxService) {
        super("caProcessReportTypeBodyAndClosing", caProcessReportTypeService, dataService, $state, caProcessReportTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.caProcessReportTypeBodyAndClosingService = caProcessReportTypeBodyAndClosingService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.pageFooterLoading = false;
        let pageFooterEditable = document.getElementById('pageFooterMemo');
        pageFooterEditable.addEventListener('input', () => { this.updateCaProcessReportTypePageFooterText(); });
        this.loadCaProcessReportTypePageFooter();

        this.closeLoading = false;
        let closeEditable = document.getElementById('closeMemo');
        closeEditable.addEventListener('input', () => { this.updateCaProcessReportTypeCloseText(); });
        this.loadCaProcessReportTypeClose();

        this.scope.$on('CA_PROCESS_REPORT_TYPE_RECORD_CHANGED', (event, arg) => {
            this.loadCaProcessReportTypePageFooter();
            this.loadCaProcessReportTypeClose();
        });
    }

    updateCaProcessReportTypeCloseText() {
        if(!this.closeLoading && $('#closeMemo').html() != this.domain.currentSelectedRecord.closeText) {
            this.domain.currentSelectedRecord.closeTextUpdated = true;
            this.domain.currentSelectedRecord.closeText = $('#closeMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaProcessReportTypeClose() {
        $('#closeMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closeTextUpdated) {
            let caProcessReportTypeCloseRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.closeMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypeCloseRequestDto.mtsn != null && caProcessReportTypeCloseRequestDto.mtsn != 0) {
                this.caProcessReportTypeBodyAndClosingService.getMemoText( caProcessReportTypeCloseRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.closeLoading = true;
                        this.domain.currentSelectedRecord.closeTextUpdated = false;
                        this.domain.currentSelectedRecord.closeText = data.memoHtml;
                        $('#closeMemo').html(data.memoHtml);
                        setTimeout(() => { this.closeLoading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.closeTextUpdated = false;
                this.domain.currentSelectedRecord.closeText = '';
                $('#closeMemo').html('');
            }
        }
    }

    updateCaProcessReportTypePageFooterText() {
        if(!this.pageFooterLoading && $('#pageFooterMemo').html() != this.domain.currentSelectedRecord.pageFooterText) {
            this.domain.currentSelectedRecord.pageFooterTextUpdated = true;
            this.domain.currentSelectedRecord.pageFooterText = $('#pageFooterMemo').html();
            setTimeout(() => { this.dataModified(); }, 0);
        }
    }

    loadCaProcessReportTypePageFooter() {
        $('#pageFooterMemo').attr('contenteditable', !this.domain.isScreenReadOnly);
        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.pageFooterTextUpdated) {
            let caProcessReportTypePageFooterRequestDto = {
                "moduleType":   "CA",
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageFooterMtsn,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (caProcessReportTypePageFooterRequestDto.mtsn != null && caProcessReportTypePageFooterRequestDto.mtsn != 0) {
                this.caProcessReportTypeBodyAndClosingService.getMemoText( caProcessReportTypePageFooterRequestDto ).then( data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pageFooterLoading = true;
                        this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                        this.domain.currentSelectedRecord.pageFooterText = data.memoHtml;
                        $('#pageFooterMemo').html(data.memoHtml);
                        setTimeout(() => { this.pageFooterLoading = false; }, 300);
                    }
                });
            } else {
                this.domain.currentSelectedRecord.pageFooterTextUpdated = false;
                this.domain.currentSelectedRecord.pageFooterText = '';
                $('#pageFooterMemo').html('');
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

export default CaProcessReportTypeBodyAndClosingController;