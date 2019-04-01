// LINT_TAG F310A3E00FCBE1CC98EB0E87A29D4BC03138644C6E9F247B8C8B5CFD1100A066
'use strict';
import $log from 'hlog';
import gtTypeController from '../gtType.controller';

class gtTypeCommentsController extends gtTypeController {
    constructor(gtTypeCommentsService, dataService, $state, gttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('gtTypeComments', dataService, gttypedomain, gtTypeCommentsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gttypedomain;
        this.gtTypeCommentsService = gtTypeCommentsService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.initAttachmentBars();
        this.loadCommentData(this.domain.gtType)
        let self = this;
                
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.isCommentRevised = "F";
            self.loadCommentData(self.domain.gtType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.isCommentRevised = "F";
            self.loadCommentData(self.domain.gtType);
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.commentAttachmentSetting.attachmentGrp = 0;
            self.domain.gtType.isAttachmentModified = "F";
            self.domain.gtType.isCommentRevised = "F";
            self.loadCommentData(self.domain.gtType);
        } );
    }

    
    manageScreenAccess(){
        this.screenIsViewOnly= false;
        if(this.isGTTypeModuleViewOnly()){
            this.screenIsViewOnly = true;
        }
    }

    initAttachmentBars () {
        this.commentAttachmentSetting ={
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
        }

        this.setupAttachBars( this.commentAttachmentSetting );
    }

    loadCommentData (gtType) {
        $('#commentsText').attr('contenteditable',!this.screenIsViewOnly);
        this.commentAttachmentSetting.attachmentGrp = gtType.attachmentGrp;
        if(gtType && gtType.commentsMtsn > 0){
            let memoRequestDto = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         gtType.commentsMtsn,
                "businessUnit": gtType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        $("#commentsText").html(data.data.memoHtml);
                    } );
            } else {
                $("#commentsText").html("");
            }
        }
        else{
            $("#commentsText").html("");
        }
    }

    commentAttachmentSaveEvent(attachmentGrp){
        this.domain.gtType.attachmentGrp = attachmentGrp;
        this.domain.gtType.isAttachmentModified = "T";
        this.dataModified();
    }

    commentChanged(){
        this.domain.gtType.commentText = this.commentsForType;
        this.domain.gtType.isCommentRevised = "T"
        this.dataModified()
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState()) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#commentWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default gtTypeCommentsController;