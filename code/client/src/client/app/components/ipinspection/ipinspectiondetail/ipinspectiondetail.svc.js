'use strict';
import $log from 'hlog';

class IpDetailService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }
    unlock(qryParms) {
        return this.dataService.inspectionUnlock(qryParms).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveInspection(saveRequest, hideLoadPanel, sync) {
        return this.dataService.saveInspection(saveRequest, hideLoadPanel, sync).then(result => result.data);   
    }
    
    deleteInspectionRow(deleteRequest) {
        return this.dataService.deleteInspectionRow(deleteRequest).then(result => result.data);           
    }
    getIpInspectionMemo(qryParms) {
        return this.dataService.getIpInspectionDetailsMemo(qryParms).then(result => result.data);
    }
    getIpInspectionDetails(qryParms) {
        return this.dataService.getIpInspectionDetails(qryParms).then(result => result.data);
    }
    getCommonCriteriaLookup(){
        return this.dataService.getCommonCriteriaLookup().then(result => result.data);
    }
    getSingleCommonCriteriaLookup(qryParms) {
        return this.dataService.getSingleCommonCriteriaLookup(qryParms).then(result => result.data);        
    }
    setInsertCommonCriteria(qryParms) {
        return this.dataService.setInsertCommonCriteria(qryParms).then(result => result.data);                
    }        
    getStandardRemarkData(){
        return this.dataService.getStandardRemarkData('IP').then(result => result.data);
    }
    getIpStandardRemarkMemo(qryParms){
        let parms = {
            rStatus: 'A',
            mtsn: qryParms.standardTextMtsn,
            moduleType: 'G',
            businessUnit: qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu. 
        }
        return this.dataService.getStandardRemarkMemo(parms).then(result => result.data);
    }
    getIpStandardRemarkColumns(){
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
    getIpInspectionDetailsColumns(isSerialized) {     
 	return [
            {
                allowEditing: false,
                caption: 'Criteria Code',
                cssClass: 'readonly',
                dataField: 'critCode',                
                width: '70px',
		        visibleIndex: 0
            }, {
                allowEditing: false,
                caption: 'Description',
                cssClass: 'readonly',
                dataField: 'critDesc',
                width: '141px',
		        visibleIndex: 1
            }, {
                caption: 'Serial Number',
                dataField: 'serialNumber',
                //ookup: lookups.serialNumber,
                width: '143px',
                visible: isSerialized,
		        visibleIndex: 2,
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        //container.css('background-color', '#D3D3D3');
                        container.addClass('readonly'); 
                    }                       
                    container[0].innerText = options.data.serialNumber;
                }                
            }, {
                caption: 'Piece',
                dataField: 'piece',
                width: '57px',
		        visibieIndex: 3,
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = options.data.piece;
                }                
            }, {
                caption: 'Variable Actual',
                dataField: 'measure',
                dataType: 'number',
                width: '57px',
		        visibleIndex: 4,
                cellTemplate: (container, options) => {
                    if (options.data.measurementType === 'V') {
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.measure, options.data.minimumDecimalPrecision);
                }
            }, {
                caption: 'Pass/Fail',
                dataField: 'attribute',
                //lookup: lookups.passfail,
                width: '63px',
		        visibleIndex: 5,
                cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'A') {
                        //container.css('background-color', '#3693F8');
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = options.data.attribute;
                } 
            }, {
                allowEditing: false,
                caption: 'Target',
                cssClass: 'readonly',
                dataField: 'target',
                dataType: 'number',                
                width: '51px',
		        visibleIndex: 6,
                cellTemplate: (container, options) => {
                    container[0].innerText = this.handleMinimumDecimalPrecision(options.data.target, options.data.minimumDecimalPrecision);
                }
            }, {
                allowEditing: false,
                caption: 'Sample Qty',
                cssClass: 'readonly',
                dataField: 'sampleSize',
                width: '57px',
		        visibleIndex: 7
            }, {
                caption: 'Pass Qty',
                dataField: 'measurePassQty',
                width: '57px',
		        visibleIndex: 8,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.css('background-color', '#01FF33');
                    }
                }
            }, {
                caption: 'Fail Qty',
                dataField: 'measureFailQty',
                width: '57px',
		        visibleIndex: 9,
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                }
            }, {
                caption: 'Status',
                dataField: 'operationStatus',
                //lookup: lookups.statusCodes,
                width: '66px',
		        visibleIndex: 10,
                cellTemplate: function (container, options) {  //Hide for non complete row  #32371
                    let o = options.data;
                    if ((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) {
                        container[0].innerText = options.data.operationStatus;
                    }
                }
            }, {
                caption: 'Defect Code',
                dataField: 'defectCode',
                //lookup: lookups.defectCode,
                width: '66px',
		        visibleIndex: 11,
                cellTemplate: function (container, options) {  //Hide for non complete row  #32371
                    let o = options.data;
                    if (((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) && (o.measureFailQty > 0)) {
                        container[0].innerText = options.data.defectCode;
                    }
                }                
            }, {
                allowEditing: false,
                caption: 'Row Order',
                cssClass: 'readonly',
                dataField: 'rowOrder',
                width: '57px',
		        visibleIndex: 12
            }, {
                allowEditing: false,
                caption: 'Failed Row',
                cssClass: 'readonly',                
                dataField: 'failed',                
                visible: false
            }
        ];
    }

    getIpInspectionDetailsColumn(col, lookups, isSerialized) {
        var column;
        switch (col.dataField) {
            case "critCode":
                column = `{ 
                    allowEditing: false, 
                    caption: 'Criteria Code', 
                    cssClass: 'readonly', 
                    dataField: 'critCode', 
                    width: '70px', 
                    visibieIndex: 0,
                    visible: true }`;                    
		        break;
	         case "critDesc":
                column = `{
                    allowEditing: false,
                    caption: 'Description',
                    cssClass: 'readonly',
                    dataField: 'critDesc',
                    visible: true,
                    visibieIndex: 0,
                    width: '180px'
                }`; 
		     break;
	    case "serialNumber":
            column = `{
                allowEditing: false,
                caption: 'Serial Number',
                dataField: 'serialNumber',
                width: '143px',
                visible = $(isSerialized),
                visibieIndex: 0,
                lookup: ${lookups.serialNumber},
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }                       
                    	container[0].innerText = options.data.serialNumber;
                    }  
            }`;
		    break;	
	    case "piece":
            column = `{
                width: '57ppx',
                caption: 'Piece',
                cssClass: 'readonly',
                dataField: 'piece',
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }
                    	container[0].innerText = options.data.piece;
                    }
            }`;		    
		    break;
	    case "measure":
            column = `{
                caption = 'Variable Actual',
                dataField: 'measure',
                dataType: 'number',
                width: '57px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = (container, options) => {
                    if (options.data.measurementType === 'V') {
                        container.addClass('ge-blue-background');  
                    } else {
                        container.addClass('readonly'); 
                    }
                    	container[0].innerText = this.handleMinimumDecimalPrecision(options.data.measure, options.data.minimumDecimalPrecision);
                    }
            }`;		    
		    break;
	    case "attribute":
            column = `{
                caption: 'Pass/Fail',
                dataField: 'attribute',
                lookup: ${lookups.passFail},
                width: '63px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {
                    if (options.data.measurementType === 'A') {
                        container.addClass('ge-blue-background'); 
                    } else {
                        container.addClass('readonly'); 
                    }}
            }`;		    
		    break; 
	    case "target":
            column = `{
                allowEditing: false,
                caption: 'Target',
                cssClass: 'readonly',
                dataField: 'target',
                dataType: 'number',
                width: '51px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = (container, options) => {
                    	container[0].innerText = this.handleMinimumDecimalPrecision(options.data.target, options.data.minimumDecimalPrecision);
                    }
            }`;
		    break;
	    case "sampleSize":
            column = `{
                allowEditing: false,
                caption: 'Sample Qty',
                cssClass: 'readonly',
                dataField: 'sampleSize',
                width: '57px',
                visible: true,
                visibieIndex: 0
            }`;
		    break;
	    case "measurePassQty":
            column = `{
                caption: 'Pass Qty',
                dataField: 'measurePassQty',
                width: '57px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {
                    	container[0].innerText = options.data.measurePassQty;
                    	if (options.data.measurePassQty > 0) {
                        	container.css('background-color', '#01FF33');
                    	}
                    }
            }`;            
		    break;
	    case "measureFailQty":
            column = `{
                caption: 'Fail Qty',
                dataField: 'measureFailQty',
                width: '57px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                }
            }`;		    
		    break;
	    case "operationStatus":
            column = `{
                caption: 'Status',
                dataField: 'operationStatus',
                width: '66px',
                lookup: ${lookups.statusCodes},
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {  //Hide for non complete row  #32371
                    let o = options.data;
                    if ((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) {
                        container[0].innerText = options.data.operationStatus;
                    }
                }
            }`;
		    break;
	    case "defectCode":
            column = `{
                caption: 'Defect Code',
                dataField: 'defectCode',
                lookup: ${lookups.defectCode},
                width: '66px',
                visible: true,
                visibieIndex: 0,
                cellTemplate = function (container, options) {  //Hide for non complete row  #32371
                    let o = options.data;
                    if (((o.measurementType === 'A' && o.attribute) || (o.measurementType === 'V' && angular.isNumber(o.measure))) && (o.measureFailQty > 0)) {
                        container[0].innerText = options.data.defectCode;
                    }
                }
            }`;
		    break; 
	    case "rowOrder":
            column = `{
                allowEditing: false,
                caption: 'Row Order',
                cssClass: 'readonly',
                dataField: 'rowOrder',
                width: '57px',
                visible: true,
                visibieIndex: 0
            }`;		
		    break;
	    case "failed":
            column = `{
                allowEditing: false,
                caption: 'Failed Row',
                cssClass: 'readonly',
                dataField: 'failed',
                visible: false,
                visibieIndex: -1;
            }`;		
		    break;                  
        default:
            column = `{ dataField: ` + col.dataField + `, visible: false }`
            break;
        }
        return column;       
 
    }

    //mwi 6/6/2016 #31965 - get the nc list information for any open NCs associated to the inspection
    getOpenNcData(orderNum, serialNumber, businessUnit){
        var deferred = this.$q.defer();
        this.dataService.getOpenNcData(orderNum, serialNumber, businessUnit).then(response => {
            deferred.resolve(response.data);
        });
        return deferred.promise;
    }
    //mwi 6/6/2016 #31965 - setup the columns for the CreateNcPrompt popup grid
    getCreateNcPromptColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Serial Number',
                dataField: 'sn'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'NC Number',
                dataField: 'ncnumber'
            },{
                alignment: "center",
                allowEditing: false,
                caption: 'NC Summary',
                dataField: 'ncSummary'
            },{
                alignment: "center",
                allowEditing: false,
                caption: 'Status',
                dataField: 'ncStatus'
            }
        ];
    }
    getIpToolUsage(ipsn, critCode){
        return this.dataService.getIpToolUsage(ipsn, critCode).then(result => result.data);
    }
    getIpToolUsageColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Tool Number',
                dataField: 'toolNum'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Description',
                dataField: 'toolNumDesc'
            }
        ];
    }
    renderIPRecordToolsGrid(user) {
        var gridConfig = {
            bindingOptions: {
                dataSource: 'vm.criteriaToolUsageData'
            },
            columns: this.getIpToolUsageColumns(),
            allowColumnReordering: true,
            allowColumnResizing: true,
            columnAutoWidth: true,
            editing: {
                mode: 'cell',
                allowUpdating: false
            },
            paging: {pageSize: 7},
            pager: {
                showNavigationButtons: false,
                visible: true                                       
            },   
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(user, 'iprecordtools');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(user, 'iprecordtools',e);
                }
            },         
            wordWrapEnabled: true,
            selection: {mode: 'single'}
            //height:"100%"
        };
        return gridConfig;
    }     
    validateNumberOfToolsForCriteria(criteriaRow, ipToolUsageData, ipSetup) {
        let pass = true;
        if (ipSetup.toolNumbersEntered != "N") {
            if (criteriaRow.toolNumbersRequired === "T") {
                let critTools = ipToolUsageData.filter(tool => {
                    return (tool.critCode === criteriaRow.critCode) && (tool.critSn === criteriaRow.critSN) && (tool.critType === criteriaRow.critType);
                });
                pass = critTools.length >= criteriaRow.minimumNumberToolsRequired;
            }
        }
        return pass;
    }
    getOperationStatusRecordFromCode(operationStatus, operationStatusList) { //JPC 5/2/16 ID#32409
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
    allowCriteriaValidationFromOperationStatusForSuppressCriteriaMeasureIp(rowOperationStatus,operationStatusList){
            const operationStatusCode = this.getOperationStatusRecordFromCode(rowOperationStatus, operationStatusList);
            let ok = false; 
            if (operationStatusCode) {
                ok = operationStatusCode.suppressCriteriaMeasureIp === "T";
            }
            return ok;   
    }

    validateNumberOfToolsForAllCriteria(specificCriteriaDTOList, ipToolUsageData, ipSetup, operationStatusList) {  //returns array of failed criteria. 
        let failedCrit = [];
        if (ipSetup.toolNumbersEntered != "N") {
            failedCrit = specificCriteriaDTOList.filter(row => {
                if(!this.allowCriteriaValidationFromOperationStatusForSuppressCriteriaMeasureIp(row.operationStatus, operationStatusList)){
                    if (row.toolNumbersRequired === "T") {
                        let critTools = ipToolUsageData.filter(tool => {
                            return (tool.critCode === row.critCode) && (tool.critSn === row.critSN) && (tool.critType === row.critType);
                        });
                        let failed = critTools.length < row.minimumNumberToolsRequired;
                        return failed;
                    } else {
                        return false;
                    }
                }
                else{
                    return false;
                }
            });
        }
        return failedCrit;
    }
    validateToolNumber(toolNum, criteriaRow, toolUsage, skillsToEmpList, gageValidate) {
        var deferred = this.$q.defer();        
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum) && (row.critCode === criteriaRow.critCode) && (row.critSn === criteriaRow.critSN) && (row.critType === criteriaRow.critType);
        });

        if (dupExits){
            validation.validated = false;
            validation.message = "ERROR: The Tool, " + toolNum + ", has already been entered for this criteria "+ criteriaRow.critCode +".";
            validation.askToContinue = false; 
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {        
            this.doToolValidation(toolNum, skillsToEmpList, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }
    doToolValidation(toolNum, skillsToEmpList, gageValidate){
        //call server to validate tool and skill. 
        return this.dataService.validateToolNumber(toolNum, skillsToEmpList, gageValidate).then(result =>{
            return {validated: result.data.validated, message: result.data.message, askToContinue: result.data.askToContinue, toolNumDesc: result.data.toolNumDesc};
        });
    } 
    saveToolNumEntered(toolNum, currentCriteriaRow, ipsn, businessUnit, loginId, ipToolUsageData, criteriaToolUsageData) {
        //add tool to grid.
        let newTool = {
            usageSn: 0,
            ipsn: ipsn,
            toolNum: toolNum.toolNum,
            toolNumDesc: toolNum.toolNumDesc,
            critCode: currentCriteriaRow.critCode,
            critType: currentCriteriaRow.critType,
            critSn: currentCriteriaRow.critSN,
            loginid: loginId,
            dateUsed: 0,
            businessUnit: businessUnit,
            revision: 1,
            reasonModified: "I",
            ipResultToolUsagePk: 0                     
        }; 
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.ipToolUsage) {
                ipToolUsageData.push(result.ipToolUsage);
                criteriaToolUsageData.push(result.ipToolUsage);
            }
        }); 
    }    
    saveTool(ipToolUsageRec){
        return this.dataService.ipSaveTool(ipToolUsageRec).then(result => result.data);  
    }
    deleteTool(toolNum, criteriaToolUsageData, ipToolUsageData) {
        let index = -1;
        for(let i = 0; (i < criteriaToolUsageData.length) && (index == -1); i++ ){
            if (criteriaToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            criteriaToolUsageData.splice(index,1);  //Delete tool from local array.
        }
        index = -1; 
        for(let i = 0; (i < ipToolUsageData.length) && (index == -1); i++ ){
            if (ipToolUsageData[i].toolNum === toolNum) {
                index = i;
            }
        }
        if (index > -1) {
            this.dataService.ipDeleteTool(ipToolUsageData[index]);  //Delete from database.        
            ipToolUsageData.splice(index,1);  //Delete tool from tool storage array.
        }
    }
    static factory(dataService, $q) {
        return new IpDetailService(dataService, $q);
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
}

IpDetailService.factory.$inject = ['dataService', '$q'];

export default IpDetailService;
