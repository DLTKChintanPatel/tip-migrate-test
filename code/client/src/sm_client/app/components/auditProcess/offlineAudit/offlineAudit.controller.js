'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class OfflineAuditController extends AuditProcessController {
    constructor(offlineAuditService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('offlineAudit', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);
        this.offlineAuditService = offlineAuditService;
        this.auditParams = $stateParams.auditDTO;
        this.userData = this.dataService.getUser().getUserData();
        this.params = this.domain.getAuditIdentificationParams();
        this.isAuditReadOnly = this.params.isAuditViewOnly? true : false;
        this.activate();

    }

    activate(){
        super.activate();
        this.saveHTML();

        
        
    }

    clearLocalStorage(){

    }

    saveHTML(){
        localStorage.setItem["offlineAudit",JSON.stringify($("#offline").html())];
       // var content = JSON.parse(localStorage.getItem("offlineAudit"));
        
        
    }

    saveAudit(){
        console.log("saveAudit");
    }


    saveCriteriaRow(){
        /*
        let params = {
            amsn : 5,
            critSn : 5,
            critCode : "ENVIROMENT - TEMP",
            critType : "Process",
            passFailCode : "PASS",
            operationStatus : "COMP",
            caRequired: "T",
            resultMtsn: 100,
            resultMemoText : "OMG It is too HOT.  test",
            resultAttachmentGrp: 0,
            businessUnit : "PRD"
        }
        //if(modifiedData.caRequired != undefined){
          //  if(modifiedData.caRequired == true){
          //      params.caRequired = 'T';
         //   }else{
           //     params.caRequired = 'F';
         //   }
      //  }else{
           //  params.caRequired = rowData.caRequired
       // }
        this.offlineAuditService.saveCriteriaRow(params)
                .then(data => {
                    if(data.message){
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }else{
                        //this.resultText = this.uiDataSource.resultText;
                      //  this.uiDataSource.attachmentUpdated = false;
                    }
                });
        */
    }


    saveAudit(){
        
    }
    

}

export default OfflineAuditController;






