'use strict';
import $log from 'hlog';

class sourceResultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // unlock(qryParms) {
    //     return this.dataService.inspectionUnlock(qryParms).then(result => result.data);
    //     // const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
    //     // return HTTP.get(this).put(url, data).then(result => result.data);
    // }

    saveInspection(saveRequest, hideLoadPanel, sync) {
        return this.dataService.saveInspection(saveRequest, hideLoadPanel, sync).then(result => result.data);   
    }
    
    // deleteInspectionRow(deleteRequest) {
    //     return this.dataService.deleteInspectionRow(deleteRequest).then(result => result.data);           
    // }
    getInstructionMemo(qryParms) {
        return this.dataService.getSupplierHistoryComments(qryParms).then(result => result.data);
    }
    // getIpInspectionDetails(qryParms) {
    //     return this.dataService.getIpInspectionDetails(qryParms).then(result => result.data);
    // }
    // getCommonCriteriaLookup(){
    //     return this.dataService.getCommonCriteriaLookup().then(result => result.data);
    // }
    // getSingleCommonCriteriaLookup(qryParms) {
    //     return this.dataService.getSingleCommonCriteriaLookup(qryParms).then(result => result.data);        
    // }
    // setInsertCommonCriteria(qryParms) {
    //     return this.dataService.setInsertCommonCriteria(qryParms).then(result => result.data);                
    // }        
    getStandardRemarkData(){
        return this.dataService.getStandardRemarkData('RI').then(result => result.data);
    }
    // getIpStandardRemarkMemo(qryParms){
    //     let parms = {
    //         rStatus: 'A',
    //         mtsn: qryParms.standardTextMtsn,
    //         moduleType: 'G',
    //         businessUnit: qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu. 
    //     }
    //     return this.dataService.getStandardRemarkMemo(parms).then(result => result.data);
    // }
    // getIpStandardRemarkColumns(){
    //     return [
    //         {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Description',
    //             dataField: 'shortDesc'
    //         }, {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Business Unit',
    //             dataField: 'businessUnit'
    //         }
    //     ];
    // }

    //get the nc list information for any open NCs associated to the inspection
    getOpenNcData(orderNum, serialNumber, businessUnit){
        var deferred = this.$q.defer();
        this.dataService.getOpenNcData(orderNum, serialNumber, businessUnit).then(response => {
            deferred.resolve(response.data);
        });
        return deferred.promise;
    }
    
    // //mwi 6/6/2016 #31965 - setup the columns for the CreateNcPrompt popup grid
    // getCreateNcPromptColumns(){
    //     return [
    //         {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Serial Number',
    //             dataField: 'sn'
    //         }, {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'NC Number',
    //             dataField: 'ncnumber'
    //         },{
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'NC Summary',
    //             dataField: 'ncSummary'
    //         },{
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Status',
    //             dataField: 'ncStatus'
    //         }
    //     ];
    // }
    // getIpToolUsage(ipsn, critCode){
    //     return this.dataService.getIpToolUsage(ipsn, critCode).then(result => result.data);
    // }
    // getIpToolUsageColumns(){
    //     return [
    //         {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Tool Number',
    //             dataField: 'toolNum'
    //         }, {
    //             alignment: "center",
    //             allowEditing: false,
    //             caption: 'Description',
    //             dataField: 'toolNumDesc'
    //         }
    //     ];
    // }
    // renderIPRecordToolsGrid(user) {
    //     var gridConfig = {
    //         bindingOptions: {
    //             dataSource: 'vm.criteriaToolUsageData'
    //         },
    //         columns: this.getIpToolUsageColumns(),
    //         allowColumnReordering: true,
    //         allowColumnResizing: true,
    //         columnAutoWidth: true,
    //         editing: {
    //             mode: 'cell',
    //             allowUpdating: false
    //         },
    //         paging: {pageSize: 7},
    //         pager: {
    //             showNavigationButtons: false,
    //             visible: true                                       
    //         },   
    //         stateStoring: {
    //             enabled: true,
    //             savingTimeout: 5000,
    //             type: 'custom',
    //             customLoad: () => {
    //                 return this.dataService.getGridLayout(user, 'iprecordtools');
    //             },
    //             customSave: (e) => {
    //                 return this.dataService.setGridLayout(user, 'iprecordtools',e);
    //             }
    //         },         
    //         wordWrapEnabled: true,
    //         selection: {mode: 'single'}
    //         //height:"100%"
    //     };
    //     return gridConfig;
    // }  
       
    validateNumberOfToolsForCriteria(criteriaRow, riToolUsageData, riSetup) {
        let pass = true;
        if (riSetup.toolNumbersEntered != "N") {
            if (criteriaRow.toolNumbersRequired === "T") {
                let critTools = riToolUsageData.filter(tool => {
                    return (tool.critCode === criteriaRow.critCode) && (tool.critSn === criteriaRow.critSN) && (tool.critType === criteriaRow.critType);
                });
                pass = critTools.length >= criteriaRow.minimumNumberToolsRequired;
            }
        }
        return pass;
    }

    IsSuppressCriteriaMeasureIp(rowOperationStatus, operationStatusList){
        const operationStatusCode = this.getOperationStatusRecordFromCode(rowOperationStatus, operationStatusList);
        let ok = false; 
        if (operationStatusCode) {
            ok = operationStatusCode.suppressCriteriaMeasureIp === "T";
        }
        return ok;   
    }

    // validateNumberOfToolsForAllCriteria(specificCriteriaDTOList, ipToolUsageData, ipSetup, operationStatusList) {  //returns array of failed criteria. 
    //     let failedCrit = [];
    //     if (ipSetup.toolNumbersEntered != "N") {
    //         failedCrit = specificCriteriaDTOList.filter(row => {
    //             if(!this.IsSuppressCriteriaMeasureIp(row.operationStatus, operationStatusList)){
    //                 if (row.toolNumbersRequired === "T") {
    //                     let critTools = ipToolUsageData.filter(tool => {
    //                         return (tool.critCode === row.critCode) && (tool.critSn === row.critSN) && (tool.critType === row.critType);
    //                     });
    //                     let failed = critTools.length < row.minimumNumberToolsRequired;
    //                     return failed;
    //                 } else {
    //                     return false;
    //                 }
    //             }
    //             else{
    //                 return false;
    //             }
    //         });
    //     }
    //     return failedCrit;
    // }
    // validateToolNumber(toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate) {
    //     var deferred = this.$q.defer();        
    //     let validation = {};
    //     const dupExits = toolUsage.some(row => {
    //         return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSN) && (row.critType === criteriaRow.critType);
    //     });

    //     if (dupExits){
    //         validation.validated = false;
    //         validation.message = "ERROR: The Tool, " + toolNum + ", has already been entered for this criteria "+ criteriaRow.critCode +".";
    //         validation.askToContinue = false; 
    //         validation.toolNumDesc = "";
    //         deferred.resolve(validation);
    //     } else {        
    //         this.doToolValidation(toolNum, skillsToEmpList, gageValidate).then(result => {
    //             deferred.resolve(result);
    //         });
    //     }
    //     return deferred.promise;
    // }
    // doToolValidation(toolNum, skillsToEmpList, gageValidate){
    //     //call server to validate tool and skill. 
    //     return this.dataService.validateToolNumber(toolNum, skillsToEmpList, gageValidate).then(result =>{
    //         return {validated: result.data.validated, message: result.data.message, askToContinue: result.data.askToContinue, toolNumDesc: result.data.toolNumDesc};
    //     });
    // } 
    // saveToolNumEntered(toolNum, currentCriteriaRow, ipsn, businessUnit, loginId, ipToolUsageData, criteriaToolUsageData) {
    //     //add tool to grid.
    //     let newTool = {
    //         usageSn: 0,
    //         ipsn: ipsn,
    //         toolNum: toolNum.toolNum,
    //         toolNumDesc: toolNum.toolNumDesc,
    //         critCode: currentCriteriaRow.critCode,
    //         critType: currentCriteriaRow.critType,
    //         critSn: currentCriteriaRow.critSN,
    //         loginid: loginId,
    //         dateUsed: 0,
    //         businessUnit: businessUnit,
    //         revision: 1,
    //         reasonModified: "I",
    //         ipResultToolUsagePk: 0                     
    //     }; 
    //     $log.info('New Tool entered. ', newTool);
    //     //Save to database
    //     return this.saveTool(newTool).then(result => {
    //         if (result.ipToolUsage) {
    //             ipToolUsageData.push(result.ipToolUsage);
    //             criteriaToolUsageData.push(result.ipToolUsage);
    //         }
    //     }); 
    // }    
    // saveTool(ipToolUsageRec){
    //     return this.dataService.ipSaveTool(ipToolUsageRec).then(result => result.data);  
    // }
    // deleteTool(toolNum, criteriaToolUsageData, ipToolUsageData) {
    //     let index = -1;
    //     for(let i = 0; (i < criteriaToolUsageData.length) && (index == -1); i++ ){
    //         if (criteriaToolUsageData[i].toolNum === toolNum) {
    //             index = i;
    //         }
    //     }
    //     if (index > -1) {
    //         criteriaToolUsageData.splice(index,1);  //Delete tool from local array.
    //     }
    //     index = -1; 
    //     for(let i = 0; (i < ipToolUsageData.length) && (index == -1); i++ ){
    //         if (ipToolUsageData[i].toolNum === toolNum) {
    //             index = i;
    //         }
    //     }
    //     if (index > -1) {
    //         this.dataService.ipDeleteTool(ipToolUsageData[index]);  //Delete from database.        
    //         ipToolUsageData.splice(index,1);  //Delete tool from tool storage array.
    //     }
    // }
    // static factory(dataService, $q) {
    //     return new IpDetailService(dataService, $q);
    // }
    
    // /**
    //  * The following logic is due to this requirement -
    //  * In the Measurement Results screens in modules IP, RI, GT, and SPC (e.g. Receiving Inspection Measurement Results), the precision will be applied like a 
    //  * real Minimum Decimal Precision.  The Measure (or Variable Actual) values entered in the Measurement Results Grid will not be rounded or cut-off.  But if 
    //  * user enters the number of digits after decimal less than the Minimum Decimal Precision, then zeros will be padded to match the precision.  Add the 
    //  * Minimum Decimal Precision column in the Measurement Result Grid.  All the six Criteria fields Minimum, Target, Maximum, Min-Tolerance, Bilateral 
    //  * Tolerance, and Max-Tolerance in the grid will be displayed with the adjusted precision.
    //  */
    // handleMinimumDecimalPrecision(originalValueAsNumber, minDecimalPrecision) {
    //     var updatedValue = originalValueAsNumber;
    //     $log.info('Value of measurement is :  ', originalValueAsNumber);
    //     $log.info('Value of minimumDecimalPrecision is :  ', minDecimalPrecision);
        
    //     if (originalValueAsNumber &&
    //         (!isNaN(originalValueAsNumber)) && 
    //         minDecimalPrecision && 
    //         (minDecimalPrecision > 0)
    //         ) {
    //         var originalValueAsString = originalValueAsNumber.toString();
    //         if (originalValueAsString.length > 0) {
    //             var numberOfDigitsAfterDecimalPoint = 0;
    //             if (originalValueAsString.indexOf(".") !== -1) {
    //                 numberOfDigitsAfterDecimalPoint = (originalValueAsString.split("."))[1].length;
    //             }
    //             $log.info('Value of numberOfDigitsAfterDecimalPoint is : ', numberOfDigitsAfterDecimalPoint);
    //             if (numberOfDigitsAfterDecimalPoint < minDecimalPrecision) {
    //                 updatedValue = (parseFloat(originalValueAsString).toFixed(minDecimalPrecision));
    //                 $log.info('Value of updatedValue is : ', updatedValue);
    //             }
    //         }
    //     }
    //     return updatedValue;
    // }

    getResultGridColumns(lang, siCriteriaDTO, operationStatusList){
         let columns = [
            {   
                id: 'critCode',
                allowEditing: false,
                cssClass: 'readonly',        
                alignment: 'center',
                dataField: 'critCode',
                caption: lang.CRITERIA_CODE
            }, 
            {   
                id: 'critDesc',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang.DESCRIPTION
            }, 
            {   
                id: 'serialNumber',
                allowEditing: false,
                cssClass: 'readonly',
                alignment: 'center',
                dataField: 'serialNumber',
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }                       
                    container[0].innerText = options.data.serialNumber;
                },    
                caption: lang.SERIAL_NUMBERS
            }, 
            {   
                id: 'measure',
                alignment: 'center',
                dataField: 'measure',
                dataType: 'number',
                caption: lang.VARIABLE_ACTUAL,
                cellTemplate: (container, options) => {
                    if (options.data.measurementType === 'V') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.measure, options.data.minimumDecimalPrecision);
                }
            }, 
            {   
                id: 'attribute',
                alignment: 'center',
                dataField: 'attribute',
                caption: lang.PASS_FAIL,
                  cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'A') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly');                       
                    }
                    container[0].innerText = options.data.attribute;
                } 
            },
            {   
                id: 'target',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'target',
                dataType: 'number',
                caption: lang.TARGET,
                cellTemplate: (container, options) => {
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.target, options.data.minimumDecimalPrecision);
                }
            },
            {   
                id: 'sampleSize',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'sampleSize',
                caption: lang.SAMPLE_QTY
            },
            {   
                id: 'measurePassQty',        
                alignment: 'center',
                dataField: 'measurePassQty',
                caption: lang.PASS_QTY,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.css('background-color', '#01FF33');
                    }
                }
            },
            {   
                id: 'measureFailQty',           
                alignment: 'center',
                dataField: 'measureFailQty',
                caption: lang.FAIL_QTY,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                }
            },
            {   
                id: 'operationStatus',          
                alignment: 'center',
                dataField: 'operationStatus',
                cellTemplate: (container, options) => {  //Hide for non complete row  
                    let o = options.data;
                    //Only allow display of operation status for a set of conditions with sing/multi row and measurements suppression. 
                    let measurementRows = 0;
                    siCriteriaDTO.forEach(c => {
                        if ((c.critCode === o.critCode) && (c.critSN === o.critSN) && (c.critType === o.critType)) {
                            measurementRows++;
                        }
                    });
                    let isMultiRow = measurementRows > 1;
                    let measurementSuppressed = !this.allowCriteriaValidationFromOperationStatus(o.operationStatus, operationStatusList);
                    let measurementTaken = ((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure)));
                    let canDisplayCriteriaStatus = 
                            (!isMultiRow || //Single row always display operationstatus (criteria status) 
                            (isMultiRow &&  //ON a criteria code with multiple rows (multi serial number and/or multiple measurements per piece required...
                                (measurementSuppressed             //Display on multi row if criteria suppressed no matter if measurements are taken.
                                || measurementTaken                //else if a measurement is taken then display operation status on this row.
                                || o.userSelectedOperationStatusOnMultiRow)));  //else if the user has entered the first status with no measurements, show that unique row. 
                    if (canDisplayCriteriaStatus) {
                        container[0].innerText = options.data.operationStatus;
                    }
                },
                caption: lang.STATUS,
            },
            {   
                id: 'defectCode',           
                alignment: 'center',
                dataField: 'defectCode',
                cellTemplate: (container, options) => {  //Hide for non complete row
                    let o = options.data;
                    if (!this.allowCriteriaValidationFromOperationStatus(o.operationStatus, operationStatusList) || (((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) && (o.measureFailQty > 0))) {
                        container[0].innerText = options.data.defectCode;
                    }
                },  
                caption: lang.DEFECT_CODE
            },
            {   
                id: 'rowOrder',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'rowOrder',
                caption: lang.ROW_ORDER
            },
            {   
                id: 'piece',
                allowEditing: false,
                cssClass: 'readonly',            
                alignment: 'center',
                dataField: 'piece',
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = options.data.piece;
                } ,
                caption: lang.PIECES
            },
            {
                allowEditing: false,
                caption: 'Failed Row',
                cssClass: 'readonly',                
                dataField: 'failed',                
                visible: false
            }
        ];
        return columns;
    }
    
    getOperationStatusRecordFromCode(operationStatus, operationStatusList) { 
        //Find operation code record by operation code.
        let osCode = null; 
        for (let j = 0; j < operationStatusList.length-1; j++) {
            if (operationStatusList[j].statusCode === operationStatus) {
                osCode = operationStatusList[j];
                break;
            }
        }        
        return osCode; 
    }   
    allowCriteriaValidationFromOperationStatus(operationStatus, OperationStatusList) { 
        const osCode = this.getOperationStatusRecordFromCode(operationStatus, OperationStatusList);
        let ok = true;
        if (osCode) {
            ok = !(osCode.ipComplete === "T" && osCode.suppressCriteriaMeasureIp === "T");
        }
        return ok;
    }
    
    /**
     * The following logic is due to this requirement -
     * In the Measurement Results screens in modules IP, RI, GT, and SPC (e.g. Receiving Inspection Measurement Results), the precision will be applied like a 
     * real Minimum Decimal Precision.  The Measure (or Variable Actual) values entered in the Measurement Results Grid will not be rounded or cut-off.  But if 
     * user enters the number of digits after decimal less than the Minimum Decimal Precision, then zeros will be padded to match the precision.  Add the 
     * Minimum Decimal Precision column in the Measurement Result Grid.  All the six Criteria fields Minimum, Target, Maximum, Min-Tolerance, Bilateral 
     * Tolerance, and Max-Tolerance in the grid will be displayed with the adjusted precision.
     */
    handleMinimumDecimalPrecision(originalValueAsNumber, minDecimalPrecision) {
        var updatedValue = originalValueAsNumber;
        $log.info('Value of measurement is :  ', originalValueAsNumber);
        $log.info('Value of minimumDecimalPrecision is :  ', minDecimalPrecision);
        
        if (originalValueAsNumber &&
            (!isNaN(originalValueAsNumber)) && 
            minDecimalPrecision && 
            (minDecimalPrecision > 0)
            ) {
            var originalValueAsString = originalValueAsNumber.toString();
            if (originalValueAsString.length > 0) {
                var numberOfDigitsAfterDecimalPoint = 0;
                if (originalValueAsString.indexOf(".") !== -1) {
                    numberOfDigitsAfterDecimalPoint = (originalValueAsString.split("."))[1].length;
                }
                $log.info('Value of numberOfDigitsAfterDecimalPoint is : ', numberOfDigitsAfterDecimalPoint);
                if (numberOfDigitsAfterDecimalPoint < minDecimalPrecision) {
                    updatedValue = (parseFloat(originalValueAsString).toFixed(minDecimalPrecision));
                    $log.info('Value of updatedValue is : ', updatedValue);
                }
            }
        }
        return updatedValue;
    }

      static factory(dataService) {
        return new sourceResultsService(dataService);
    }
}

sourceResultsService.factory.$inject = ['dataService'];
export default sourceResultsService;
