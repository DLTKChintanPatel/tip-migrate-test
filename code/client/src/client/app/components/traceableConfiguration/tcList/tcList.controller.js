'use strict';
import $log from 'hlog';

class TcListController {
    constructor($state, TCListService){
        // 31167: TC Listing screen – HTML
        this.$state = $state;
        this.tclistservice = TCListService;
        this.name = 'tclist';
        this.hidden = true;
        TcListController.prototype.description = "";
        TcListController.prototype.partNumber = "";
        this.getTCList();
        $log.info(this.name + " constructor");
/*        this.gridDataSourceConfiguration = {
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
        */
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
                caption: 'Completed'
            },{
                alignment: "center",
                dataField: 'DeviceApproved',
                caption: 'Approved'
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
            onRowClick: function (e) {
                var component = e.component, prevClickTime = component.lastClickTime;
                component.lastClickTime = new Date();
                if (prevClickTime && (component.lastClickTime - prevClickTime < 300)) {
                    //Double click code
                    console.log('double click');
                    this.vm.$state.go('app.traceableconfiguration.tcdetail');
                }
                else {
                    //Single click code
                    console.log('single click');
                }
            },
            selection: { mode: 'single' },
            onSelectionChanged: function(selectedItems){
                var data = selectedItems.selectedRowsData[0];
                TcListController.prototype.description = data.Description;
                TcListController.prototype.partNumber = data.SerialNumber;
            },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'tcListStorage'
            },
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
    
    getTCList(){
        return this.tclistservice.getTCList().then(data => {
            if(!data.tclist){
                this.gridDataSourceConfiguration = {};
            }
            else if(data.tclist.length == 1){
                this.$state.go('app.traceableconfiguration.tcdetail');
                return;
            }
            else{
                this.gridDataSourceConfiguration = {store: data.tclist};
            }
            this.tcListConfig = this.gridConfiguration;
        });
    }
    
}

export default TcListController;
