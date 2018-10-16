// LINT_TAG D3E3AE078739AC6C41D07E6A63EF0C7FDDB9AE1B3FDFDC983E5DA6382D94C890
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';

class BusinessUnitIntegrationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitIntegration', dataService, businessUnitSetupDomain, businessUnitIntegrationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitIntegrationService = businessUnitIntegrationService;
        this.initAttachmentBars();
        this.loadData();

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.initAttachmentBars();
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initAttachmentBars();
            self.loadData();
        } );
    }

    initAttachmentBars () {
        this.homeScreenCommentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "AC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.homeScreenCommentsAttachSettings );
        this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
        this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    }

    loadData(){
        if(this.domain.currentBuRecord){
            this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments
            this.getCommentText();
        }
    }

    getCommentText(){
        if(this.domain.currentBuRecord && this.domain.currentBuRecord){
            let memoRequestDto = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentBuRecord.homescreenCommentsMtsn,
                "businessUnit": this.domain.currentBuRecord.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        $("#homeScreenComments").html(data.data.memoHtml);
                    } );
            } else {
                $("#homeScreenComments").html("");
            }
        }
        else{
            $("#homeScreenComments").html("");
        }
    }

}

export default BusinessUnitIntegrationController;
