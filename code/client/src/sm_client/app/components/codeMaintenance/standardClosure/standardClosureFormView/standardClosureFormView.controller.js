// LINT_TAG 4536E16C8E0C1DA401BBB6CBB6831F7C0CFE3D9BA6741C35D4A103A59D4C741D
'use strict';
import $log from 'hlog';
import StandardClosureController from '../standardClosure.controller';

class StandardClosureFormViewController extends StandardClosureController {
    constructor(standardClosureFormViewService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope, $location, $timeout, standardclosureservice) {
        super(standardClosureFormViewService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardClosureFormViewService = standardClosureFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardClosureService = standardclosureservice;
        this.domain = standardclosuredomain;
        this.record = {};
        this.memoTextEdited = false;
        this.memoText = "";
        this.standardClosureAttachSettings = {
            "isViewOnly":          !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.viewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.closureDmAttachSettings = {
            "isViewOnly":          !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.viewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true
        };
        this.setupAttachBars(this.standardClosureAttachSettings);
        this.setupAttachBars(this.closureDmAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.standardClosureAttachSettings, this.closureDmAttachSettings ];

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.recordChange();
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
            this.record = {
                "businessUnit":          this.userData.businessUnit,
                "standCloseMtsn":        0,
                "attachmentGrp":         0,
                "attachmentGrpTemplate": 0,
            };
            this.resetAttach();
            this.memoTextEdited = false;
            this.memoText = "";
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.shortDesc && self.record.shortDesc != "") {
                self.saveData(self.record, self.memoText, self.memoTextEdited);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_STANDARD_CLOSURE_DESCRIPTION);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit":          self.userData.businessUnit,
                "standCloseMtsn":        0,
                "attachmentGrp":         0,
                "attachmentGrpTemplate": 0,
            };
            self.memoText = "";
            self.memoTextEdited = false;
            self.standardClosureAttachSettings.attachmentGrp = 0;
            self.standardClosureAttachSettings.businessUnit = self.userData.businessUnit;
            self.standardClosureAttachSettings.isViewOnly = false;
            self.closureDmAttachSettings.attachmentGrp = 0;
            self.closureDmAttachSettings.businessUnit = self.userData.businessUnit;
            self.closureDmAttachSettings.isViewOnly = false;
            // self.resetAttach();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.recordChange();
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    resetAttach() {
        this.standardClosureAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.closureDmAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  true,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true
        };
        this.setupAttachBars(this.standardClosureAttachSettings);
        this.setupAttachBars(this.closureDmAttachSettings);
    }

    recordChange() {
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.standardClosureAttachSettings.attachmentGrp = this.record.attachmentGrp;
        this.standardClosureAttachSettings.businessUnit = this.record.businessUnit;
        this.standardClosureAttachSettings.isViewOnly = this.isMemoTextViewOnly();
        this.closureDmAttachSettings.attachmentGrp = this.record.attachmentGrpTemplate;
        this.closureDmAttachSettings.businessUnit = this.record.businessUnit;
        this.closureDmAttachSettings.isViewOnly = this.isMemoTextViewOnly();
        this.memoTextEdited = false;
        if (this.record.standCloseMtsn && this.record.standCloseMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.standCloseMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getStandardClosureList: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS", data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.memoText = data.data.memoHtml;
                    }
                } );
        } else {
            this.memoText = "";
        }
    }

    saveStandardClosureAttachments ( attachmentGrp ) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    saveClosureDmAttachments ( attachmentGrp ) {
        this.record.attachmentGrpTemplate = attachmentGrp;
        this.domain.recordIsEdited();
    }

    memoEdit() {
        this.memoTextEdited = true;
        this.domain.recordIsEdited();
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
                    self.memoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoTextViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'vm.isMemoTextViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoTextViewOnly() {
        return this.domain.viewOnly || !this.record ||  this.record.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit;
    }
}

export default StandardClosureFormViewController;
