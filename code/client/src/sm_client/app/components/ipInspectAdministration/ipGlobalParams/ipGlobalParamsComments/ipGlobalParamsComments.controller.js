// LINT_TAG 44D431A83A76900E553F0288F6759E66A6AB2CB1D47641F0C2D6D8604ADBE73B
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
        this.dataService = dataService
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
        

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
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
    }

    loadIpSetupCommentsData(){
        if(this.domain.selectedListRow){
            $('#ipSetupComments').attr('contenteditable',this.domain.setScreenAccess());
            this.ipSetupAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp
            this.ipSetupAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType": "IP",
                "rStatus": "A",
                "mtsn": this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipGlobalParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.ipSetupComments = data.memoHtml;
                            $("#ipSetupComments").html(this.ipSetupComments);
                            this.domain.selectedListRow.commentsText = this.ipSetupComments
                        }
                        else{
                            $("#ipSetupComments").html("");
                        }
                    });
            }
            else{
                $("#ipSetupComments").html("");
            }
        }
        else{
            $('#ipSetupComments').attr('contenteditable',false);
        }
    }

    ipSetupAttachmentSaveEvent(attachmentGrp){
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged()
    }

    commentChanged(){
        this.domain.selectedListRow.commentText = $("#ipSetupComments").html();
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged()
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
     }
  
}

export default IpGlobalParamsCommentsController;
