'use strict';

import $log from 'hlog';

class testInspectCreateService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getTestInspectCreateSetup(domain){
        var deferred = this.$q.defer();
        let data = domain.getData();
        if (data && data.gWorkOrders) {
            deferred.resolve(data);
        } else {
            this.dataService.getTestInspectCreateSetup().then(result => {
                result.data.selectedSerials = this.dataService.getUser().getUserData().serials;    
                result.data.isPass = true;
                result.data.isSingleOrMultipleDefect = 'single';
                result.data.resultAttachmentGrp = 0;
                result.data.resultRemarks = '';
                result.data.toolUsage = {};
                result.data.component = [];
                result.data.componentDetails = null;
                let blankItem = {defectCode:null, defLongDesc: null};
                let defaultItem = {defectCode:'0', defLongDesc: 'No Defect'};
                result.data.defectCodeList.unshift(defaultItem);
                result.data.defectCodeList.unshift(blankItem);

                result.data.selectedDefectCode = blankItem;
                if (result.data.snSetup.skipDefectNoPF === "T" && result.data.operation.passFail === "F"){
                    result.data.selectedDefectCode = JSON.stringify(defaultItem);
                }

                // Adding a value field to hold the input values for the custom popup screen.
                if (result.data.operationCustomPopup && result.data.operationCustomPopup.numericFields){
                    result.data.operationCustomPopup.numericFields.forEach(function(item) { item.value = null;})
                }
                if (result.data.operationCustomPopup && result.data.operationCustomPopup.textFields){
                    result.data.operationCustomPopup.textFields.forEach(function(item) { item.value = null;})
                }

                domain.addData(result.data);
                // It seems to create a different object so need to retrieve the new object and pass that back.
                deferred.resolve(domain.getData());
                });
        }
        
        return deferred.promise;
    }
    getStandardRemarkColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Description',
                dataField: 'shortDesc'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Business Unit',
                dataField: 'businessUnit'
            }
        ];
    }
    getMultDefectColumns(data) {
        return [
            {
                alignment: "center",
                dataField: 'defectCode',
                lookup: {
                        dataSource: data,
                        valueExpr: 'defectCode',
                        displayExpr: 'defectCode'
                },
                caption: 'Defect Code',
                cellTemplate: function (container, options) {  //Hide for non complete row  #32371
                    container[0].innerText = options.data.defectCode;
                }      
            }, {
                alignment: "center",
                dataField: 'defectQty',
                dataType: 'number',
                caption: 'Defect Qty'
            }, {
                alignment: "center",
                dataField: 'refDesignator',
                caption: 'Ref Designator'
            }, {
                alignment: "center",
                dataField: 'partNumber',
                caption: 'Part Number'
            }, {
                alignment: "center",
                dataField: 'ncRequired',
                caption: 'NC Required',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'boolean'
            },  {
                alignment: "center",
                dataField: 'failChainRequired',
                caption: 'Require Fail Chain',
                allowEditing: false,
                cssClass: 'readonly',
                dataType: 'boolean'
            }, {
                alignment: "center",
                dataField: 'serialNumber',
                caption: 'Serial Number'
            }, {
                alignment: "center",
                dataField: 'lotCode',
                caption: 'Lot Code'
            }, {
                alignment: "center",
                dataField: 'heatCode',
                caption: 'Heat Code'
            }, {
                alignment: "center",
                dataField: 'dateCode',
                caption: 'Date Code'
            }
        ];
    }
    
    getStandardRemarkMemo(qryParms){
        let parms = {
            rStatus: 'A',
            mtsn: qryParms.standardTextMtsn,
            moduleType: 'G',
            businessUnit: qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu. 
        }
        return this.dataService.getStandardRemarkMemo(parms).then(result => result.data);
    }

    appendStandardRemarkModalValue(standardRemarkAttachSettings, resultAttachSettings, resultAttachmentGrp){
            var copyAttachmentsDTO = {
                copyFromAttachmentDTO: {},
                copyToAttachmentDTO: {}
            };
            
            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = standardRemarkAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = standardRemarkAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = standardRemarkAttachSettings.attachmentGrp;
            
            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = resultAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = resultAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = resultAttachSettings.attachmentGrp;
            
            this.dataService.copyAttachments(copyAttachmentsDTO)
                .then(result => {
                    resultAttachmentGrp = result.data;
                    resultAttachSettings.attachmentGrp = result.data;
                });
    }

    static factory(dataService, $q) {
        return new testInspectCreateService(dataService, $q);
    }
}

testInspectCreateService.factory.$inject = ['dataService', '$q'];
export default testInspectCreateService;