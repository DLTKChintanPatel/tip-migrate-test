// LINT_TAG ED10EC2D0AD29CA4DE99BA22C68C0C16187B62495D8A235273476D5A9DA74AB1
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
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitSetupDetails', dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.dataService = dataService;
        this.allowedFileTypes = [ "PNG", "BMP", "GIF" ];
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitSetupDetailsService = businessUnitSetupDetailsService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.agentServersToRemove = [];
        this.initAttachmentBars();
        this.loadAllTimeZoneList();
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

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            self.changeState(event);
        });

        $scope.$on('RECORD_SAVED', function (event, arg) {
            self.updateTimeZone();
        });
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
        this.domain.allAttachmentBarSettings = [ this.homeScreenCommentsAttachSettings ];
        this.homeScreenCommentsAttachSettings.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.homeScreenCommentsAttachSettings.canInsertAttachment = this.domain.currentBuRecord.attachmentInsert == "T";
        this.homeScreenCommentsAttachSettings.canShowProprietary = this.domain.currentBuRecord.proprietaryAttachments == "T";
    }

    loadData() {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.homeScreenCommentsAttachSettings.attachmentGrp = this.domain.currentBuRecord.attachGrpComments;
            this.setScreenAcess();
            this.setBuImage();
        } else {
            this.screenIsViewOnly = true;
        }
        this.getCommentText();
        this.updateTimeZone();
        this.homeScreenCommentsAttachSettings.isViewOnly = this.screenIsViewOnly;
        // this.visibleAttachmentSettings.isViewOnly = this.screenIsViewOnly;
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
    }

    getCommentText() {
        if (this.domain.currentBuRecord && this.domain.currentBuRecord) {
            let memoRequestDto = {
                "moduleType":   "AC",
                "rStatus":      "A",
                "mtsn":         this.domain.currentBuRecord.homescreenCommentsMtsn,
                "businessUnit": this.domain.currentBuRecord.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.dataService.getMemo( memoRequestDto )
                    .then( data => {
                        this.commentsText = data.data.memoHtml;
                    } );
            } else {
                this.commentsText = "";
            }
        } else {
            this.commentsText = "";
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.currentBuRecord.attachGrpComments = attachmentGrp;
        this.dataModified();
    }

    commentChanged() {
        this.domain.currentBuRecord.commentText = this.commentsText;
        this.domain.currentBuRecord.isCommentRevised = "T";
        this.dataModified();
    }

    // headerAttchmentSaveEvent(attachmentGrp){
    //     this.dataModified()
    // }

    setBuImage() {
        this.domain.buHeaderImage = null;
        if (this.domain.currentBuRecord.reportHeaderImage && this.domain.currentBuRecord.reportHeaderImage != null) {
            this.domain.buHeaderImage = this.domain.currentBuRecord.reportHeaderImage;
        } else {
            this.domain.buHeaderImage = TRANSPARENT_IMAGE;
        }
    }

    removeImage() {
        this.domain.buHeaderImage = TRANSPARENT_IMAGE;
        this.domain.currentBuRecord.reportHeaderImage = null;
        this.domain.currentBuRecord.reportImageFilename = null;
        this.dataModified();
    }

    getImage() {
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

    convertFile(file) {
        let reader = new FileReader();
        let self = this;
        let filenameSplit = file.name.split(".");
        let fileExtention = filenameSplit[filenameSplit.length - 1];
        if (this.allowedFileTypes.indexOf(fileExtention.toUpperCase()) == -1) {
            // self.warningMessage = self.vari[0].INVALID_FILE_TYPE;
            // angular.element('#businessSetupWarningModal1').modal('show');
            this.messageDialogBoxService.show(self.vari[0].INVALID_FILE_TYPE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let oldReportHeaderImage = angular.copy(this.domain.currentBuRecord.reportImageFilename);
            this.domain.currentBuRecord.reportImageFilename = file.name;
            reader.readAsBinaryString(file);

            reader.onload = (function(evt) {
                let headerImage = window.btoa( evt.target.result );
                var realImage = new Image();
                realImage.onload = (function (e) {
                    if (e.target.naturalHeight && e.target.naturalHeight <= 100 && e.target.naturalWidth && e.target.naturalWidth <= 300) {
                        self.domain.buHeaderImage = headerImage;
                        self.domain.currentBuRecord.reportHeaderImage = self.domain.buHeaderImage;
                        self.dataModified();
                    } else {
                        self.domain.currentBuRecord.reportImageFilename = oldReportHeaderImage ? oldReportHeaderImage : "";
                        self.messageDialogBoxService.show(self.vari[0].INVALID_IMAGE_SIZE, self.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                });
                realImage.src = "data:image/*;base64," + headerImage;
                self.timeout( () => {
                // just a sync
                }, 0);
            });
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.screenIsViewOnly';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsText',
            "readOnly": 'vm.screenIsViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateTimeZone() {
        let timezoneId = this.domain.currentServerTimeZone;
        if (this.domain.currentBuRecord.gBusinessUnitExt) {
            timezoneId = this.domain.currentBuRecord.gBusinessUnitExt.timeZoneId;
        }
        this.domain.currentBuRecord.timeZoneInfo = this.domain.allTimeZoneList.find(timezone => timezone.zoneId === timezoneId);
    }

    refreshServer() {
        this.dataService.refreshAgentServers().then(data => {
            if (data.data.agentServers) {
                this.domain.agentServers = data.data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }

    removeServers() {
        let params = {
            "agentServers": this.agentServersToRemove
        };

        this.dataService.removeAgentServers(params).then(data => {
            if (data.data.agentServers) {
                this.domain.agentServers = data.data.agentServers;
                this.domain.agentServers.sort();
            }
        });
    }

    selectAllServers() {
        this.agentServersToRemove = this.domain.agentServers;
    }

    clearSelectedServers() {
        this.agentServersToRemove = [];
    }
}

export default BusinessUnitSetupDetailsController;
