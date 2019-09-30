// LINT_TAG 748927DFF94ECC76B361C790076195A38B051B2BA049794255611359CA0BD77A
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';

class ncProcessReportTypeIntroductionController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeIntroductionService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncProcessReportTypeIntroduction', dataService, ncprocessreporttypedomain, ncProcessReportTypeIntroductionService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeIntroductionService = ncProcessReportTypeIntroductionService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.recordChange();
        }

        this.reportMemoText = "";
        this.introductionMemoText = "";

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record, self.reportMemoText, self.headerEdited, self.introductionMemoText, self.introductionEdited, "", false, "", false);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited && !self.domain.newRecord) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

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
    }

    recordChange() {
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.headerEdited = false;
        this.introductionEdited = false;

        if (this.record.pageHeaderMtsn && this.record.pageHeaderMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.pageHeaderMtsn,
                "moduleType":   "NC",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.reportMemoText = data.data.memoHtml;
                    }
                } );
        } else{
            this.reportMemoText = "";
        }

        if (this.record.introMtsn && this.record.introMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.introMtsn,
                "moduleType":   "NC",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.introductionMemoText = data.data.memoHtml;
                    }
                } );
        } else{
            this.introductionMemoText = "";
        }
    }

    reportMemoEdit() {
        this.headerEdited = true;
        this.domain.recordIsEdited();
    }

    introductionMemoEdit() {
        this.introductionEdited = true;
        this.domain.recordIsEdited();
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
            "value":    'vm.reportMemoText',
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
            "value":    'vm.introductionMemoText',
            "readOnly": 'vm.isMemoesReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoesReadOnly() {
        return this.domain.viewOnly || this.record.businessUnit != this.userData.businessUnit;
    }
}

export default ncProcessReportTypeIntroductionController;