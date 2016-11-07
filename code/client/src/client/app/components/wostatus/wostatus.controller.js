'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { gridOption } from '../grid/grid.controller';
const REST = new WeakMap();

class WostatusController extends ComponentController {
    constructor (dataService, $state, $stateParams, $q, WOStatusService, $scope){
        super('wostatus', dataService, $state, $q, $scope);
        $('#woStatus').addClass('active');
        $('#woList,#nonconformance,#tc,#ipInspection').removeClass('active');
        REST.set(this, dataService);   
        $log.info('WOStatusService',WOStatusService);
        this.$stateParams = $stateParams;
        this.name = 'wostatus';
        this.wostatusservice = WOStatusService;
        
        this.isSerailized = super.getUser().getIsSerialized();
        // if ($stateParams.serials) {
        //     this.isSerailized = angular.isArray($stateParams.serials) && $stateParams.serials.length > 0;
        // }
        
        this.gridIpInspectConfig = this.gridConfigurationInspections;
        this.gridNonconformanceConfig = this.gridConfigurationNonconformance;
        this.gridSourceTraceConfig = this.gridConfigurationTrace;
        this.gridContainerInsp = 'gridContainerInsp';
        this.gridContainerNC = 'gridContainerNC';
        this.gridContainerTrace = 'gridContainerTrace';
        
        this.setViewAllAndQuery(true);  //Show All Operations
                    
        super.activate();
        this.vari;   
        var self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });     
     }

    get gridConfigurationNonconformance() {
        var gridColumns = [{
                alignment: "center",
                dataField: 'sn',
                caption: 'Serial Number',
                visible: this.isSerailized
            },{
                alignment: "center",
                dataField: 'operationCode',
                caption: 'Operation Code'
            },{
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Operation'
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
                dataType: 'string'//,
                //format: 'MM/dd/yyyy HH:mm'
            },{
                alignment: "center",
                dataField: 'ncInspector',
                caption: 'Author'
            },{
                alignment: "center",
                dataField: 'ncDateCls',
                caption: 'Date Completed',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            },{
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            }];
            let result = new GridController().getGridDefaultConfig();
            result['bindingOptions'] = {
                    dataSource: 'vm.results' 
                }
                result['columns'] = gridColumns;
                result['onRowClick'] = (e) => {
                    this.clickNonconformance(e.data);
                }
                result['pager'] = {
                     showNavigationButtons: false,
                     visible: true 
                }
                result['paging'] = {
                    pageSize: this.isSerailized == true ? 2 : 4
                }
                result['wordWrapEnabled'] = false;
                
            // let result = {
            //     bindingOptions: {
            //         dataSource: 'vm.gridDataSourceNonconformance' 
            //     },
            //     allowColumnReordering: true,
            //     allowColumnResizing: true,
            //     columns: gridColumns,
            //     //dataSource: this.gridDataSourceNonconformance,
            //     headerFilter: {
            //         visible: true
            //     },
            //     rowAlternationEnabled: true,
            //     onRowClick: (e) => {
            //         this.clickNonconformance(e.data)
            //     },
            //     selection: { mode: 'single' },
            //     // stateStoring: {
            //     //     enabled: true,
            //     //     type: 'localStorage',
            //     //     storageKey: 'wo_noncon'
            //     // },
            //     pager: {
            //         showNavigationButtons: false,
            //         visible: true                
            //     },
            //     paging: {
            //         pageSize: this.isSerailized == true ? 2 : 4
            //     },
            //     wordWrapEnabled: false
            // };
            return result;
    }

    get gridConfigurationInspections() {

        var gridColumns = [
            {
                alignment: 'center',
                dataField: 'serialNum',
                caption: 'Serial Number',
                visible: this.isSerailized                
            },{
                alignment: 'center',
                dataField: 'operationCode',
                caption: 'Operation Code'
            },{
                alignment: 'center',
                dataField: 'stepOrder',
                caption: 'Operation'
            },{
                alignment: 'center',
                dataField: 'ipsn',
                caption: 'Sequence Number'
            },{
                alignment: 'center',
                dataField: 'inspStatus',
                caption: 'Status',
                dataType: 'string'
            },{
                alignment: 'center',
                dataField: 'dateInsp',
                caption: 'Date Started',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy HH:mm:ss'
            },{
                alignment: 'center',
                dataField: 'startedBy',
                caption: 'Started By'
            },{
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: 'Date Completed',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            },{
                alignment: 'center',
                dataField: 'inspBy',
                caption: 'Inspected By'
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
            let result = new GridController().getGridDefaultConfig();
            result['bindingOptions'] = {
                dataSource: 'vm.results' 
            }
            result['columns'] = gridColumns;
            result['onRowClick'] = (e) => {
                this.clickIPInspection(e.data);
            }
            result['pager'] = {
                    showNavigationButtons: false,
                    visible: true 
            }
            result['paging'] = {
                pageSize: this.isSerailized == true ? 2 : 4
            }
            result['wordWrapEnabled'] = false;
        // let result = {
        //     bindingOptions: {
        //         dataSource: 'vm.gridDataSourceInspections' 
        //     },            
        //     allowColumnReordering: true,
        //     allowColumnResizing: true,
        //     columns: gridColumns,
        //     headerFilter: { visible: true },
        //     rowAlternationEnabled: true,
        //     onRowClick: (e) => {
        //         this.clickIPInspection(e.data)
        //     },
        //     selection: { mode: 'single' },
        //     // stateStoring: { enabled: true,
        //     //                 type: 'localStorage',
        //     //                 storageKey: 'wo_insp' },
        //     paging: { 
        //         pageSize: this.isSerailized == true ? 2 : 4 
        //     },
        //     pager: {
        //         showNavigationButtons: false,
        //         visible: true                
        //     },
        //     wordWrapEnabled: false
        // };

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
                caption: 'Operation Code'
            },{
                alignment: "center",
                dataField: 'dateModified',
                caption: 'Date Revised',
                dataType: 'string'//,
                //format: 'MM/dd/yyyy'
            },{
                alignment: "center",
                dataField: 'whoModified',
                caption: 'Revised By'
            },{
                dataField: 'ulPartNumber',
                allowEditing: false,
                visible: false                
            }
        ];
            let result = new GridController().getGridDefaultConfig();
            result['bindingOptions'] = {
                dataSource: 'vm.results' 
            }
            result['columns'] = gridColumns;
            result['onRowClick'] = (e) => {
                this.clickTraceableConfig(e.data);
            }
            result['pager'] = {
                    showNavigationButtons: false,
                    visible: true 
            }
            result['paging'] = {
                pageSize: 2
            }
            result['wordWrapEnabled'] = false;
        // let result = {
        //     bindingOptions: {
        //         dataSource: 'vm.gridDataSourceTrace' 
        //     }, 
        //     allowColumnReordering: true,
        //     allowColumnResizing: true,
        //     columns: gridColumns,
        //     headerFilter: {
        //         visible: true
        //     },
        //     rowAlternationEnabled: true,
        //     onRowClick: (e) => {
        //         this.clickTraceableConfig(e.data)
        //     },
        //     selection: { mode: 'single' },
        //     // stateStoring: {
        //     //     enabled: true,
        //     //     type: 'localStorage',
        //     //     storageKey: 'wo_trace'
        //     // },
        //     pager: {
        //         showNavigationButtons: false,
        //         visible: true                                       
        //     },
        //     paging: {
        //         pageSize: 2
        //     },
        //     wordWrapEnabled: false
        // };

        return result;
    }
    clickIPInspection(row) {
        let params = this.setQueryParms(row);       
        $log.info('navigateToIPDetail', params);
        this.$state.go('app.ipinspection.ipinspectiondetail', { data: params });        
    }
    clickNonconformance(row) {
        //Based on status.
        switch (row.ncStatus.toLowerCase()) {
            case 'new':
                this.navToNCCreate(row);
                break;
            case 'wcl':
            case 'cls':
                this.navToNCClosure(row);
                break;
            case 'wd':
                const message = "Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation. The status is WD.";
                $log.error(message);
                this.warningMessage = message;
                angular.element('#warningMess').modal('show'); 
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                break;
        }
    }
    clickHideWarning(){
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }   
    navToNCCreate(row) {
        var params = { ncCreateObj: null, nonconformanceListDto: row, ncSerial: null };
        $log.info('navigateToNCCreate', params);
        this.$state.go('app.nonconformance.nccreate', params);               
    }        
    navToNCClosure(row) {
        $log.info('navigateToNCClose', row);
        this.$state.go('app.nonconformance.ncclosure', { nonconformanceListDto: row, taskPlanComplete: null });               
    }        
    clickTraceableConfig(row) {
        let params = {
            ulSerialNumber: row.ulSerialNumber,
            ulPartNumber: row.ulPartNumber
        }
        params = this.setQueryParms(params);
        $log.info('navigateToTCDetail', params);        
        this.$state.go('app.traceableconfiguration.tcdetail', { data: params });
    }
    setQueryParms(data) {
        return angular.merge( {}, super.getUser().getUserData(), data );
    }    
    setViewAllAndQuery(viewAll) {
        //JPC 3/29/16 ID#31951 http://stackoverflow.com/questions/23443579/how-to-stop-buttons-from-staying-depressed-with-bootstrap-3
        if (viewAll) {
            $("#viewAll").blur();
        } else {
            $("#viewCurrent").blur();
        }
        this.viewAll = viewAll;
        this.getWOStatus(this.viewAll);
    }
    getWOStatus(viewAll){
         return this.wostatusservice.getWOStatus(viewAll).then(data => {
             if (data.message) {
                 $log.info('Looks like an exception occured during WO Status request processing', data.message);
                 this.$state.go('error', { data: data.message });
             }
             this.gridDataSourceInspections = {store: data.ip};
             this.gridDataSourceNonconformance = {store: data.nc};
             this.gridDataSourceTrace = {store: data.tc};
             
             if (angular.isArray(data.ip) && data.ip.length < 2) {
                 //ID#33521
                 gridOption(this.gridContainerInsp , 'height', 120);
                //  $("#gridContainerInsp").dxDataGrid("instance").option('height', 120);                              
             }
             if (angular.isArray(data.nc) && data.nc.length < 2) {
                 gridOption(this.gridContainerNC, 'height', 120);
                //  $("#gridContainerNC").dxDataGrid("instance").option('height', 120);                              
             }
             if (angular.isArray(data.tc) && data.tc.length < 2) {
                gridOption(this.gridContainerTrace , 'height', 120);
                //  $("#gridContainerTrace").dxDataGrid("instance").option('height', 120);                              
             }
             this.vari = REST.get(this).returnLanguage();
        //    console.log(this.vari[0]); 
         });
     }
}


export default WostatusController;
