// LINT_TAG CC7814D15C73F6BECA5E3144A5C4C2610A6C17AAD08B22F18147D7B67C0A4DA7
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
        // this.initAttachmentBars();
        this.loadData();

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            // self.initAttachmentBars();
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            // self.initAttachmentBars();
            self.loadData();
        } );

        this.contractTypeArray = ["O","L","V"]
    }

    // initAttachmentBars () {
    //     this.homeScreenCommentsAttachSettings = {
    //         "isViewOnly":          true,
    //         "moduleType":          "AC",
    //         "canInsertAttachment": true,
    //         "maxAttachmentSize":   0,
    //         "allowProprietary":    false,
    //         "canShowProprietary":  false,
    //         "businessUnit":        "",
    //         "attachmentGrp":       0,
    //         "viewingDoc":          false
    //     };

    //     this.setupAttachBars( this.homeScreenCommentsAttachSettings );
    //     this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
    //     this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
    //     this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    // }

    loadData(){
        this.screenIsViewOnly = false;
        if(this.domain.currentBuRecord){
            // this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments
            // this.getCommentText();
            this.setScreenAcess();
        }
        else{
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess(){
        if(this.domain.accessType != "E" || this.domain.showBuHistory){
            this.screenIsViewOnly = true;
        }
        else{
            this.screenIsViewOnly = false;
        }
    }

    // getCommentText(){
    //     if(this.domain.currentBuRecord && this.domain.currentBuRecord){
    //         let memoRequestDto = {
    //             "moduleType":   "AC",
    //             "rStatus":      "A",
    //             "mtsn":         this.domain.currentBuRecord.homescreenCommentsMtsn,
    //             "businessUnit": this.domain.currentBuRecord.businessUnit
    //         };
    //         if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
    //             this.dataService.getMemo( memoRequestDto )
    //                 .then( data => {
    //                     $("#homeScreenComments").html(data.data.memoHtml);
    //                 } );
    //         } else {
    //             $("#homeScreenComments").html("");
    //         }
    //     }
    //     else{
    //         $("#homeScreenComments").html("");
    //     }
    // }

}

export default BusinessUnitIntegrationController;
