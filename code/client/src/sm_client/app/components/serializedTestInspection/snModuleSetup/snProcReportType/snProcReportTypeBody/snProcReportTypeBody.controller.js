// LINT_TAG 25352DA143A21EEFF984AB8B4FB3323A6D8AE8A98C977F4CE1C5F80A1A8D3A80
'use strict';
import $log from 'hlog';
import SnProcReportTypeController from '../snProcReportType.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';

class SnProcReportTypeBodyCommentsController extends SnProcReportTypeController {
    constructor(snProcReportTypeBodyService, dataService, $state, snprocreporttypedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snProcReportTypeBody', dataService, snprocreporttypedomain, snProcReportTypeBodyService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snprocreporttypedomain;
        this.snProcReportTypeBodyService = snProcReportTypeBodyService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snProcReportTypeBody tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.loadBodyTextData();
        });

        $scope.$on('RECORD_EDITABLE', function(event, arg) {
        });

        this.footerTextEdit = () => {
            this.domain.selectedListRow.isTextRevised = "T";
            this.dataModified();
        };

        this.loadBodyTextData();
    }

    loadBodyTextData() {
        if (this.domain.selectedListRow) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.pageFooterMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.snProcReportTypeBodyService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.footerText = data.memoHtml;
                            this.domain.selectedListRow.bodyText = this.footerText;
                        } else {
                            $("#footerText").html("");
                            this.domain.selectedListRow.bodyText = "";
                        }
                    });
            } else {
                this.domain.selectedListRow.bodyText = "" ;
            }
        } else {
            this.domain.selectedListRow.bodyText = "";
        }
    }

    textChanged() {
        // this.domain.selectedListRow.bodyText = $("#footerText").html();
        this.domain.selectedListRow.isTextRevised = "T";
        this.dataModified();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow && this.domain.dataChanged && (super.getGoingToState().includes("snprocreporttypelist") || !super.getGoingToState().includes("snprocreporttype"))) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#snProcReportTypeBodyWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 550;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.textChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isSnProcReportTypeViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.selectedListRow.bodyText',
            "readOnly": 'vm.isSnProcReportTypeViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo( ) {
        this.footerTextElement = {
            "id":            "footerText",
            "isReadOnly":    this.isSnProcReportTypeViewOnly(),
            "dataSource":    this.domain.selectedListRow,
            "bindValue":     'bodyText',
            "ngChangeEvent": this.footerTextEdit,
        };

        this.zoomElement = this.footerTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default SnProcReportTypeBodyCommentsController;
