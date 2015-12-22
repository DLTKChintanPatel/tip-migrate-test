'use strict';
import $log from 'hlog';

class WostatusController {
    constructor($log, WOStatusService, $stateParams){
        // 31171: WO Status screen – HTML
        $log.info('WOStatusService',WOStatusService);
        this.$stateParams = $stateParams;
        this.name = 'wostatus';
        this.wostatusservice = WOStatusService;
        this.toggleButtonText = 'Show Current Operation';
        this.toggleLabelText = 'View all Operations';
        this.viewAll = true;
        this.getWOStatus('SIMPLE IP');
        /*this.gridDataSourceInspections = {
            store: [
                {
                    SerialNumber: 'GE12446',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SequenceNumber: 11234,
                    Status: 'C',
                    DateStarted: '8/15/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000001',
                    NcStatus: 'WCL'
                },
                {
                    SerialNumber: 'GE12447',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SequenceNumber: 11234,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000002',
                    NcStatus: 'WPD'
                },
                {
                    SerialNumber: 'GE12448',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SequenceNumber: 11234,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000003',
                    NcStatus: 'WPD'
                },
                {
                    SerialNumber: 'GE12449',
                    Operation: 'INSP',
                    StepOrder: 10,
                    SequenceNumber: 11237,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000004',
                    NcStatus: 'WPD'
                },
                {
                    SerialNumber: 'GE12450',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SequenceNumber: 11237,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000005',
                    NcStatus: 'WPD'
                },
                {
                    SerialNumber: 'GE12451',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SequenceNumber: 11239,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000006',
                    NcStatus: 'WPD'
                },
                {
                    Operation: 'INSP',
                    StepOrder: 20,
                    SerialNumber: 'GE12452',
                    SequenceNumber: 11240,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000007',
                    NcStatus: 'CLS'
                },
                {
                    SerialNumber: 'GE12453',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SequenceNumber: 11240,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000008',
                    NcStatus: 'CLS'
                },
                {
                    SerialNumber: 'GE12454',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SequenceNumber: 11240,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000009',
                    NcStatus: 'WPD'
                },
                {
                    SerialNumber: 'GE12455',
                    Operation: 'INSP',
                    StepOrder: 20,
                    SequenceNumber: 11240,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000010',
                    NcStatus: 'NEW'
                },
                {
                    SerialNumber: 'GE12456',
                    Operation: 'INSP',
                    StepOrder: 30,
                    SequenceNumber: 11240,
                    Status: 'C',
                    DateStarted: '8/16/2015',
                    StartedBy: 'mjk1234',
                    DateCompleted: '8/16/2015',
                    CompletedBy: 'mjk1234',
                    LinkedNc: 'NC000011',
                    NcStatus: 'NEW'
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
               */
     }

    get gridConfigurationNonconformance() {
        var gridColumns = [{
                alignment: "center",
                dataField: 'SerialNumber',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'Operation',
                caption: 'Operation Code'
            },{
                alignment: "center",
                dataField: 'StepOrder',
                caption: 'Step Order'
            },{
                alignment: "center",
                dataField: 'NCNumber',
                caption: 'NC Number'
            },{
                alignment: "center",
                dataField: 'Status',
                caption: 'Status'
            },{
                alignment: "center",
                dataField: 'DateStarted',
                caption: 'Date Started'
            },{
                alignment: "center",
                dataField: 'StartedBy',
                caption: 'Author'
            },{
                alignment: "center",
                dataField: 'DateCompleted',
                caption: 'Date Completed'
            },{
                alignment: "center",
                dataField: 'CompletedBy',
                caption: 'Completed By'
            }];

            let result = {
                // allowColumnReordering: true,
                // allowColumnResizing: true,
                columns: gridColumns,
                dataSource: this.gridDataSourceNonconformance,
                headerFilter: {
                    visible: true
                },
                rowAlternationEnabled: true,
                onRowClick: function (selecteditems) {
                    location.href = '#app/nonconformance/ncclosure';
                },
                selection: { mode: 'single' },
                stateStoring: {
                    enabled: true,
                    type: 'localStorage',
                    storageKey: 'wo_noncon'
                },
                paging: {
                    pageSize: 2
                },
                pager: {
                    showNavigationButtons: true,
                    allowedPageSizes: [2]
                },
                wordWrapEnabled: true
            };
            return result;
    }

    get gridConfigurationInspections() {

        var gridColumns = [
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: 'Serial Number'
            },{
                alignment: 'center',
                dataField: 'operationCode',
                caption: 'Operation Code'
            },{
                alignment: 'center',
                dataField: 'stepOrder',
                caption: 'Step Order'
            },{
                alignment: 'center',
                dataField: 'SequenceNumber',
                caption: 'Sequence Number'
            },{
                alignment: 'center',
                dataField: 'ncStatus',
                caption: 'Status'
            },{
                alignment: 'center',
                dataField: 'DateStarted',
                caption: 'Date Started'
            },{
                alignment: 'center',
                dataField: 'startedBy',
                caption: 'Started By'
            },{
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed'
            },{
                alignment: 'center',
                dataField: 'CompletedBy',
                caption: 'Completed By'
            },{
                alignment: 'center',
                dataField: 'ncNumber',
                caption: 'Linked NC'
            },{
                alignment: 'center',
                dataField: 'ncStatus',
                caption: 'NC Status'
            }
        ];
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            dataSource: this.gridDataSourceInspections,
            headerFilter: { visible: true },
            rowAlternationEnabled: true,
            onRowClick: function () {
                location.href = '#app/ipinspectiondetail';
            },
            selection: { mode: 'single' },
            stateStoring: { enabled: true,
                            type: 'localStorage',
                            storageKey: 'wo_insp' },
            paging: { pageSize: 2 },
            pager: { showNavigationButtons: true,
                     allowedPageSizes: [2] },
            wordWrapEnabled: true
        };

        return result;
    }

    get gridConfigurationTrace() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'ConfigurationComplete',
                caption: 'Completed'
            },{
                alignment: "center",
                dataField: 'DeviceApproved',
                caption: 'Approved'
            },{
                alignment: "center",
                dataField: 'Operation',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'DateApproved',
                caption: 'Date Revised'
            },{
                alignment: "center",
                dataField: 'ApprovedBy',
                caption: 'Revised By'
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
            onRowClick: function () {
                location.href = '#app/traceableconfiguration/tcdetail';
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'wo_trace'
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
            this.getWOStatus('SIMPLE IP');
         }
         else{
            this.toggleButtonText = 'Show Current Operation';
            this.toggleLabelText = 'Viewing all Operations';
            this.getWOStatus('');
         }
         this.viewAll = !this.viewAll;
     }
     getWOStatus(operation){
         return this.wostatusservice.getWOStatus(operation).then(data => {
             this.gridDataSourceInspections = {store: data.ip};
             this.gridDataSourceNonconformance = {store: data.nc};
             this.gridDataSourceTrace = {store: data.tc};
             this.gridIpInspectConfig = this.gridConfigurationInspections;
             this.gridNonconformanceConfig = this.gridConfigurationNonconformance;
             this.gridSourceTraceConfig = this.gridConfigurationTrace;
            $("#gridContainerInsp").dxDataGrid("instance").refresh();             
         });
     }
}


export default WostatusController;
