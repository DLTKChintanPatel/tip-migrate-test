'use strict';
import $log from 'hlog';

class IpnccriteriaselectController {
    constructor($state) {
        this.$state = $state;
                
        this.name = 'ipnccriteriaselect';
        
        this.gridDataSourceConfiguration = {
            store: [
                {
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12447',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124548',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12449',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }, {
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12450',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124551',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12452',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }, {
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12453',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124554',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12455',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }, {
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12456',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124557',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12458',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }, {
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12459',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124560',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12461',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }
            ]
        };
    }

    get gridConfiguration() {


        var gridColumns = [
            {
                alignment: "center",
                dataField: 'CriteriaCode'
            },
            {
                alignment: "center",
                dataField: 'Description'
            }, {
                alignment: "center",
                dataField: 'Quantity'
            }, {
                alignment: "center",
                dataField: 'SerialNumber'
            }, {
                alignment: "center",
                dataField: 'DefectCode'
            }
        ];

        let result = {
            columns: gridColumns,
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 10
            },
            rowAlternationEnabled: true,
            selection: { mode: 'multiple' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ipncCriterialSelectStorage'
            },
            wordWrapEnabled: true
        };

        return result;
    }

    onclickCreateNC() {
        $log.debug('Create NC Onclick');
        this.$state.go('app.nclisting');
        // alert('Creating NC!');
    }
}


export default IpnccriteriaselectController;
