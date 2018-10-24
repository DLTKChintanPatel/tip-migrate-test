// LINT_TAG 627FA9E196AABE454910E672E4B237F0F4138733FCC6A59B2AD1972EB91DADC2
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
var inputElem = null;

class BusinessUnitSetupDetailsController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitSetupDetails', dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.allowedFileTypes = ["png", "jpg", "BMP", "JPEG", "GIF"];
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
            this.setBuImage();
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

    setBuImage(){
        if(this.domain.currentBuRecord.reportHeaderImage && this.domain.currentBuRecord.reportHeaderImage != null){
            this.buHeaderImage = this.domain.currentBuRecord.reportHeaderImage;
        }else{
             this.buHeaderImage = TRANSPARENT_IMAGE;
        }
        
    }

    removeImage(){
        this.buHeaderImage = TRANSPARENT_IMAGE;
        this.domain.currentBuRecord.reportHeaderImage = null;
        this.domain.currentBuRecord.reportImageFilename = null;
        this.dataModified();
    }

    getImage(){

        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "convertFile()" );
            //inputElem = document.getElementById('fileSelect');

            var self = this;
            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                self.convertFile(fileRef);
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
            }, false );
        }
        inputElem.click();


    }

    convertFile(file){        
        var reader = new FileReader();
        var self = this;
        reader.onload = (function(evt) {
           var binary = '';
           var bytes = new Uint8Array(evt.target.result);
           var len = bytes.byteLength;     
           for (var i = 0; i < len; i++) {
                binary += String.fromCharCode( bytes[ i ] );
            }
                
            self.buHeaderImage = window.btoa( binary );
            self.domain.currentBuRecord.reportHeaderImage = window.btoa( binary );
            self.dataModified();

        });
        
        let filenameSplit = file.name.split(".");
        let fileExtention = filenameSplit[filenameSplit.length -1];
        if(this.allowedFileTypes.indexOf(fileExtention) == -1){
            this.$scope.$emit("SET_WARNING_MESS",this.vari[0].INVALID_FILE_TYPE);
            angular.element('#warningMess').modal('show');
        }else{
            this.domain.currentBuRecord.reportImageFilename = file.name;
            reader.readAsArrayBuffer(file);  
        } 
    }


}

export default BusinessUnitSetupDetailsController;
