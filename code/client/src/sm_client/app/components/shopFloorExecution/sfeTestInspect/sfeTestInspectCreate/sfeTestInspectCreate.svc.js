// LINT_TAG 355910FCE5EA2EF930361F2A248ADA401E11082CB54859E062CDE59F133B0AD0
'use strict';

import $log from 'hlog';

class sfeTestInspectCreateService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }

    getTestInspectCreateSetup(domain, entryStateParams, parms) {
        var deferred = this.$q.defer();
        let data = domain.getData();
        if (data && data.gWorkOrders) {
            data.ncsn = entryStateParams ? entryStateParams.ncsn : '';
            deferred.resolve(data);
        } else {
            this.dataService.getTestInspectCreateSetup(parms).then(result => {
                result.data.selectedSerials = this.dataService.getUser().getUserData().serials;  //initial all serial numbers as selected
                result.data.isSerialized = this.dataService.getUser().getIsSerialized();
                result.data.orderNum = this.dataService.getUser().getUserData().orderNum;
                result.data.partNumber = result.data.gWorkOrders.partNumber;
                result.data.isPass = true;
                result.data.isSingleOrMultipleDefect = 'single';
                result.data.resultAttachmentGrp = 0;
                result.data.resultRemarks = '';
                result.data.component = [];
                result.data.componentDetails = null;
                result.data.failureSn = 0;
                result.data.failureGrouping = 0;
                result.data.failureParent = 0;
                result.data.isFailChain = false;
                result.data.isMultipleDefectFC = false;
                result.data.multipleDefectFailureParentSN = 0;
                result.data.multipleDefectFCList = null;
                result.data.defectFCChildNum = 0;
                result.data.inspPartRevision = null;
                result.data.toolUsageData = [];
                let blankItem = { "defectCode": null, "defLongDesc": null };
                let defaultItem = { "defectCode": '0', "defLongDesc": 'No Defect' };
                result.data.defectCodeList.unshift(defaultItem);
                result.data.defectCodeList.unshift(blankItem);

                result.data.selectedDefectCode = JSON.stringify(defaultItem);
                result.data.defectQty = null;
                result.data.defectCodeDesc = 'No Defect';
                result.data.tIPopup = {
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
                if (result.data.operationCustomPopup && result.data.operationCustomPopup.numericFields) {
                    result.data.operationCustomPopup.numericFields.forEach(function (item) {
                        item.value = '';
                    });
                }
                if (result.data.operationCustomPopup && result.data.operationCustomPopup.textFields) {
                    result.data.operationCustomPopup.textFields.forEach(function (item) {
                        item.value = '';
                    });
                }

                domain.addData(result.data);
                // It seems to create a different object so need to retrieve the new object and pass that back.
                deferred.resolve(domain.getData());
            });
        }

        return deferred.promise;
    }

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
        var gridConfig = {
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
    getStandardRemarkMemo(qryParms) {
        let parms = {
            "rStatus":      'A',
            "mtsn":         qryParms.standardTextMtsn,
            "moduleType":   'G',
            "businessUnit": qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu.
        };
        return this.dataService.getStandardRemarkMemo(parms).then(result => result.data);
    }
    validateToolNumber(toolNum, toolUsage, skillsToEmpList, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.dataService.validateToolNumber(toolNum, skillsToEmpList, gageValidate).then(result => {
                deferred.resolve({
                    "validated":     result.data.validated,
                    "message":       result.data.message,
                    "askToContinue": result.data.askToContinue,
                    "toolNumDesc":   result.data.toolNumDesc
                });
            });
        }
        return deferred.promise;
    }

    appendStandardRemarkModalValue(standardRemarkAttachSettings, resultAttachSettings, resultAttachmentGrp) {
        var copyAttachmentsDTO = {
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

        this.dataService.copyAttachments(copyAttachmentsDTO)
            .then(result => {
                resultAttachmentGrp = result.data;
                resultAttachSettings.attachmentGrp = result.data;
            });
    }

    getSerialReworkOrScrap(qryParms) {
        var deferred = this.$q.defer();
        this.dataService.getSerialReworkOrScrap(qryParms).then(result => {
            deferred.resolve({ "ComponentParts": result.data });
        });
        return deferred.promise;
    }

    getSupplierFromReceiver(params) {
        return this.dataService.getSupplierFromReceiver(params).then(result => result.data);
    }
    getSupplierSiteCodes(params) {
        return this.dataService.getSupplierSiteCodes(params).then(result => result.data);
    }

    getSerialRework(qryParams) {
        return this.dataService.getSerialRework(qryParams).then(result => result.data);
    }
    getSerialScrap(qryParams) {
        return this.dataService.getSerialScrap(qryParams).then(result => result.data);
    }

    getComponentRefDesFromBOM(qryParams) {
        return this.dataService.getComponentRefDesFromBOM(qryParams).then(result => result.data);
    }

    getComponentPartFromBOM(qryParams) {
        return this.dataService.getComponentPartFromBOM(qryParams).then(result => result.data);
    }

    getOpenNcSnList(params) {
        return this.dataService.getOpenNcSnList(params).then(result => result.data);
    }
    getNotCompleteSnOperations(params) {
        return this.dataService.getNotCompleteSnOperations(params).then(result => result.data);
    }
    validateTestInspect(params) {
        return this.dataService.validateTestInspect(params);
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
    saveTestInspect(params) {
        return this.dataService.saveTestInspect(params);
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
        var deferred = this.$q.defer();
        let userData = this.dataService.getUser().getUserData();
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
    // componentPartRevModalSubmit(partGrid, partNumber, refDesignator) {
    //     $log.info("svc::componentPartRevModalSubmit");
    //     var deferred = this.$q.defer();
    //     let keys = partGrid.getSelectedRowKeys();
    //     if (keys[0]) {
    //         let selectedRow = partGrid.getRowIndexByKey(keys[0]);
    //         var partRevision = partGrid.cellValue(selectedRow, 'partRev');
    //         let qryParams = {
    //             serialnum: '',
    //             partNumber: partNumber,
    //             partRev: partRevision.toUpperCase(),
    //             businessUnit: this.dataService.getUser().getUserData().businessUnit,
    //             refDesignator: refDesignator.toUpperCase()
    //         };
    //         this.getComponentPartFromBOM(qryParams).then(data => {
    //             if (data && data.componentParts && angular.isArray(data.componentParts)) {
    //                 deferred.resolve(data.componentParts[0].partNumber);
    //             } else{
    //                 deferred.resolve("");
    //             }
    //         });
    //     } else {
    //         deferred.resolve("");
    //     }
    //     return deferred.promise;
    // }
    // end  misc functions from controller
    //******************************************************************************************************
    // controller init functions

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

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    // End controller init functions
    //******************************************************************************************
    static factory(dataService, $q) {
        return new sfeTestInspectCreateService(dataService, $q);
    }
}

sfeTestInspectCreateService.factory.$inject = [ 'dataService', '$q' ];
export default sfeTestInspectCreateService;