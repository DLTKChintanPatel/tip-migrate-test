'use strict';
import $log from 'hlog';

class WostatusController {
	constructor(){
		this.name = 'wostatus';
        this.toggleButtonText = 'Show Current Operation';
        this.toggleLabelText = 'View all Operations';
        this.viewAll = true;
        this.gridDataSourceInspections = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    SequenceNumber: 11234,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 10,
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
                    SequenceNumber: 11234,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12448',
                    SequenceNumber: 11234,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SubStepOrder: 1,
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
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '1234',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12450',
                    SequenceNumber: 11237,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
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
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SubStepOrder: 1,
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
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: 'ghj5644',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12453',
                    SequenceNumber: 11240,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '6deg',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12454',
                    SequenceNumber: 11240,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345df',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12455',
                    SequenceNumber: 11240,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SubStepOrder: 1,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    PartNumber: '345345d',
                    Description: 'Some Description'
                },
                {
                    SerialNumber: 'GE12456',
                    SequenceNumber: 11240,
                    Status: 'C',
                    Operation: 'INSP',
                    StepOrder: 30,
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
        this.gridDataSourceTrace = {
            store: [
                {
                    SerialNumber: 'GE12446',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12447',
					Operation: 'ASBLT',
                    ConfigurationComplete: true,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12448',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: true,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12449',
					Operation: 'ASBLT',
                    ConfigurationComplete: true,
                    DeviceApproved: true,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12450',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12451',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12452',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12453',
					Operation: 'ASBLT',
                    ConfigurationComplete: true,
                    DeviceApproved: true,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12454',
					Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: true,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12455',
					Operation: 'ASBLT',
                    ConfigurationComplete: true,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
                },
                {
                    SerialNumber: 'GE12456',
                    Operation: 'ASBLT',
                    ConfigurationComplete: false,
                    DeviceApproved: false,
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    DateApproved: '8/16/2015',
                    ApprovedBy: 'mjk1234'
				}
            ]
        };
        
        this.gridDataSourceNonconformance = {
            store: [
                    {
                        SerialNumber: 'GE12446',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/15/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12447',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12448',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '34f778',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12449',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12450',
                        NCNumber: 'PD00011234',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/1/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '24f5',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12451',
                        NCNumber: 'PD00011239',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '1234',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12452',
                        NCNumber: 'PD00011240',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/16/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: 'ghj5644',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12453',
                        NCNumber: 'PD00011241',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '6deg',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12454',
                        NCNumber: 'PD00011241',
                        Status: 'CLS',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '8/17/2015',
                        CompletedBy: 'mjk1234',
                        PartNumber: '345df',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12455',
                        NCNumber: 'PD00011242',
                        Status: 'WCL',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '',
                        CompletedBy: '',
                        PartNumber: '345345d',
                        Description: 'Some Description'
                    },{
                        SerialNumber: 'GE12455',
                        NCNumber: 'PD00011244',
                        Status: 'WD',
                        Operation: 'INSP',
                        StepOrder: 10,
                        SubStepOrder: 1,
                        DateStarted: '8/16/2015',
                        StartedBy: 'mjk1234',
                        DateCompleted: '',
                        CompletedBy: '',
                        PartNumber: '124',
                        Description: 'Some Description'
                    }]
               }
     }

    get gridConfigurationNonconformance() {
        
           var gridColumns = [{
                    alignment: "center",
                    dataField: 'SerialNumber'
                },{
                    alignment: "center",
                    dataField: 'NCNumber',
                    caption: 'NC Number'
                },{
                    alignment: "center",
                    dataField: 'Status'
                },{
                    alignment: "center",
                    dataField: 'Operation'
                },{
                    alignment: "center",
                    dataField: 'StepOrder'
                },{
                    alignment: "center",
                    dataField: 'SubStepOrder'
                },{
                    alignment: "center",
                    dataField: 'DateStarted'
                },{
                    alignment: "center",
                    dataField: 'StartedBy'
                },{
                    alignment: "center",
                    dataField: 'DateCompleted'
                },{
                    alignment: "center",
                    dataField: 'CompletedBy'
                }];
                
            let result = {
                columns: gridColumns,
                dataSource: this.gridDataSourceNonconformance,
                wordWrapEnabled: true,
                rowAlternationEnabled: true,
                rowClick: function (selecteditems) {                
                    location.href = '#ncclosure';
                },
                selection: { mode: 'single' },
                stateStoring: {
                    enabled: true,
                    type: 'localStorage',
                    storageKey: 'storage'
                },
                headerFilter: {
                    visible: true
                },
                paging: {
                    pageSize: 2
                },
                pager: {
                    showNavigationButtons: true,
                    allowedPageSizes: [2]
                }
            };
            return result;
    }
 
    get gridConfigurationInspections() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber'
            },{
                alignment: "center",
                dataField: 'SequenceNumber'
            },{
                alignment: "center",
                dataField: 'Status'
            },{
                alignment: "center",
                dataField: 'Operation'
            },{
                alignment: "center",
                dataField: 'StepOrder'
            },{
                alignment: "center",
                dataField: 'SubStepOrder'
            },{
                alignment: "center",
                dataField: 'DateStarted'
            },{
                alignment: "center",
                dataField: 'StartedBy'
            },{
                alignment: "center",
                dataField: 'DateCompleted'
            },{
                alignment: "center",
                dataField: 'CompletedBy'
            }
        ];
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceInspections,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            rowClick: function () {
                location.href = '#ipinspectiondetail';
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            paging: {
                pageSize: 2
            },
            pager: {
                showNavigationButtons: true,
                allowedPageSizes: [2,4]
            },
            wordWrapEnabled: true
        };

        return result;
    }
    
    get gridConfigurationTrace() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber'
            },{
                alignment: "center",
                dataField: 'Operation'
            },{
                alignment: "center",
                dataField: 'ConfigurationComplete'
            },{
                alignment: "center",
                dataField: 'DeviceApproved'
            },{
                alignment: "center",
                dataField: 'DateStarted'
            },{
                alignment: "center",
                dataField: 'StartedBy'
            },{
                alignment: "center",
                dataField: 'DateCompleted'
            },{
                alignment: "center",
                dataField: 'CompletedBy'
            },{
                alignment: "center",
                dataField: 'DateApproved'
            },{
                alignment: "center",
                dataField: 'ApprovedBy'
            }
        ];
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceTrace,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            rowClick: function () {
                location.href = '#tcoperationdetail';
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'storage'
            },
            pager: {
                showNavigationButtons: true,
                allowedPageSizes: [2]
            },
            paging: {
                pageSize: 2
            },
            wordWrapEnabled: true
        };

        return result;
    }
    
     toggleAllCurrent(){
         if (this.viewAll){
            this.toggleButtonText = 'Show All Operations';
            this.toggleLabelText = 'Viewing Current Operations';
         }
         else{
            this.toggleButtonText = 'Show Current Operation';
            this.toggleLabelText = 'Viewing all Operations';
         }
         this.viewAll = !this.viewAll;
     }
}


export default WostatusController;
