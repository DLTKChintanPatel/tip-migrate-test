// LINT_TAG 3795E8CF370FDE8A72623A3822BD9845550BF5B47296FCF0D376CD1E0CFE6251
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import template from './attachmentBar.html-modified.js';
//import controller from './attachmentBar.controller';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
//import base64js from 'npm:base64-js@1.0.4/lib/b64.js';
import RestServiceProvider from '../../common/dataservice/restServiceProvider';
import { openDmDocumentFindForm } from '../common/dmDocumentFindForm/dmDocumentFindForm.controller';
import { getQ } from '../../app.controller';
import dmtemplatefindform from '../common/dmDocumentFindForm/dmDocumentFindForm';

let attachmentBarModule = angular.module( 'attachmentBar', [ 'ui.router', 'ui.bootstrap', dmtemplatefindform.name ] );
var attachmentBarDataService;

attachmentBarModule.controller( 'AttachmentBarCtrl', function ( $rootScope, $scope, $http, $filter, $uibModal, $timeout, restService, $log, $q, dataService ) {
    var API_BASE_URL = restService.getUrl();
    let rootScope = $rootScope;
    var thisScope = $scope;
    let timeout = $timeout;
    attachmentBarDataService = dataService;
    thisScope.attachments = [];
    var generateUid = function (separator) {
        var delim = separator || "-";
        function S4() {
            return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
        }
        return (S4() + S4() + delim + S4() + delim + S4() + delim + S4() + delim + S4() + S4() + S4());
    };
    thisScope.imageCaptureId = "imageCapture" + generateUid('');
    thisScope.imageCanvasId = "imageCanvas" + generateUid('');
    thisScope.hasAttachments = false;
    thisScope.holdDmDocumentOpen = false;
    thisScope.isCameraAvailable = window.location.protocol == 'https:' || window.location.hostname == 'localhost' || window.location.hostname == '127.0.0.1';
    thisScope.dataService = dataService;
    thisScope.savedFiles = thisScope.savedFiles || [];
    thisScope.editedFiles = thisScope.editedFiles || [];
    dataService.directoryHandle = dataService.directoryHandle || null;
    $scope.vari = dataService.returnLanguage();
    $scope.dataService = dataService;
    $log.info("$timeout component", $timeout);
    if (!$scope.vari && !thisScope.dataService.returnLanguage()) {
        let hasLangObj = thisScope.dataService.getUser() ? thisScope.dataService.getUser().getUserData().hasLangObj : false;
        if (!hasLangObj || (!thisScope.dataService.getUser() && !thisScope.hasLanguageLoadedForUnAuthenticated)) {
            let loginId = thisScope.dataService.getUser() ? thisScope.dataService.getUser().getUserData().loginId : null;
            let loginIdObj = { "loginId": loginId, "authenticated": !!thisScope.dataService.getUser() };
            thisScope.dataService.getLanguagePreferanceFromDB(loginIdObj).then(result => {
                let tempLData = null;
                let availablelanguages = result.data.langList;
                let selectedLanguage = null;
                for (var i = 0; i < result.data.langList.length; i++) {
                    if (result.data.langList[i].isEnabled == true) {
                        selectedLanguage = result.data.langList[i].langLocale;
                    }
                }
                if (!selectedLanguage) {
                    selectedLanguage = 'en_US';
                }
                let langObj = {
                    "language": selectedLanguage
                };
                thisScope.locale = selectedLanguage;
                tempLData = { "workorder": [], "language": selectedLanguage };
                thisScope.dataService.getLanguage(langObj).then(resultLang => {
                    thisScope.language = resultLang.data;
                    thisScope.dataService.setLanguage(thisScope.language); //alert("usersvc",this.language);
                    if (thisScope.dataService.getUser()) {
                        thisScope.dataService.getUser().getUserData().hasLangObj = true;
                    } else {
                        thisScope.hasLanguageLoadedForUnAuthenticated = true;
                    }
                    thisScope.vari = thisScope.dataService.returnLanguage();
                    this.waitForLanguage($timeout, 1);
                });
                //this.dataService.setMRUToDataService(tempLData);
            });
        } else {
            thisScope.vari = thisScope.dataService.returnLanguage();
        }
    }

    this.waitForLanguage = function ($timeout, loop) {
        $log.info("waitForLanguage", loop);
        if (!thisScope.dataService.returnLanguage() && loop < 20) {
            $timeout(() => {
                this.waitForLanguage($timeout, ++loop);
            }, 100);
        }
    };

    if (dataService.getUser()) {
        thisScope.userData =  dataService.getUser().getUserData();
        thisScope.businessUnitObj = thisScope.userData.businessUnitObj;
    }
    var self = $scope;
    thisScope.activateSecuredFileSystemAccess = (self && self.vari && self.vari[0] && self.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
    $scope.$on( 'UPDATE_LANG', function ( event, arg ) {
        self.vari = self.dataService.returnLanguage();
        thisScope.activateSecuredFileSystemAccess = (self && self.vari && self.vari[0] && self.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
    } );
    let dmTemplateWarningIssued = false;
    $scope.$on('DM_TEMPLATE_WARNING', function (event, arg) {
        dmTemplateWarningIssued = true;
    });

    thisScope.$watch( function ( scope ) {
        return scope.attachments;
    },
    function ( newValue, oldValue, scope ) {
        scope.hasAttachments = ( newValue.length > 0 );
    } );

    thisScope.isDriveLink = (attachment) => {
        return attachment && attachment.filename && attachment.filename.substring(1, 3) === ':\\';
    };
    thisScope.doUploadSavedFiles = () => {
        return $q((resolve, reject) => {
            $q.all(thisScope.editedFiles.map(aFile => thisScope.updateFile(aFile))).then(updated => {
                thisScope.savedFiles = [];
                thisScope.editedFiles = [];
                if (updated.findIndex(updated => updated) != -1) {
                    thisScope.saveParent( { "attachmentGrp": thisScope.settings.attachmentGrp } );
                }
                this.getFiles(thisScope.settings).then(() => {
                    $timeout(() => {
                        resolve([]);
                    }, 0);
                });
            });
        });
    };

    thisScope.doCancelSavedFiles = () => {
        return $q((resolve, reject) => {
            thisScope.savedFiles = [];
            thisScope.editedFiles = [];
            $timeout(() => {
                resolve([]);
            }, 0);
        });
    };

    thisScope.$on('tip:logout', (event, arg) => {
        thisScope.savedFiles = [];
        thisScope.editedFiles = [];
    });

    var attachmentUploadDTO = {
        "moduleType":       "",
        "updateKind":       "",
        "attachmentGrp":    0,
        "atSn":             0,
        "atRev":            0,
        "filename":         "",
        "storeFile":        "",
        "businessUnit":     "",
        "storeDoc":         "",
        "dmsn":             0,
        "proprietary":      "",
        "dmsnBusinessUnit": "",
        "docRev":           "",
        "docViewed":        "",
        "attachment":       "",
        "reuseAttachGrp":   false,
        "url":              ""
    };

    var inputElem = null;
    var fileRef = null;
    var fileName = null;
    var fileData = null;
    var fileRefList = [];

    var getDefaultModalSettings = function () {
        if (!thisScope.vari) {
            thisScope.vari = thisScope.dataService.returnLanguage();
        }
        return {
            "modalHeader":     thisScope.vari[0].WARNING + ":",
            "modalMessage":    "",
            "canShowCancel":   false,
            "modalOkText":     thisScope.vari[0].OK,
            "modalCancelText": thisScope.vari[0].CANCEL
        };
    };

    var getDmInfoModalSettings = function (dmData) {
        if (!thisScope.vari) {
            thisScope.vari = thisScope.dataService.returnLanguage();
        }
        if (!dmData) {
            dmData = {};
        }
        return {
            "modalOkText": thisScope.vari[0].OK,
            "dmModalData": [
                {
                    "name":  thisScope.vari[0].DM_NUMBER,
                    "value": dmData.dmsn
                },
                {
                    "name":  thisScope.vari[0].DM_REVISION,
                    "value": dmData.docRev
                },
                {
                    "name":  thisScope.vari[0].DOCUMENT_REVISION,
                    "value": dmData.documentRevision
                },
                {
                    "name":  thisScope.vari[0].TITLE,
                    "value": dmData.docTitle
                },
                {
                    "name":  thisScope.vari[0].IDENTIFIER,
                    "value": dmData.documentIdentifier
                }
            ],

            "size": 'md'
        };
    };

    var showDmInfoModal = function ( modalSettings ) {
        var modalController = function ( thisScope_, $uibModalInstance ) {
            thisScope_.dmModalData = modalSettings.dmModalData;
            thisScope_.modalOkText = modalSettings.modalOkText;

            thisScope_.ok = function () {
                $uibModalInstance.close( 'ok' );
            };
        };

        modalController.$inject = [ '$scope', '$uibModalInstance' ];

        return $uibModal.open( {
            "animation":   true,
            "templateUrl": 'dmInfoModal.html',
            "controller":  modalController,
            "size":        modalSettings.size || 'sm',
            "backdrop":    'static',
            "windowClass": 'zindex-for-attachment-warning-modal'
        });
    };

    var showModal = function ( modalSettings ) {
        var modalController = function ( thisScope_, $uibModalInstance ) {
            thisScope_.modalHeader = modalSettings.modalHeader;
            thisScope_.modalMessage = modalSettings.modalMessage;
            thisScope_.canShowCancel = modalSettings.canShowCancel;
            thisScope_.modalOkText = modalSettings.modalOkText;
            thisScope_.modalCancelText = modalSettings.modalCancelText;

            thisScope_.ok = function () {
                $uibModalInstance.close( 'ok' );
            };

            thisScope_.cancel = function () {
                $uibModalInstance.dismiss( 'cancel' );
            };
        };

        modalController.$inject = [ '$scope', '$uibModalInstance' ];

        return $uibModal.open( {
            "animation":   true,
            "templateUrl": 'modalMessage.html',
            "controller":  modalController,
            "size":        modalSettings.size || 'sm',
            "backdrop":    'static',
            "windowClass": 'zindex-for-attachment-warning-modal'
        });
    };

    var showInputModal = function ( modalSettings ) {
        var modalController = function ( thisScope_, $uibModalInstance ) {
            thisScope_.modalHeader = modalSettings.modalHeader;
            thisScope_.modalMessage = modalSettings.modalMessage;
            thisScope_.canShowCancel = modalSettings.canShowCancel;
            thisScope_.modalOkText = modalSettings.modalOkText;
            thisScope_.modalCancelText = modalSettings.modalCancelText;

            thisScope_.ok = function () {
                $uibModalInstance.close(thisScope_.modalInput);
            };

            thisScope_.cancel = function () {
                $uibModalInstance.dismiss( 'cancel' );
            };
        };

        modalController.$inject = [ '$scope', '$uibModalInstance' ];

        return $uibModal.open( {
            "animation":   true,
            "templateUrl": 'modalInputMessage.html',
            "controller":  modalController,
            "size":        'sm',
            "backdrop":    'static'
        });
    };

    let showNumericModal = function ( modalSettings ) {
        let modalController = function ( thisScope_, $uibModalInstance ) {
            thisScope_.modalHeader = modalSettings.modalHeader;
            thisScope_.modalMessage = modalSettings.modalMessage;
            thisScope_.canShowCancel = modalSettings.canShowCancel;
            thisScope_.modalOkText = modalSettings.modalOkText;
            thisScope_.modalCancelText = modalSettings.modalCancelText;
            thisScope_.modalValidate = modalSettings.modalValidate;
            thisScope_.modalInput = modalSettings.modalInitial;

            thisScope_.ok = function () {
                $uibModalInstance.close(thisScope_.modalInput);
            };

            thisScope_.cancel = function () {
                $uibModalInstance.dismiss( 'cancel' );
            };
        };

        modalController.$inject = [ '$scope', '$uibModalInstance' ];

        return $uibModal.open( {
            "animation":   true,
            "templateUrl": 'modalNumericMessage.html',
            "controller":  modalController,
            "size":        'sm',
            "backdrop":    'static'
        });
    };

    thisScope.canDoUpload = false;

    thisScope.maintenanceType = "";
    thisScope.showDelete = false;

    thisScope.maintenanceMenuStatus = {
        "isopen": false
    };

    thisScope.onToggle = function ( open ) {
        thisScope.maintenanceMenuStatus.isopen = open;
        if ( !open ) {
            thisScope.closeMaintenanceMenu();
        }
    };

    thisScope.closeMaintenanceMenu = function () {
        thisScope.maintenanceMenuStatus.isopen = false;
        thisScope.maintenanceType = "";
        thisScope.showDelete = false;
    };

    var uploadFileRefList = function () { // will upload one file at a time
        if (fileRefList && fileRefList.length > 0) {
            let fileObj = fileRefList.pop(); // stack; LIFO
            if (fileObj.attachmentDTO) {
                attachmentUploadDTO = fileObj.attachmentDTO;
                attachmentUploadDTO.attachment = undefined;
                attachmentUploadDTO.attachmentFile = fileObj.fileRef;
                fileName = fileObj.name;
                uploadFile().then(() => {
                    uploadFileRefList();
                });
            }
        } else {
            fileRefList = null;
        }
    };

    var uploadFile = function () {
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        if (!attachmentUploadDTO.updateKind) {
            attachmentUploadDTO.updateKind = "Insert";
        }
        attachmentUploadDTO.filename = fileName;
        attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.dmsn = 0;
        attachmentUploadDTO.isDmTemplate = false;
        attachmentUploadDTO.businessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;

        return thisScope.dataService.updateAttachmentWithMultipart(attachmentUploadDTO.attachmentFile, attachmentUploadDTO) // using dataService to enable the loading screen
            .then(response => {
                if ( response.data.attachmentGrp != null && response.data.attachmentGrp > 0 ) {
                    thisScope.attachments = $filter( 'filter' )( thisScope.attachments,
                        { "filename": '!' + attachmentUploadDTO.filename } );

                    attachmentUploadDTO.atSn = response.data.atSn;
                    attachmentUploadDTO.atRev = response.data.atRev;
                    thisScope.attachments.push( Object.assign({}, attachmentUploadDTO) );
                    thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                    thisScope.attachments.forEach( function ( element, index, array ) {
                        element.attachmentGrp = response.data.attachmentGrp;
                    }, this );
                    // $scope.response = response.data;
                    thisScope.saveParent( { "attachmentGrp": response.data.attachmentGrp } );
                } else {
                    var modalSettings = getDefaultModalSettings();
                    modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
                    modalSettings.modalMessage = response.data.message;

                    showModal( modalSettings );
                }
            });
    };

    thisScope.updateFile = function (aFile) {
        if (thisScope.attachments.findIndex(attachment => attachment.filename == aFile.filename) != -1) {
            return aFile.fileHandle.getFile().then(file => {
                if (file.lastModified != aFile.initialLastModified) {
                    attachmentUploadDTO = {};
                    attachmentUploadDTO.updateKind = "Update";
                    attachmentUploadDTO.atSn = aFile.atSn;
                    attachmentUploadDTO.atRev = aFile.atRev;
                    attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
                    attachmentUploadDTO.filename = aFile.filename;
                    attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
                    attachmentUploadDTO.storeFile = "T";
                    attachmentUploadDTO.storeDoc = "F";
                    attachmentUploadDTO.dmsn = 0;
                    attachmentUploadDTO.isDmTemplate = false;
                    attachmentUploadDTO.businessUnit = aFile.businessUnit;
                    attachmentUploadDTO.docViewed = "F";
                    attachmentUploadDTO.proprietary = aFile.proprietary;
                    attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;
                    return thisScope.dataService.updateAttachmentWithMultipart(file, attachmentUploadDTO).then(response => {
                        thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                        return true;
                    }, () => {
                        return false;
                    });
                } else {
                    return Promise.resolve(false);
                }
            }, () => {
                return Promise.resolve(false);
            });
        } else {
            return Promise.resolve(false);
        }
    };

    var linkUrl = function (params) {
        //var jsonData = JSON.stringify(attachmentUploadDTO);
        var jsonData = angular.toJson(params);

        var url = API_BASE_URL + "updateAttachment";

        $http.put( url, jsonData )
            .then( function ( response ) {
                if ( response.data.attachmentGrp != null && response.data.attachmentGrp > 0 ) {
                    thisScope.attachments = $filter( 'filter' )( thisScope.attachments,
                        { "filename": '!' + attachmentUploadDTO.filename } );

                    attachmentUploadDTO.atSn = response.data.atSn;
                    attachmentUploadDTO.atRev = response.data.atRev;
                    thisScope.attachments.push( Object.assign({}, attachmentUploadDTO) );
                    thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                    thisScope.attachments.forEach( function ( element, index, array ) {
                        element.attachmentGrp = response.data.attachmentGrp;
                    }, this );
                    // $scope.response = response.data;
                    thisScope.saveParent( { "attachmentGrp": response.data.attachmentGrp } );
                } else {
                    var modalSettings = getDefaultModalSettings();
                    modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
                    modalSettings.modalMessage = response.data.message;

                    showModal( modalSettings );
                }
            }, function ( response ) { } );
    };

    var convertToBase64 = function () {
        // var reader = new FileReader();

        // reader.onload = ( function ( evt ) {
        //     var binary = '';
        //     var bytes = new Uint8Array( evt.target.result );
        //     var len = bytes.byteLength;
        //     for ( var i = 0; i < len; i++ ) {
        //         binary += String.fromCharCode( bytes[i] );
        //     }

        //     attachmentUploadDTO.attachment = window.btoa( binary );//base64js.fromByteArray(bytes);
        //     uploadFile();
        // } );

        // if (fileRef) {
        //     reader.readAsArrayBuffer(fileRef);
        // } else if (fileData) {
        //     reader.readAsArrayBuffer(fileData);
        // }

        // var item = fileRef ? fileRef : fileData; // item is a file
        // var BYTES_PER_CHUNK = 1000 * 1024;
        // var start = 0;
        // var temp_end = start + BYTES_PER_CHUNK;
        // var end = parseInt(item.size);
        // if (temp_end > end) {
        //     temp_end = end;
        // }
        // var content = ''; // to be filled by the content of the file
        // var uploading_file = item;
        // var uploadDefer = $.Deferred();

        // var upload = function (start, end, temp_end, content, uploading_file, defer) {
        //     var BYTES_PER_CHUNK = 1000 * 1024;
        //     if (start < end) {
        //         var chunk = uploading_file.slice(start, temp_end);
        //         var reader = new FileReader();
        //         reader.readAsArrayBuffer(chunk);
        //         reader.onload = function(e) {
        //             if (e.target.readyState == 2) {
        //                 var bytes = new Uint8Array( e.target.result );
        //                 var len = bytes.byteLength;
        //                 for ( var i = 0; i < len; i++ ) {
        //                     content += String.fromCharCode( bytes[i] );
        //                 }
        //                 start = temp_end;
        //                 temp_end = start + BYTES_PER_CHUNK;
        //                 if (temp_end > end) {
        //                     temp_end = end;
        //                 }
        //                 upload(start, end, temp_end, content, uploading_file, defer);
        //             }
        //         };
        //     } else {
        //         uploading_file = null;
        //         defer.resolve(content);
        //     }
        //     return defer.promise();
        // };

        // upload(start, end, temp_end, content, uploading_file, uploadDefer).then(content => {
        //     attachmentUploadDTO.attachment = window.btoa( content );
        //     uploadFile();
        // });
        if (fileRefList && fileRefList.length > 0) {
            uploadFileRefList();
        } else { // else attachment might be capture image/video
            attachmentUploadDTO.attachment = undefined;
            attachmentUploadDTO.attachmentFile = fileData;
            uploadFile();
        }
    };

    thisScope.$watch( function ( scope ) {
        return scope.canDoUpload
        ;
    },
    function ( newValue, oldValue, scope ) {
        if ( newValue && newValue != oldValue ) {
            scope.canDoUpload = false;
            convertToBase64();
        }
    } );

    var isImageFile = function(file) {
        let filenameSplit = file.name.split(".");
        let fileExtension = filenameSplit[filenameSplit.length - 1];
        let imageFileExtension = [ "png", "gif", "jpg", "jpeg", "bmp", "wmf" ];
        return imageFileExtension.indexOf(fileExtension) > -1;
    };

    var isEligibleToCheckImageDimension = function() {
        return thisScope.settings.validateAttachmentDimension && thisScope.settings.maxWidthSizeOfAttachment > 0 && thisScope.settings.maxHeightSizeOfAttachment > 0;
    };

    var isImageDimensionValid = function(selectedFile) {
        return new Promise((resolve) => {
            let img = new Image();
            img.src = window.URL.createObjectURL(selectedFile);
            img.onload = () => {
                if (img.width <= thisScope.settings.maxWidthSizeOfAttachment && img.height <= thisScope.settings.maxHeightSizeOfAttachment) {
                    resolve(true);
                } else {
                    resolve(false);
                    showMessageForInvalidWidthAndHeight();
                }
            };
        });
    };

    var showMessageForInvalidWidthAndHeight = function () {
        let modalSettings = getDefaultModalSettings();
        modalSettings.size = 'md';

        if (thisScope.settings.invalidWidthAndHeightMessage) {
            modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
            modalSettings.modalMessage = thisScope.settings.invalidWidthAndHeightMessage;
        }
        showModal(modalSettings);
    };

    var addOrRemoveMultipleAttribute = function(inputElem) {
        if (thisScope.settings.maxNumberOfAttachments == 1) {
            inputElem.removeAttribute("multiple");
        } else {
            inputElem.setAttribute( "multiple",  "true");
        }
    };

    var doInsert = function () {
        thisScope.canDoUpload = false;
        thisScope.closeMaintenanceMenu();

        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            addOrRemoveMultipleAttribute(inputElem);
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadFileChecks(false)" );
            //inputElem = document.getElementById('fileSelect');

            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                fileRefList = null;
                let imageDimensionValidPromise = [];
                imageDimensionValidPromise.push(Promise.resolve(true));
                if (selectedFiles) { // converting the file list to array list with populating some other attributes
                    fileRefList = [];
                    for (let i = 0;i < selectedFiles.length;i++) {
                        fileRefList.push({ "name": selectedFiles[i].name, "fileRef": selectedFiles[i], "attachmentDTO": null });
                        if (isImageFile(selectedFiles[i]) && isEligibleToCheckImageDimension()) {
                            let promise = isImageDimensionValid(selectedFiles[i]);
                            imageDimensionValidPromise.push(promise);
                        }
                    }
                }
                Promise.all(imageDimensionValidPromise).then(res => {
                    let isValid = true;
                    res.forEach(val => isValid &= val);
                    if (isValid) {
                        thisScope.uploadFileChecks(false);
                    }
                });
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
                //                });
            }, false );
        } else {
            addOrRemoveMultipleAttribute(inputElem);
        }
        inputElem.click();
    };

    var doLinkUrl = function () {
        thisScope.closeMaintenanceMenu();
        let modalSettings = getDefaultModalSettings();
        modalSettings.modalHeader = thisScope.vari[0].ENTER_A_WEB_ADDRESS;
        modalSettings.modalMessage = thisScope.vari[0].URL;
        modalSettings.canShowCancel = true;
        modalSettings.modalOkText = thisScope.vari[0].OK;
        modalSettings.modalCancelText = thisScope.vari[0].CANCEL;
        thisScope.removeNegativeTabIndexAndStore();
        let modalInstance = showInputModal(modalSettings);
        modalInstance.result.then(function (url) {
            thisScope.linkUrlChecks(url);
            thisScope.restoreRemovedTabIndexedElements();
        }, function () {
            thisScope.restoreRemovedTabIndexedElements();
        });
    };

    var doLinkFile = function () {
        thisScope.closeMaintenanceMenu();
        let modalSettings = getDefaultModalSettings();
        modalSettings.modalHeader = thisScope.vari[0].ENTER_A_FILE_ADDRESS;
        modalSettings.modalMessage = thisScope.vari[0].PATH;
        modalSettings.canShowCancel = true;
        modalSettings.modalOkText = thisScope.vari[0].OK;
        modalSettings.modalCancelText = thisScope.vari[0].CANCEL;
        thisScope.removeNegativeTabIndexAndStore();
        let modalInstance = showInputModal(modalSettings);
        modalInstance.result.then(function (path) {
            thisScope.linkFileChecks(path);
            thisScope.restoreRemovedTabIndexedElements();
        }, function () {
            thisScope.restoreRemovedTabIndexedElements();
        });
    };

    var doLinkDm = function () {
        thisScope.holdDmDocumentOpen = true;
        thisScope.closeMaintenanceMenu();
        thisScope.canDoUpload = false;
        thisScope.linkingDmTemplate = false;
        openDmDocumentFindForm(thisScope, false);
        $('#dmDocumentFindFormModal').on('hidden.bs.modal', function (e) {
            $log.info('closed dmDocumentFindFormModal');
            thisScope.holdDmDocumentOpen = false;
        });
    };

    var doLinkDmTemplate = function () {
        thisScope.holdDmDocumentOpen = true;
        thisScope.closeMaintenanceMenu();
        thisScope.canDoUpload = false;
        thisScope.linkingDmTemplate = true;
        openDmDocumentFindForm(thisScope, true);
        $('#dmDocumentFindFormModal').on('hidden.bs.modal', function (e) {
            $log.info('closed dmDocumentFindFormModal');
            thisScope.holdDmDocumentOpen = false;
        });
    };

    thisScope.okMaintenanceMenu = function () {
        if ( thisScope.maintenanceType == "remove" ) {
            thisScope.showDelete = true;
        } else if ( thisScope.maintenanceType == "insert" ) {
            doInsert();
        } else if ( thisScope.maintenanceType == "linkUrl") {
            doLinkUrl();
        } else if ( thisScope.maintenanceType == "linkFile") {
            doLinkFile();
        } else if ( thisScope.maintenanceType == "linkDm" ) {
            doLinkDm();
        } else if ( thisScope.maintenanceType == "linkDmTemplate" ) {
            doLinkDmTemplate();
        }
    };

    var enableDisableInsertTab = function() {
        if (thisScope.settings.maxNumberOfAttachments && thisScope.settings.maxNumberOfAttachments > 0) {
            if (thisScope.attachments && thisScope.attachments.length >= thisScope.settings.maxNumberOfAttachments) {
                thisScope.insertDisable = true;
            } else {
                thisScope.insertDisable = false;
            }
        }
    };

    var enableDisableRemoveTab = function() {
        thisScope.removeOptionDisable = thisScope.settings.enableDisableRemoveAttachOption
            && (!thisScope.attachments || thisScope.attachments.length == 0);
    };

    thisScope.selectFile = function(aFile) {
        attachmentUploadDTO = aFile;
    };

    // thisScope.validateFileType = function(fileName) {
    //     if (fileName && thisScope.settings.allowedFileTypes && thisScope.settings.allowedFileTypes.length > 0) {
    //         let filenameSplit = fileName.split(".");
    //         let fileExtention = filenameSplit[filenameSplit.length - 1];
    //         if (thisScope.settings.allowedFileTypes.indexOf(fileExtention) == -1) {
    //             modalSettings = getDefaultModalSettings();
    //             modalSettings.size = 'md';

    //             if (thisScope.settings.invalidFileMessage) {
    //                 modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
    //                 modalSettings.modalMessage = thisScope.settings.invalidFileMessage;
    //             } else {
    //                 modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
    //                 modalSettings.modalMessage = thisScope.vari[0].SELECTED_FILE_TYPE_IS_NOT_ALLOWED_TO_UPLOAD_PLEASE_SELECT_ALLOWED_FILE_TYPES;
    //             }
    //             showModal(modalSettings);

    //             fileRef = null;
    //             fileData = null;
    //             return false;
    //         }
    //     }

    //     return true;
    // }

    thisScope.uploadFileChecks = function (isImageOrVideo = false) {
        var modalInstance = null;
        var modalSettings = {};
        let fileRefExist = fileRefList && fileRefList.length > 0;
        //User presses cancel on the file dialog the fileRef can be null.
        if (!fileRefExist && !fileData) {
            return;
        }

        let fileList = []; // will hold the files in this function

        if (!isImageOrVideo) {
            fileList = [ ...fileRefList ];
        } else {
            fileList.push({ "name": fileName, "fileRef": fileData });
        }

        if ((fileRefExist || fileData) && thisScope.settings.allowedFileTypes && thisScope.settings.allowedFileTypes.length > 0) { // check if all of the files have allowed type
            let showExtensionWarning = false;
            fileList.forEach(file => {
                let filenameSplit = file.name.split(".");
                let fileExtension = filenameSplit[filenameSplit.length - 1];
                showExtensionWarning = showExtensionWarning || (thisScope.settings.allowedFileTypes.indexOf(fileExtension) == -1);
            });

            if (showExtensionWarning) {
                modalSettings = getDefaultModalSettings();
                modalSettings.size = 'md';

                if (thisScope.settings.invalidFileMessage) {
                    modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
                    modalSettings.modalMessage = thisScope.settings.invalidFileMessage;
                } else {
                    modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
                    modalSettings.modalMessage = thisScope.vari[0].SELECTED_FILE_TYPE_IS_NOT_ALLOWED_TO_UPLOAD_PLEASE_SELECT_ALLOWED_FILE_TYPES;
                }
                showModal(modalSettings);

                fileRefList = null;
                fileData = null;
                return;
            }
        }

        let showAttachmentSizeWarning = false;
        let showingAttachmentWarningForSize = 0;

        if (thisScope.settings.maxAttachmentSize > 0) { // check if any of the attachment exceeds limit
            fileList.forEach(file => {
                if (file.fileRef && file.fileRef.size > thisScope.settings.maxAttachmentSize * 1048576) {
                    showAttachmentSizeWarning = true;
                    showingAttachmentWarningForSize = file.fileRef.size;
                }
            });
        }

        if (showAttachmentSizeWarning) {
            modalSettings = getDefaultModalSettings();

            let message;
            if (!isImageOrVideo) {
                message = thisScope.vari[0].FILE_SIZE_OF_THE_FILE_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE;
            } else {
                message = thisScope.vari[0].FILE_SIZE_OF_THE_IMAGE_VIDEO_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE;
            }

            let size = showingAttachmentWarningForSize;
            message = message.replace('%1%', `${Math.ceil(size / 1048576)}`);
            message = message.replace('%2%', `${thisScope.settings.maxAttachmentSize}`);

            modalSettings.modalHeader = thisScope.vari[0].ERROR + ":";
            modalSettings.modalMessage = message;

            showModal( modalSettings );

            fileRefList = null;
            fileData = null;
            return;
        }

        var tempArray = [];

        let newFileNamesCount = 0;
        let showExistingFileWarning = false;

        fileList.forEach((file) => {
            // check if any of the filename match existing files
            // if found then user can continue the file upload as update or Else will cancel the upload operation for all files
            tempArray = $filter( 'filter' )( thisScope.attachments, { "filename": file.name } );
            if ( tempArray.length > 0 ) {
                attachmentUploadDTO = tempArray[0];
                attachmentUploadDTO.updateKind = "Update";
                showExistingFileWarning = true;
                file.attachmentDTO = angular.copy(attachmentUploadDTO);
            } else {
                attachmentUploadDTO.updateKind = "Insert";
                newFileNamesCount++;
            }
        });

        let existingFileWarningPromise = Promise.resolve(true);

        if (showExistingFileWarning) {
            existingFileWarningPromise = new Promise((resolve) => {
                modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = thisScope.vari[0].WARNING + ":";
                modalSettings.modalMessage = thisScope.vari[0].EXISTING_ATTACHMENT_WITH_NAME_ALREADY_EXISTS_DO_YOU_WISH_TO_UPDATE_IT;
                modalSettings.size = 'md';
                modalSettings.canShowCancel = true;

                modalInstance = showModal( modalSettings );

                modalInstance.result.then( function () {
                    resolve(true);
                }, function () {
                    resolve(false);
                    fileRef = null;
                    fileData = null;
                } );
            });
        }

        const updateAttachmentDTOForEachFile = () => { // populate request dto for all files which are new files
            fileList.forEach(file => {
                if (!file.attachmentDTO) {
                    attachmentUploadDTO.updateKind = "Insert";
                    file.attachmentDTO = angular.copy(attachmentUploadDTO);
                }
            });
        };

        existingFileWarningPromise.then(allowUpdate => {
            if (allowUpdate) {
                if (newFileNamesCount > 0) { // we need to do Proprietary check for the new files
                    if ( thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary ) {
                        modalSettings = getDefaultModalSettings();
                        modalSettings.modalHeader = thisScope.vari[0].WARNING + ":";
                        modalSettings.modalMessage = thisScope.vari[0].IS_THIS_ATTACHMENT_CONSIDERED_PROPRIETARY_OR_EXPORT_CONTROLLED;
                        modalSettings.canShowCancel = true;
                        modalSettings.modalOkText = "Yes";
                        modalSettings.modalCancelText = "No";
                        modalSettings.size = 'md';

                        modalInstance = showModal( modalSettings );

                        modalInstance.result.then( function () {
                            attachmentUploadDTO.proprietary = "T";
                            updateAttachmentDTOForEachFile();
                            thisScope.canDoUpload = true;
                        }, function () {
                            attachmentUploadDTO.proprietary = "F";
                            updateAttachmentDTOForEachFile();
                            thisScope.canDoUpload = true;
                        } );

                        return;
                    } else {
                        attachmentUploadDTO.proprietary = "F";
                        updateAttachmentDTOForEachFile();
                        thisScope.canDoUpload = true;
                        setTimeout(()=>{
                            thisScope.$apply();
                        });
                    }
                } else {
                    thisScope.canDoUpload = true;
                    setTimeout(()=>{
                        thisScope.$apply();
                    });
                }
            } else {
                thisScope.canDoUpload = false;
            }
        });
    };

    thisScope.linkFileChecks = function (url) {
        let params = {
            "updateKind":       "Insert",
            "moduleType":       thisScope.settings.moduleType,
            "filename":         `file:///${url}`,
            "attachmentGrp":    thisScope.settings.attachmentGrp,
            "storeFile":        "F",
            "storeDoc":         "F",
            "businessUnit":     thisScope.settings.businessUnit,
            "dmsnBusinessUnit": thisScope.settings.businessUnit,
            "docViewed":        "F",
            "reuseAttachGrp":   thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false,
            "attachment":       ""
        };
        if (thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = `${thisScope.vari[0].WARNING}:`;
            modalSettings.modalMessage = thisScope.vari[0].IS_THIS_ATTACHMENT_PROPRIETARY_OR_EXPORT_RESTRICTED;
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = thisScope.vari[0].YES;
            modalSettings.modalCancelText = thisScope.vari[0].NO;
            modalSettings.size = 'md';

            let modalInstance = showModal(modalSettings);

            modalInstance.result.then(function () {
                params.proprietary = "T";
                linkUrl(params);
            }, function () {
                params.proprietary = "F";
                linkUrl(params);
            });
        } else {
            params.proprietary = "F";
            linkUrl(params);
        }
    };

    thisScope.linkUrlChecks = function (url) {
        if (url.indexOf('file:///') === 0) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = `${thisScope.vari[0].WARNING}:`;
            modalSettings.modalMessage = thisScope.vari[0].ATTEMPTED_TO_ENTER_LOCAL_PATH_AS_WEB_ADDRESS;
            modalSettings.canShowCancel = false;
            modalSettings.modalOkText = thisScope.vari[0].OK;
            modalSettings.size = 'md';
            showModal(modalSettings);
            return;
        }
        let params = {
            "updateKind":       "Insert",
            "moduleType":       thisScope.settings.moduleType,
            "filename":         url,
            "attachmentGrp":    thisScope.settings.attachmentGrp,
            "storeFile":        "F",
            "storeDoc":         "F",
            "businessUnit":     thisScope.settings.businessUnit,
            "dmsnBusinessUnit": thisScope.settings.businessUnit,
            "docViewed":        "F",
            "reuseAttachGrp":   thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false,
            "attachment":       ""
        };
        if (thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = `${thisScope.vari[0].WARNING}:`;
            modalSettings.modalMessage = thisScope.vari[0].IS_THIS_ATTACHMENT_PROPRIETARY_OR_EXPORT_RESTRICTED;
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = thisScope.vari[0].YES;
            modalSettings.modalCancelText = thisScope.vari[0].NO;
            modalSettings.size = 'md';

            let modalInstance = showModal(modalSettings);

            modalInstance.result.then(function () {
                params.proprietary = "T";
                linkUrl(params);
            }, function () {
                params.proprietary = "F";
                linkUrl(params);
            });
        } else {
            params.proprietary = "F";
            linkUrl(params);
        }
    };

    // var convertToBase64 = function() {
    //     var reader = new FileReader();

    //     reader.onload = (function(evt) {
    //        var binary = '';
    //        var bytes = new Uint8Array(evt.target.result);
    //        var len = bytes.byteLength;
    //        for (var i = 0; i < len; i++) {
    //             binary += String.fromCharCode( bytes[ i ] );
    //         }

    //         attachmentUploadDTO.attachment = window.btoa( binary );//base64js.fromByteArray(bytes);
    //         uploadFile();
    //     });

    //     if(fileRef) {
    //         reader.readAsArrayBuffer(fileRef);
    //     } else if(fileData) {
    //         reader.readAsArrayBuffer(fileData);
    //     }
    // };

    thisScope.deleteFile = function () {
        attachmentUploadDTO.updateKind = "Delete";
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        thisScope.closeMaintenanceMenu();
        var jsonData = JSON.stringify(attachmentUploadDTO);
        var url = API_BASE_URL + "updateAttachment";

        attachmentUploadDTO = {};

        $http.put(url, jsonData)
            .then(function(response) {
                thisScope.attachments = $filter('filter')(thisScope.attachments,
                    { "filename": '!' + attachmentUploadDTO.filename });

                thisScope.attachments.forEach(function(element, index, array) {
                    element.attachmentGrp = response.data.attachmentGrp;
                }, this);

                if (thisScope.hasAttachments) {
                    thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                } else {
                    thisScope.settings.attachmentGrp = 0;
                }
                if (!thisScope.attachments || thisScope.attachments.length == 0) {
                    response.data.attachmentGrp = 0;
                    thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                    thisScope.hasAttachments = false;
                }
                thisScope.saveParent({ "attachmentGrp": thisScope.settings.attachmentGrp });
                enableDisableInsertTab();
                enableDisableRemoveTab();
            }, function(response) {});
    };

    thisScope.copyToClipboard = function(aFile) {
        let textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        let filename = aFile.filename;
        if (!filename.includes('file:///')) {
            filename = `file:///${filename}`;
        }
        textArea.value = filename;
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);

        let modalSettings = getDefaultModalSettings();
        modalSettings.modalHeader = `${thisScope.vari[0].PATH_COPIED_TO_CLIPBOARD}:`;
        modalSettings.modalMessage = filename;
        modalSettings.size = 'md';
        showModal(modalSettings);
    };

    thisScope.saveFileToDirectory = (aFile, blob, forEdit) => {
        dataService.directoryHandle.getFileHandle(aFile.filename, { "create": true }).then(fileHandle => {
            fileHandle.createWritable({ "keepExistingData": false }).then(stream => {
                stream.truncate(0).then(() => {
                    stream.write(blob).then(() => {
                        stream.close().then(() => {
                            fileHandle.getFile().then(file => {
                                let thisFile = {
                                    ...aFile,
                                    "fileHandle":          fileHandle,
                                    "initialLastModified": file.lastModified
                                };
                                // Filtering savedFiles for if there is a name collision because we are only enforcing
                                // uniqueness for edited files, not merely viewed files.
                                thisScope.savedFiles = thisScope.savedFiles.filter(other => other.filename != thisFile.filename);
                                dataService.savedFiles = dataService.savedFiles.filter(other => other.filename != thisFile.filename);
                                thisScope.savedFiles.push(thisFile);
                                dataService.savedFiles.push(thisFile);
                                if (forEdit) {
                                    thisScope.editedFiles.push(thisFile);
                                    dataService.editedFiles.push(thisFile);
                                }
                            }, () => {
                            });
                        }, () => {
                        });
                    }, () => {
                    });
                }, () => {
                });
            }, () => {
            });
        }, () => {
        });
    };

    thisScope.checkFileAlreadyDownloaded = (aFile) => {
        let index = dataService.editedFiles.findIndex(item => item.filename == aFile.filename);
        if (index != -1) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = thisScope.vari[0].FILE_ALREADY_DOWNLOADED;
            modalSettings.modalMessage = thisScope.vari[0].THE_FILE_HAS_ALREADY_BEEN_DOWNLOADED_FOR_EDITING.replace('%1%', aFile.filename);
            modalSettings.canShowCancel = false;
            modalSettings.modalOkText = thisScope.vari[0].OK;
            modalSettings.size = 'md';
            return showModal(modalSettings).result.then(() => {
                return true;
            }, () => {
                return true;
            });
        } else {
            return $q.resolve(false);
        }
    };

    thisScope.downloadFileToDirectory = (aFile, forEdit) => {
        let data = `moduleType=${thisScope.settings.moduleType}`;
        data = data + `&atSn=${aFile.atSn}`;
        data = data + `&atRev=${aFile.atRev}`;
        data = data + `&businessUnit=${aFile.businessUnit}`;
        data = data + `&dmsn=${aFile.dmsn ? aFile.dmsn : 0}`;
        data = data + `&docRev=${aFile.docRev}`;
        data = data + `&dmsnBusinessUnit=${aFile.dmsnBusinessUnit}`;

        dataService.updateRequests(false);

        return $http({
            "method":  'POST',
            "url":     API_BASE_URL + "downloadAttachment",
            "data":    data,
            "headers": {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'Accept':       '*/*'
            },
            "responseType": 'blob'
        }).then((resp, status) => {
            dataService.updateReponses(false);
            thisScope.settings.viewingDoc = true;
            thisScope.saveFileToDirectory(aFile, resp.data, forEdit);
            if (forEdit) {
                thisScope.saveParent( { "attachmentGrp": thisScope.settings.attachmentGrp } );
            }
        });
    };

    thisScope.tryDownloadFileToDirectory = (aFile, forEdit) => {
        if (dataService.directoryHandle) {
            thisScope.downloadFileToDirectory(aFile, forEdit);
        } else {
            window.showDirectoryPicker().then(directoryHandle => {
                directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
                    if (isGranted == 'granted') {
                        dataService.directoryHandle = directoryHandle;
                        thisScope.downloadFileToDirectory(aFile, forEdit);
                    }
                }, () => {
                });
            }, () => {
            });
        }
    };

    thisScope.downloadFileAsLegacy = (aFile) => {
        let url = API_BASE_URL + "downloadAttachment";

        if (aFile.page != null) {
            url = url + `#page=${aFile.page}`;
        }

        thisScope.settings.viewingDoc = true;

        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        if (aFile.page != null) {
            form.target = "_blank";
        }

        var hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "moduleType");
        hiddenField.setAttribute("value", thisScope.settings.moduleType);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "atSn");
        hiddenField.setAttribute("value", aFile.atSn);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "atRev");
        hiddenField.setAttribute("value", aFile.atRev);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "businessUnit");
        hiddenField.setAttribute("value", aFile.businessUnit);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "dmsn");
        if (!aFile.dmsn) {
            aFile.dmsn = 0;
        }
        hiddenField.setAttribute("value", aFile.dmsn);
        form.appendChild(hiddenField);

        if (aFile.docRev != null) {
            hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", "docRev");
            hiddenField.setAttribute("value", aFile.docRev);
            form.appendChild(hiddenField);
        }

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "dmsnBusinessUnit");
        hiddenField.setAttribute("value", aFile.dmsnBusinessUnit);
        form.appendChild(hiddenField);

        if (aFile.page != null) {
            hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", "page");
            hiddenField.setAttribute("value", aFile.page);
            form.appendChild(hiddenField);
        }

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
    };

    thisScope.moduleTypeUsesLegacy = () => {
        return false;
    };

    thisScope.downloadFile = function(aFile) {
        if (aFile.storeFile != 'T' && aFile.storeDoc != 'T' && !aFile.dmsn) {
            if (aFile.filename.indexOf('http://') === 0 || aFile.filename.indexOf('https://') === 0 || aFile.filename.indexOf('ftp://') === 0) {
                window.open(aFile.filename);
            }
        } else {
            let downloadFile = function () {
                if (aFile.page || !window.showDirectoryPicker || !thisScope.activateSecuredFileSystemAccess || thisScope.moduleTypeUsesLegacy()) {
                    thisScope.downloadFileAsLegacy(aFile);
                } else {
                    if (!thisScope.settings.isViewOnly) {
                        thisScope.checkFileAlreadyDownloaded(aFile).then(alreadyDownloaded => {
                            if (!alreadyDownloaded) {
                                let modalSettings = getDefaultModalSettings();
                                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_FILE_FOR_EDITING;
                                modalSettings.modalMessage = thisScope.vari[0].DO_YOU_WANT_TO_DOWNLOAD_THE_FILE_FOR_EDITING.replace('%1%', aFile.filename);
                                modalSettings.canShowCancel = true;
                                modalSettings.modalOkText = thisScope.vari[0].YES;
                                modalSettings.modalCancelText = thisScope.vari[0].NO;
                                modalSettings.size = 'md';
                                return showModal(modalSettings).result.then(() => {
                                    thisScope.tryDownloadFileToDirectory(aFile, true);
                                }, () => {
                                    thisScope.tryDownloadFileToDirectory(aFile, false);
                                });
                            }
                        });
                    } else {
                        thisScope.checkFileAlreadyDownloaded(aFile).then(alreadyDownloaded => {
                            if (!alreadyDownloaded) {
                                let modalSettings = getDefaultModalSettings();
                                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_FILE_FOR_EDITING;
                                modalSettings.modalMessage = thisScope.vari[0].THE_FILE_WILL_BE_DOWNLOADED_FOR_VIEWING.replace('%1%', aFile.filename);
                                modalSettings.canShowCancel = false;
                                modalSettings.modalOkText = thisScope.vari[0].OK;
                                modalSettings.size = 'md';
                                return showModal(modalSettings).result.then(() => {
                                    thisScope.tryDownloadFileToDirectory(aFile, false);
                                });
                            }
                        });
                    }
                }
            };
            let doDownloadFile = function () {
                if (aFile.storeDoc != 'T' || !aFile.isDmTemplate || dmTemplateWarningIssued) {
                    downloadFile();
                } else {
                    let modalSettings = getDefaultModalSettings();
                    modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_LINKED_DM_TEMPLATE;
                    modalSettings.modalMessage = thisScope.vari[0].LINKED_DM_TEMPLATE_WARNING;
                    modalSettings.canShowCancel = false;
                    modalSettings.modalOkText = thisScope.vari[0].OK;
                    modalSettings.modalCancelText = thisScope.vari[0].CANCEL;
                    modalSettings.size = 'md';
                    showModal(modalSettings).result.then(function () {
                        dmTemplateWarningIssued = true;
                        rootScope.$broadcast('DM_TEMPLATE_WARNING');
                        downloadFile();
                    });
                }
            };
            if (aFile.dmStatus == 'VD') {
                let modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_DM_DOCUMENT;
                modalSettings.modalMessage = thisScope.vari[0].THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_MARKED_AS_VOID;
                modalSettings.canShowCancel = true;
                modalSettings.modalOkText = thisScope.vari[0].YES;
                modalSettings.modalCancelText = thisScope.vari[0].NO;
                showModal(modalSettings).result.then(function () {
                    doDownloadFile();
                }, () => {
                    return;
                });
            } else if (aFile.dmStatus == 'OBS') {
                let modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_DM_DOCUMENT;
                modalSettings.modalMessage = thisScope.vari[0].THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_MARKED_AS_OBSOLETE;
                modalSettings.canShowCancel = true;
                modalSettings.modalOkText = thisScope.vari[0].YES;
                modalSettings.modalCancelText = thisScope.vari[0].NO;
                showModal(modalSettings).result.then(function () {
                    doDownloadFile();
                }, () => {
                    return;
                });
            } else if (aFile.docSuperseded == 'T') {
                let modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_DM_DOCUMENT;
                modalSettings.modalMessage = thisScope.vari[0].THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_SUPERSEDED;
                modalSettings.canShowCancel = true;
                modalSettings.modalOkText = thisScope.vari[0].YES;
                modalSettings.modalCancelText = thisScope.vari[0].NO;
                showModal(modalSettings).result.then(function () {
                    doDownloadFile();
                }, () => {
                    return;
                });
            } else if (aFile.dmsn && aFile.latestDmStatus != 'REL') {
                let modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = thisScope.vari[0].DOWNLOADING_DM_DOCUMENT;
                modalSettings.modalMessage = thisScope.vari[0].DM_DOCUMENT_NOT_RELEASED_WARN.replace('%1%', `${aFile.dmsn}`);
                modalSettings.canShowCancel = true;
                modalSettings.modalOkText = thisScope.vari[0].YES;
                modalSettings.modalCancelText = thisScope.vari[0].NO;
                showModal(modalSettings).result.then(function () {
                    doDownloadFile();
                }, () => {
                    return;
                });
            } else {
                doDownloadFile();
            }
        }
    };

    thisScope.isVisibleDmInfoIcon = function(dmData) {
        return (dmData.dmsn != undefined && dmData.dmsn != null && dmData.dmsn != 0);
    };

    thisScope.showDmInfoInModal = function(dmData) {
        let dmInfoModalSettings = getDmInfoModalSettings(dmData);
        showDmInfoModal(dmInfoModalSettings);
    };

    this.parseDocRev = (docRev) => {
        let intLen = 0;
        let charCodeZero = '0'.charCodeAt(0);
        let charCodeNine = '0'.charCodeAt(0);
        for (let i = 0; i < docRev.length; i++) {
            let charCode = docRev.charCodeAt(i);
            if (charCode >= charCodeZero && charCode <= charCodeNine) {
                intLen = i + 1;
            } else {
                break;
            }
        }
        if (intLen > 0) {
            return { "major": parseInt(docRev.substring(0, intLen)), "minor": docRev.substring(intLen, doRev.length) };
        } else {
            return { "major": 0, "minor": docRev };
        }
    };

    this.compareDocRevs = (a, b) => {
        let partsA = this.parseDocRev(a.docRev);
        let partsB = this.parseDocRev(b.docRev);
        if (partsA.major < partsB.major) {
            return 1;
        } else if (partsA.major > partsB.major) {
            return -1;
        } else if (partsA.minor < partsB.minor) {
            return 1;
        } else if (partsA.minor > partsB.minor) {
            return -1;
        } else {
            return 0;
        }
    };

    this.getFiles = (settings) => {
        return new Promise((resolve, reject) => {
            if ( settings &&
                settings.moduleType &&
                settings.businessUnit) {
                var request = {};

                request.moduleType = settings.moduleType;
                request.businessUnit = settings.businessUnit;
                request.attachmentGrp = settings.attachmentGrp;
                request.rStatus = "A";
                request.atSn = 0;
                request.atRev = 0;
                //rjs: attachmentGrpList for concatenated views is view only
                if (settings.attachmentGrpList) {
                    request.attachmentGrpList = settings.attachmentGrpList;
                }
                var jsonData = JSON.stringify( request );
                var url = API_BASE_URL + "getAttachmentList";

                if (settings.attachmentGrp || settings.attachmentGrpList) {
                    $http.put( url, jsonData )
                        .then( ( response ) => {
                            let promises = [];
                            for (let attachment of response.data) {
                                if (attachment.dmsn && attachment.dmsnBusinessUnit) {
                                    let params = {
                                        "dmsn":               attachment.dmsn,
                                        "isForAttachmentBar": 'T',
                                        "businessUnit":       attachment.dmsnBusinessUnit,
                                        "authenticated":      !!dataService.getUser().getUserData(),
                                    };
                                    promises.push(dataService.retriveDMDocuments(params).then(data => {
                                        if (data.data.resultList && attachment.docRev) {
                                            data.data.resultList = data.data.resultList.filter(item => item.docRev == attachment.docRev);
                                        }
                                        if (data.data.resultList && data.data.resultList.length > 0) {
                                            data.data.resultList.sort(this.compareDocRevs);
                                            let attachmentExtra = angular.copy(attachment);
                                            attachmentExtra.dmStatus = data.data.resultList[0].dmStatus;
                                            attachmentExtra.docSuperseded = data.data.resultList[0].docSuperseded;
                                            attachmentExtra.latestDmStatus = data.data.resultList[0].latestDmStatus;
                                            attachmentExtra.isDmTemplate = data.data.resultList[0].isFillInTemplate == 'T';
                                            attachmentExtra.filenameShort = data.data.resultList[0].filename;
                                            attachmentExtra.docRev = data.data.resultList[0].docRev;
                                            attachmentExtra.docTitle = data.data.resultList[0].docTitle;
                                            attachmentExtra.documentRevision = data.data.resultList[0].documentRevision;
                                            attachmentExtra.documentIdentifier = data.data.resultList[0].documentIdentifier;
                                            if (data.data.resultList[0].filename || data.data.resultList[0].dmStatus == 'REL') {
                                                attachmentExtra.filename = data.data.resultList[0].filename;
                                            }
                                            return [ attachmentExtra ];
                                        } else {
                                            return [];
                                        }
                                    }));
                                } else {
                                    if (attachment.filename.indexOf('http://') === 0 || attachment.filename.indexOf('https://') === 0 || attachment.filename.indexOf('ftp://') || attachment.filename.indexOf('file:///')) {
                                        let parts = attachment.filename.split('/');
                                        attachment.filenameShort = parts[parts.length - 1];
                                    } else {
                                        attachment.filenameShort = attachment.filename;
                                    }
                                    promises.push(Promise.resolve([ attachment ]));
                                }
                            }
                            Promise.all(promises).then(attachments => {
                                thisScope.attachments = [].concat.apply([], attachments);
                                enableDisableInsertTab();
                                enableDisableRemoveTab();
                                $timeout(() => {
                                    resolve([]);
                                }, 0);
                            });
                            // $scope.response = response.data;
                        }, function ( response ) {
                            resolve([]);
                        });
                } else {
                    thisScope.attachments = [];
                    enableDisableInsertTab();
                    enableDisableRemoveTab();
                    $timeout(() => {
                        resolve([]);
                    });
                }
            } else {
                resolve([]);
            }
        });
    };

    thisScope.actuallySelectDmDocument = function (row, page) {
        let params = {
            "businessUnit":     thisScope.settings.businessUnit,
            "dmsnBusinessUnit": row.businessUnit,
            "loginId":          dataService.getUser().getUserData().loginId,
            "moduleType":       thisScope.settings.moduleType,
            "dmsn":             row.dmsn,
            "docRev":           (thisScope.settings.excludeDocRev ? null : row.docRev),
            "filename":         row.filename,
            "attachmentGrp":    thisScope.settings.attachmentGrp,
            "reuseAttachGrp":   thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false,
            "dmTemplate":       thisScope.linkingDmTemplate,
            "page":             page
        };
        if ( thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary ) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = `${thisScope.vari[0].WARNING}:`;
            modalSettings.modalMessage = thisScope.vari[0].IS_THIS_ATTACHMENT_PROPRIETARY_OR_EXPORT_RESTRICTED;
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = thisScope.vari[0].YES;
            modalSettings.modalCancelText = thisScope.vari[0].NO;

            let modalInstance = showModal( modalSettings );

            modalInstance.result.then( function () {
                params.proprietary = "T";
                thisScope.applyDm(params);
            }, function () {
                params.proprietary = "F";
                thisScope.applyDm(params);
            });
        } else {
            params.proprietary = "F";
            thisScope.applyDm(params);
        }
    };

    thisScope.selectDmDocumentFind = function ( row ) {
        $log.info('selectDmDocumentFind', row);
        if ( row ) {
            row.filename = row.releasedFileName ? row.releasedFileName : row.filename;
            let filenameSplit = row.filename.split(".");
            let fileExtension = filenameSplit[filenameSplit.length - 1].toLowerCase();
            let promise;
            if (fileExtension == 'pdf' && thisScope.settings.requirePagesForPdfFiles) {
                thisScope.getPage().then(page => {
                    if (page) {
                        thisScope.actuallySelectDmDocument(row, page);
                    }
                });
            } else {
                thisScope.actuallySelectDmDocument(row, null);
            }
        }
    };

    thisScope.getPage = function () {
        thisScope.closeMaintenanceMenu();
        let modalSettings = getDefaultModalSettings();
        modalSettings.modalHeader = thisScope.vari[0].OPEN_AT_PAGE;
        modalSettings.modalMessage = thisScope.vari[0].OPEN_AT_PAGE_NO;
        modalSettings.canShowCancel = true;
        modalSettings.modalOkText = thisScope.vari[0].OK;
        modalSettings.modalCancelText = thisScope.vari[0].CANCEL;
        modalSettings.modalValidate = function (value) {
            if (value >= 1) {
                return Math.floor(value) == value;
            } else {
                return false;
            }
        };
        modalSettings.modalInitial = 1;
        let modalInstance = showNumericModal(modalSettings);
        return modalInstance.result.then(function (value) {
            return value;
        }, function () {
            return null;
        });
    };

    thisScope.applyDm = function( params ) {
        $log.info('applyDm', params);
        dataService.applyDmTemplate( params ).then( response => {
            $log.info('applyDmTemplate response', response);
            if ( !response.data.message ) {
                attachmentUploadDTO.moduleType = params.moduleType;
                attachmentUploadDTO.filename = params.filename;
                attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
                attachmentUploadDTO.storeFile = "T";
                if (params.dmTemplate) {
                    attachmentUploadDTO.storeDoc = "F";
                } else {
                    attachmentUploadDTO.storeDoc = "T";
                    attachmentUploadDTO.dmsn = params.dmsn;
                    attachmentUploadDTO.dmsnBusinessUnit = params.dmsnBusinessUnit;
                    attachmentUploadDTO.isDmTemplate = false;
                }
                attachmentUploadDTO.businessUnit = params.businessUnit;
                attachmentUploadDTO.docViewed = "F";
                attachmentUploadDTO.page = params.page;
                attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;
                if ( response.data.attachmentGrp != null && response.data.attachmentGrp > 0 ) {
                    thisScope.attachments = $filter( 'filter' )( thisScope.attachments,
                        { "filename": '!' + attachmentUploadDTO.filename } );

                    attachmentUploadDTO.atSn = response.data.atSn;
                    attachmentUploadDTO.atRev = response.data.atRev;
                    thisScope.attachments.push( Object.assign( {}, attachmentUploadDTO ) );
                    thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                    thisScope.attachments.forEach( ( element, index, array ) => {
                        element.attachmentGrp = response.data.attachmentGrp;
                    }, this );
                    // $scope.response = response.data;
                    thisScope.saveParent( { "attachmentGrp": response.data.attachmentGrp } );
                } else {
                    let modalSettings = getDefaultModalSettings();
                    modalSettings.modalHeader = `${thisScope.vari[0].ERROR}:`;
                    modalSettings.modalMessage = thisScope.vari[0][response.data.message] || response.data.message;

                    showModal( modalSettings );
                }
            } else {
                let modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = `${thisScope.vari[0].ERROR}:`;
                modalSettings.modalMessage = thisScope.vari[0][response.data.message] || response.data.message;

                showModal(modalSettings);
            }
        } );
    };

    thisScope.removeNegativeTabIndexAndStore = () => {
        // the default tab index for uibModal is -1.
        // If there is some opened modal with tab index
        // then no input element in uibModal can be focused
        // To resolve this, we are removing the tabIndex attributes from them
        // and will restore them later when the modal get closed
        thisScope.tabIndexedElements = $('.modal:visible[tabIndex=-1]');
        thisScope.tabIndexedElements.removeAttr('tabindex');
    };

    thisScope.restoreRemovedTabIndexedElements = () => {
        if (thisScope.tabIndexedElements) {
            thisScope.tabIndexedElements.attr('tabindex', -1);
            thisScope.tabIndexedElements = null;
        }
    };

    thisScope.captureImage = function () {
        let cleanup = null;
        let doActive = null;
        let canvas = null;
        let modalController = function ( thisScope_, $uibModalInstance ) {
            let state = {
                "showImage":   false,
                "showVideo":   false,
                "recording":   false,
                "recordedUrl": null,
                "captured":    false,
                "useFallback": false
            };
            thisScope_.modalHeader = thisScope.vari[0].CAPTURE_IMAGE_OR_VIDEO;
            thisScope_.modalMessage = thisScope.vari[0].FILENAME;
            thisScope_.modalPreviewText = thisScope.vari[0].PREVIEW;
            thisScope_.modalCapturedText = thisScope.vari[0].CAPTURED;
            thisScope_.modalRecordVideoText = thisScope.vari[0].RECORD_VIDEO;
            thisScope_.modalStopRecordingVideoText = thisScope.vari[0].STOP_RECORDING_VIDEO;
            thisScope_.modalCaptureImageText = thisScope.vari[0].CAPTURE_IMAGE;
            thisScope_.canShowCancel = true;
            thisScope_.modalOkText = thisScope.vari[0].OK;
            thisScope_.modalCancelText = thisScope.vari[0].CANCEL;
            thisScope_.modalSelectCameraText = thisScope.vari[0].SELECT_CAMERA;
            thisScope_.state = state;

            thisScope_.ok = function () {
                $uibModalInstance.close(thisScope_.modalInput);
            };

            thisScope_.cancel = function () {
                $uibModalInstance.dismiss( 'cancel' );
            };

            let doFallback = function () {
                setTimeout(() => {
                    canvas = document.getElementById('imageCanvas');
                    let recordVideo = document.getElementById('recordVideo');
                    let context = canvas.getContext('2d');
                    let recorder = null;
                    fileData = null;

                    thisScope_.state.useFallback = true;
                    // thisScope_.imageCapture = () => {
                    //     let fileElem = document.createElement("INPUT");
                    //     fileElem.setAttribute('type', 'file');
                    //     fileElem.setAttribute('accept', 'image/*;capture=camera');
                    //     fileElem.addEventListener('change', (evt) => {
                    //         fileElem.remove();
                    //         fileData = evt.target.files[0];
                    //         if (fileData) {
                    //             thisScope_.modalInput = fileData.name;
                    //             state.showVideo = false;
                    //             state.showImage = false;
                    //             state.captured = true;
                    //             createImageBitmap(fileData).then(image => {
                    //                 state.showImage = true;
                    //                 if ( navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod" ) {
                    //                     context.drawImage(image, 0, 0, canvas.width, canvas.height);
                    //                 } else {
                    //                     context.drawImage(image, 0, 0, 320, 240);
                    //                 }
                    //                 thisScope_.$apply();
                    //             });
                    //             thisScope_.$apply();
                    //         }
                    //     }, false);
                    //     fileElem.click();
                    // };
                    thisScope_.startRecord = () => {
                        let fileElem = document.createElement("INPUT");
                        fileElem.setAttribute('type', 'file');
                        fileElem.setAttribute('accept', 'video/*;capture=camcorder');
                        fileElem.addEventListener('change', (evt) => {
                            fileElem.remove();
                            fileData = evt.target.files[0];
                            if (fileData) {
                                thisScope_.modalInput = fileData.name;
                                let suffixes = [ '.png', '.jpg', '.jpeg' ];
                                let matches = suffixes.filter(suffix => {
                                    let index = fileData.name.indexOf(suffix);
                                    let uppercaseIndex = fileData.name.indexOf(suffix.toUpperCase());
                                    return ((index != -1) && (index == fileData.name.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileData.name.length - suffix.length));
                                });
                                if (matches.length > 0) {
                                    state.showVideo = false;
                                    state.showImage = false;
                                    state.captured = true;
                                    // if (createImageBitmap) {
                                    //     createImageBitmap(fileData).then(image => {
                                    //         state.showImage = true;
                                    //         if ( navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod" ) {
                                    //             context.drawImage(image, 0, 0, canvas.width, canvas.height);
                                    //         } else {
                                    //             context.drawImage(image, 0, 0, 320, 240);
                                    //         }
                                    //         thisScope_.$apply();
                                    //     });
                                    // }
                                    thisScope_.$apply();
                                } else {
                                    state.recordedUrl = URL.createObjectURL(fileData);
                                    state.showImage = false;
                                    state.showVideo = true;
                                    state.captured = true;
                                    recorder = null;
                                    recordVideo.src = state.recordedUrl;
                                    recordVideo.load();
                                    recordVideo.play();
                                    thisScope_.$apply();
                                }
                            }
                        }, false);
                        fileElem.click();
                    };
                    thisScope_.stopRecord = function () {
                    };
                    cleanup = function () {
                        thisScope_.imageCapture = function () {
                        };
                        thisScope_.startRecord = function () {
                        };
                        thisScope_.stopRecord = function () {
                        };
                    };
                }, 0);
            };

            thisScope_.devices = [];
            if (navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && navigator.mediaDevices.enumerateDevices) {
                navigator.mediaDevices.getUserMedia({ "video": true }).then(function (fullStream) {
                    navigator.mediaDevices.enumerateDevices().then(devices => {
                        thisScope_.devices = devices.filter(device => device.kind == "videoinput");
                        thisScope_.selectedDevice = thisScope_.devices ? (thisScope_.devices.length > 0 ? thisScope_.devices[0] : null) : null;
                        for (let track of fullStream.getTracks()) {
                            track.stop();
                        }
                        thisScope_.$apply();
                        thisScope_.deviceChange = function () {
                            cleanup();
                            doActive();
                        };
                        doActive = function () {
                            if (thisScope_.selectedDevice && thisScope_.selectedDevice.deviceId) {
                                setTimeout(function () {
                                    let previewVideo = document.getElementById('previewVideo');
                                    canvas = document.getElementById('imageCanvas');
                                    let recordVideo = document.getElementById('recordVideo');
                                    let context = canvas.getContext('2d');
                                    let recorder = null;
                                    fileData = null;

                                    navigator.mediaDevices.getUserMedia({ "video": { "deviceId": { "exact": thisScope_.selectedDevice.deviceId } } }).then(function (stream) {
                                        $log.info('got user media!');
                                        previewVideo.srcObject = stream;
                                        previewVideo.onloadmetadata = function (e) {
                                            previewVideo.play();
                                        };
                                        thisScope_.imageCapture = function () {
                                            $log.info('clicked capture');
                                            if (recorder && recorder.state == 'recording') {
                                                $log.info('stopping preexisting record');
                                                let oldRecorder = recorder;
                                                recorder = null;
                                                oldRecorder.stop();
                                            }
                                            fileData = null;
                                            state.showImage = true;
                                            state.showVideo = false;
                                            state.captured = true;
                                            context.drawImage(previewVideo, 0, 0, canvas.width, canvas.height);
                                        };
                                        thisScope_.startRecord = function () {
                                            $log.info('clicked start record');
                                            if (!recorder) {
                                                $log.info('starting record');
                                                recorder = new MediaRecorder(stream, { "mimeType": 'video/webm' });
                                                let data = [];
                                                let handleRecordStop = function () {
                                                    $log.info('handling record stop');
                                                    if (recorder) {
                                                        $log.info('actually handling record stop');
                                                        fileData = new Blob(data, { "type": 'video/webm' });
                                                        if (state.recordedUrl) {
                                                            URL.revokeObjectURL(state.recordedUrl);
                                                        }
                                                        state.recordedUrl = URL.createObjectURL(fileData);
                                                        state.showImage = false;
                                                        state.showVideo = true;
                                                        state.captured = true;
                                                        recorder = null;
                                                        recordVideo.src = state.recordedUrl;
                                                        recordVideo.load();
                                                        recordVideo.play();
                                                    }
                                                    state.recording = false;
                                                    thisScope_.$apply();
                                                };
                                                recorder.onstop = handleRecordStop;
                                                recorder.onerror = handleRecordStop;
                                                recorder.ondataavailable = function (e) {
                                                    data.push(e.data);
                                                };
                                                state.recording = true;
                                                recorder.start();
                                            }
                                        };
                                        thisScope_.stopRecord = function () {
                                            $log.info('clicked stop record');
                                            if (recorder && recorder.state == 'recording') {
                                                $log.info('stopping record');
                                                recorder.stop();
                                            }
                                        };
                                    }).catch(function (error) {
                                        $log.info('rejected', error);
                                    });
                                    cleanup = function () {
                                        if (state.recordedUrl) {
                                            URL.revokeObjectURL(state.recordedUrl);
                                        }
                                        if (previewVideo.srcObject) {
                                            previewVideo.srcObject.getVideoTracks().forEach(function (track) {
                                                track.stop();
                                            });
                                        }
                                        thisScope_.imageCapture = function () {
                                        };
                                        thisScope_.startRecord = function () {
                                        };
                                        thisScope_.stopRecord = function () {
                                        };
                                    };
                                });
                            }
                        };
                        doActive();
                    });
                });
            } else {
                doFallback();
            }
        };

        modalController.$inject = [ '$scope', '$uibModalInstance' ];

        thisScope.removeNegativeTabIndexAndStore();
        let modalInstance = $uibModal.open( {
            "animation":   true,
            "templateUrl": 'modalImageMessage.html',
            "controller":  modalController,
            "size":        'md',
            "backdrop":    'static',
            "windowClass": 'camera-modal'
        });
        setTimeout(() => {
            modalInstance.result.then(function (name) {
                cleanup();
                fileRef = null;
                fileName = name;
                let suffixes = [ '.png', '.jpg', '.jpeg', '.webm', '.mov' ];
                let matches = suffixes.filter(suffix => {
                    let index = fileName.indexOf(suffix);
                    let uppercaseIndex = fileName.indexOf(suffix.toUpperCase());
                    return ((index != -1) && (index == fileName.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileName.length - suffix.length));
                });
                if (!fileData) {
                    canvas.toBlob(function (blob) {
                        fileData = blob;
                        if (matches.length == 0) {
                            if ( navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod" ) {
                                fileName = fileName + '.png';
                            } else {
                                fileName = fileName + '.jpg';
                            }
                        }
                        thisScope.uploadFileChecks(true);
                    });
                } else {
                    if (matches.length == 0) {
                        if ( navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod" ) {
                            fileName = fileName + '.webm';
                        } else {
                            fileName = fileName + '.mov';
                        }
                    }
                    thisScope.uploadFileChecks(true);
                }

                thisScope.restoreRemovedTabIndexedElements();
            }, function () {
                cleanup();

                thisScope.restoreRemovedTabIndexedElements();
                fileRef = null;
                fileName = null;
                fileData = null;
            });
        }, 0);
    };
} )
    .directive( 'attachmentbar', function () {
        function link ( scope, element, attrs, attachCtrl ) {
            if (scope.settings) {
                scope.settings.doUploadSavedFiles = scope.doUploadSavedFiles;
                scope.settings.doCancelSavedFiles = scope.doCancelSavedFiles;
                attachCtrl.getFiles( scope.settings );
            }

            scope.$watchCollection( function ( scope_ ) {
                return scope_.settings;
            },
            function ( newValue, oldValue, scope_ ) {
                if ( newValue && !angular.equals(newValue, oldValue) ) {
                    scope.settings.doUploadSavedFiles = scope.doUploadSavedFiles;
                    scope.settings.doCancelSavedFiles = scope.doCancelSavedFiles;
                    attachCtrl.getFiles( scope.settings );
                }
            } );
        }

        return {
            template,
            "require":  'attachmentbar',
            "restrict": 'E',
            "scope":    {
                'settings':   '=',
                'saveParent': '&' //must pass a parameter named attachmentGrp
            },
            "controller":   'AttachmentBarCtrl',
            "controllerAs": 'ab',
            "link":         link
        };
    } )
;

export function saveAttachmentBars (attachmentBarsToSave) {
    if (attachmentBarsToSave && attachmentBarsToSave.length > 0) {
        return getQ()((resolve, reject) => {
            let promises = attachmentBarsToSave.map(attachmentBar => getQ()((resolve1, reject1) => {
                if (attachmentBar.doUploadSavedFiles) {
                    attachmentBar.doUploadSavedFiles().then(() => {
                        resolve1([]);
                    });
                } else {
                    resolve1([]);
                }
            }));
            getQ().all(promises).then(() => {
                attachmentBarDataService.deleteEditedFilesFromDirectory().then(() => {
                    resolve([]);
                });
            });
        });
    } else {
        return getQ().resolve([]);
    }
}

export function cancelAttachmentBars (attachmentBarsToCancel) {
    if (attachmentBarsToCancel && attachmentBarsToCancel.length > 0) {
        return getQ()((resolve, reject) => {
            let promises = attachmentBarsToCancel.map(attachmentBar => getQ()((resolve1, reject1) => {
                if (attachmentBar.doCancelSavedFiles) {
                    attachmentBar.doCancelSavedFiles().then(() => {
                        resolve1([]);
                    });
                } else {
                    resolve1([]);
                }
            }));
            getQ().all(promises).then(() => {
                attachmentBarDataService.deleteEditedFilesFromDirectory().then(() => {
                    resolve([]);
                });
            });
        });
    } else {
        return getQ().resolve([]);
    }
}

export default attachmentBarModule;
