// LINT_TAG 493C90FF93F1D81E90EB18A10AB46A3289D717059CBC4E1F0F4503503173E4FC
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';

class IpGlobalParamsCommentsController extends IpGlobalParamsController {
    constructor(ipGlobalParamsCommentsService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsComments', dataService, ipglobalparamsdomain, ipGlobalParamsCommentsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsCommentsService = ipGlobalParamsCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsComments tip:logout");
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
            self.loadIpSetupCommentsData();
        });

        $scope.$on('INITIATE_NEW_RECORD', function(event, arg) {
            self.loadIpSetupCommentsData();
        });
        this.initAttachmentBars();
        this.loadIpSetupCommentsData();
    }

    initAttachmentBars () {
        this.ipSetupAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.ipSetupAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.ipSetupAttachmentSettings ];
    }

    loadIpSetupCommentsData() {
        if (this.domain.selectedListRow) {
            $('#ipSetupComments').attr('contenteditable', this.domain.setScreenAccess());
            this.ipSetupAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipSetupAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipGlobalParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipSetupComments = data.memoHtml;
                            $("#ipSetupComments").html(this.ipSetupComments);
                            this.domain.selectedListRow.commentsText = this.ipSetupComments;
                        } else {
                            this.ipSetupComments = "";
                        }
                    });
            } else {
                this.ipSetupComments = "";
            }
        } else {
            $('#ipSetupComments').attr('contenteditable', false);
        }
    }

    ipSetupAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentText = this.ipSetupComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
        };
        editorConfig.readOnly = '!vm.domain.setScreenAccess() ';
        editorConfig.bindingOptions = {
            "value":    'vm.ipSetupComments',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default IpGlobalParamsCommentsController;
