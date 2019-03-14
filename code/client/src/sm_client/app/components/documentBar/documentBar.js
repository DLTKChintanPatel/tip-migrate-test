// LINT_TAG C9AC5DE2021BAADC7736A011DABEAE13E9221D74D40F9D447CD838D1298B8E8D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import template from './documentBar.html!text';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import RestServiceProvider from '../../common/dataservice/restServiceProvider';

let documentBarModule = angular.module('documentBar', ['ui.router', 'ui.bootstrap']);
    
documentBarModule.controller('DocumentBarCtrl', function($scope, $http, $filter, $uibModal, $timeout, restService, $log, dataService) {
    var API_BASE_URL = restService.getUrl();
    var thisScope = $scope;
    thisScope.attachments = [];
    
    thisScope.hasAttachments = false;
    $scope.vari = dataService.returnLanguage();
    $scope.dataService = dataService;
    var self = $scope;
    $scope.$on('UPDATE_LANG',function(event,arg){
        self.vari = self.dataService.returnLanguage();
    });
    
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
        var modalController = function (inScope, $uibModalInstance) {
            inScope.modalHeader = modalSettings.modalHeader;
            inScope.modalMessage = modalSettings.modalMessage;
            inScope.canShowCancel = modalSettings.canShowCancel;
            inScope.modalOkText = modalSettings.modalOkText;
            inScope.modalCancelText = modalSettings.modalCancelText;
            
            inScope.ok = function() {
                $uibModalInstance.close('ok');
            };

            inScope.cancel = function() {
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

    var addDocument = function() {            
        attachmentUploadDTO.moduleType = thisScope.settings.moduleType;
        attachmentUploadDTO.filename = fileRef.name;
        attachmentUploadDTO.attachmentGrp = thisScope.settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.businessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.dmsnBusinessUnit = thisScope.settings.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        attachmentUploadDTO.reuseAttachGrp = thisScope.settings.reuseAttachGrp ? thisScope.settings.reuseAttachGrp : false;
        attachmentUploadDTO.supplier = thisScope.settings.supplierNumber;
        attachmentUploadDTO.siteCode = thisScope.settings.siteCode;
        attachmentUploadDTO.docRev = thisScope.settings.docRev;
        attachmentUploadDTO.dmStatus = thisScope.settings.dmStatus;
        attachmentUploadDTO.dmTypeCode = thisScope.settings.dmTypeCode;
        attachmentUploadDTO.docAuthor = thisScope.settings.docAuthor;
        attachmentUploadDTO.owner = thisScope.settings.owner;
        attachmentUploadDTO.dmCategory = thisScope.settings.dmCategory;
        attachmentUploadDTO.deptNumber = thisScope.settings.deptNumber;
    
        //var jsonData = JSON.stringify(attachmentUploadDTO);
        var jsonData = angular.toJson(attachmentUploadDTO);
        
        var url = API_BASE_URL + "sm/addDmDocument"; 
        
        $http.put(url, jsonData)
        .then(function(response) {                   
        }, function(response) {});
        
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
            attachmentUploadDTO.document = window.btoa( binary );//base64js.fromByteArray(bytes);
            addDocument();    
        });
        
        reader.readAsArrayBuffer(fileRef);      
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
        }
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
        }
        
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
        }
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
            } else {  
                var modalSettings = getDefaultModalSettings();
                modalSettings.modalHeader = "Error:";
                modalSettings.modalMessage = response.data.message;
                
                showModal(modalSettings);
            }
        }, function(response) {});
        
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
        }, function(response) {});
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
    
    this.getFiles = function (settings) {
        if (settings &&
            settings.moduleType &&
            settings.businessUnit &&
            settings.attachmentGrp) {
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
                .then(function (response) {
                    thisScope.attachments = response.data;
                    // $scope.response = response.data;
                }, function (response) { });
        }
    };

})
.directive('documentbar', function() {
    
    function link(scope, element, attrs, attachCtrl) {
        attachCtrl.getFiles(scope.settings);   
        
        scope.$watchCollection(function(inscope) {return inscope.settings},
            function(newValue, oldValue, inscope) {
                if (newValue) {
                    attachCtrl.getFiles(inscope.settings);
                }
            }
        );
    }
    
    return {
        template,
        require: 'documentbar',
        restrict: 'E',
        scope: {
            'settings': '=',
            'saveParent': '&' //must pass a parameter named attachmentGrp
        },
        controller: 'DocumentBarCtrl',
        controllerAs: 'db',
        link: link
    };
})
;

export default documentBarModule;