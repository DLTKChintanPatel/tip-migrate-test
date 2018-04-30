/* global critCode */
'use strict';
import $log from 'hlog';
import SfeTestInspectController from '../sfetestinspect.controller';
import lodash from 'lodash';
import GridController from '../../../grid/grid.controller';
import { gridSelectAll, gridSelectRows, gridGetSelectedRowKeys, getToolBarConfig, getGridInstance, gridDoubleClick} from '../../../grid/grid.controller';

class SourceNcCriteriaSelectController extends SfeTestInspectController {
    constructor(sfeTestInspectNcCreateService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, ncListService) {
        super('sfeTestinspectnccreate', dataService, shopfloorexecutiondomain, sfeTestInspectNcCreateService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.domain = shopfloorexecutiondomain;
        this.entryStateParams = $stateParams.data;
        this.sfeTestInspectNcCreateService = sfeTestInspectNcCreateService;
        this.ncListService = ncListService;
        this.siRecordData = $stateParams.data.nonconformanceListDto;
        //this.measurementRows = $stateParams.data.measurementRows;
        this.failedCriteria = $stateParams.data.nonconformanceListDto.defects;
        this.sourceNcGridContainer = 'sourceNcGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        // this.processMode = $stateParams.data.processMode;
        // this.ncStatus = $stateParams.data.ncStatus;
        // this.ncNumber = $stateParams.data.ncNumber; 
        // this.saveMode = $stateParams.data.saveMode;
        if(this.processMode == "update"){
            document.getElementById('createOrUpdateNc').textContent = "Update Nc";    
        }
        //If we are looping back from NC Create, exculde NCs already used. 
        // let unUsed = this.failedCriteria.filter(row =>{
        //     return row.consumed === false;
        // });
        // this.failedCriteria = unUsed;
        this.activate();
        this.store = {};
        this.selectedfailedCritData = {};
        this.selectedCriteria = [];
        this.hasSelected = false;
        this.sourceNcgridCanEdit = true;
        this.sourceNCGenericName = this.enums.SOURCE_NC_GENERIC_NAME;
        this.isSerialized = this.siRecordData.isSerialized; //view is not shown if isSerialized is false. 

        this.gridConfiguration = this.getGridConfiguration();

        if (this.vari) {
            this.gridConfiguration = this.getGridConfiguration(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfiguration = self.getGridConfiguration(self.vari);
            });
        }
        //super.activate();

        // if (!this.isSerialized) {  //For Non-serialized W/O all criteria are used to generate the NC.
        //     this.entryStateParams.allCriteriaUsed = true; 
        //     this.selectedCriteria = angular.merge([], this.failedCriteria);
        //     this.generateNC();
        // } else {
        //     //JPC 3/14/16 ID#32159 Had to use this timeout solution with dxdatagrid version 15.2.5 and 15.2.7. With 15.2.4 the onInitialized event was used. 
        //     setTimeout(()=>{
        //         //$("#gridContainer").dxDataGrid('instance').selectAll();
        //          gridSelectAll(this.sourceNcGridContainer);                       
        //     }, 250);             
        // }   
    }

    activate() {
        super.activate();
        this.isNcCreating = true;
        this.lookUp = {};
        this.ncRecord = {};
        this.ncLineItem = {};
        this.ncRecordParams = {};
        //this.ncType = this.domain.getNcType();
        this.serialMaster = [];
    }

    getGridConfiguration(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sfeTestInspectNcCreateService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['selection'] = { mode: 'multiple' },
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,  
            'editing.allowDeleting': false, 
            'editing.allowAdding': false,
            'editing.allowColumnResizing': true,
            'editing.allowColumnReordering': true,
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.hasSelected = e.selectedRowsData.length > 0;
            this.selectAllRelated(e);
            this.selectedfailedCritData = e.selectedRowsData;         
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);            
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }

        gridConfig['onInitialized'] = (e) => {    
            $log.info('onInitialized', e);
            e.component.selectAll();
        }

        gridConfig['paging'] = { pageSize: 10 } 
        return gridConfig;   
    }

    selectAllRelated(e) {  //select all criteria and serials related to the currently selected or deselected.
        var keyList = [];
        //Create a list of keys and tracked if used in the relation.
        this.failedCriteria.forEach(row =>{
            let key = {
                serialNumber: row.serialNumber,
                critCode: row.critCode,
                marked: false
            }
            keyList.push(key);
        });
        if (e.currentSelectedRowKeys.length > 0) {
            this.searchRelations(keyList, e.currentSelectedRowKeys);
            let keys = [];
            keyList.filter(row => {
                if (row.marked) {
                    keys.push(row.serialNumber);
                }
            })
            gridSelectRows(this.sourceNcGridContainer, keys, true);
        } else {
            this.searchRelations(keyList, e.currentDeselectedRowKeys);
            let keys = [];
            keyList.filter(row => {
                if (row.marked) {
                    keys.push(row.serialNumber);
                }
            })
            gridSelectRows(this.sourceNcGridContainer, keys, true);                    
        }
    }
    searchRelations(keyList, snList) { //recurse through all relations.
        let allDone = true;  
        let critList = []; 
        snList.forEach(sn =>{
            keyList.forEach(row =>{
                if (!row.marked && row.serialNumber === sn) {
                    critList.push(row.critCode);
                    row.marked = true;
                    allDone = false;  
                }
            })
        })
        snList = [];
        if (!allDone) {
            allDone = true; 
            critList.forEach(critCode =>{
                keyList.forEach(row =>{
                    if (!row.marked && row.critCode === critCode) {
                        snList.push(row.serialNumber);
                        row.marked = true; 
                        allDone = false;  
                    }
                });
            });
        }
        if (!allDone) {
           this.searchRelations(keyList, snList); 
        }        
    }

    onclickCreateNC() {
        $log.info('Create NC Onclick');  //Only gives the Key row. 
        let selectedKeys = gridGetSelectedRowKeys(this.sourceNcGridContainer);
        $log.info('Selected key row: ', selectedKeys);
        if (selectedKeys.length > 0) {            
            //Get the rest of the criteria rows from the serial key.
            this.selectedCriteria = []; 
            let crits = []; 
            selectedKeys.forEach(key =>{
                // if (this.isSerialized) {
                    crits = this.failedCriteria.filter(row =>{
                        if (row.serialNumber === key) {
                            row.consumed = true; 
                        }
                        return row.serialNumber === key;
                    });
                // } else {
                //     crits = this.failedCriteria.filter(row =>{
                //         if (row.critCode === key) {
                //             row.consumed = true; 
                //         }
                //         return row.critCode === key;
                //     });                    
                // }
                if (angular.isArray(crits)) {
                    this.selectedCriteria = this.selectedCriteria.concat(crits);
                } else {
                    this.selectedCriteria.push(crits);
                }
            }) 
            //Has the user selected all the criteria?
            this.entryStateParams.allCriteriaUsed = this.failedCriteria.every(row => {
                return row.consumed === true;
            });
            $log.info('All criteria used? ', this.entryStateParams.allCriteriaUsed);
            this.generateNC(this.selectedCriteria);
        }
    }     
    generateNC() {          
        $log.info('Selected Criteria: ', this.selectedCriteria);                   
        //Get each criteria as a NC Defect letter. Serialized may have multiple rows per criteria/defect
        //let prevCrit = {};
        //var uniqueCriteriaList = [];
        //Sort criteria by critCode, critSn, and critType so finding unique list works.
        ///this.sortSelectedByCriteria();
        // this.selectedCriteria.forEach(row => {   
        //     var crit = {
        //         critCode: row.critCode, 
        //         critSN: row.critSN, 
        //         critType: row.critType
        //     };
        //     var diff = !angular.equals(crit, prevCrit);
        //     if (diff){
        //         prevCrit = crit;
        //         var currentCriteria = this.selectedCriteria.filter(r =>{
        //             return (r.critCode === row.critCode) && (r.critSN === row.critSN) && (r.critType === row.critType) && (r.serialNumber)
        //         })
        //         var serials = [];
        //         // if (this.isSerialized) {                    
        //             var c = currentCriteria.forEach(r =>{
        //                 serials.push(r.serialNumber)
        //             })
        //             serials = lodash.uniq(serials);
        //         // }                                      
        //         row.serials = serials;
        //         uniqueCriteriaList.push(row);                     
        //     }             
        // });

        // $log.info('GenerateNC, unique Criteria selected: ', uniqueCriteriaList);
        // if (this.siRecordData.ipTypeObj.critInstToNc === 'T') {
        //     //Get instructions for each unique criteria.
        //     let insturctionsListRequest = {
        //         instructions: []
        //     };            
        //     //Build the request for each row.  Only one call to the server for all the Instruction memo text.  
        //     uniqueCriteriaList.forEach(row =>{
        //         if (row.instructionsMTSN != null && row.instructionsMTSN > 0) {                    
        //             let instructionParams = {
        //                 critType: row.critType,
        //                 critSN: row.critSN,
        //                 critCode: row.critCode,
        //                 critRev: row.critRev,
        //                 businessUnit: row.originatingBusinessUnit,
        //                 reqCritApproval: this.siRecordData.siSetup.reqCritApproval,
        //                 memoRequestDTO: {
        //                     rStatus: 'A',
        //                     mtsn: row.instructionsMTSN,
        //                     moduleType: 'RI'
        //                 }
        //             };
        //             insturctionsListRequest.instructions.push(instructionParams);
        //         };
        //     });
        //     //Call server using insturctionsListRequest.
        //     this.dataService.getIPInstructionsTextList(insturctionsListRequest).then(response =>{
        //         if (response.data.message) {
        //             this.warningMessage = response.message;
        //             angular.element('#warningMess').modal('show');                    
        //         } else {
        //             this.createNC(uniqueCriteriaList, response.data);                        
        //         }
        //     });                                
        // } else {
            this.createNc();
           // this.createNC(selectedCriteria, null);
        // }
    } 

    createNC(uniqueCriteriaList, instructionsList){
        // If all criteria are used then complete the RI.  Nonserialized is handled in ncQtySelect.
        //added check for allCriteriaProcessed - we only want to run this code if we have populated all the criteria in the inspection
        if (this.entryStateParams.allCriteriaUsed && this.entryStateParams.allCriteriaProcessed) {
            this.entryStateParams.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;  
            this.entryStateParams.saveInspectionRowRequestDTO.isSaving = true;                   
             this.entryStateParams.saveInspectionRowRequestDTO.isCompleting = true;
            this.dataService.saveInspection(this.entryStateParams.saveInspectionRowRequestDTO, true);  //Don't wait for this to finish.    
        }        
        let serials = [];
        this.selectedCriteria.forEach(row =>{
            if(row.serialNumber){
                serials.push(row.serialNumber)                    
            }
        });
        serials = lodash.uniq(serials);
        
        //Make a list of unique serial numbers for the TraceableElements. 
        var traceableElements = [];
        serials.forEach(sn => {
            const transactSN = lodash.find(this.siRecordData.serialList, {'serialNum': sn});
            traceableElements.push({
                businessUnit: this.siRecordData.businessUnit,
                transactSn: 0,
                serialNumber: sn,
                dateCode: null,
                heatCode: null,
                lotCode: null,
                traceCode: null,
                quantity: 1,
                modLinkTransactSn: transactSN.ipTransactSn,
                modLinkFrom: "RI"
            })                            
        })
        
        var defects = [];                
        
        uniqueCriteriaList.forEach(row =>{
            if (instructionsList) {  //null because this.siRecordData.ipTypeObj.critInstToNc is "F"alse.

                const arow = instructionsList.instructions.filter(textRow =>{
                    return textRow.critType === row.critType && textRow.critSN === row.critSN && textRow.critCode === row.critCode && textRow.critRev === row.critRev;
                })
                row.instructions = "";                
                if(angular.isArray(arow) && arow.length > 0){
                    if (this.siRecordData.ipTypeObj.critInstHeaderToNc === 'T') {
                        row.instructions = "Criteria Instructions: \n";
                    }
                    let htmlText = arow[0].memoHtml;
                    let wrapped = $("<div>" + htmlText + "</div>");
                    wrapped.find("meta").remove();
                    wrapped.find("title").remove();
                    row.instructions = row.instructions.concat(wrapped.html());                          
                }
            } else {
                row.instructions = "";
            }
            let resultText = "";
            if (this.siRecordData.ipTypeObj.critRmrkToNc === 'T') {
                if (this.siRecordData.ipTypeObj.critRmrkHeaderToNc ) {
                    resultText = "Remarks: \n";
                }
                resultText = resultText.concat(row.result ? row.result : "");
            }
            let serials = null;
            serials = row.serials;  //Pass serials for A or V measurementType. 
            var critHeader = "";
            if (row.measurementType === 'V'){
//                serials = row.serials;
                critHeader = "Criteria Code: ".concat(row.critCode).concat(" | Criteria Description: ")
                    .concat(row.critDesc).concat(" | Min: ").concat(row.specMin).concat(" | Target: ").concat(row.target)
                    .concat(" | Max: ").concat(row.specMax).concat("\n");
                let measurements = this.measurementRows.filter( c => {
                    return c.critCode === row.critCode && c.critSN === row.critSN && c.critType === row.critType;                    
                })
                measurements.forEach(m =>{
                    if (m.serialNumber) {
                        critHeader = critHeader.concat("SN: ").concat(m.serialNumber).concat(" | ");    
                    }
                    critHeader = critHeader.concat("Piece: ").concat(m.piece)
                        .concat(" |  Variable: ").concat(m.measure).concat("\n");
                })
            }
            defects.push({
                critCode: row.critCode,
                critSN: row.critSN,
                critType: row.critType,
                defectCode: row.defectCode,
                failQty: row.failQty,
                instructions: row.instructions,
                defectLocation: "",
                remarks: resultText,
                measurementText: critHeader,
                loginId: this.siRecordData.loginId,
                modLinkFrom: "RI",
                modLinkSn: this.siRecordData.ipsn,
                serials: serials                        
            })
        })
        const nonconformanceListDto = {
            modLinkSn: this.siRecordData.ipsn,
            modLinkFrom: "RI",
            isSerialized: this.isSerialized,
            lotQty: this.siRecordData.lotQty,
            ncType: "PD",
            traceableElements: traceableElements,
            defects: defects,
            factoryCode: this.siRecordData.factoryCode,
            location: this.siRecordData.location,
            programCode: this.siRecordData.programCode,
            workCenter: this.siRecordData.workCenter,
            contract: this.siRecordData.contract,
            commRefNum: this.siRecordData.commRefNum,
            project: this.siRecordData.project,
            partCriticalityCode: this.siRecordData.partCriticalityCode,
            drawingRev: this.siRecordData.drawingRev
        }
        // if (this.isSerialized) {
            //if we are trying to update an NC then call updateNC otherwise open the NC create screen
            if(this.processMode == "update"){
                super.updateNC(defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.siRecordData.businessUnit, this.dataService.getUser().getLoginId(), this.siRecordData.ipsn, this.entryStateParams);
            } else{
                this.createNc();
                //this.navigateToCreate(null, nonconformanceListDto, null, this.entryStateParams);
            }                                    
        // } else {
        //     // If non-serialized then 
        //     // for a single criteria fail, the nc's qty nc is the fail qty of the single criteria. 
        //     if (nonconformanceListDto.defects.length == 1) {
        //         nonconformanceListDto.ncQty = nonconformanceListDto.defects[0].failQty;
        //     } else { //For lot qty > 1, if any failed criteria has failed the entire lot, then the NC's qty NC will be the lot qty. 
        //         let failedFullQty = nonconformanceListDto.defects.some(defect =>{
        //             return defect.failQty == this.siRecordData.lotQty;                     
        //         });
        //         if (failedFullQty) {
        //             nonconformanceListDto.ncQty = this.siRecordData.lotQty;
        //         }
        //     }
        //     this.entryStateParams.businessUnit = this.siRecordData.businessUnit; 
        //     this.entryStateParams.ipsn = this.siRecordData.risn; 
        //     this.navigateToQtySelect(nonconformanceListDto, this.entryStateParams);
        // }
    }

    onclickCancel() { 
        this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', { data: this.entryStateParams.ipDetailEntryStateParameters });  
    }    
    // clickHideWarning(){
    //     $log.info('clickHideWarning');
    //     angular.element('#warningMess').modal('hide');
    // }  

    sortSelectedByCriteria() {
        this.selectedCriteria.sort((a,b) =>{
            let v1 = 0;
            if (a.critCode > b.critCode){
                v1 = 1;
            }
            if (a.critCode < b.critCode){
                v1 = -1;
            }
            if (v1 === 0) {
                let v2 = a.critSN - b.critSN;
                if (v2 === 0) {
                    if(a.critType > b.critType){
                        return 1;
                    }
                    if (a.critType < b.critType){
                        return -1;
                    }
                    return 0;
                } else {
                    return v2;
                }
            } 
            return v1;
        });                  
    } 
    
    createNc() {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.ncListService.getNcTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    angular.element('#NcTypeSelect').modal('show');
                }

            });
    };

    getNcTypeListGridConfigs() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncListService.getNcTypeListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncTypeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                // this.caType = e.component.getSelectedRowsData(0)[0];
                // if(this.caType){
                //     this.getCA(this.caType);
                // }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            if ( gridDoubleClick(e) ) {
                this.ncTypeSelectOkClick();
        }
        }
        gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element('#NcTypeSelect').modal('hide');
                    break;
            }
        }
        return gridConfig;
    }

    ncTypeSelectOkClick() {
        $log.info('Submit NC type');
        let dataGrid = getGridInstance(this.ncTypeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData(0);
        
        if(selectedRows.length > 0){
            // if(this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn){
            //     super.unlockNc(this.domain.getNcData().ncRecord.ncsn);
            // }
            // if (this.ncPwAdmin.allowViewWdPriorToWcl == 'F') {
            //     $('#ncDisposition').hide();
            // }
            let ncType = selectedRows[0];
            this.domain.clear();
            this.domain.setNcType(ncType);
            angular.element('#NcTypeSelect').modal('hide');
            this.saveNcDataToDb();
        }
    }


    saveNcDataToDb(){
            this.ncRecord.ncPn = this.entryStateParams.siRecordData.partNumber;
            this.ncRecord.ncPo = this.entryStateParams.siRecordData.poNumber;
            this.ncRecord.ncLn = this.entryStateParams.siRecordData.lineNumber;
            this.ncRecord.ncSupplier = this.entryStateParams.siRecordData.supplier;
            this.ncRecord.supplier = this.entryStateParams.siRecordData.supplier;
            this.ncRecord.ncReleaseNum =  this.entryStateParams.siRecordData.releaseNumber;
            this.ncRecord.businessUnit = this.userData.businessUnit;
            this.ncRecord.ncType = this.domain.getNcType().typeCode;
            this.ncRecord.ncTypeRev = this.domain.getNcType().typeRev;
            this.ncRecord.ncInspector = this.userData.loginId;
            this.ncRecord.ncDateCreat = this.getCurrentDate();
            this.ncRecord.ncQtyNc = this.selectedCritUnqSerials().length;
            this.ncRecord.ncLotQty = this.selectedfailedCritData.length;
            this.ncRecord.ncQtyInsp = this.selectedfailedCritData.length; // need to discuss
            this.ncRecord.siteCode = this.entryStateParams.siRecordData.siteCode;
            this.ncRecord.customerNumber = this.userData.restrictCustomer;
            this.ncRecord.modLinkSn = this.entryStateParams.siRecordData.risn;
            this.ncRecord.ncRecNum = "SRC"+this.entryStateParams.siRecordData.risn;
            this.ncRecord.ncCommodity = this.entryStateParams.siRecordData.commRefNum;
            this.ncRecord.modLinkFrom = "RI";
            this.ncRecord.stepOrderSub = this.entryStateParams.siRecordData.stepOrderSub;
            this.ncRecord.stepOrder =  this.entryStateParams.siRecordData.stepOrder;
            if(this.ncRecord.ncDateCreat){
                this.ncRecord.ncDateCreat = this.dateToFrmtDate(this.ncRecord.ncDateCreat);
            }else{
                this.ncRecord.ncDateCreat = $('#ncDateCreat').val()? $('#ncDateCreat').val() : null;
            }
            this.ncRecordParams.ncLineList = [];
            this.ncLineCritQtyCalc();
            for(var i=0; i<this.sortcriera.length; i++){
                this.createNcLine(i);
            }
            this.ncRecordParams.nonconformance = angular.copy(this.ncRecord);
            this.ncRecordParams.loginId = this.userData.loginId;
            this.ncRecordParams.businessUnit = this.userData.businessUnit;
            this.ncRecordParams.isNcCreating = true;
            this.ncRecordParams.createFromSi = true;
            if(this.isNcCreating){
                this.ncRecordParams.isSerialized = true
                this.ncRecordParams.isLotControlled = false
            }
            this.ncRecordParams.serialMaster = [];
            let uniqueSerials = this.selectedCritUnqSerials();
            for(var i=0; i<this.selectedCritUnqSerials().length; i++){
                this.serialMasterList(uniqueSerials[i]);
            }
            this.ncRecordParams.serialCreate = [];
            this.ncRecordParams.defects = [];
            for(var i=0; i<this.selectedfailedCritData.length; i++){
               this.serialCreateList(i);
               this.createNcDefects(i);
            }
            // if(cleanup){
            //     if(!ncRecordParams.isNcCreating){
            //         super.saveAndCleanup(ncRecordParams, cleanup);                    
            //     }
            // }else{
                this.sfeTestInspectNcCreateService.createNcFromSi(this.ncRecordParams)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element('#warningMess').modal('show');
                        } else {
                            let reqParams = {
                                ncnumber:data.nonconformance.ncnumber,
                                loginId:this.userData.loginId,
                                businessUnit:this.userData.businessUnit,
                                ncsn: data.nonconformance.ncsn,
                                siteCode: this.ncRecord.siteCode,
                                supplierNumber: this.ncRecord.ncSupplier,
                                securityGroups: this.userData.securityGroups
                            }
                            this.sfeTestInspectNcCreateService.getNcRecord(reqParams).
                                then(ncData => {
                                    if(ncData.message){
                                        this.warningMessage = ncData.message;
                                        angular.element('#warningMess').modal('show');
                                    }else{
                                        this.dataService.setNcData(ncData);
                                        this.ncRecord = ncData.ncRecord;
                                        this.$state.go('app.nonconformance.ncdiscrepancy');
                                    }
                                })
                    }
                });
        }

    getCurrentDate(){
        let currentDate = new Date();
        return currentDate;
    }

    selectedCritUnqSerials(){
        let serials = [];
        for(var i=0; i<this.selectedfailedCritData.length; i++){
            let serial = this.selectedfailedCritData[i].serialNumber;
            serials.push(serial);
        }
        return serials.reduce(function(a,b){if(a.indexOf(b)<0)a.push(b);return a;},[]);      
    }

    selectedUnqCriterias(){
        let criterias = [];
        for(var i=0; i<this.selectedfailedCritData.length; i++){
            let criteria = this.selectedfailedCritData[i].critCode;
            criterias.push(criteria);
        }
        return criterias.reduce(function(a,b){if(a.indexOf(b)<0)a.push(b);return a;},[]);  
    }

    ncLineCritQtyCalc(){
        let criterias = [];
        for(var i=0; i<this.selectedfailedCritData.length; i++){
            let criteria = this.selectedfailedCritData[i].critCode;
            criterias.push(criteria);
        }
        let criteraObj = { };
        for (var i = 0, j = criterias.length; i < j; i++) {
           if (criteraObj[criterias[i]]) {
            criteraObj[criterias[i]]++;
           }
           else {
            criteraObj[criterias[i]] = 1;
           } 
        }

        this.sortcriera = [],
        this.sortcrieraQty = [];
        for (var property in criteraObj) {
            this.sortcriera.push(property);
            this.sortcrieraQty.push(criteraObj[property]);
        }
    }

    createNcLine(i) {
        $log.info('createNcLine');

            let currentNumber = i;
            this.ncLineItem =
                {
                    "ncsn": this.ncRecord.ncsn,
                    "ncLetter": this.getLetterFromNumber(currentNumber),
                    "lineQty": this.sortcrieraQty[i],
                    "causeCode":'',
                    "critCode":this.selectedfailedCritData[i].critCode,
                    "disposition":'',
                    "defectCode": this.selectedfailedCritData[i].defectCode,
                    "nclineMtsn":this.selectedfailedCritData[i].resultMtsn,
                    "ncDesc": this.selectedfailedCritData[i].result,
                    "loginid":null,
                    "ndate":null,
                    "canumber":'',
                    "ncLetterOrd":0,
                    "popupComplete":'F',
                    "defectQty": this.sortcrieraQty[i],
                    "attachmentGrp":this.selectedfailedCritData[i].ncDiscrepancyAttachmentGrp,
                    "businessUnit":this.userData.businessUnit,
                    "defectLocation":'',
                    "complainCode":'',
                    "revision":1,
                    "isTextRevised":'F',
                    "dispPn":'',
                    "dispPnSn":'',
                    "childDocNcsn":0,
                    "processCode":'',
                    "isPopupRevised":'F',
                    "isAttachmentRevised":'F',
                    "detailTaskPlanReq":this.ncType.activateDis == 'F'? this.ncType.activateTaskPlanningDis:'F',
                    "isLetterDeleted":'F',
                    "referenceDesignator":null,
                    "investigationMtsn":0,
                    "attachmentGrpInvestigation":0,
                    "isInvestTextRevised":'F',
                    "isInvestAttachmentRevised":'F',
                    "modLinkFrom":'RI',
                    "modLinkSn":this.entryStateParams.siRecordData.risn
                };
            // if(this.ncType.autofillNcdescWithSummary == 'T' && this.ncLineItem.ncLetter == 'A'){
            //     this.ncLineItem.ncDesc = this.ncRecord.ncSummary;
            //     this.ncLineItem.isTextRevised = 'T'
            // }
            // if(this.ncType.forceCcPre){
            //     this.ncLineItem.causeCode = this.ncType.forceCcPre
            // }
            // if(this.ncType.forceDisPre){
            //     this.ncLineItem.disposition = this.ncType.forceDisPre
            // }
            // if(this.ncType.forceProcessPre){
            //     this.ncLineItem.processCode = this.ncType.forceProcessPre
            // // }
            // this.getAllocatedBasedOnLetter(); 
            this.ncRecordParams.ncLineList.push(this.ncLineItem);
            // this.scope.letterHighest = this.ncLineItem.ncLetter;
            // this.updateViews();
              
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    serialMasterList(serial){
        let param = {
            "businessUnit": this.userData.businessUnit,
            "serialNumber": serial,
            "quantity": '1',
            "modLinkFrom": 'RI',
            "receiverNum": "SRC"+this.entryStateParams.siRecordData.risn
        }        
        this.ncRecordParams.serialMaster.push(param);     
    }

    serialCreateList(i){
        let serial = this.selectedfailedCritData[i].serialNumber;
        let critCode = this.selectedfailedCritData[i].critCode;
        for(var j=0; j<this.ncRecordParams.ncLineList.length; j++){
            if(critCode == this.ncRecordParams.ncLineList[j].critCode){
                var letter = this.ncRecordParams.ncLineList[j].ncLetter;
                let param = {
                    "ncsn":this.ncRecord.ncsn,
                    "businessUnit": this.userData.businessUnit,
                    "serialNumber": serial,
                    "ncLetter": letter,
                }
                this.ncRecordParams.serialCreate.push(param);
                break;
            }

        }

    }

    createNcDefects(i) {
        $log.info('createNcDefects');

            let currentNumber = i;
            this.ncdefects =
                {
                    "ncsn": this.ncRecord.ncsn,
                    "critCode":this.selectedfailedCritData[i].critCode,
                    "critSN": this.selectedfailedCritData[i].critSn,
                    "critType": this.selectedfailedCritData[i].critType,
                    "defectCode": this.selectedfailedCritData[i].defectCode,
                    "modLinkFrom":'RI',
                    "modLinkSn":this.entryStateParams.siRecordData.risn
                };

            this.ncRecordParams.defects.push(this.ncdefects);              
    }
    

}

export default SourceNcCriteriaSelectController;