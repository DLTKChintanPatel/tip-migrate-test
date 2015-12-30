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
        this.getWOStatus('NonExistingOperation');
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
            this.getWOStatus('SIMPLE IP');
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
