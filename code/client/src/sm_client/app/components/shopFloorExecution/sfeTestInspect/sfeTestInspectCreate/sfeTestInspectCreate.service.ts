import { Injectable } from '@angular/core';
import angular from 'angular';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SupplierFromReceiverRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierFromReceiverRequestDTO.model';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';


@Injectable({
    providedIn: "root"
})
export class SfeTestInspectCreateService {
    constructor(private angularDataService: AngularDataService) {}

    getTestInspectCreateSetup(domain, entryStateParams, parms) {
        return new Promise(resolve => {
            let data = domain.getData();
            if (data && data.gWorkOrders) {
                data.ncsn = entryStateParams ? entryStateParams.ncsn : '';
                resolve(data);
            } else {
                firstValueFrom(this.angularDataService.getTestInspectCreateSetup(parms)).then(result => {
                    result.selectedSerials = this.angularDataService.getUser().getUserData().serials;  //initial all serial numbers as selected
                    result.isSerialized = this.angularDataService.getUser().getIsSerialized();
                    result.orderNum = this.angularDataService.getUser().getUserData().orderNum;
                    result.partNumber = result.gWorkOrders.partNumber;
                    result.isPass = true;
                    result.isSingleOrMultipleDefect = 'single';
                    result.resultAttachmentGrp = 0;
                    result.resultRemarks = '';
                    result.component = [];
                    result.componentDetails = null;
                    result.failureSn = 0;
                    result.failureGrouping = 0;
                    result.failureParent = 0;
                    result.isFailChain = false;
                    result.isMultipleDefectFC = false;
                    result.multipleDefectFailureParentSN = 0;
                    result.multipleDefectFCList = null;
                    result.defectFCChildNum = 0;
                    result.inspPartRevision = null;
                    result.toolUsageData = [];
                    let blankItem = { "defectCode": null, "defLongDesc": null };
                    let defaultItem = { "defectCode": '0', "defLongDesc": 'No Defect' };
                    result.defectCodeList.unshift(defaultItem);
                    result.defectCodeList.unshift(blankItem);

                    result.selectedDefectCode = JSON.stringify(defaultItem);
                    result.defectQty = null;
                    result.defectCodeDesc = 'No Defect';
                    result.tIPopup = {
                        "chamber": null,
                        "station": null,
                        "temp":    null,
                        "testSet": null,
                        "channel": null,
                        "voltage": null,
                        "system":  null,
                        "cycle":   null,
                        "vib":     null,
                        "notes":   null
                    };

                    // Adding a value field to hold the input values for the custom popup screen.
                    if (result.operationCustomPopup && result.operationCustomPopup.numericFields) {
                        result.operationCustomPopup.numericFields.forEach( item => {
                            item.value = '';
                        });
                    }
                    if (result.operationCustomPopup && result.operationCustomPopup.textFields) {
                        result.operationCustomPopup.textFields.forEach(item => {
                            item.value = '';
                        });
                    }

                    domain.addData(result.data);
                    // It seems to create a different object so need to retrieve the new object and pass that back.
                    resolve(domain.getData());
                });
            }   
        })
    }

  
    getStandardRemarkMemo(qryParms) {
        let parms = {
            "rStatus":      'A',
            "mtsn":         qryParms.standardTextMtsn,
            "moduleType":   'G',
            "businessUnit": qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu.
        };
        return this.angularDataService.getStandardRemarkMemo(parms);
    }
    validateToolNumber(toolNum, toolUsage, skillsToEmpList, gageValidate) {
       return new Promise( resolve => {
           let validation = {} as any;
           const dupExits = toolUsage.some(row => {
               return (row.toolNum === toolNum);
           });
   
           if (dupExits) {
               validation.validated = false;
               validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered.";
               validation.askToContinue = false;
               validation.toolNumDesc = "";
               resolve(validation);
           } else {
               this.angularDataService.validateToolNumber(toolNum, gageValidate).pipe(map(response => response.body)).subscribe(result => {
                   resolve({
                       "validated":     result.validated,
                       "message":       result.message,
                       "askToContinue": result.askToContinue,
                       "toolNumDesc":   result.toolNumDesc
                   });
               });
           }
       })
    }

    appendStandardRemarkModalValue(standardRemarkAttachSettings, resultAttachSettings, resultAttachmentGrp) {
        let copyAttachmentsDTO = {
            "copyFromAttachmentDTO": {},
            "copyToAttachmentDTO":   {}
        };

        copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = standardRemarkAttachSettings.moduleType;
        copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = standardRemarkAttachSettings.businessUnit;
        copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = standardRemarkAttachSettings.attachmentGrp;

        copyAttachmentsDTO.copyToAttachmentDTO.moduleType = resultAttachSettings.moduleType;
        copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
        copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = resultAttachSettings.businessUnit;
        copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = resultAttachSettings.attachmentGrp;

        this.angularDataService.copyAttachments(copyAttachmentsDTO)
            .subscribe(result => {
                resultAttachmentGrp = result;
                resultAttachSettings.attachmentGrp = result;
            });
    }

    getSerialReworkOrScrap(qryParms) {
        return new Promise(resolve => {
            this.angularDataService.getSerialReworkOrScrap(qryParms).pipe(map(response => response.body)).subscribe(result => {
                resolve({ "ComponentParts": result });
            });
        })
    }

    getSupplierFromReceiver(params: SupplierFromReceiverRequestDTO) {
        return this.angularDataService.getSupplierFromReceiver(params).pipe(map(response => response.body));
    }
    getSupplierSiteCodes(params: SupplierSiteCodesRequestDTO) {
        return this.angularDataService.getSupplierSiteCodes(params).pipe(map(response => response.body));
    }

    getSerialRework(qryParams) {
        return this.angularDataService.getSerialRework(qryParams).pipe(map(response => response.body));
    }
    getSerialScrap(qryParams) {
        return this.angularDataService.getSerialScrap(qryParams).pipe(map(response => response.body));
    }

    getComponentRefDesFromBOM(qryParams) {
        return this.angularDataService.getComponentRefDesFromBOM(qryParams).pipe(map(response => response.body));
    }

    getComponentPartFromBOM(qryParams) {
        return this.angularDataService.getComponentPartFromBOM(qryParams).pipe(map(response => response.body));
    }

    getOpenNcSnList(params) {
        return this.angularDataService.getOpenNcSnList(params).pipe(map(response => response.body));
    }
    getNotCompleteSnOperations(params) {
        return this.angularDataService.getNotCompleteSnOperations(params).pipe(map(response => response.body));
    }
    validateTestInspect(params) {
        return this.angularDataService.validateTestInspect(params).pipe(map(response => response.body));
    }

    getAllCustomElements(params) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }
    
    saveTestInspect(params) {
        return this.angularDataService.saveTestInspect(params).pipe(map(response => response.body));
    }
    
    createNCDefectRecord(params) {
        return {
            "critCode":        null,
            "critSN":          null,
            "critType":        null,
            "defectCode":      params.defectCode,
            "failQty":         params.defectQty,
            "instructions":    params.snSpecialInstructionText,
            "defectLocation":  "",
            "remarks":         params.resultRemarks,
            "measurementText": "",
            "loginId":         params.loginId,
            "modLinkFrom":     "SN",
            "modLinkSn":       0,
            "serials":         params.serials,
            "componentPart":   params.partNumber,
            "componentSerial": params.serialNumber,
            "refDesignator":   params.refDesignator,
            "supplier":        params.supplier,
            "siteCode":        params.siteCode
        };
    }

    //******************************************************************************************************
    // misc functions from controller
    defectToCase(item) {
        if (item.refDesignator) {
            item.refDesignator = item.refDesignator.toUpperCase();
        }
        if (item.partNumber) {
            item.partNumber = item.partNumber.toUpperCase();
        }
        if (item.serialNumber) {
            item.serialNumber = item.serialNumber.toUpperCase();
        }
        if (item.lotCode) {
            item.lotCode = item.lotCode.toUpperCase();
        }
        if (item.heatCode) {
            item.heatCode = item.heatCode.toUpperCase();
        }
        if (item.dateCode) {
            item.dateCode = item.dateCode.toUpperCase();
        }
        if (item.supplier) {
            item.supplier = item.supplier.toUpperCase();
        }
        if (item.traceCode) {
            item.traceCode = item.traceCode.toUpperCase();
        }
        if (item.siteCode) {
            item.siteCode = item.siteCode.toUpperCase();
        }
        if (item.operatorResponsible) {
            item.operatorResponsible = item.operatorResponsible.toLowerCase();
        }
    }
    setRetestReinspect(serials, setRetstReinspct, dataObj, currentOperationInfo) {
        let deferred = this.$q.defer();
        let userData = this.angularDataService.getUser().getUserData();
        if (setRetstReinspct === 'T') {
            let parms = {
                "serialNums":   serials,
                "partNumber":   dataObj.partNumber,
                "operation":    currentOperationInfo.operationCode,
                "businessUnit": userData.businessUnit,
                "stepOrder":    currentOperationInfo.stepOrder,
                "stepOrderSub": currentOperationInfo.stepOrderSub
            };
            userData = '';
            this.getSerialRework(parms).then(result => {
                deferred.resolve(result.rework);
            });
        } else {
            deferred.resolve(false);
        }

        return deferred.promise;
    }

    getAttachSettings() {
        return {
            "instructionAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            },
            "resultAttachSettings": {
                "isViewOnly":          false,
                "moduleType":          "SN",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false,
                "reuseAttachGrp":      true
            },
            "standardRemarkAttachSettings": {
                "isViewOnly":          true,
                "moduleType":          "G",
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            }
        };
    }
    getValidationOjbect() {
        return {
            "inspPartRev": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comPartNumber": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSupplier": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comSiteCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "comRefDes": {
                "required": true,
                "invalid":  false,
                "tooltip":  ""
            },
            "defCode": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            },
            "reqTool": {
                "required": false,
                "invalid":  false,
                "tooltip":  ""
            }
        };
    }
    getMiscObjects() {
        // for the single Defect
        return {
            "componentDetails": {
                "partNumber":          null,
                "serialNumber":        null,
                "refDesignator":       null,
                "dateCode":            null,
                "heatCode":            null,
                "lotCode":             null,
                "traceCode":           null,
                "supplier":            null,
                "siteCode":            null,
                "operatorResponsible": null
            },
            // for multiple defect table
            "componentItem": {
                "defectCode":        0,
                "defectQty":         null,
                "refDesignator":     null,
                "partNumber":        null,
                "ncRequired":        null,
                "failChainRequired": null,
                "serialNumber":      null,
                "lotCode":           null,
                "heatCode":          null,
                "dateCode":          null
            },
            "toolNumEntry": {
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            }
        };
    }
    
    // End controller init functions
    //******************************************************************************************

      //******************************************************************************************
    // grid configurations
    getStandardRemarkColumns(lang) {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.DESCRIPTION,
                "dataField":    'shortDesc'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
                "dataField":    'businessUnit'
            }
        ];
    }
    getMultDefectColumns(lang, dataObject) {
        let data = dataObject.defectCodeList;
        return [
            {
                "alignment": "center",
                "dataField": 'defectCode',
                "lookup":    {
                    "dataSource":  data,
                    "valueExpr":   'defectCode',
                    "displayExpr": 'defectCode'
                },
                "caption":      'Defect Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = options.data.defectCode;
                }
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "dataType":  'number',
                "caption":   'Defect Qty'
            }, {
                "alignment":    "center",
                "dataField":    'refDesignator',
                "caption":      'Ref Designator',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.refDesignator) ? options.data.refDesignator.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentRefDesigValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'partNumber',
                "caption":      'Part Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.partNumber) ? options.data.partNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'ncRequired',
                "caption":      'Defect Code NC Required',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'isNcRequired',
                "caption":      'NC Required',
                "allowEditing": false,
                "dataType":     'boolean',
            }, {
                "alignment":    "center",
                "dataField":    'failChainRequired',
                "caption":      'Require Fail Chain',
                "allowEditing": false,
                "cssClass":     'readonly',
                "dataType":     'boolean'
            }, {
                "alignment":    "center",
                "dataField":    'serialNumber',
                "caption":      'Serial Number',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.serialNumber) ? options.data.serialNumber.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentSnValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'lotCode',
                "caption":      'Lot Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.lotCode) ? options.data.lotCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentLotValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'heatCode',
                "caption":      'Heat Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.heatCode) ? options.data.heatCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentHeatValidate === 'D' ? false : true,
            }, {
                "alignment":    "center",
                "dataField":    'dateCode',
                "caption":      'Date Code',
                "cellTemplate": function (container, options) {
                    container[0].innerText = (options.data.dateCode) ? options.data.dateCode.toUpperCase() : "";
                },
                "visible": dataObject.snSetup.componentDateValidate === 'D' ? false : true,
            }
        ];
    }
    getTiToolUsageColumns() {
        return [
            {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Tool Number',
                "dataField":    'toolNum'
            }, {
                "alignment":    "center",
                "allowEditing": false,
                "caption":      'Description',
                "dataField":    'toolNumDesc'
            }
        ];
    }
    renderTIRecordToolsGrid(user) {
        let gridConfig = {
            "bindingOptions": {
                "dataSource": 'vm.dataObject.toolUsageData'
            },
            "columns":               this.getTiToolUsageColumns(),
            "allowColumnReordering": true,
            "allowColumnResizing":   true,
            "columnAutoWidth":       true,
            "editing":               { "mode": 'batch' },
            "paging":                { "pageSize": 7 },
            "pager":                 {
                "showNavigationButtons": false,
                "visible":               true
            },
            "wordWrapEnabled": true,
            "selection":       { "mode": 'single' }
        };
        return gridConfig;
    }
    gettiBOMRefDesGridConfiguration(me) {
        $log.info('gettiBOMRefDesGridConfiguration');
        let gridConfiguration = {
            "bindingOptions": {
                "datasource": 'vm.BOMRefDesList'
            },
            "allowColumnReordering": true,
            "allowColumnResizing":   true,
            "selection":             { "mode": 'single' },
            "rowAlternationEnabled": true,
            "columns":               [
                {
                    "alignment":    "center",
                    "allowEditing": false,
                    "caption":      'Reference Designator',
                    "dataField":    'llRefDesignator'
                } ],
            "onSelectionChanged": (e) => {
                me.tiRefDesRowSelected = angular.isObject(e) && angular.isObject(e.selectedRowsData[0]);
            },
            "wordWrapEnabled": false
        };
        return gridConfiguration;
    }
    gettiBOMPartRevGridConfiguration(me) {
        $log.info('gettiBOMPartRevGridConfiguration');
        let gridConfiguration = {
            "bindingOptions": {
                "datasource": 'vm.BOMPartRevList'
            },
            "allowColumnReordering": true,
            "allowColumnResizing":   true,
            "selection":             { "mode": 'single' },
            "rowAlternationEnabled": true,
            "columnAutoWidth":       false,
            "columns":               [
                {
                    "alignment":    'center',
                    "caption":      'Part Rev',
                    "allowEditing": false,
                    "dataField":    'partRev'
                }, {
                    "alignment":    'center',
                    "caption":      'Part Number',
                    "allowEditing": false,
                    "dataField":    'partNumber'
                } ],
            "onSelectionChanged": (e) => {
                me.tiPartRevSelected = angular.isObject(e) && angular.isObject(e.selectedRowsData[0]);
            },
            "wordWrapEnabled": false
        };
        return gridConfiguration;
    }
    // end grid configurations
    //********************************************************************************************
}
