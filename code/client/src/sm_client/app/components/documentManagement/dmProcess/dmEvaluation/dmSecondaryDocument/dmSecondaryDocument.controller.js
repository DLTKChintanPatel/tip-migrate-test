// LINT_TAG 73F1405AED5D999C161A44831F2D6AAB0CC533146F416759257361A7CEE1F9B
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class dmSecondaryDocumentController extends dmEvaluationController {
    constructor(dmSecondaryDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService) {
        super(dmSecondaryDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService);
        // super.activate();
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmprocessdomain;
        this.dmSecondaryDocumentService = dmSecondaryDocumentService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$http = $http;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus === "WE" &&
            this.domain.dmData.dmType.activateSecdDocManagement === "T" && this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }

        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("dmSecondaryDocument tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });
    }

    allowInsert() {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (!this.domain.dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowUpdate() {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (this.domain.dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    allowDelete() {
        if (this.relationIsScreenReadOnly) {
            return true;
        }
        if (this.domain.dmData.dmRecord.filenameSecondary) {
            return false;
        }
        return true;
    }

    insertSecondary(fileSelected) {
        if (fileSelected) {
            let businessUnit = this.domain.dmData.dmRecord.businessUnit; 
            let uploadPromise = this.uploadDmDocumentFileAndGetUploadedFileInfo(this.fileRef, "S", businessUnit);
            uploadPromise.then(uploadResponse => {
                if (uploadResponse.message) {
                    this.showWarningMessage(uploadResponse.message);
                } else {
                    let params = {};
                    params.filename = uploadResponse.filename;
                    params.dmrsn = uploadResponse.dmrsn;

                    params.dmsn = this.domain.dmData.dmRecord.dmsn;
                    params.businessUnit = this.domain.dmData.dmRecord.businessUnit;
                    params.loginId = this.userData.loginId;
                    this.dataService.updateSecondaryDmDocument(params).then(data => {
                        if (data.data.message) {
                            this.warningMessage = this.getVariMessage(data.data.message);
                            angular.element("#warningMess").modal("show");
                        } else if (data.data.dmDocument) {
                            this.domain.dmData.dmRecord = data.data.dmDocument;
                            this.domain.makeDmCopy();
                        }
                    });
                }
            });
        } else {
            this.selectFilesForInsert();
        }
    }

    preparedInsertFile(fileInfo) {
        // let attachmentUploadDTO = {};
        // attachmentUploadDTO.filename = fileInfo.name;
        // attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        // attachmentUploadDTO.documentStoredAs = "P";

        // var item = fileInfo; // item is a file
        // var BYTES_PER_CHUNK = 1000 * 1024;
        // var start = 0;
        // var temp_end = start + BYTES_PER_CHUNK;
        // var end = parseInt(item.size);
        // if (temp_end > end) {
        //     temp_end = end;
        // }
        // var content = ''; // to be filled by the content of the file
        // var uploading_file = item;
        // let self = this;
        // let defer = $.Deferred();
        // let promise = defer.promise();
        // let uploadDefer = $.Deferred();

        // self.upload(start, end, temp_end, content, uploading_file, uploadDefer).then(content => {
        //     attachmentUploadDTO.document = window.btoa( content );
        //     self.insertReqDto = attachmentUploadDTO;
        //     self.insertSecondary(true);
        //     defer.resolve(true);
        // });

        // /*let self = this;
        // //converting Base64
        // var reader = new FileReader();
        // reader.onload = (function (evt) {
        //     var binary = '';
        //     var bytes = new Uint8Array(evt.target.result);
        //     var len = bytes.byteLength;
        //     for (var i = 0; i < len; i++) {
        //         binary += String.fromCharCode(bytes[i]);
        //     }
        //     attachmentUploadDTO.attachment = window.btoa(binary);
        //     self.insertReqDto = attachmentUploadDTO;
        //     self.insertSecondary(true);
        // });
        // reader.readAsArrayBuffer(fileInfo);
        // // this.documentNames.push(attachmentUploadDTO.filename);
        // */
        // return promise;
        return Promise.resolve();
    }

    selectFilesForInsert() {
        this.attachedDocuments = [];
        //this.documentNames = [];
        let self = this;
        // if ( this.checkInFileChooser == null ) {
        this.checkInFileChooser = document.createElement("INPUT");
        this.checkInFileChooser.setAttribute("type", "file");
        this.checkInFileChooser.setAttribute("ng-model", "file");
        // this.checkInFileChooser.setAttribute("ng-change", "insertFileChecks()");
        this.checkInFileChooser.addEventListener('change', function (evt) {
            let selectedFiles = evt.target.files;
            if (selectedFiles != null) {
                self.fileRef = selectedFiles[0];
                if (self.fileRef != null) {
                    self.insertSecondary(true);
                }
                // self.insertFileChecks();
            }
            evt.target.value = null;
        }, false);
        // }
        this.checkInFileChooser.click();
    }

    insertFileChecks() {
        if (!this.fileRef) {
            return;
        }
        if (this.fileRef) {
            this.preparedInsertFile(this.fileRef);
        }
    }

    delete() { // could not found any usage
        if (this.fileRef.name != this.domain.dmData.dmRecord.filename) {
            let warningMessage = this.vari[0].CHECK_IN_DOCUMENT_WARN_ON_NEW_DOC;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.preparedInsertFile(this.fileRef);
                    } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        this.selectFilesForInsert();
                    }
                });
        } else {
            this.preparedInsertFile(this.fileRef);
        }
    }

    deleteSecondary() {
        let warningMessage = this.vari[0].DELETE_SECONDARY_DOC;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "dmsn":         this.domain.dmData.dmRecord.dmsn,
                        "businessUnit": this.domain.dmData.dmRecord.businessUnit,
                        "loginId":      this.userData.loginId,
                        "isDeleting":   true,
                    };
                    this.dataService.updateSecondaryDmDocument(params).then(data => {
                        if (data.data.message) {
                            this.warningMessage = this.getVariMessage(data.data.message);
                            angular.element("#warningMess").modal("show");
                        } else if (data.data.dmDocument) {
                            this.domain.dmData.dmRecord = data.data.dmDocument;
                            this.domain.makeDmCopy();
                        }
                    });
                }
            });
    }

    drilldownAssignedTo() {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.whoModifiedSecondary) {
            this.domain.findFormLoaded.tipinfodrilldownform = true;
            this.timeout(() => {
                this.viewInfoDrilldown(this.domain.dmData.dmRecord.whoModifiedSecondary, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }, 0);
        }
    }

    downloadImage() {
        if (this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.filenameSecondary) {
            this.downloadFile(this.domain.dmData.dmRecord);
        }
    }

    downloadFile(data) {
        // let self = this;
        // this.API_BASE_URL = this.dataService.API_BASE_URL;
        // var url = this.API_BASE_URL + 'downloadDMDocument';
        let downloadFileParams = {};
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filenameSecondary;
        downloadFileParams.businessUnit = data.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams._csrf = this.xsrf;
        return downloadFileFromServer('POST', 'downloadDMDocument', downloadFileParams);
        // this.dataService.updateRequests(false); //Show load panel
        // return this.$http({
        //     "method":  'POST',
        //     "url":     url,
        //     "data":    'dmsn=' + data.dmsn + '&docRev=' + data.docRev + '&fileName=' + data.filenameSecondary + '&businessUnit=' + data.businessUnit + '&useDmDocument=' + true + '&_csrf=' + data._csrf,
        //     "headers": {
        //         'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        //         'Accept':       'text/html, */*'
        //     },
        //     "responseType": 'arraybuffer'
        // }).then(function (resp, status) {
        //     self.dataService.updateReponses(false); //Hide load panel
        //     let respData = resp.data;
        //     let headers = new Headers();

        //     var filename = headers['x-filename'];
        //     var contentType = headers['content-type'];

        //     var linkElement = document.createElement('a');
        //     try {
        //         var blob = new Blob([ respData ], { "type": contentType });
        //         var downloadUrl = window.URL.createObjectURL(blob);

        //         linkElement.setAttribute('href', downloadUrl);
        //         linkElement.setAttribute("download", data.filenameSecondary);

        //         var clickEvent = new MouseEvent("click", {
        //             "view":       window,
        //             "bubbles":    true,
        //             "cancelable": false
        //         });
        //         linkElement.dispatchEvent(clickEvent);
        //     } catch (ex) {
        //         console.log(ex);
        //     }
        //     return true;
        // },
        // function (response) {
        //     self.dataService.updateReponses(false);
        //     console.log('error');
        //     return false;
        // });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default dmSecondaryDocumentController;