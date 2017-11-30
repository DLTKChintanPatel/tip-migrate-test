'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import template from './attachmentBar.html!text';
//import controller from './attachmentBar.controller';
import './attachmentBar.css!';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
//import base64js from 'npm:base64-js@1.0.4/lib/b64.js';
import RestServiceProvider from '../../common/dataservice/restServiceProvider';

let attachmentBarModule = angular.module('attachmentBar', ['ui.router', 'ui.bootstrap']);
    
attachmentBarModule.controller('AttachmentBarCtrl', function($scope, $http, $filter, $uibModal, $timeout, restService, $log) {
    var API_BASE_URL = restService.getUrl();
    var thisScope = $scope;
    thisScope.attachments = [];
    
    thisScope.hasAttachments = false;
    
    thisScope.$watch(function(scope) {return scope.attachments},
        function(newValue, oldValue, scope) {
            scope.hasAttachments = (newValue.length > 0);
        }
    );
    
    var attachmentUploadDTO = {
        moduleType: "", 
        updateKind: "", 
        attachmentGrp: 0, 
        atSn: 0, 
        atRev: 0, 
        filename: "", 
        storeFile: "", 
        businessUnit: "", 
        storeDoc: "", 
        dmsn: 0, 
        proprietary: "", 
        dmsnBusinessUnit: "", 
        docRev: "", 
        docViewed: "",
        attachment: "",
        reuseAttachGrp: false
    };
    
    var inputElem = null;
    var fileRef = null;
    
    var getDefaultModalSettings = function() {
    
        return {
            modalHeader: "Warning:",
            modalMessage: "",
            canShowCancel: false,
            modalOkText: "Ok",
            modalCancelText: "Cancel"        
        };
    }
    
    var showModal = function(modalSettings) {
        var modalController = function (thisScope, $uibModalInstance) {
            thisScope.modalHeader = modalSettings.modalHeader;
            thisScope.modalMessage = modalSettings.modalMessage;
            thisScope.canShowCancel = modalSettings.canShowCancel;
            thisScope.modalOkText = modalSettings.modalOkText;
            thisScope.modalCancelText = modalSettings.modalCancelText;
            
            thisScope.ok = function() {
                $uibModalInstance.close('ok');
            };

            thisScope.cancel = function() {
                $uibModalInstance.dismiss('cancel');
            };
        };
        
        modalController.$inject = ['$scope', '$uibModalInstance'];        
        
        return $uibModal.open({
            animation: true,
            templateUrl: 'modalMessage.html',
            controller: modalController,
            size: 'sm',
            backdrop: 'static'
        });
        
    }

    thisScope.canDoUpload = false;
    
    thisScope.maintenanceType = "";
    thisScope.showDelete = false;
    
    thisScope.maintenanceMenuStatus = {
        isopen: false
    };
    
    thisScope.onToggle = function(open) {
        thisScope.maintenanceMenuStatus.isopen = open;
        if (!open) {
            thisScope.closeMaintenanceMenu();   
        }
    };
    
    thisScope.closeMaintenanceMenu = function() {
        thisScope.maintenanceMenuStatus.isopen = false; 
        thisScope.maintenanceType = "";   
        thisScope.showDelete = false;
    };
    
    thisScope.$watch(function(scope) {return scope.canDoUpload},
        function(newValue, oldValue, scope) {
            if (newValue && newValue != oldValue) {
                scope.canDoUpload = false;                                       
                convertToBase64();    
            }
        }
    );

    var doInsert = function() {
        thisScope.canDoUpload = false;
        thisScope.closeMaintenanceMenu(); 

        if (inputElem == null) {
            inputElem = document.createElement("INPUT");
            inputElem.setAttribute("type", "file");
            inputElem.setAttribute("ng-model", "file");
            inputElem.setAttribute("ng-change", "uploadFileChecks()");
            //inputElem = document.getElementById('fileSelect');
            
            inputElem.addEventListener('change', function(evt) {
                var selectedFiles = evt.target.files;
//                $scope.$apply(function() {
                    fileRef = selectedFiles[0];
                    thisScope.uploadFileChecks(); 
                    evt.target.value = null;  //JPC 3/16/16 Joe found that inserting the same attachment again does nothing. 
//                });
            }, false);
        };
        inputElem.click();             
    };
    
    thisScope.okMaintenanceMenu = function() {
        if (thisScope.maintenanceType == "remove") {
            thisScope.showDelete = true;        
        } else if (thisScope.maintenanceType == "insert") {
            doInsert();
        }
    };
    
    thisScope.selectFile = function(aFile) {
        attachmentUploadDTO = aFile;    
    };
    
    thisScope.uploadFileChecks = function() {
        var modalInstance = null;
        var modalSettings = {};
        //User presses cancel on the file dialog the fileRef can be null. 
        if (!fileRef) {
            return;
        }
        
        if (fileRef.size > thisScope.settings.maxAttachmentSize * 1048576) {           
            
            modalSettings = getDefaultModalSettings();
            
            modalSettings.modalHeader = "Error:";
            modalSettings.modalMessage = "File size cannot exceed " + thisScope.settings.maxAttachmentSize  + " MB";
            
            showModal(modalSettings);
            
            fileRef = null;                       
            return;   
        };
        
        var tempArray = [];
            
        if (fileRef != null) { 
            tempArray = $filter('filter')(thisScope.attachments, {filename: fileRef.name});
        }
        
        if (tempArray.length > 0) {
            attachmentUploadDTO = tempArray[0];
            attachmentUploadDTO.updateKind = "Update";
            
            modalSettings = getDefaultModalSettings();
            
            modalSettings.modalHeader = "Warning:";
            modalSettings.modalMessage = "An existing attachment with that name already exists. Do you wish to update it?"; 
            modalSettings.canShowCancel = true;
            
            modalInstance = showModal(modalSettings);
            
            modalInstance.result.then(function () {
                thisScope.canDoUpload = true;
            }, function () {
                thisScope.canDoUpload = false;
                fileRef = null; 
            });
                                
            return;                         
        }  else {
            attachmentUploadDTO.updateKind = "Insert";     
        } 
        
        if (thisScope.settings.allowProprietary && thisScope.settings.canShowProprietary) {            
            modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = "Warning:";
            modalSettings.modalMessage = 'Is this attachment considered "Proprietary" or "Export Restricted"?'; 
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = "Yes";
            modalSettings.modalCancelText = "No";
            
            modalInstance = showModal(modalSettings);
            
            modalInstance.result.then(function () {
                attachmentUploadDTO.proprietary = "T";
                thisScope.canDoUpload = true;
            }, function () {
                attachmentUploadDTO.proprietary = "F";
                thisScope.canDoUpload = true;   
            });
                                
            return;   
        } else {
            attachmentUploadDTO.proprietary = "F";
            thisScope.$apply(() => {thisScope.canDoUpload = true;});    
        };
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
                //#35365 - Manually refresh the attachments if we reuse the attachment group
                if(thisScope.settings.reuseAttachGrp){
                    thisScope.getFiles(thisScope.settings);                    
                }
                thisScope.saveParent({attachmentGrp: response.data.attachmentGrp});
            } else {  
                var modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = "Error:";
                modalSettings.modalMessage = response.data.message;
                
                showModal(modalSettings);
            }
        }, function(response) {
            if(!response.data){
                $('#serverConnectivityMessage').modal('show');
            }
        });
        
    };

    thisScope.deleteFile = function() {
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
        }, function(response) {
            if(!response.data){
                $('#serverConnectivityMessage').modal('show');
            }
        });
    };
    
    thisScope.downloadFile = function(aFile) {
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

        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
    }; 
    
    thisScope.getFiles = function(settings) {
        var request = {};
        
        request.moduleType = settings.moduleType;
        request.businessUnit = settings.businessUnit;
        request.attachmentGrp = settings.attachmentGrp;
        request.rStatus = "A";
        request.atSn = 0;
        request.atRev = 0;
        var jsonData = JSON.stringify(request);
        var url = API_BASE_URL + "getAttachmentList"; 
        
        $http.put(url, jsonData)
        .then(function(response) {                   
            thisScope.attachments = response.data;  
            // $scope.response = response.data;
        }, function(response) {}); 
    };              

})
.directive('attachmentbar', function() {
    
    function link(scope, element, attrs, attachCtrl) {
        scope.getFiles(scope.settings);   
        
        scope.$watchCollection(function(scope) {return scope.settings},
            function(newValue, oldValue, scope) {
                if (newValue) {
                    scope.getFiles(scope.settings);
                }
            }
        );
    };
    
    return {
        template,
        require: 'attachmentbar',
        restrict: 'E',
        scope: {
            'settings': '=',
            'saveParent': '&' //must pass a parameter named attachmentGrp
        },
        controller: 'AttachmentBarCtrl',
        controllerAs: 'ab',
        link: link
    };
})
;

export default attachmentBarModule;