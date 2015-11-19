'use strict';
class NccriteriaselectController {
    constructor() {
    
        this.name = 'nccriteriaselect';

        this.onclickCancel = () => {
            console.log('Cancel Onclick');
            location.href = '#ipinspection';
        };
        this.onclickCreateNC = () => {
            console.log('Create NC Onclick');
            alert('Creating NC!');
        };

        this.gridDataSourceConfiguration = {
            store: [
                {
                    Select: true,
                    CriteriaCode: 'Attrib 1',
                    Description: 'Some Description',
                    Quantity: 1,
                    SerialNumber: 'GE12447',
                    LotCode: '',
                    PartNumber: "Something"
                },
                {
                    Select: true,
                    CriteriaCode: 'Attrib 2',
                    Description: 'Some Description',
                    Quantity: 2,
                    SerialNumber: 'GE124547',
                    LotCode: '',
                    PartNumber: "Something"
                },
                {
                    Select: true,
                    CriteriaCode: 'Attrib 3',
                    Description: 'Some Description',
                    Quantity: 3,
                    SerialNumber: 'GE12450',
                    LotCode: '',
                    PartNumber: "Something"
                }
            ]
        };
    }

    get gridConfiguration() {

        let result = {
            dataSource: this.gridDataSourceConfiguration,
            columns: [
                'Select', 'CriteriaCode', 'Description', 'Quantity', 'SerialNumber', 'LotCode',
                { dataField: 'PartNumber', visible: false }
            ],
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            headerFilter: {
                visible: true,
            },
            paging: {
                pageSize: 8
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            }
        };

        return result;
    }
}


export default NccriteriaselectController;
