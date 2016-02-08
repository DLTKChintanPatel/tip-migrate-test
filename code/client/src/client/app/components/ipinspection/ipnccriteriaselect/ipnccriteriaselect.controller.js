/* global critCode */
'use strict';
import $log from 'hlog';
//import IpInspectionController from '../ipinspection.controller';
import NonConformanceController from '../../nonconformance/nonconformance.controller';
import lodash from 'lodash';

//class IpnccriteriaselectController extends IpInspectionController {
class IpnccriteriaselectController extends NonConformanceController {
    // constructor(dataService, $state, $stateParams, $q, ipInspection) {
    //     super('ipnccriteriaselect', dataService, $state, $stateParams, $q, ipInspection, false);
    constructor(dataService, $state, $stateParams, $q, domain) {
        super('ipnccriteriaselect', dataService, $state, $q, domain);
        this.dataService = dataService;
        this.entryStateParams = $stateParams.data;
        this.ipRecordData = $stateParams.data.ipRecordData;
        this.measurementRows = $stateParams.data.measurementRows;
        this.failedCriteria = $stateParams.data.failedCriteria;
        //If we are looping back from NC Create, exculde NCs already used. 
        let unUsed = this.failedCriteria.filter(row =>{
            return row.consumed === false;
        });
        this.failedCriteria = unUsed;
        this.store = {};
        this.selectedCriteria = null;
        this.hasSelected = false;

        this.gridConfiguration = this.getGridConfiguration();        
    }
    
    getGridConfiguration() {

        var gridColumns = [
            {
                caption: 'Serial Number',
                alignment: "center",
                dataField: 'serialNumber',
                sortIndex: 0,
                sortOrder: "asc"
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
            key: "serialNumber"  //["serialNumber", "critCode"]
        });
        
        let result = {
            columns: gridColumns,
            dataSource: this.store,
            allowColumnResizing: true,
            allowColumnReordering: true,
            columnAutoWidth: false,
            headerFilter: {
                visible: true
            },
            onInitialized: (e) => {
                e.component.selectAll();
            },
            paging: {
                pageSize: 10
            },
            onSelectionChanged: (e) => {
                $log.info(e);
                this.hasSelected = e.selectedRowsData.length > 0;
            },
            rowAlternationEnabled: true,
            selection: { mode: 'multiple' },
            wordWrapEnabled: false
        };

        return result;
    }

    onclickCreateNC() {
        $log.info('Create NC Onclick');
        let selectedKeys = $('#gridContainer').dxDataGrid('instance').getSelectedRowKeys();  //Only gives the Key row. 
        $log.info('Selected key row: ', selectedKeys);       
        if (selectedKeys.length > 0) {            
            //Get the rest of the criteria rows from the serial key.
            this.selectedCriteria = [];  
            selectedKeys.forEach(key =>{
                const crits = this.failedCriteria.filter(row =>{
                    if (row.serialNumber === key) {
                        row.consumed = true; 
                    }
                    return row.serialNumber === key;
                });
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
            $log.info('Selected Criteria: ', this.selectedCriteria);                   
            //Get each criteria as a NC Defect letter. 
            let prevCrit = {};
            var uniqueCriteriaList = [];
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
                    var c = currentCriteria.forEach(r =>{
                        serials.push(r.serialNumber)
                    })
                    serials = lodash.uniq(serials);                                      
                    row.serials = serials;                                           
                    uniqueCriteriaList.push(row);                     
                }             
            });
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
                            businessUnit: row.businessUnit,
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
                    this.createNC(uniqueCriteriaList, response.data);
                });                                
            } else {
                this.createNC(uniqueCriteriaList, null);                
            }
        }
    }
    createNC(uniqueCriteriaList, instructionsList){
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
                if(angular.isArray(arow)){
                    if (this.ipRecordData.ipTypeObj.critInstHeaderToNc === 'T') {
                        row.instructions = "\n\nCriteria Instructions:\n";    
                    }
                    row.instructions = row.instructions.concat(arow[0].text);                        
                }
            } else {
                row.instructions = "";
            }
            let resultText = "";
            if (this.ipRecordData.ipTypeObj.critRmrkToNc === 'T') {
                if (this.ipRecordData.ipTypeObj.critRmrkHeaderToNc ) {
                    resultText = "\n\nRemarks:\n";    
                }
                resultText = resultText.concat(row.result);
            }
            let serials = null;
            serials = row.serials;  //Pass serials for A or V measurementType. 
            var critHeader = "";
            if (row.measurementType === 'V'){
//                serials = row.serials;
                critHeader = "Criteria Code: ".concat(row.critCode).concat(" | Criteria Description: ")
                    .concat(row.critDesc).concat(" | Min: ").concat(row.spec_min).concat(" | Target: ").concat(row.target)
                    .concat(" | Max: ").concat(row.specMax).concat("\n");
                let measurements = this.measurementRows.filter( c => {
                    return c.critCode === row.critCode && c.critSN === row.critSN && c.critType === row.critType;                    
                })
                measurements.forEach(m =>{
                    critHeader = critHeader.concat("SN: ").concat(m.serialNumber).concat(" | Piece: ").concat(m.piece)
                        .concat(" |  Variable: ").concat(m.measure).concat("\n");
                })
            }
            defects.push({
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
            ncType: "PD",
            traceableElements: traceableElements,
            defects: defects
        }
        this.navigateToCreate(null, nonconformanceListDto, null, this.entryStateParams);                        
    }
}

export default IpnccriteriaselectController;

    //     this.gridDataSourceConfiguration = {
    //         store: [
    //             {
    //                 CriteriaCode: 'ATTRIB 1',
    //                 Description: 'Pass/Fail Attribute 1',
    //                 Quantity: 1,
    //                 SerialNumber: 'GE12447',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'VARM 2',
    //                 Description: 'Variable Measure 1',
    //                 Quantity: 2,
    //                 SerialNumber: 'GE124548',
    //                 DefectCode: 'DIM',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'ATTRIB 3',
    //                 Description: 'Some Description',
    //                 Quantity: 3,
    //                 SerialNumber: 'GE12449',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             }, {
    //                 CriteriaCode: 'ATTRIB 1',
    //                 Description: 'Pass/Fail Attribute 1',
    //                 Quantity: 1,
    //                 SerialNumber: 'GE12450',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'VARM 2',
    //                 Description: 'Variable Measure 1',
    //                 Quantity: 2,
    //                 SerialNumber: 'GE124551',
    //                 DefectCode: 'DIM',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'ATTRIB 3',
    //                 Description: 'Some Description',
    //                 Quantity: 3,
    //                 SerialNumber: 'GE12452',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             }, {
    //                 CriteriaCode: 'ATTRIB 1',
    //                 Description: 'Pass/Fail Attribute 1',
    //                 Quantity: 1,
    //                 SerialNumber: 'GE12453',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'VARM 2',
    //                 Description: 'Variable Measure 1',
    //                 Quantity: 2,
    //                 SerialNumber: 'GE124554',
    //                 DefectCode: 'DIM',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'ATTRIB 3',
    //                 Description: 'Some Description',
    //                 Quantity: 3,
    //                 SerialNumber: 'GE12455',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             }, {
    //                 CriteriaCode: 'ATTRIB 1',
    //                 Description: 'Pass/Fail Attribute 1',
    //                 Quantity: 1,
    //                 SerialNumber: 'GE12456',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'VARM 2',
    //                 Description: 'Variable Measure 1',
    //                 Quantity: 2,
    //                 SerialNumber: 'GE124557',
    //                 DefectCode: 'DIM',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'ATTRIB 3',
    //                 Description: 'Some Description',
    //                 Quantity: 3,
    //                 SerialNumber: 'GE12458',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             }, {
    //                 CriteriaCode: 'ATTRIB 1',
    //                 Description: 'Pass/Fail Attribute 1',
    //                 Quantity: 1,
    //                 SerialNumber: 'GE12459',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'VARM 2',
    //                 Description: 'Variable Measure 1',
    //                 Quantity: 2,
    //                 SerialNumber: 'GE124560',
    //                 DefectCode: 'DIM',
    //                 PartNumber: "Something"
    //             },
    //             {
    //                 CriteriaCode: 'ATTRIB 3',
    //                 Description: 'Some Description',
    //                 Quantity: 3,
    //                 SerialNumber: 'GE12461',
    //                 DefectCode: 'ASSY',
    //                 PartNumber: "Something"
    //             }
    //         ]
    //     };