// LINT_TAG 3D127B013E25984F88D3608E7609599788E121AADE6E0E76A813EF8C5BB27B18
'use strict';
import $log from 'hlog';
import SnParamsController from '../snParams.controller';

class SnParamsCommentsController extends SnParamsController {
    constructor(snParamsCommentsService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsComments', dataService, snparamsdomain, snParamsCommentsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsCommentsService = snParamsCommentsService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsComments tip:logout");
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
            self.loadSnSetupCommentsData();
         });

        $scope.$on('RECORD_EDITABLE', function(event,arg){
            $('#snComments').attr('contenteditable',self.domain.setScreenAccess());
        });
        
        this.initAttachmentBars();
        this.loadSnSetupCommentsData();

    }

    initAttachmentBars () {
        this.snParamsAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.setupAttachBars( this.snParamsAttachmentSettings );
    }

    loadSnSetupCommentsData(){
        if(this.domain.selectedListRow){
            $('#snComments').attr('contenteditable',this.domain.setScreenAccess());
            this.snParamsAttachmentSettings.attachmentGrp = this.domain.selectedListRow.attachmentGrp;
            this.snParamsAttachmentSettings.isViewOnly = !this.domain.setScreenAccess();
            let memoTextReqDto = {
                "moduleType": "SN",
                "rStatus": "A",
                "mtsn": this.domain.selectedListRow.commentsMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.snParamsCommentsService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            $("#snComments").html(this.snComments);
                            this.domain.selectedListRow.commentsText = this.snComments
                        }
                        else{
                            $("#snComments").html("");
                        }
                    });
            }
            else{
                $("#snComments").html("");
            }
        }
        else{
            $('#snComments').attr('contenteditable',false);
        }
    }

    snParamsAttachmentSaveEvent(attachmentGrp){
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataChanged()
    }

    commentChanged(){
        this.domain.selectedListRow.commentsText = $("#snComments").html();
        this.domain.selectedListRow.isCommentRevised = "T";
        this.dataChanged()
    }

    // cleanup ( eventType, event ) {
    //     return this.cleanupHandlerEvent ( eventType, event ) ;
    //  }
  
}

export default SnParamsCommentsController;
