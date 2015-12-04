'use strict';
import $log from 'hlog';

class TcListController {
    constructor($log, $state){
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
            dataSource: this.gridDataSourceConfiguration,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: function () {
                this.vm.$log.debug("onRowClick");
                this.vm.$state.go("traceableconfiguration.tcdetail");
                //location.href = '#tcoperationdetail';
            },
            selection: { mode: 'single' },
            //stateStoring: {
            //    enabled: true,
            //    type: 'localStorage',
            //    storageKey: 'storage'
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
