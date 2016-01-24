'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpnccriteriaselectController extends IpInspectionController {
    constructor(dataService, $state, $stateParams, $q, ipInspection) {
        super('ipnccriteriaselect', dataService, $state, $stateParams, $q, ipInspection, false);

        this.gridDataSourceConfiguration = this.$stateParams.data;
       
    }

    get gridConfiguration() {

        var gridColumns = [
            {
                caption: 'Criteria Code',
                alignment: "center",
                dataField: 'critCode'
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
                dataField: 'serialNumber'
            }, {
                caption: 'Defect Code',
                alignment: "center",
                dataField: 'defectCode'
            }
        ];

        let result = {
            columns: gridColumns,
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true
            },
            // pager: {
            //     showPageSizeSelector: true,
            //     showNavigationButtons: true,
            //     allowedPageSizes: [5, 10, 20]
            // },
            paging: {
                pageSize: 10
            },
            rowAlternationEnabled: true,
            selection: { mode: 'multiple' },
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'ipncCriterialSelectStorage'
            // },
            wordWrapEnabled: false
        };

        return result;
    }

    onclickCreateNC() {
        $log.info('Create NC Onclick');
        //this.$state.go('app.nonconformance.nclist');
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