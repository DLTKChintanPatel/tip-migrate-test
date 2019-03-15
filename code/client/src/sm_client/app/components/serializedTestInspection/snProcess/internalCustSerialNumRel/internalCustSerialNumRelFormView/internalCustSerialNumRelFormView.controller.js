// LINT_TAG DC47990BC6064976E04F06ACE4D5652525B7B1F24543CE8049C2D7A2A1ED8635
'use strict';
import $log from 'hlog';
import InternalCustSerialNumRel from '../internalCustSerialNumRel.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';


class InternalCustSerialNumRelFormViewController extends InternalCustSerialNumRel {
    constructor(internalCustSerialNumRelFormViewService, dataService, $state, internalcustserialnumreldomain, $stateParams, $q, $scope, $location, $timeout) {
        super('internalCustSerialNumRelFormView', dataService, internalcustserialnumreldomain, internalCustSerialNumRelFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelFormViewService = internalCustSerialNumRelFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("internalCustSerialNumRelFormView tip:logout");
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
            self.loadCommentData();
         });

         this.initAttachmentBars();
         this.loadCommentData();
    }

    initAttachmentBars () {
        this.snAttachmentSettings = {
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

        this.setupAttachBars( this.snAttachmentSettings );
    }

    
    loadCommentData(){
        if(this.domain.selectedListRow){
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? this.frmtDateToDate(this.domain.selectedListRow.dateModified) : "";
        }
        this.loadCommentsTextData();
    }

    loadCommentsTextData(){
        if(this.domain.selectedListRow){
            $('#snComments').attr('contenteditable',!this.isInternalCustSerialNumRelViewOnly());
            this.snAttachmentSettings.attachmentGrp = this.domain.selectedListRow.custSnAttachmentGrp;
            this.snAttachmentSettings.isViewOnly = this.isInternalCustSerialNumRelViewOnly();
            let memoTextReqDto = {
                "moduleType": "SN",
                "rStatus": "A",
                "mtsn": this.domain.selectedListRow.custSnMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.internalCustSerialNumRelFormViewService.getMemoText(memoTextReqDto)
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

    snAttachmentSaveEvent(attachmentGrp){
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    commentChanged(){
        this.domain.selectedListRow.commentsText = $("#snComments").html();
        this.domain.selectedListRow.isCustSnTextRevised = "T";
        this.dataModified();
    }

    openLocationFindFormModal(){
        angular.element("#locationQuery").modal("show");
        openLocationFindForm(this, {"moduleType" : "SN"}, false);
    }

    locationFindFormGridClickOK(selectedRows){
        angular.element('#locationQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openProjectFindFormModal(){
        angular.element("#projectQuery").modal("show")
        openProjectFindForm(this, {}, false, false);
    }

    projectFindFormGridClickOK(selectedRows){
        angular.element('#projectQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.project = selectedRows[0].project;
            this.dataModified();
        }
    }

    openContractFindFormModal(){
        angular.element("#contractQuery").modal("show")
        openContractFindForm(this, false);
    }

    contractFindFormGridClickOK(selectedRows){
        angular.element('#contractQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.dataModified();
        }
    }

    openCustomerFindFormModal(){
        angular.element("#customerQuery").modal("show")
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRows){
        angular.element('#customerQuery').modal("hide")
        if(selectedRows && selectedRows.length > 0){
            this.domain.selectedListRow.customerNumber = selectedRows[0].customer;
            this.dataModified();
        }
    }

   

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged && !super.getGoingToState().includes("internalcustserialnumrel") ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#internalCustSerialNumRelFormViewWarningModal' ).modal( 'show' );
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

export default InternalCustSerialNumRelFormViewController;
