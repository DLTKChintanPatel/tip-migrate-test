// LINT_TAG 5B3B6743094CD11C199048BA96FA47FEBE26B11B40D4E7A476867494D27FB89A
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

const TRANSPARENT_IMAGE = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

class BusinessUnitSetupDetailsController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitSetupDetails', dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitSetupDetailsService = businessUnitSetupDetailsService;
        this.initAttachmentBars();
        this.loadData();

        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.initAttachmentBars();
            self.domain.currentBuRecord.isCommentRevised = "F";
            self.homeScreenCommentsAttachSettings.attachmentGrp = 0;
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.initAttachmentBars();
            self.domain.currentBuRecord.isCommentRevised = "F";
            self.homeScreenCommentsAttachSettings.attachmentGrp = 0;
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

        // this.visibleAttachmentSettings = {
        //     "isViewOnly":             false,
        //     "moduleType":             "AC",
        //     "canInsertAttachment":    true,
        //     "maxAttachmentSize":      0,
        //     "allowProprietary":       false,
        //     "canShowProprietary":     false,
        //     "businessUnit":           "",
        //     "attachmentGrp":          0,
        //     "viewingDoc":             false,
        //     "maxNumberOfAttachments": 1,
        //     "allowedFileTypes":       [ "jpg" ]
        // };

        this.setupAttachBars( this.homeScreenCommentsAttachSettings );
        this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
        this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    }

    loadData(){
        this.screenIsViewOnly = false;
        if(this.domain.currentBuRecord){
            this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments
            this.setScreenAcess();
        }
        else{
            this.screenIsViewOnly = true;
        }
        this.getCommentText();
        this.homeScreenCommentsAttachSettings.isViewOnly = this.screenIsViewOnly;
        // this.visibleAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    setScreenAcess(){
        if(this.domain.accessType != "E" || this.domain.showBuHistory){
            this.screenIsViewOnly = true;
        }
        else{
            this.screenIsViewOnly = false;
        }
    }

    getCommentText(){
        $('#homeScreenComments').attr('contenteditable',!this.screenIsViewOnly);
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

    commentAttachmentSaveEvent(attachmentGrp){
        this.domain.currentBuRecord.attachGrpComments = attachmentGrp;
        this.dataModified()
    }

    commentChanged(){
        this.domain.currentBuRecord.commentText = this.commentsText;
        this.domain.currentBuRecord.isCommentRevised = "T";
        this.dataModified()
    }

    // headerAttchmentSaveEvent(attachmentGrp){
    //     this.dataModified()
    // }


}

export default BusinessUnitSetupDetailsController;
