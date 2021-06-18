// LINT_TAG B9FFF35774F3220E80963CEDF85506A3A9430FD671269A1190DBAEFC50C74510
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsCommentsController extends IpTypeParamsController {
    constructor(ipTypeParamsCommentsService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsComments', dataService, iptypeparamsdomain, ipTypeParamsCommentsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsCommentsService = ipTypeParamsCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsComments tip:logout");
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
            self.domain.currentRecordCommentMemoFetched = true;
        });

        this.initAttachmentBars();
        if (!this.domain.currentRecordCommentMemoFetched) {
            this.loadIpSetupCommentsData();
            this.domain.currentRecordCommentMemoFetched = true;
        } else {
            this.ipTypeComments = this.domain.selectedListRow.commentsText ? this.domain.selectedListRow.commentsText : null;
            this.ipTypeAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipTypeAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
        }
    }

    initAttachmentBars () {
        this.ipTypeAttachmentSettings = {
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

        this.setupAttachBars( this.ipTypeAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.ipTypeAttachmentSettings ];
    }

    loadIpSetupCommentsData() {
        if (this.domain.selectedListRow) {
            this.ipTypeAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipTypeAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType":   "IP",
                "rStatus":      this.domain.selectedListRow.rstatus,
                "mtsn":         this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipTypeParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipTypeComments = data.memoHtml;
                            $("#ipTypeComments").html(this.ipTypeComments);
                            this.domain.selectedListRow.commentsText = this.ipTypeComments;
                        } else {
                            this.ipTypeComments = "";
                        }
                    });
            } else {
                this.ipTypeComments = "";
            }
        }
    }

    ipTypeAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.ipTypeComments;
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged();
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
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
                    self.commentChanged();
                }
            });
        };
        editorConfig.readOnly = '!vm.domain.setScreenAccess()';
        editorConfig.bindingOptions = {
            "value":    'vm.ipTypeComments',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default IpTypeParamsCommentsController;
