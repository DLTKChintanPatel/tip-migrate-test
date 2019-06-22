// LINT_TAG F8613AED6A21981D9A8CCBADD1B6672D55BA1F875A124DF2BABD6D69AA9691FE
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsCommentsController extends IpTypeParamsController {
    constructor(ipTypeParamsCommentsService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipTypeParamsComments', dataService, iptypeparamsdomain, ipTypeParamsCommentsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsCommentsService = ipTypeParamsCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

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

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.loadIpSetupCommentsData();
         });
        
        this.initAttachmentBars();
        this.loadIpSetupCommentsData();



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
    }

    loadIpSetupCommentsData(){
        if(this.domain.selectedListRow){
            $('#ipTypeComments').attr('contenteditable',this.domain.setScreenAccess());
            this.ipTypeAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.ipTypeAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType": "IP",
                "rStatus": "A",
                "mtsn": this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipTypeParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipTypeComments = data.memoHtml;
                            $("#ipTypeComments").html(this.ipTypeComments);
                            this.domain.selectedListRow.commentsText = this.ipTypeComments
                        }
                        else{
                            $("#ipTypeComments").html("");
                        }
                    });
            }
            else{
                $("#ipTypeComments").html("");
            }
        }
        else{
            $('#ipTypeComments').attr('contenteditable',false);
        }
    }

    ipTypeAttachmentSaveEvent(attachmentGrp){
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged()
    }

    commentChanged(){
        this.domain.selectedListRow.commentsText = $("#ipTypeComments").html();
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged()
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
     }
  
}

export default IpTypeParamsCommentsController;
