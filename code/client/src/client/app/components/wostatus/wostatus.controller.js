'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class WostatusController extends ComponentController {
    constructor (dataService, $state, $stateParams, $q, WOStatusService){
        super('wostatus', dataService, $state, $q);
    
    // constructor($log, WOStatusService, $stateParams){
        // 31171: WO Status screen – HTML
        $log.info('WOStatusService',WOStatusService);
        this.$stateParams = $stateParams;
        this.name = 'wostatus';
        this.wostatusservice = WOStatusService;
        this.toggleButtonText = 'Show Current Operation';
        this.toggleLabelText = 'View all Operations';
        this.viewAll = true;
        this.gridIpInspectConfig = this.gridConfigurationInspections;
        this.gridNonconformanceConfig = this.gridConfigurationNonconformance;
        this.gridSourceTraceConfig = this.gridConfigurationTrace;
        
        this.getWOStatus(this.getUser().getUserData());
     }

    get gridConfigurationNonconformance() {
        var gridColumns = [{
                alignment: "center",
                dataField: 'sn',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'operationCode',
                caption: 'Operation Code'
            },{
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Step Order'
            },{
                alignment: "center",
                dataField: 'ncnumber',
                caption: 'NC Number'
            },{
                alignment: "center",
                dataField: 'ncStatus',
                caption: 'Status'
            },{
                alignment: "center",
                dataField: 'ncDateCreat',
                caption: 'Date Started',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'ncInspector',
                caption: 'Author'
            },{
                alignment: "center",
                dataField: 'ncDateCls',
                caption: 'Date Completed',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Completed By'
            }];

            let result = {
                bindingOptions: {
                    dataSource: 'vm.gridDataSourceNonconformance' 
                },
                allowColumnReordering: true,
                allowColumnResizing: true,
                columns: gridColumns,
                //dataSource: this.gridDataSourceNonconformance,
                headerFilter: {
                    visible: true
                },
                rowAlternationEnabled: true,
                onRowClick: function (selecteditems) {
               //     location.href = '#app/nonconformance/ncclosure';
                },
                selection: { mode: 'single' },
                // stateStoring: {
                //     enabled: true,
                //     type: 'localStorage',
                //     storageKey: 'wo_noncon'
                // },
                pager: {
                    showNavigationButtons: false,
                    allowedPageSizes: [2]
                },
                paging: {
                    pageSize: 2
                },
                wordWrapEnabled: false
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
                dataField: 'ipsn',
                caption: 'Sequence Number'
            },{
                alignment: 'center',
                dataField: 'inspStatus',
                caption: 'Status'
            },{
                alignment: 'center',
                dataField: 'DateStarted',
                caption: 'Date Started',
                dataType: 'date'
            },{
                alignment: 'center',
                dataField: 'startedBy',
                caption: 'Started By'
            },{
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                dataType: 'date'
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
            bindingOptions: {
                dataSource: 'vm.gridDataSourceInspections' 
            },            
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            //dataSource: this.gridDataSourceInspections,
            headerFilter: { visible: true },
            rowAlternationEnabled: true,
            onRowClick: function () {
           //     location.href = '#app/ipinspectiondetail';
            },
            selection: { mode: 'single' },
            // stateStoring: { enabled: true,
            //                 type: 'localStorage',
            //                 storageKey: 'wo_insp' },
            paging: { pageSize: 2 },
            pager: { showNavigationButtons: false,
                     allowedPageSizes: [2] },
            wordWrapEnabled: false
        };

        return result;
    }

    get gridConfigurationTrace() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'ulSerialNumber',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'isConfigComplete',
                caption: 'Completed'
            },{
                alignment: "center",
                dataField: 'deviceApproved',
                caption: 'Approved'
            },{
                alignment: "center",
                dataField: 'ulOperation',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'dateModified',
                caption: 'Date Revised',
                dataType: 'date'
            },{
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            }
        ];
        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceTrace' 
            }, 
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            //dataSource: this.gridDataSourceTrace,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: function () {
           //     location.href = '#app/traceableconfiguration/tcdetail';
            },
            selection: { mode: 'single' },
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'wo_trace'
            // },
            pager: {
                showNavigationButtons: false,
                allowedPageSizes: [2]
            },
            paging: {
                pageSize: 2
            },
            wordWrapEnabled: false
        };

        return result;
    }

     toggleAllCurrent(){
         if (this.viewAll){
            this.toggleButtonText = 'Show All Operations';
            this.toggleLabelText = 'Viewing Current Operations';
            this.getWOStatus(this.getUser().getUserData());
         }
         else{
            this.toggleButtonText = 'Show Current Operation';
            this.toggleLabelText = 'Viewing all Operations';
            this.getWOStatus(this.getUser().getUserData());
         }
         this.viewAll = !this.viewAll;
     }
     getWOStatus(queryData){
         return this.wostatusservice.getWOStatus(queryData).then(data => {
            this.gridDataSourceInspections = {store: data.ip};
            this.gridDataSourceNonconformance = {store: data.nc};
            this.gridDataSourceTrace = {store: data.tc};
            $("#gridContainerInsp").dxDataGrid("instance").refresh();             
         });
     }
}


export default WostatusController;
