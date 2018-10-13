// LINT_TAG B58765F7C701F2985DF46F3544AAF9655D7AF634E5A88206932C13DF611BEE6B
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
