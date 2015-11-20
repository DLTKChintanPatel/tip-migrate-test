'use strict';
class NccriteriaselectController {
    constructor() {

        this.name = 'nccriteriaselect';
        this.onclickCreateNC = () => {
            console.log('Create NC Onclick');
            // alert('Creating NC!');
        };

        this.gridDataSourceConfiguration = {
            store: [
                {
                    Select: true,
                    CriteriaCode: 'ATTRIB 1',
                    Description: 'Pass/Fail Attribute 1',
                    Quantity: 1,
                    SerialNumber: 'GE12447',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                },
                {
                    Select: true,
                    CriteriaCode: 'VARM 2',
                    Description: 'Variable Measure 1',
                    Quantity: 2,
                    SerialNumber: 'GE124547',
                    DefectCode: 'DIM',
                    PartNumber: "Something"
                },
                {
                    Select: true,
                    CriteriaCode: 'ATTRIB 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12450',
                    DefectCode: 'ASSY',
                    PartNumber: "Something"
                }
            ]
        };
    }

    get gridConfiguration() {

        let result = {            
            columns: [
                'Select', 'CriteriaCode', 'Description', 'Quantity', 'SerialNumber', 'DefectCode',
                { dataField: 'PartNumber', visible: false }
            ],
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true,
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 8
            },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            wordWrapEnabled: true,
        };

        return result;
    }
}


export default NccriteriaselectController;
