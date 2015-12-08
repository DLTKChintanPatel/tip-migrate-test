'use strict';
import $log from 'hlog';

class TcListController {
    constructor($log, $state){
        // 31167: TC Listing screen – HTML

        this.$log = $log;
        this.$state = $state;
        this.name = 'tclist';
        this.hidden = true;

        $log.debug(this.name + " constructor");

        this.gridDataSourceConfiguration = {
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
    }

    get gridConfiguration() {

        var gridColumns = [
            {
                alignment: "center",
                dataField: 'SerialNumber',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'Operation',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'ConfigurationComplete',
                caption: 'Configuration Complete'
            },{
                alignment: "center",
                dataField: 'DeviceApproved',
                caption: 'Device Approved'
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
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: function () {
                this.vm.$state.go('app.traceableconfiguration.tcdetail');
            },
            selection: { mode: 'single' },
            //stateStoring: {
            //    enabled: true,
            //    type: 'localStorage',
            //    storageKey: 'tcListStorage'
            //},
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 10
            },
            wordWrapEnabled: true
        };

        return result;
    }
}

export default TcListController;
