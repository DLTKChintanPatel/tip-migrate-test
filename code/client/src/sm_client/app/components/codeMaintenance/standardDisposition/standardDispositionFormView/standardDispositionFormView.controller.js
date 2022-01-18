// LINT_TAG 4B6D5087B06BFD7361905B6EF0DAC8359668C16246723D70DB7650B9D43BA873
'use strict';
import $log from 'hlog';
import StandardDispositionController from '../standardDisposition.controller';

class StandardDispositionFormViewController extends StandardDispositionController {
    constructor(standardDispositionFormViewService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope, $location, $timeout, standarddispositionservice) {
        super(standardDispositionFormViewService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardDispositionFormViewService = standardDispositionFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispositionService = standarddispositionservice;
        this.domain = standarddispositiondomain;
        this.memoText = "";
        this.record = {};
        this.memoTextEdited = false;
        this.standardDispositionAttachSettings = {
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

        this.dispositionDmAttachSettings = {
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

        this.setupAttachBars(this.standardDispositionAttachSettings);
        this.setupAttachBars(this.dispositionDmAttachSettings);
        this.domain.allAttachmentBarSettings = [ this.standardDispositionAttachSettings, this.dispositionDmAttachSettings ];

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.recordChange();
        }

        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
            this.record = {
                "businessUnit":          this.userData.businessUnit,
                "standDispMtsn":         0,
                "attachmentGrp":         0,
                "attachmentGrpTemplate": 0,
            };
            this.memoTextEdited = false;
            this.memoText = "";
            this.resetAttach();
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.shortDesc && self.record.shortDesc != "") {
                self.saveData(self.record, self.memoText, self.memoTextEdited);
            } else {
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].ENTER_STANDARD_DISPOSITION_DESCRIPTION);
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
                "standDispMtsn":         0,
                "attachmentGrp":         0,
                "attachmentGrpTemplate": 0,
            };
            self.standardDispositionAttachSettings.attachmentGrp = 0;
            self.standardDispositionAttachSettings.businessUnit = self.userData.businessUnit;
            self.standardDispositionAttachSettings.isViewOnly = false;
            self.dispositionDmAttachSettings.attachmentGrp = 0;
            self.dispositionDmAttachSettings.businessUnit = self.userData.businessUnit;
            self.dispositionDmAttachSettings.isViewOnly = false;
            self.memoTextEdited = false;
            self.memoText = "";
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
        this.standardDispositionAttachSettings = {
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

        this.dispositionDmAttachSettings = {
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

        this.setupAttachBars(this.standardDispositionAttachSettings);
        this.setupAttachBars(this.dispositionDmAttachSettings);
    }

    recordChange() {
        this.record = angular.copy(this.domain.currentSelectedRecord);
        this.standardDispositionAttachSettings.attachmentGrp = this.record.attachmentGrp;
        this.standardDispositionAttachSettings.businessUnit = this.record.businessUnit;
        this.standardDispositionAttachSettings.isViewOnly = this.isMemoViewOnly();
        this.dispositionDmAttachSettings.attachmentGrp = this.record.attachmentGrpTemplate;
        this.dispositionDmAttachSettings.businessUnit = this.record.businessUnit;
        this.dispositionDmAttachSettings.isViewOnly = this.isMemoViewOnly();
        this.memoTextEdited = false;
        if (this.record.standDispMtsn && this.record.standDispMtsn > 0) {
            let params = {
                "rStatus":      "A",
                "mtsn":         this.record.standDispMtsn,
                "moduleType":   "NC",
                "businessUnit": this.record.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemoText: ', data );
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

    saveStandardDispositionAttachments ( attachmentGrp ) {
        this.record.attachmentGrp = attachmentGrp;
        this.domain.recordIsEdited();
    }

    saveDispositionDmAttachments ( attachmentGrp ) {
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
        editorConfig.readOnly = 'vm.isMemoViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'vm.isMemoViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoViewOnly() {
        return this.domain.viewOnly || !this.record ||  this.record.rstatus == 'I' || this.record.businessUnit != this.userData.businessUnit;
    }
}

export default StandardDispositionFormViewController;
