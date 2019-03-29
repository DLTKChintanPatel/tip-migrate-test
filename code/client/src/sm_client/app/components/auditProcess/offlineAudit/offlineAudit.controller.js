// LINT_TAG 7988D68E1FBF08183D36ED68114C004C6591436AE5170098BD862D8B33FBFD6C
'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class OfflineAuditController extends AuditProcessController {
    constructor(offlineAuditService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('offlineAudit', dataService, auditprocessdomain, offlineAuditService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.offlineAuditService = offlineAuditService;
        this.isRecordViewOnly = false;
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
        this.amsn = this.domain.getAuditIdentificationParams().amsn;
        $log.info("amsn: " + this.amsn);    
        
        $scope.$on('tip:logout', (event) => {
            $log.info("auditoffline tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    activate(){
        super.activate();
        this.saveHTML();
   
    }

    cleanup(eventType) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch(eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                switch (super.getGoingToState()) {
                    case "app.auditprocess.auditidentification":
                    case "app.auditprocess.offlineAudit":
                        break;
                    default:
                        this.unlockAudit();
                        break;
                }
                doLogout = false;
                break;
            case "tip:download":
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                this.unlockAudit(true);
                doLogout = true;
                break;

        }
        return doLogout;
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

        var amsn = $('#amsn').val();
        if(amsn != "Select Sequence Number"){
            var open = indexedDB.open(amsn,1);

        open.onsuccess = function(e){

            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getUser = store.get("user");
            
            getUser.onsuccess = function(){
                if(_this.userData.loginId == getUser.result){
                    _this.checkRevision(amsn);
                   
                }
                else{
                    console.log("wrong user");
                }

                
            }
        }

        }
    }

    saveRecord(amsn){

        var _this = this;

        var open = indexedDB.open(amsn,1);
       
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn)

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
                        var DBDeleteRequest = indexedDB.deleteDatabase(amsn,1);
                            
                            var openType =indexedDB.open("offlineAudit",1);

                            openType.onsuccess = function(f){
                                var db2 = f.target.result;
                                var tx2 = db2.transaction("offlineAudit", "readwrite");
                                var store2 = tx2.objectStore("offlineAudit");

                                var DBKeyDelete = store2.delete(parseInt(amsn));
                                
                            }
                    });
                   
                } 
            }
        }
    }

 

    saveCriteriaRows(amsn){

        //creation of _this is needed to reach class inside indexeddb
        var _this = this;
        var open = indexedDB.open(amsn,1);
        open.onsuccess = function(e) {
            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn)

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(c){
  
               for(var i=0;i<getCriteria.result.criteriaDetailsResponseListDTO.length;i++){
         
                        let params = {
                            amsn : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.amsn,
                            critSn : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critSn,
                            critCode : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critCode,
                            critType : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.critType,
                            passFailCode : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.pfCode,
                            operationStatus : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.operationStatus,
                            caRequired: getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.caRequired,
                            resultMtsn: getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.resultMtsn,
                            resultMemoText : getCriteria.result.criteriaDetailsResponseListDTO[i].memo.resultText,
                            resultAttachmentGrp: getCriteria.result.criteriaDetailsResponseListDTO[i].attachmentGrp,
                            businessUnit : getCriteria.result.criteriaDetailsResponseListDTO[i].amResult.businessUnit
                        }
                        _this.offlineAuditService.saveCriteriaRow(params)
                                .then(data => {
                                    if(data.message){
                                        this.warningMessage = data.message;
                                        angular.element('#warningMess').modal('show');
                                    }
                                });
                }

            }
        }
        
    }
    
    checkRevision(amsn){

        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
        window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
        window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;
        
        var _this = this;

        var open = indexedDB.open(amsn,1);

        open.onsuccess = function(e){

            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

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
                if(request.amSn && request.auditTypeRev && request.loginId && request.businessUnit && request.auditTypeCode) {
                _this.offlineAuditService.getAuditIdentificationData(request)
                    .then(data => {
                        $log.info('Received: ', data);
                        if (data.message && data.messageType == 'ERROR') {
                            _this.$state.go('error', { data: data.message });
                        }   
                        else {
                            if(data.amRecord.revision <= getIdentification.result.amRecord.revision)
                            {
                                _this.saveCriteriaRows(amsn);
                                _this.saveRecord(amsn);
                                
                            }
                            else
                            {
                                if (confirm('Current version of audit is newer then offline version. Would you like to append audit?')) {
                                    _this.appendResultText(amsn);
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
    }


    appendResultText(amsn){

        var indexedDB = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
                window.IDBTransaction = window.IDBTransaction || window.webkitIDBTransaction || window.msIDBTransaction || {READ_WRITE: "readwrite"}; 
                window.IDBKeyRange = window.IDBKeyRange || window.webkitIDBKeyRange || window.msIDBKeyRange;
                
        var _this = this;

        var open = indexedDB.open(amsn,1);

        open.onsuccess = function(e){

            var db = e.target.result;
            var tx = db.transaction(amsn, "readwrite");
            var store = tx.objectStore(amsn);

            var getCriteria = store.get("criteria");

            getCriteria.onsuccess = function(){
                var q = 0;
                for (var i=0;i<getCriteria.result.criteriaDetailsResponseListDTO.length;i++){
                    
                    //get updated Memo
                    let resultMemoReqDto = {
                        mtsn: getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultMtsn,
                        businessUnit: getCriteria.result.auditRecord.businessUnit
                    };
                    if (resultMemoReqDto.mtsn != null && resultMemoReqDto.mtsn != 0) {
                        _this.offlineAuditService.getMemoText(resultMemoReqDto)
                            .then(data => {
                            var appendedMemo = data.text;
                            var timestamp = "<" + _this.userData.loginId +"> on " + Date();
                            appendedMemo = timestamp + "\n" + getCriteria.result.criteriaDetailsResponseListDTO[q].memo.resultText + "\n---\n" + appendedMemo;
                            
                            var data = getCriteria.result;
                            data.criteriaDetailsResponseListDTO[q].memo.resultText = appendedMemo;

                                var tx2 = db.transaction(amsn, "readwrite");
                                var store2 = tx2.objectStore(amsn);

                                var updateResultText = store2.put(data,"criteria");
                                
                                if(q == (getCriteria.result.criteriaDetailsResponseListDTO.length)-1){
                                _this.saveCriteriaRows(amsn);
                                _this.saveRecord(amsn);
                                }
                                q++
                            });
                    }
                }
            }
        }            
    }

    unlockAudit(cleanup) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "amSn": this.amsn
        }
        this.dataService.unlockAudit(params, cleanup);
    }

}

export default OfflineAuditController;






