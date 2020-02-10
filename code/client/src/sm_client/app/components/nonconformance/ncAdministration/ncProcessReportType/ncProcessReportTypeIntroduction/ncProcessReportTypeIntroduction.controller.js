// LINT_TAG 81C2122D4EBBAE73815C99722556FFAF484EA90A2DFEB2EBB6B0143F523B4391
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ncProcessReportTypeIntroductionController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeIntroductionService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncProcessReportTypeIntroduction', dataService, ncprocessreporttypedomain, ncProcessReportTypeIntroductionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeIntroductionService = ncProcessReportTypeIntroductionService;
        this.recordChange();

        // this.reportMemoText = "";
        // this.introductionMemoText = "";

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            // self.saveData(self.domain.currentSelectedRecord, self.domain.currentSelectedRecord.reportMemoText, self.domain.currentSelectedRecord.headerEdited, self.domain.currentSelectedRecord.introductionMemoText, self.domain.currentSelectedRecord.introductionEdited, "", false, "", false);
            self.saveData(self.domain.currentSelectedRecord, self.domain.currentSelectedRecord.reportMemoText, self.domain.currentSelectedRecord.headerEdited, self.domain.currentSelectedRecord.introductionMemoText, self.domain.currentSelectedRecord.introductionEdited, self.domain.currentSelectedRecord.closingMemoText, self.domain.currentSelectedRecord.closingEdited, self.domain.currentSelectedRecord.reportFooterMemoText, self.domain.currentSelectedRecord.footerEdited );
        } );

        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited && !self.domain.newRecord) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );

        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeIntroduction tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.reportMemoEdit = () => {
            this.domain.currentSelectedRecord.headerEdited = true;
            this.domain.recordIsEdited();
        };
    
        this.introductionMemoEdit = () => {
            this.domain.currentSelectedRecord.introductionEdited = true;
            this.domain.recordIsEdited();
        };
    }

    recordChange() {
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
        // this.domain.currentSelectedRecord.headerEdited = false;
        // this.domain.currentSelectedRecord.introductionEdited = false;

        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.headerEdited) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.pageHeaderMtsn,
                "moduleType":   "NC",
                "businessUnit": this.userData.businessUnit
            };
            if (this.domain.currentSelectedRecord.pageHeaderMtsn && this.domain.currentSelectedRecord.pageHeaderMtsn > 0) {
                this.dataService.getMemo( params )
                    .then( data => {
                        $log.info( 'getMemo: ', data );
                        if ( data.data.message ) {
                            this.scope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.domain.currentSelectedRecord.headerEdited = false;
                            this.domain.currentSelectedRecord.reportMemoText = data.data.memoHtml;
                        }
                    } );
            } else {
                this.domain.currentSelectedRecord.reportMemoText = "";
            }
        }

        if (this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.introductionEdited) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.domain.currentSelectedRecord.introMtsn,
                "moduleType":   "NC",
                "businessUnit": this.userData.businessUnit
            };
            if (this.domain.currentSelectedRecord.introMtsn && this.domain.currentSelectedRecord.introMtsn > 0) {
                this.dataService.getMemo( params )
                    .then( data => {
                        $log.info( 'getMemo: ', data );
                        if ( data.data.message ) {
                            this.scope.$emit("SET_WARNING_MESS", data.data.message);
                            angular.element('#warningMess').modal('show');
                        } else {
                            this.domain.currentSelectedRecord.introductionEdited = false;
                            this.domain.currentSelectedRecord.introductionMemoText = data.data.memoHtml;
                        }
                    } );
            } else {
                this.domain.currentSelectedRecord.introductionMemoText = "";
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
                if (this.domain.recordEdited &&  (goingToState.includes("app.ncprocessreporttype.ncprocessreporttypelist") || !goingToState.includes("app.ncprocessreporttype"))) {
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

    getEditorConfigMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reportMemoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoesReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.reportMemoText',
            "readOnly": 'vm.isMemoesReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigIntro() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.introductionMemoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoesReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.introductionMemoText',
            "readOnly": 'vm.isMemoesReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoesReadOnly() {
        return this.domain.viewOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    openZoomMemo( ) {
        this.reportMemoTextElement = {
            "id":            "reportMemoText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'reportMemoText',
            "ngChangeEvent": this.reportMemoEdit,
        };

        this.zoomElement = this.reportMemoTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.introductionMemoTextElement = {
            "id":            "introductionMemoText",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'introductionMemoText',
            "ngChangeEvent": this.introductionMemoEdit,
        };

        this.zoomElement = this.introductionMemoTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

}

export default ncProcessReportTypeIntroductionController;