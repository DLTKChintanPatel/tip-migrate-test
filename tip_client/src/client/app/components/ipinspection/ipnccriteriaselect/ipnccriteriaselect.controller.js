/* global critCode */
'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../../nonconformance/nonconformance.controller';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';
import { gridSelectRows ,gridSelectAll, gridDeselectRows, gridGetSelectedRowKeys} from '../../grid/grid.controller';
const REST = new WeakMap();

class IpnccriteriaselectController extends NonConformanceController {
    constructor(dataService, $state, $stateParams, $q, domain, $scope) {
        super('ipnccriteriaselect', dataService, $state, $q, $scope);
		this.gridContainer = 'gridContainer';

        REST.set(this, dataService);  
        this.dataService = dataService;
        this.entryStateParams = $stateParams.data;
        this.ipRecordData = $stateParams.data.ipRecordData;
        this.measurementRows = $stateParams.data.measurementRows;
        this.failedCriteria = $stateParams.data.failedCriteria;
        //mwi 6/6/2016 #31965 - added new parameters
        this.processMode = $stateParams.data.processMode;
        this.ncStatus = $stateParams.data.ncStatus;
        this.ncNumber = $stateParams.data.ncNumber; 
        this.saveMode = $stateParams.data.saveMode;
        //mwi 6/6/2016 #31965 - if we are in update mode, change the caption of the Create Nc button
        if(this.processMode == "update"){
            document.getElementById('createOrUpdateNc').textContent = "Update Nc";    
        }
        //If we are looping back from NC Create, exculde NCs already used. 
        let unUsed = this.failedCriteria.filter(row =>{
            return row.consumed === false;
        });
        this.failedCriteria = unUsed;
        this.store = {};
        this.selectedCriteria = [];
        this.hasSelected = false;
        this.isSerialized = this.ipRecordData.isSerialized; //view is not shown if isSerialized is false. 

        this.gridConfiguration = this.getGridConfiguration();    

        super.activate();

        if (!this.isSerialized) {  //For Non-serialized W/O all criteria are used to generate the NC.
            this.entryStateParams.allCriteriaUsed = true; 
            this.selectedCriteria = angular.merge([], this.failedCriteria);
            this.generateNC();
        } else {
            //JPC 3/14/16 ID#32159 Had to use this timeout solution with dxdatagrid version 15.2.5 and 15.2.7. With 15.2.4 the onInitialized event was used. 
            setTimeout(()=>{
                gridSelectAll(this.gridContainer);
                // $("#gridContainer").dxDataGrid('instance').selectAll();                       
            }, 250);             
        }   
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        // console.log(this.vari[0]); 
         
    }
    
    getGridConfiguration() {

        var gridColumns = [
            {
                caption: 'Serial Number',
                alignment: "center",
                dataField: 'serialNumber',
                sortIndex: 0,
                sortOrder: "asc",
                visible: this.isSerialized               
            }, {
                caption: 'Criteria Code',
                alignment: "center",
                dataField: 'critCode',
                sortIndex: 1,
                sortOrder: "asc"
            }, {
                caption: 'Description',
                alignment: "center",
                dataField: 'critDesc'
            }, {
                caption: 'Quantity',
                alignment: "center",
                dataField: 'failQty'
            }, {
                caption: 'Defect Code',
                alignment: "center",
                dataField: 'defectCode'
            }
        ];

        this.store = new DevExpress.data.ArrayStore({
            data: this.failedCriteria,
            key: this.isSerialized ? "serialNumber" : "critCode"
        });
        let result = new GridController().getGridDefaultConfig();
        result['columns'] = gridColumns;
        result['dataSource'] = this.store;
        result['columnAutoWidth'] = false;
        result['headerFilter'] = {
            visible: true
        };
        result['paging'] = {
            pageSize: 10
        };
        result['onSelectionChanged'] = (e) => {
            $log.info(e);
            this.hasSelected = e.selectedRowsData.length > 0;
            this.selectAllRelated(e);  //JPC 4/7/16 ID#31949
        }
        result['rowAlternationEnabled'] = true;
        result['selection'] = { mode: 'multiple' };
        result['wordWrapEnabled'] =  false;
        // let result = {
        //     columns: gridColumns,
        //     dataSource: this.store,
        //     allowColumnResizing: true,
        //     allowColumnReordering: true,
        //     columnAutoWidth: false,
        //     headerFilter: {
        //         visible: true
        //     },
        //     ////JPC 3/14/16 ID#32159 Works for grid version 15.2.4 but not in 15.2.5 and 7. Replaced with timeout in constructor above. 
        //     // onInitialized: (e) => {
        //     //    e.component.selectAll();
        //     // },
        //     paging: {
        //         pageSize: 10
        //     },
        //     onSelectionChanged: (e) => {
        //         $log.info(e);
        //         this.hasSelected = e.selectedRowsData.length > 0;
        //         this.selectAllRelated(e);  //JPC 4/7/16 ID#31949
        //     },
        //     rowAlternationEnabled: true,
        //     selection: { mode: 'multiple' },
        //     wordWrapEnabled: false
        // };

        return result;
    }
    selectAllRelated(e) {  //JPC 4/7/16 ID#31949 select all criteria and serials related to the currently selected or deselected.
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
            gridSelectRows(this.gridContainer, keys, true);
            // $("#gridContainer").dxDataGrid('instance').selectRows(keys, true);
        } else {
            this.searchRelations(keyList, e.currentDeselectedRowKeys);
            let keys = [];
            keyList.filter(row => {
                if (row.marked) {
                    keys.push(row.serialNumber);
                }
            })
            gridDeselectRows(this.gridContainer, keys, true);
            // $("#gridContainer").dxDataGrid('instance').deselectRows(keys, true);                    
        }
    }
    searchRelations(keyList, snList) {  //JPC 4/7/16 ID#31949 recurse through all relations.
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
        $log.info('Create NC Onclick');
        let selectedKeys = gridGetSelectedRowKeys(this.gridContainer);  //Only gives the Key row. 
        // let selectedKeys = $('#gridContainer').dxDataGrid('instance').getSelectedRowKeys();  //Only gives the Key row. 
        $log.info('Selected key row: ', selectedKeys);
        if (selectedKeys.length > 0) {            
            //Get the rest of the criteria rows from the serial key.
            this.selectedCriteria = []; 
            let crits = []; 
            selectedKeys.forEach(key =>{
                if (this.isSerialized) {
                    crits = this.failedCriteria.filter(row =>{
                        if (row.serialNumber === key) {
                            row.consumed = true; 
                        }
                        return row.serialNumber === key;
                    });
                } else {
                    crits = this.failedCriteria.filter(row =>{
                        if (row.critCode === key) {
                            row.consumed = true; 
                        }
                        return row.critCode === key;
                    });                    
                }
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
        let prevCrit = {};
        var uniqueCriteriaList = [];
        //JPC 4/8/16 ID#31949 Sort criteria by critCode, critSn, and critType so finding unique list works.
        this.sortSelectedByCriteria();
        this.selectedCriteria.forEach(row => {   
            var crit = {
                critCode: row.critCode, 
                critSN: row.critSN, 
                critType: row.critType
            };
            var diff = !angular.equals(crit, prevCrit);
            if (diff){
                prevCrit = crit;
                var currentCriteria = this.selectedCriteria.filter(r =>{
                    return (r.critCode === row.critCode) && (r.critSN === row.critSN) && (r.critType === row.critType) && (r.serialNumber)
                })
                var serials = [];
                if (this.isSerialized) {                    
                    var c = currentCriteria.forEach(r =>{
                        serials.push(r.serialNumber)
                    })
                    serials = lodash.uniq(serials);
                }                                      
                row.serials = serials;
                uniqueCriteriaList.push(row);                     
            }             
        });

        $log.info('GenerateNC, unique Criteria selected: ', uniqueCriteriaList);
        if (this.ipRecordData.ipTypeObj.critInstToNc === 'T') {
            //Get instructions for each unique criteria.
            let insturctionsListRequest = {
                instructions: []
            };            
            //Build the request for each row.  Only one call to the server for all the Instruction memo text.  
            uniqueCriteriaList.forEach(row =>{
                if (row.instructionsMTSN != null && row.instructionsMTSN > 0) {                    
                    let instructionParams = {
                        critType: row.critType,
                        critSN: row.critSN,
                        critCode: row.critCode,
                        critRev: row.critRev,
                        businessUnit: row.originatingBusinessUnit,
                        reqCritApproval: this.ipRecordData.ipSetup.reqCritApproval,
                        memoRequestDTO: {
                            rStatus: 'A',
                            mtsn: row.instructionsMTSN,
                            moduleType: 'IP'
                        }
                    };
                    insturctionsListRequest.instructions.push(instructionParams);
                };
            });
            //Call server using insturctionsListRequest.
            this.dataService.getIPInstructionsTextList(insturctionsListRequest).then(response =>{
                if (response.data.message) {
                    this.warningMessage = response.message;
                    angular.element('#warningMess').modal('show');                    
                } else {
                    this.createNC(uniqueCriteriaList, response.data);                        
                }
            });                                
        } else {
            this.createNC(uniqueCriteriaList, null);
        }
    }    
    createNC(uniqueCriteriaList, instructionsList){
        //JPC 4/7/16 ID#31949 If all criteria are used then complete the IP.  Nonserialized is handled in ncQtySelect.
        //mwi 6/6/2106 #31965 - added check for allCriteriaProcessed - we only want to run this code if we have populated all the criteria in the inspection
        if (this.isSerialized && this.entryStateParams.allCriteriaUsed && this.entryStateParams.allCriteriaProcessed) {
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
            const transactSN = lodash.find(this.ipRecordData.serialList, {'serialNum': sn});
            traceableElements.push({
                businessUnit: this.ipRecordData.businessUnit,
                transactSn: 0,
                serialNumber: sn,
                dateCode: null,
                heatCode: null,
                lotCode: null,
                traceCode: null,
                quantity: 1,
                modLinkTransactSn: transactSN.ipTransactSn,
                modLinkFrom: "IP"
            })                            
        })
        
        var defects = [];                
        
        uniqueCriteriaList.forEach(row =>{
            if (instructionsList) {  //null because this.ipRecordData.ipTypeObj.critInstToNc is "F"alse.
                const arow = instructionsList.instructions.filter(textRow =>{
                    return textRow.critType === row.critType && textRow.critSN === row.critSN && textRow.critCode === row.critCode && textRow.critRev === row.critRev;
                })
                row.instructions = "";                
                if(angular.isArray(arow) && arow.length > 0){
                    if (this.ipRecordData.ipTypeObj.critInstHeaderToNc === 'T') {
                        row.instructions = "Criteria Instructions:\n";    
                    }
                    row.instructions = row.instructions.concat(arow[0].text);                        
                }
            } else {
                row.instructions = "";
            }
            let resultText = "";
            if (this.ipRecordData.ipTypeObj.critRmrkToNc === 'T') {
                if (this.ipRecordData.ipTypeObj.critRmrkHeaderToNc ) {
                    resultText = "Remarks:\n";    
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
                loginId: this.ipRecordData.loginId,
                modLinkFrom: "IP",
                modLinkSn: this.ipRecordData.ipsn,
                serials: serials                        
            })
        })
        const nonconformanceListDto = {
            modLinkSn: this.ipRecordData.ipsn,
            modLinkFrom: "IP",
            isSerialized: this.isSerialized,
            lotQty: this.ipRecordData.lotQty,
            ncType: "PD",
            traceableElements: traceableElements,
            defects: defects,
            factoryCode: this.ipRecordData.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
            location: this.ipRecordData.location,
            programCode: this.ipRecordData.programCode,
            workCenter: this.ipRecordData.workCenter,
            contract: this.ipRecordData.contract,
            commRefNum: this.ipRecordData.commRefNum,
            project: this.ipRecordData.project,
            partCriticalityCode: this.ipRecordData.partCriticalityCode,
            drawingRev: this.ipRecordData.drawingRev
        }
        if (this.isSerialized) {
            //mwi 6/6/2016 #31965 - if we are trying to update an NC then call updateNC otherwise open the NC create screen
            if(this.processMode == "update"){
                super.updateNC(defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.ipRecordData.businessUnit, this.dataService.getUser().getLoginId(), this.ipRecordData.ipsn, this.entryStateParams);
            } else{
                this.navigateToCreate(null, nonconformanceListDto, null, this.entryStateParams);
            }                                    
        } else {
            //JPC 4/15/16 ID#32326 If non-serialized then 
            // for a single criteria fail, the nc's qty nc is the fail qty of the single criteria. 
            if (nonconformanceListDto.defects.length == 1) {
                nonconformanceListDto.ncQty = nonconformanceListDto.defects[0].failQty;
            } else { //For lot qty > 1, if any failed criteria has failed the entire lot, then the NC's qty NC will be the lot qty. 
                let failedFullQty = nonconformanceListDto.defects.some(defect =>{
                    return defect.failQty == this.ipRecordData.lotQty;                     
                });
                if (failedFullQty) {
                    nonconformanceListDto.ncQty = this.ipRecordData.lotQty;
                }
            }
            this.entryStateParams.businessUnit = this.ipRecordData.businessUnit; 
            this.entryStateParams.ipsn = this.ipRecordData.ipsn; 
            this.navigateToQtySelect(nonconformanceListDto, this.entryStateParams);
        }
    }
    onclickCancel() {  //JPC 4/7/16 ID#31949
        this.$state.go('app.ipinspection.ipinspectiondetail', { data: this.entryStateParams.ipDetailEntryStateParameters });  
    }    
    clickHideWarning(){
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }  
    sortSelectedByCriteria() {  //JPC 4/6/16 ID#31949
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
}

export default IpnccriteriaselectController;