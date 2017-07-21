'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class OfflineAuditController extends AuditProcessController {
    constructor(offlineAuditService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('offlineAudit', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);
        this.offlineAuditService = offlineAuditService;
        this.isRecordViewOnly = false;
        this.userData = this.dataService.getUser().getUserData();
        this.activate();

    }

    activate(){
        super.activate();
        this.saveHTML();
   
    }


    saveHTML(){
        localStorage.removeItem("offlineAudit");
        localStorage.setItem("offlineAudit",JSON.stringify($("#offline").html())); 
    }

    cancelAudit(){
        this.$state.go("app.auditprocess.auditlist");
    }

    saveAudit(){
        
        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;
        
        var _this = this;

        var auditType = $('#auditType').val();
        

        var open = indexedDB.open(auditType,1);

        open.onsuccess = function(e){

            var db = e.target.result;
            var tx = db.transaction(auditType, "readwrite");
            var store = tx.objectStore(auditType);

            var getUser = store.get("user");
            
            getUser.onsuccess = function(){
                if(_this.userData.loginId == getUser.result){
                    _this.checkRevision(auditType);
                   
                }
                else{
                    console.log("wrong user");
                }

                
            }
        }
    }

    saveRecord(auditType){

        var _this = this;

        var open = indexedDB.open(auditType,1);
       
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(auditType, "readwrite");
            var store = tx.objectStore(auditType)

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(){
            
                var getRemarks = store.get("auditRemarks");

                getRemarks.onsuccess = function(m){

                    let params = {
                        loginId : _this.userData.loginId,
                        businessUnit : getCriteria.result.auditRecord.businessUnit,
                        amSn : getCriteria.result.auditRecord.amsn,
                        inspMtsn : getCriteria.result.auditRecord.inspMtsn,
                        auditRemarksText : m.target.result,
                        attachmentGrp : getCriteria.result.auditRecord.attachmentGrp
                    }
 
                    _this.offlineAuditService.saveAuditRecord(params).then(data =>{
                        if(data.message){
                            _this.warningMessage = data.message;
                            angular.element('#warningMess').modal('show');
                        }
                        //clear db
                        _this.$state.go("app.auditprocess.auditlist");
                        var DBDeleteRequest = indexedDB.deleteDatabase(auditType,1);
                            
                            var openType =indexedDB.open("offlineAudit",1);

                            openType.onsuccess = function(e){
                                var db = e.target.result;
                                var tx = db.transaction("offlineAudit", "readwrite");
                                var store = tx.objectStore("offlineAudit");

                                var DBKeyDelete = store.delete(auditType);
                                
                            }
                    });
                   
                } 
            }
        }
    }

 

    saveCriteriaRows(auditType){

        //creation of _this is needed to reach class inside indexeddb
        var _this = this;
        var open = indexedDB.open(auditType,1);
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(auditType, "readwrite");
            var store = tx.objectStore(auditType)

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(c){

               //for() loop activates to quick for indexeddb  
               var q=0;
               for(var i=0;i<getCriteria.result.criteriaDetailsResponseListDTO.length;i++){
                
                   var memoKey = getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.resultMtsn;

                   var getMemo = store.get(memoKey);
                  getMemo.onsuccess = function(m){
         
                        let params = {
                            amsn : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.amsn,
                            critSn : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.critSn,
                            critCode : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.critCode,
                            critType : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.critType,
                            passFailCode : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.pfCode,
                            operationStatus : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.operationStatus,
                            caRequired: getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.caRequired,
                            resultMtsn: getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.resultMtsn,
                            resultMemoText : m.target.result.resultText,
                            resultAttachmentGrp: getCriteria.result.criteriaDetailsResponseListDTO[q].attachmentGrp,
                            businessUnit : getCriteria.result.criteriaDetailsResponseListDTO[q].amResult.businessUnit
                        }
                        _this.offlineAuditService.saveCriteriaRow(params)
                                .then(data => {
                                    if(data.message){
                                        this.warningMessage = data.message;
                                        angular.element('#warningMess').modal('show');
                                    }
                                });
                                
                                q++;
                  }
                  
                                
                    }
                    
                }
            }
            
        }
    
       checkRevision(auditType){

                var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
                window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
                window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;
                
                var _this = this;

                var open = indexedDB.open(auditType,1);

                open.onsuccess = function(e){

                    var db = e.target.result;
                    var tx = db.transaction(auditType, "readwrite");
                    var store = tx.objectStore(auditType);

                    var getIdentification = store.get("identification");

                    getIdentification.onsuccess = function(){

                        let request = {
                            amSn: getIdentification.result.amRecord.amsn,
                            auditTypeRev: getIdentification.result.amRecord.auditTypeRev,
                            loginId: _this.userData.loginId,
                            businessUnit: getIdentification.result.amRecord.businessUnit,
                            auditTypeCode: getIdentification.result.amRecord.auditType,
                            lockRecord: false
                        }
                        _this.offlineAuditService.getAuditIdentificationData(request)
                            .then(data => {
                                $log.info('Received: ', data);
                                if (data.message && data.messageType == 'ERROR') {
                                    _this.$state.go('error', { data: data.message });
                                }   
                                else {
                                    if(data.amRecord.revision <= getIdentification.result.amRecord.revision)
                                    {
                                        _this.saveCriteriaRows(auditType);
                                        _this.saveRecord(auditType);
                                       
                                    }
                                    else
                                    {
                                        console.log("over revisioned");
                                        if (confirm('Current version of audit is newer then offline version. Would you like to append audit?')) {
                                            //_this.appendResultText(auditType);
                                            
                                            _this.saveCriteriaRows(auditType);
                                            _this.saveRecord(auditType);
                                            _this.$state.go("app.auditprocess.auditlist");
                                        } else {
                                            //do nothing
                                        }
                                    }
                                }
                            });

                    }
            }
       }

       getCurrentResult(auditType,key,currentResultMtsn){
           console.log("auditType",auditType);
           console.log("key",key);
           console.log("current",currentResultMtsn);

       }

       appendResultText(auditType){

            var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
                window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
                window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;
                
                var _this = this;

                var open = indexedDB.open(auditType,1);

                open.onsuccess = function(e){

                    var db = e.target.result;
                    var tx = db.transaction(auditType, "readwrite");
                    var store = tx.objectStore(auditType);

                    var getCriteria = store.get("criteria");

                    getCriteria.onsuccess = function(){
                        // for (var i=0;i<getCriteria.result.criteriaDetailsResponseListDTO.length;i++){
                            var key = getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.resultMtsn; 
                            console.log(key);
                            var getMemoText = store.get(key);

                            getMemoText.onsuccess = function(M){

                                var offlineResult = M.target.result.resultText;

                                var currentResult = null;
                                
                        
                                //get updated Memo
                                let resultMemoReqDto = {
                                    mtsn: key,
                                    businessUnit: getCriteria.result.auditRecord.businessUnit
                                };
                                if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
                                    _this.offlineAuditService.getMemoText(resultMemoReqDto)
                                        .then(data => {
                                        currentResult = data.text;
                                        _this.getCurrentResult(auditType,key,currentResult);
                                        });
                                }
                            

                      //  }
                    }
                }
                }

                        
       }
       
    
   

}

export default OfflineAuditController;






