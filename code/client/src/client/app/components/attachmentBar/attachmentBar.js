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

let attachmentBarModule = angular.module('attachmentBar', ['ui.router', 'ui.bootstrap']);
    
attachmentBarModule.controller('AttachmentBarCtrl', function($scope, $http, $filter, $uibModal, $timeout, restService, $log, dataService) {
    var API_BASE_URL = restService.getUrl();
    
    $scope.vari = dataService.returnLanguage();
    $scope.dataService = dataService;
    var self = $scope;
    $scope.$on('UPDATE_LANG',function(event,arg){
        self.vari = self.dataService.returnLanguage();
    });
    $scope.attachments = [];
    
    $scope.hasAttachments = false;
    
    $scope.$watch(function($scope) {return $scope.attachments},
        function(newValue, oldValue) {
            $scope.hasAttachments = (newValue.length > 0);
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
        attachment: ""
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
        var modalController = function ($scope, $uibModalInstance) {
            $scope.modalHeader = modalSettings.modalHeader;
            $scope.modalMessage = modalSettings.modalMessage;
            $scope.canShowCancel = modalSettings.canShowCancel;
            $scope.modalOkText = modalSettings.modalOkText;
            $scope.modalCancelText = modalSettings.modalCancelText;
            
            $scope.ok = function() {
                $uibModalInstance.close('ok');
            };

            $scope.cancel = function() {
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

    $scope.canDoUpload = false;
    
    $scope.maintenanceType = "";
    $scope.showDelete = false;
    
    $scope.maintenanceMenuStatus = {
        isopen: false
    };
    
    $scope.onToggle = function(open) {
        $scope.maintenanceMenuStatus.isopen = open;
        if (!open) {
            $scope.closeMaintenanceMenu();   
        }
    };
    
    $scope.closeMaintenanceMenu = function() {
        $scope.maintenanceMenuStatus.isopen = false; 
        $scope.maintenanceType = "";   
        $scope.showDelete = false;
    };
    
    var doInsert = function() {
        $scope.canDoUpload = false;
        $scope.closeMaintenanceMenu(); 
        
        $scope.$watch(function(scope) {return $scope.canDoUpload},
            function(newValue, oldValue) {
                if (newValue && newValue != oldValue) {
                    $scope.canDoUpload = false;                                       
                    convertToBase64();    
                }
            }
        );
        
        if (inputElem == null) {
            // $scope.inputElem = document.createElement("INPUT");
            // $scope.inputElem.setAttribute("type", "file");
            // $scope.inputElem.setAttribute("ng-model", "file");
            // $scope.inputElem.setAttribute("ng-change", "uploadFileChecks()");
            inputElem = document.getElementById('fileSelect');
            
            inputElem.addEventListener('change', function(evt) {
                var selectedFiles = evt.target.files;
//                $scope.$apply(function() {
                    fileRef = selectedFiles[0];
                    $scope.uploadFileChecks(); 
                    evt.target.value = null;  //JPC 3/16/16 Joe found that inserting the same attachment again does nothing. 
//                });
            }, false);
        };
        inputElem.click();             
    };
    
    $scope.okMaintenanceMenu = function() {
        if ($scope.maintenanceType == "remove") {
            $scope.showDelete = true;        
        } else if ($scope.maintenanceType == "insert") {
            doInsert();
        }
    };
    
    $scope.selectFile = function(aFile) {
        attachmentUploadDTO = aFile;    
    };
    
    $scope.uploadFileChecks = function() {
        var modalInstance = null;
        var modalSettings = {};
        //User presses cancel on the file dialog the fileRef can be null. 
        if (!fileRef) {
            return;
        }
        
        if (fileRef.size > $scope.settings.maxAttachmentSize * 1048576) {           
            
            modalSettings = getDefaultModalSettings();
            
            modalSettings.modalHeader = "Error:";
            modalSettings.modalMessage = "File size cannot exceed " + $scope.settings.maxAttachmentSize  + " MB";
            
            showModal(modalSettings);
            
            fileRef = null;                       
            return;   
        };
        
        var tempArray = [];
            
        if (fileRef != null) { 
            tempArray = $filter('filter')($scope.attachments, {filename: fileRef.name});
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
                $scope.canDoUpload = true;
            }, function () {
                $scope.canDoUpload = false;
                fileRef = null; 
            });
                                
            return;                         
        }  else {
            attachmentUploadDTO.updateKind = "Insert";     
        } 
        
        if ($scope.settings.allowProprietary && $scope.settings.canShowProprietary) {            
            modalSettings = getDefaultModalSettings();
            modalSettings.modalHeader = "Warning:";
            modalSettings.modalMessage = 'Is this attachment considered "Proprietary" or "Export Restricted"?'; 
            modalSettings.canShowCancel = true;
            modalSettings.modalOkText = "Yes";
            modalSettings.modalCancelText = "No";
            
            modalInstance = showModal(modalSettings);
            
            modalInstance.result.then(function () {
                attachmentUploadDTO.proprietary = "T";
                $scope.canDoUpload = true;
            }, function () {
                attachmentUploadDTO.proprietary = "F";
                $scope.canDoUpload = true;   
            });
                                
            return;   
        } else {
            attachmentUploadDTO.proprietary = "F";
            $scope.$apply(() => {$scope.canDoUpload = true;});    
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
        attachmentUploadDTO.moduleType = $scope.settings.moduleType;
        attachmentUploadDTO.filename = fileRef.name;
        attachmentUploadDTO.attachmentGrp = $scope.settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.businessUnit = $scope.settings.businessUnit;
        attachmentUploadDTO.dmsnBusinessUnit = $scope.settings.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        
        //var jsonData = JSON.stringify(attachmentUploadDTO);
        var jsonData = angular.toJson(attachmentUploadDTO);
        
        var url = API_BASE_URL + "updateAttachment"; 
        
        $http.put(url, jsonData)
        .then(function(response) {                   
            if (response.data.attachmentGrp != null && response.data.attachmentGrp > 0) {
                $scope.attachments = $filter('filter')($scope.attachments, 
                    {filename: '!' + attachmentUploadDTO.filename});
                    
                attachmentUploadDTO.atSn = response.data.atSn;
                attachmentUploadDTO.atRev = response.data.atRev;
                $scope.attachments.push(attachmentUploadDTO);  
                $scope.settings.attachmentGrp = response.data.attachmentGrp;
                $scope.attachments.forEach(function(element, index, array) {
                    element.attachmentGrp = response.data.attachmentGrp;    
                }, this);
                // $scope.response = response.data;
                $scope.saveParent({attachmentGrp: response.data.attachmentGrp});
            } else {  
                var modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = "Error:";
                modalSettings.modalMessage = response.data.message;
                
                showModal(modalSettings);
            }
        }, function(response) {});
        
    };

    $scope.deleteFile = function() {
        attachmentUploadDTO.updateKind = "Delete";
        attachmentUploadDTO.moduleType = $scope.settings.moduleType;
        $scope.closeMaintenanceMenu();
        var jsonData = JSON.stringify(attachmentUploadDTO);
        var url = API_BASE_URL + "updateAttachment"; 
            
        $http.put(url, jsonData)
        .then(function(response) {                   
            $scope.attachments = $filter('filter')($scope.attachments, 
                {filename: '!' + attachmentUploadDTO.filename});  
            
            $scope.attachments.forEach(function(element, index, array) {
                element.attachmentGrp = response.data.attachmentGrp;    
            }, this);
            
            if ($scope.hasAttachments) {
                $scope.settings.attachmentGrp = response.data.attachmentGrp;
            } else {
                $scope.settings.attachmentGrp = 0;  
            }
            
            $scope.saveParent({attachmentGrp: $scope.settings.attachmentGrp});
        }, function(response) {});
    };
    
    $scope.downloadFile = function(aFile) {
        var url = API_BASE_URL + "downloadAttachment"; 
                   
        $scope.settings.viewingDoc = true;
        
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        var hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "moduleType");
        hiddenField.setAttribute("value", $scope.settings.moduleType);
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
    
    this.getFiles = function(settings) {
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
            $scope.attachments = response.data;  
            // $scope.response = response.data;
        }, function(response) {}); 
    };              

})
.directive('attachmentbar', function() {
    
    function link(scope, element, attrs, attachCtrl) {
        attachCtrl.getFiles(scope.settings);   
        
        scope.$watchCollection(function(scope) {return scope.settings},
            function(newValue, oldValue) {
                if (newValue) {
                    attachCtrl.getFiles(scope.settings);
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