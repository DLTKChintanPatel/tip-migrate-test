'use strict';
class IpinspectionController {
    constructor() {
        this.name = 'ipinspection';
        this.gridDataSourceConfiguration = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    SequenceNumber: 11234,
                    Status: 'Complete',
                    Operation: '',
                    StepOrder: 1,
                    SubStepOrder: '1a',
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
                    SubStepOrder: '1b',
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
                    SubStepOrder: '1c',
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
                    SubStepOrder: '1d',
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
                    SubStepOrder: '2a',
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
                    SubStepOrder: '2b',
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
                    SubStepOrder: '2c',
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
                    SubStepOrder: '2d',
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
                    SubStepOrder: '2e',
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
                    SubStepOrder: '2f',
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
                    SubStepOrder: '3a',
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

        let result = {
            dataSource: this.gridDataSourceConfiguration,
            columns: [
                'SerialNumber', 'SequenceNumber', 'Status', 'Operation', 'StepOrder',
                'SubStepOrder', 'DateStarted', 'StartedBy', 'DateCompleted', 'CompletedBy',
                {dataField: 'PartNumber', visible: false},
                {dataField: 'Description', visible: false}
            ],
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            rowClick: function (selecteditems) {
                location.href='#/showHeader'
            },
            //rowClick: showPayment,
            selection: {mode: 'single'},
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
export default IpinspectionController;
