'use strict';
class IpinspectionController {
    constructor() {
        this.name = 'ipinspection';
        this.hidden = true;
        this.navToIpInspectionDetail = () => {
            location.href = "#ipinspectiondetail";
        }
        this.onclickHideShow = () => {
            console.log('HideShow Onclick');
            var dataGrid = $('#gridContainer').dxDataGrid('instance');
            if (this.hidden) {
                dataGrid.showColumnChooser();
            }
            else {
                dataGrid.hideColumnChooser();
            }
            this.hidden = !this.hidden;
        };

        this.gridDataSourceConfiguration = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    SequenceNumber: 11234,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 1,
                    DateStarted: '8/15/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12447',
                    SequenceNumber: 11235,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 2,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12448',
                    SequenceNumber: 11236,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 3,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '34f778',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12449',
                    SequenceNumber: 11237,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: 4,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12450',
                    SequenceNumber: 11238,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '24f5',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12451',
                    SequenceNumber: 11239,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 2,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12452',
                    SequenceNumber: 11240,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 3,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: 'ghj5644',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12453',
                    SequenceNumber: 11241,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 4,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '6deg',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12454',
                    SequenceNumber: 11242,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 5,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345df',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12455',
                    SequenceNumber: 11243,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 2,
                    SubStepOrder: 6,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345345d',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12456',
                    SequenceNumber: 11244,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 3,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '124',
                    Description: 'Some Description'
                }
            ]
        };
    }

    get gridConfiguration() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber',
            },{
                alignment: "center",
                dataField: 'SequenceNumber',
            },{
                alignment: "center",
                dataField: 'Status',
            },{
                alignment: "center",
                dataField: 'Operation',
            },{
                alignment: "center",
                dataField: 'StepOrder',
            },{
                alignment: "center",
                dataField: 'SubStepOrder',
            },{
                alignment: "center",
                dataField: 'DateStarted',
            },{
                alignment: "center",
                dataField: 'StartedBy',
            },{
                alignment: "center",
                dataField: 'DateCompleted',
            },{
                alignment: "center",
                dataField: 'CompletedBy',
            },
            
            //  [
            //     'SerialNumber', 'SequenceNumber', 'Status', 'Operation', 'StepOrder',
            //     'SubStepOrder', 'DateStarted', 'StartedBy', 'DateCompleted', 'CompletedBy',
            //     { dataField: 'PartNumber', visible: false },
            //     { dataField: 'Description', visible: false }
            // ],
        ];
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,            
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true,
            },
            rowAlternationEnabled: true,
            rowClick: function (selecteditems) {
                location.href = '#ipinspectiondetail'
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true,
        };

        return result;
    }
}
export default IpinspectionController;
