'use strict';
import $log from 'src/client/hiram-logger.js';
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
        
        this.showIpGrid = false;
        this.showTiGrid = false;
        this.partIsOnHold = false;
        this.gridIpInspectConfig = this.gridConfigurationInspections;
        this.gridNonconformanceConfig = this.gridConfigurationNonconformance;
        this.gridSourceTraceConfig = this.gridConfigurationTrace;
        this.gridTestInspectConfig = this.gridConfigurationTestInspect;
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
                dataField: 'ncsn',
                caption: 'Ncsn',
                visible: false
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
                    pageSize: 2
                }
                result['wordWrapEnabled'] = false;
                result['stateStoring'] = {
					enabled: true,
                    savingTimeout: 5000,
                    type: 'custom',
                    customLoad: () => {
                        return this.dataService.getGridLayout(super.getUser(), 'wononconformance');
                    },
                    customSave: (e) => {
                        return this.dataService.setGridLayout(super.getUser(), 'wononconformance',e)                    ;
                    }
				}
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
			result['stateStoring'] = {
				enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'woinspection');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'woinspection',e)                    ;
                }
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
                caption: 'Serial Number',
                visible : this.isSerailized
            },{
                alignment: "center",
                dataField: 'lotCode',
                caption: 'Lot Code',
                visible : !this.isSerailized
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
			result['stateStoring'] ={
				enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'wotrace');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'wotrace',e);
                }
			}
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

    get gridConfigurationTestInspect() {
        var gridColumns = [
            {
                alignment: "center",
                dataField: 'serialnum',
                caption: 'Serial Number'
            },{
                alignment: "center",
                dataField: 'snsn',
                caption: 'Sequence Number'
            },{
                alignment: "center",
                dataField: 'dateCodeQuantity',
                caption: 'Insp. Qty'
            },{
                alignment: "center",
                dataField: 'defectQty',
                caption: 'Defect Quantity'
            },{
                alignment: "center",
                dataField: 'defectnum',
                caption: 'Defect Code',
            },{
                alignment: "center",
                dataField: 'retestInsp',
                caption: 'Reinspection',
                dataType: 'boolean'
            },{
                alignment: "center",
                dataField: 'operation',
                caption: 'Operation Code'
            },{
                alignment: "center",
                dataField: 'stepOrder',
                caption: 'Operation'
            },{
                alignment: "center",
                dataField: 'stepOrderSub',
                caption: 'Sub Step Order'
            },{
                alignment: "center",
                dataField: 'opdatetime',
                caption: 'Date Completed'
            },{
                alignment: "center",
                dataField: 'operator',
                caption: 'Completed By'
            }
        ];

        let result = {
            bindingOptions: {
                dataSource: 'vm.gridDataSourceTestInspect'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: gridColumns,
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            pager: {
                showNavigationButtons: false,
                visible: true
            },
            paging: {
                pageSize: 2
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'wotestinspect');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'wotestinspect',e);
                }
            }, 
            wordWrapEnabled: false
        };

        return result;
    }
    clickIPInspection(row) {
        if (!this.partIsOnHold){
            let params = this.setQueryParms(row);       
            $log.info('navigateToIPDetail', params);
            this.$state.go('app.ipinspection.ipinspectiondetail', { data: params });                    
        } else {
            this.warningMessage = "The Part is on Hold, editing the Inspection is not allowed.";
            angular.element('#warningMess').modal('show'); 
        }
    }
    clickTestInspect(row) {
        let params = this.setQueryParms(row);       
        $log.info('navigateToTestInspect', params);
        this.$state.go('app.testinspect.testinspectcreate', { data: params });        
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
                if (row.activateDispositionManager == 'T') {
                    this.navigateToDispositionManager(row, null, false, null, null);
                } else{
                    $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                    const message = "Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation. The status is WD.";
                    this.warningMessage = message;
                    angular.element('#warningMess').modal('show'); 
                }
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the nonconformance has no associated business rules for navigation");
                break;
        }
    }
    navigateToDispositionManager(row, ncData, fromIP, ipStateData, fromState) {
        var param = { 
            nonconformanceListDto: row, 
            ncData: ncData,
            linkFromIP: fromIP,
            ipStateData: ipStateData,
            fromState: fromState
        };
        $log.info('navigateToDispositionManager', [row, ncData, fromIP, ipStateData, fromState]);
        this.$state.go('app.nonconformance.ncdispositionmanager', param);
    }    
    navToNCCreate(row) {
        var params = { ncCreateObj: null, nonconformanceListDto: row, ncSerial: null, fromState: 'app.wostatus' };
        $log.info('navigateToNCCreate', params);
        this.$state.go('app.nonconformance.nccreate', params);               
    }        
    navToNCClosure(row) {
        $log.info('navigateToNCClose', row);
        this.$state.go('app.nonconformance.ncclosure', { nonconformanceListDto: row, taskPlanComplete: null });               
    }        
    clickTraceableConfig(row) {
        let params = {
            ulLotCode: row.lotCode,
            ulSerialNumber: row.ulSerialNumber,
            ulPartNumber: row.ulPartNumber,
            isSerialized: this.isSerailized
        }
        params = this.setQueryParms(params);
        params.fromState = 'app.wostatus';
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
            this.gridDataSourceTestInspect = {store: data.ti};
            this.showIpGrid = false;
            this.showTiGrid = false;   
            this.partIsOnHold = data.partIsOnHold;          
            data.ip.forEach((element) => {
                if (element.operationMethod !== "S"){
                    this.showIpGrid = true;
                }
            }, this);
            
            data.ti.forEach((element) => {
                if (element.operationMethod === "S"){
                    this.showTiGrid = true;
                }
            }, this);

            if (angular.isArray(data.ip) && data.ip.length < 2) {
                $("#gridContainerInsp").dxDataGrid("instance").option('height', 120);                              
            }
            if (angular.isArray(data.nc) && data.nc.length < 2) {
                $("#gridContainerNC").dxDataGrid("instance").option('height', 120);                              
            }
            if (angular.isArray(data.tc) && data.tc.length < 2) {
                $("#gridContainerTrace").dxDataGrid("instance").option('height', 120);                              
            }
            if (angular.isArray(data.ti) && data.ti.length < 2) {
                $("#gridContainerTestInsp").dxDataGrid("instance").option('height', 120);                             
            }
			this.vari = REST.get(this).returnLanguage();
        });
    }
}


export default WostatusController;
