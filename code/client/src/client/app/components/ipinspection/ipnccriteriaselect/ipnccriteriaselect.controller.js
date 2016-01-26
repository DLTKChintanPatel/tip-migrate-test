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
        
        this.failedCriteria = $stateParams.data.failedCriteria;
        this.ipRecordData = $stateParams.data.ipRecordData;
        this.gridConfiguration = this.getGridConfiguration();
        this.selectedCriteria = null;
        this.hasSelected = false;
    }

    getGridConfiguration() {

        var gridColumns = [
            {
                caption: 'Criteria Code',
                alignment: "center",
                dataField: 'critCode',
                sortIndex: 1,
                sortOrder: "asc"
            },
            {
                caption: 'Description',
                alignment: "center",
                dataField: 'critDesc'
            }, {
                caption: 'Quantity',
                alignment: "center",
                dataField: 'failQty'
            }, {
                caption: 'Serial Number',
                alignment: "center",
                dataField: 'serialNumber',
                sortIndex: 0,
                sortOrder: "asc"
            }, {
                caption: 'Defect Code',
                alignment: "center",
                dataField: 'defectCode'
            }
        ];

        let result = {
            columns: gridColumns,
            dataSource: this.failedCriteria,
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
        this.selectedCriteria = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        $log.info('Selected Criteria: ' + this.selectedCriteria);
        
        if(this.selectedCriteria.length > 0){            
            let serials = [];
            this.selectedCriteria.forEach(row =>{
                if(row.serialNumber.length > 0){
                    serials.push(row.serialNumber)                    
                }
            });
            serials = lodash.uniq(serials);
            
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
                        return (r.critCode === row.critCode) && (r.critSN === row.critSN) && (r.critType === row.critType) && (r.serialNumber.length > 0)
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
            uniqueCriteriaList.forEach(row =>{
                const critRows = 
                defects.push({
                    defectCode: row.defectCode,
                    failQty: row.failQty,
                    instructions: row.instructions,
                    defectLocation: "",
                    remarks: row.result,
                    measurementText: "",
                    loginId: this.ipRecordData.loginId,
                    modLinkFrom: "IP",
                    modLinkSn: this.ipRecordData.ipsn,
                    serials: row.serials                        
                })
            })
            const nonconformanceListDto = {
                modLinkSn: this.ipRecordData.ipsn,
                modLinkFrom: "IP",
                ncType: "PD",
                traceableElements: traceableElements,
                defects: defects
            }
            this.navigateToCreate(null, nonconformanceListDto, null);            
        }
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