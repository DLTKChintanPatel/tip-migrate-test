// LINT_TAG 5CE858B38721698E7AAF413B456921CF772310D5155A2234E162126EBE818854
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import template from './attachmentBar.html!text';
//import controller from './attachmentBar.controller';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
//import base64js from 'npm:base64-js@1.0.4/lib/b64.js';
import RestServiceProvider from '../../common/dataservice/restServiceProvider';
import { openDmTemplateFindForm } from '../common/dmTemplateFindForm/dmTemplateFindForm.controller';
import dmtemplatefindform from '../common/dmTemplateFindForm/dmTemplateFindForm';

let attachmentBarModule = angular.module( 'attachmentBar', [ 'ui.router', 'ui.bootstrap', dmtemplatefindform.name ] );

attachmentBarModule.controller( 'AttachmentBarCtrl', function ( $scope, $http, $filter, $uibModal, $timeout, restService, $log, dataService ) {
    var API_BASE_URL = restService.getUrl();
    var thisScope = $scope;
    thisScope.attachments = [];

    thisScope.hasAttachments = false;
    $scope.vari = dataService.returnLanguage();
    $scope.dataService = dataService;
    if(dataService.getUser()){
        thisScope.userData =  dataService.getUser().getUserData();
        thisScope.businessUnitObj = thisScope.userData.businessUnitObj;
    }
    var self = $scope;
    $scope.$on( 'UPDATE_LANG', function ( event, arg ) {
        self.vari = self.dataService.returnLanguage();
    } );

    thisScope.$watch( function ( scope ) {
        return scope.attachments;
    },
    function ( newValue, oldValue, scope ) {
        scope.hasAttachments = ( newValue.length > 0 );
    } );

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

    var getDefaultModalSettings = function () {
        return {
            "modalHeader":     "Warning:",
            "modalMessage":    "",
            "canShowCancel":   false,
            "modalOkText":     "Ok",
            "modalCancelText": "Cancel"
        };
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
            "size":        'sm',
            "backdrop":    'static'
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

    var uploadFile = function () {
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        attachmentUploadDTO.filename = fileRef.name;
        attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.businessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.dmsnBusinessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;

        //var jsonData = JSON.stringify(attachmentUploadDTO);
        var jsonData = angular.toJson( attachmentUploadDTO );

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
                    modalSettings.modalHeader = "Error:";
                    modalSettings.modalMessage = response.data.message;

                    showModal( modalSettings );
                }
            }, function ( response ) { } );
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
                    modalSettings.modalHeader = "Error:";
                    modalSettings.modalMessage = response.data.message;

                    showModal( modalSettings );
                }
            }, function ( response ) { } );
    };

    var convertToBase64 = function () {
        var reader = new FileReader();

        reader.onload = ( function ( evt ) {
            var binary = '';
            var bytes = new Uint8Array( evt.target.result );
            var len = bytes.byteLength;
            for ( var i = 0; i < len; i++ ) {
                binary += String.fromCharCode( bytes[i] );
            }

            attachmentUploadDTO.attachment = window.btoa( binary );//base64js.fromByteArray(bytes);
            uploadFile();
        } );

        reader.readAsArrayBuffer( fileRef );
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

    var doInsert = function () {
        thisScope.canDoUpload = false;
        thisScope.closeMaintenanceMenu();

        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadFileChecks()" );
            //inputElem = document.getElementById('fileSelect');

            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                //                $scope.$apply(function() {
                fileRef = selectedFiles[0];
                thisScope.uploadFileChecks();
                evt.target.value = null; //JPC 3/16/16 Joe found that inserting the same attachment again does nothing.
                //                });
            }, false );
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
        let modalInstance = showInputModal(modalSettings);
        modalInstance.result.then(function (url) {
            thisScope.linkUrlChecks(url);
        }, function () {
        });
    };

    var doLinkDmTemplate = function () {
        thisScope.canDoUpload = false;
        thisScope.closeMaintenanceMenu();
        openDmTemplateFindForm( thisScope );
    };

    thisScope.okMaintenanceMenu = function () {
        if ( thisScope.maintenanceType == "remove" ) {
            thisScope.showDelete = true;
        } else if ( thisScope.maintenanceType == "insert" ) {
            doInsert();
        } else if ( thisScope.maintenanceType == "linkUrl") {
            doLinkUrl();
        } else if ( thisScope.maintenanceType == "linkDmTemplate" ) {
            doLinkDmTemplate();
        }
    };

    var enableDisableInsertTab = function(){
        if(thisScope.settings.maxNumberOfAttachments && thisScope.settings.maxNumberOfAttachments > 0){
            if(thisScope.attachments && thisScope.attachments.length >= thisScope.settings.maxNumberOfAttachments){
                thisScope.insertDisable = true;
            }
            else{
                thisScope.insertDisable = false;
            }
        }
    }
    
    thisScope.selectFile = function(aFile) {
        attachmentUploadDTO = aFile;    
    };

    thisScope.uploadFileChecks = function () {
        var modalInstance = null;
        var modalSettings = {};
        //User presses cancel on the file dialog the fileRef can be null.
        if ( !fileRef ) {
            return;
        }

        if(fileRef && thisScope.settings.allowedFileTypes && thisScope.settings.allowedFileTypes.length > 0){
            let filenameSplit = fileRef.name.split(".");
            let fileExtention = filenameSplit[filenameSplit.length -1];
            if(thisScope.settings.allowedFileTypes.indexOf(fileExtention) == -1){
                modalSettings = getDefaultModalSettings();

                if(thisScope.settings.invalidFileMessage){
                    modalSettings.modalHeader = "Error:";
                    modalSettings.modalMessage = thisScope.settings.invalidFileMessage;
                }
                else{
                    modalSettings.modalHeader = "Error:";
                    modalSettings.modalMessage = "Selected file type is not allowed to Upload. Please select allowed file types.";
                }
                showModal(modalSettings);
                
                fileRef = null;                       
                return;   
            }
        }

        
        if (thisScope.settings.maxAttachmentSize > 0 && fileRef.size > thisScope.settings.maxAttachmentSize * 1048576) {           
            
            modalSettings = getDefaultModalSettings();

            modalSettings.modalHeader = "Error:";
            modalSettings.modalMessage = "File size cannot exceed " + thisScope.settings.maxAttachmentSize + " MB";

            showModal( modalSettings );

            fileRef = null;
            return;
        }

        var tempArray = [];

        if ( fileRef != null ) {
            tempArray = $filter( 'filter' )( thisScope.attachments, { "filename": fileRef.name } );
        }

        if ( tempArray.length > 0 ) {
            attachmentUploadDTO = tempArray[0];
            attachmentUploadDTO.updateKind = "Update";

            modalSettings = getDefaultModalSettings();

            modalSettings.modalHeader = "Warning:";
            modalSettings.modalMessage = "An existing attachment with that name already exists. Do you wish to update it?";
            modalSettings.canShowCancel = true;

            modalInstance = showModal( modalSettings );

            modalInstance.result.then( function () {
                thisScope.canDoUpload = true;
            }, function () {
                thisScope.canDoUpload = false;
                fileRef = null;
            } );

            return;
        } else {
            attachmentUploadDTO.updateKind = "Insert";
        }

        if ( thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary ) {
            modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = "Warning:";
            modalSettings.modalMessage = 'Is this attachment considered "Proprietary" or "Export Restricted"?';
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = "Yes";
            modalSettings.modalCancelText = "No";

            modalInstance = showModal( modalSettings );

            modalInstance.result.then( function () {
                attachmentUploadDTO.proprietary = "T";
                thisScope.canDoUpload = true;
            }, function () {
                attachmentUploadDTO.proprietary = "F";
                thisScope.canDoUpload = true;
            } );

            return;
        } else {
            attachmentUploadDTO.proprietary = "F";
            thisScope.$apply( () => {
                thisScope.canDoUpload = true;
            } );
        }
    };

    thisScope.linkUrlChecks = function (url) {
        let params = {
            updateKind: "Insert",
            moduleType: thisScope.settings.moduleType,
            filename: url,
            attachmentGrp: thisScope.settings.attachmentGrp,
            storeFile: "F",
            storeDoc: "F",
            businessUnit: thisScope.settings.businessUnit,
            dmsnBusinessUnit: thisScope.settings.businessUnit,
            docViewed: "F",
            reuseAttachGrp: thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false,
            attachment: ""
        };
        if (thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary) {
            let modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = `${thisScope.vari[0].WARNING}:`;
            modalSettings.modalMessage = thisScope.vari[0].IS_THIS_ATTACHMENT_PROPRIETARY_OR_EXPORT_RESTRICTED;
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = thisScope.vari[0].YES;
            modalSettings.modalCancelText = thisScope.vari[0].NO;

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

    var convertToBase64 = function() {
        var reader = new FileReader();
        
        reader.onload = (function(evt) {
           var binary = '';
           var bytes = new Uint8Array(evt.target.result);
           var len = bytes.byteLength;     
           for (var i = 0; i < len; i++) {
                binary += String.fromCharCode( bytes[ i ] );
            }
                
            attachmentUploadDTO.attachment = window.btoa( binary );//base64js.fromByteArray(bytes);
            uploadFile();    
        });
        
        reader.readAsArrayBuffer(fileRef);      
    };
    
    var uploadFile = function() {            
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        attachmentUploadDTO.filename = fileRef.name;
        attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.businessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.dmsnBusinessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;
        
        //var jsonData = JSON.stringify(attachmentUploadDTO);
        var jsonData = angular.toJson(attachmentUploadDTO);
        
        var url = API_BASE_URL + "updateAttachment"; 
        
        $http.put(url, jsonData)
        .then(function(response) {                   
            if (response.data.attachmentGrp != null && response.data.attachmentGrp > 0) {
                thisScope.attachments = $filter('filter')(thisScope.attachments, 
                    {filename: '!' + attachmentUploadDTO.filename});
                    
                attachmentUploadDTO.atSn = response.data.atSn;
                attachmentUploadDTO.atRev = response.data.atRev;
                thisScope.attachments.push(attachmentUploadDTO);  
                thisScope.settings.attachmentGrp = response.data.attachmentGrp;
                thisScope.attachments.forEach(function(element, index, array) {
                    element.attachmentGrp = response.data.attachmentGrp;    
                }, this);
                // $scope.response = response.data;
                thisScope.saveParent({attachmentGrp: response.data.attachmentGrp});
                enableDisableInsertTab();
            } else {  
                var modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = "Error:";
                modalSettings.modalMessage = response.data.message;
                
                showModal(modalSettings);
            }
        }, function(response) {});
        
    };

    thisScope.deleteFile = function () {
        attachmentUploadDTO.updateKind = "Delete";
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        thisScope.closeMaintenanceMenu();
        var jsonData = JSON.stringify(attachmentUploadDTO);
        var url = API_BASE_URL + "updateAttachment"; 
            
        $http.put(url, jsonData)
        .then(function(response) {                   
            thisScope.attachments = $filter('filter')(thisScope.attachments, 
                {filename: '!' + attachmentUploadDTO.filename});  
            
            thisScope.attachments.forEach(function(element, index, array) {
                element.attachmentGrp = response.data.attachmentGrp;    
            }, this);
            
            if (thisScope.hasAttachments) {
                thisScope.settings.attachmentGrp = response.data.attachmentGrp;
            } else {
                thisScope.settings.attachmentGrp = 0;  
            }
            
            thisScope.saveParent({attachmentGrp: thisScope.settings.attachmentGrp});
            enableDisableInsertTab();
        }, function(response) {});
    };


    
    thisScope.downloadFile = function(aFile) {
        if(aFile.storeFile != 'T') {
            if(aFile.filename.indexOf('http://') === 0 || aFile.filename.indexOf('https://') === 0 || aFile.filename.indexOf('ftp://') === 0) {
                window.open(aFile.filename);
            }
        } else {
            var url = API_BASE_URL + "downloadAttachment";

            thisScope.settings.viewingDoc = true;

            var form = document.createElement("form");
            form.method = "POST";
            form.action = url;
            form.encoding = "application/x-www-form-urlencoded";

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
            hiddenField.setAttribute("value", aFile.dmsn);
            form.appendChild(hiddenField);

            hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", "docRev");
            hiddenField.setAttribute("value", aFile.docRev);
            form.appendChild(hiddenField);

            hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", "dmsnBusinessUnit");
            hiddenField.setAttribute("value", aFile.dmsnBusinessUnit);
            form.appendChild(hiddenField);

            document.body.appendChild(form);
            form.submit();
            document.body.removeChild(form);
        }
    };

    this.getFiles = function ( settings ) {
        if( settings ) {
            var request = {};

            request.moduleType = settings.moduleType;
            request.businessUnit = settings.businessUnit;
            request.attachmentGrp = settings.attachmentGrp;
            request.rStatus = "A";
            request.atSn = 0;
            request.atRev = 0;
            //rjs: attachmentGrpList for concatenated views is view only
            if(settings.attachmentGrpList){
                request.attachmentGrpList = settings.attachmentGrpList;
            }
            var jsonData = JSON.stringify( request );
            var url = API_BASE_URL + "getAttachmentList";
    
            $http.put( url, jsonData )
                .then( function ( response ) {
                    thisScope.attachments = response.data;
                    enableDisableInsertTab();
                    // $scope.response = response.data;
                }, function ( response ) { } );
        }
    };

    thisScope.selectDmTemplateFind = function ( row ) {
        $log.info('selectDmTemplateFind', row);
        if ( row ) {
            let params = {
                "businessUnit":     thisScope.settings.businessUnit,
                "dmsnBusinessUnit": row.businessUnit,
                "loginId":          dataService.getUser().getUserData().loginId,
                "moduleType":       thisScope.settings.moduleType,
                "dmsn":             row.dmsn,
                "docRev":           row.docRev,
                "filename":         row.filename,
                "attachmentGrp":    thisScope.settings.attachmentGrp,
                "reuseAttachGrp":   thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false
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
                    thisScope.applyDmTemplate(params);
                }, function () {
                    params.proprietary = "F";
                    thisScope.applyDmTemplate(params);
                });
            } else {
                params.proprietary = "F";
                thisScope.applyDmTemplate(params);
            }
        }
    };

    thisScope.applyDmTemplate = function( params ) {
        $log.info('applyDmTemplate', params);
        dataService.applyDmTemplate( params ).then( response => {
            $log.info('applyDmTemplate response', params);
            if ( !response.data.message ) {
                attachmentUploadDTO.moduleType = params.moduleType;
                attachmentUploadDTO.filename = params.filename;
                attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
                attachmentUploadDTO.storeFile = "F";
                attachmentUploadDTO.storeDoc = "T";
                attachmentUploadDTO.dmsn = params.dmsn;
                attachmentUploadDTO.businessUnit = params.businessUnit;
                attachmentUploadDTO.dmsnBusinessUnit = params.dmsnBusinessUnit;
                attachmentUploadDTO.docViewed = "F";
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
                    var modalSettings = getDefaultModalSettings();
                    modalSettings.modalHeader = `${thisScope.vari[0].ERROR}:`;
                    modalSettings.modalMessage = thisScope.vari[0][response.data.message] || response.data.message;

                    showModal( modalSettings );
                }
            } else {
                var modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = `${thisScope.vari[0].ERROR}:`;
                modalSettings.modalMessage = thisScope.vari[0][response.data.message] || response.data.message;

                showModal(modalSettings);
            }
        } );
    };
} )
    .directive( 'attachmentbar', function () {
        function link ( scope, element, attrs, attachCtrl ) {
            attachCtrl.getFiles( scope.settings );

            scope.$watchCollection( function ( scope_ ) {
                return scope_.settings
                ;
            },
            function ( newValue, oldValue, scope_ ) {
                if ( newValue ) {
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

export default attachmentBarModule;