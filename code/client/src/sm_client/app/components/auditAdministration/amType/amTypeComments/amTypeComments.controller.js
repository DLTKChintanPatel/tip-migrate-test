// LINT_TAG B5AA17211102A0FAE9580822E2A0BB986C9AD51683F05C38F25CE40A9A48789D
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';

class AmTypeCommentsController extends AmTypeController {
	constructor(dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeComments", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
		let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
		this.amTypeService = amTypeService;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeComments tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.initAttachmentBars();
        this.loadCommentsMemoText();
	}

	initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "AM",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
    }
    
    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
        this.domain.memoTextEdited = true;
        this.dataChanged();
    }

    loadCommentsMemoText () {
        var deferred = this.$q.defer();
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "AM",
            "rStatus":      "A",
            "mtsn":         this.domain.currentSelectedRecord.commentsMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.dataService.getMemoText( memoTextReqDto )
                .then(result => result.data)
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.domain.memoText = data.memoHtml;
                    } else {
                        this.domain.memoText = '';
                    }
                    this.dataLoading = false;
                    deferred.resolve();
                } );
        } else {
            deferred.resolve();
        }

        return deferred.promise;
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
                    self.dataChanged();
                }
            });
        };
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.memoText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }
}


export default AmTypeCommentsController;
