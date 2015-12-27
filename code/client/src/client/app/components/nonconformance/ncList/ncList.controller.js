'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcListController extends NonConformanceController{

    constructor(dataService, ncListService, $state, $q, domain) {
        super('ncList', dataService, $state, $q, domain);
        this.ncListService = ncListService;

        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.gridConfig = null;

        this.activate();
    }

    activate() {

        this.gridConfig = {
            bindingOptions: {
                dataSource: 'vm.results'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: [
                {
                    alignment: 'center',
                    dataField: 'sn',
                    caption: 'Serial Number'
                },{
                    alignment: 'center',
                    dataField: 'ncnumber',
                    caption: 'NC Number'
                },{
                    alignment: 'center',
                    dataField: 'ncStatus',
                    caption: 'Status'
                },{
                    alignment: 'center',
                    dataField: 'stepOrder',
                    caption: 'Step Order'
                },{
                    alignment: 'center',
                    dataField: 'operationCode',
                    caption:'Operation'
                },{
                    alignment: 'center',
                    dataField: 'subStepOrder',
                    caption:'Sub Step Order'
                },{
                    alignment: 'center',
                    dataField: 'ncDateCreat',
                    dataType: 'date',
                    caption: 'Date Started'
                },{
                    alignment: 'center',
                    dataField: 'ncInspector',
                    caption: 'Started By'
                },{
                    alignment: 'center',
                    dataField: 'ncDateCls',
                    dataType: 'date',
                    caption:'Date Completed'
                },{
                    alignment: 'center',
                    dataField: 'whoModified',
                    caption: 'Completed By'
                }
            ],
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                //nav logic
                //Status = NEW = Launch NC Create Screen 
                //Status = WCL = Launch NC Closure Screen 
                //Status = CLS = Launch NC Closure Screen                     
                // this.navToIpInspectionDetail(e.data);
                if(e.data.ncStatus == 'CLS' || e.data.ncStatus == 'WCL') {
                    this.navToCloseNC(e.data)
                } else {
                    this.navToNCCreateScreen(e.data)
                }                    
            },
            onContentReady: (e) => {
               e.component.selectRowsByIndexes(0);
               var selectedRowKey = e.component.getKeyByRowIndex(0);
               
               $log.info('Selected row keys are : ', selectedRowKey);
               this.selectedPartNumber = this.getKeysFromSelectedRow(selectedRowKey, 'partNumber');
               this.selectedDescription = this.getKeysFromSelectedRow(selectedRowKey, 'partDesc');
            },            
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
            },
            selection: {mode: 'single'},
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ncListingStorage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            onSelectionChanged: (selectedItems) => {
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.ncPn;
                this.selectedDescription = data.partDesc;
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };

        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('ncListController::hasMoreThanOne() ', hasMoreThanOne);
                //let dataToAddToDomain = {};
                //if (hasMoreThanOne) {
                //    //selecting row!
                //    //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                //    $log.info('selecting row ', this.results[0]);
                //    this.gridInstance.selectRows(this.results[0]);
                //    dataToAddToDomain=this.results[0];
                //} else {
                //    dataToAddToDomain=this.results;
                //    //this.navToIpInspectionDetail(this.results);
                //}

                //add the ipdata
                //this.ipInspection.addIpData(dataToAddToDomain);
            });

    }

    getGridAndData() {
        return this.ncListService.getData()
            .then(data => {
                $log.info("Received: ", data);
                this.results = data.nonconformanceList;
                $log.info("RESULTS: ", this.results);
                return (this.hasMoreThanOneRow(data));
            });
    }

    //nav logic
    //Status = NEW = Launch NC Create Screen - editable based on security
    //Status = WCL = Launch NC Closure Screen � editable based on security
    //Status = CLS = Launch NC Closure Screen - View Only

    // navigateCreateScreen() {
    // }

    // navToIpInspectionDetail() {
    //     $log.info("navToIpInspectionDetail");
    //     this.$state.go("app.nonconformance.nctaskplan");
    // }
    
    setQueryParams(data) {
        return angular.merge({},super.getUser().getUserData(),data);
    }
    
    navToNCCreateScreen(data){
        let params = {};
        if(angular.isObject(data)) {
            params = this.setQueryParams(data);
        }
        $log.info("navToNCCreateScreen");
        this.$state.go("app.nonconformance.nccreate", {data: params});        
    }
    
    navToCreateNC(data) {
        let params = {};
        if(angular.isObject(data)) {
            params = this.setQueryParams(data);
        }
        $log.info("navToCreateNC");
        this.$state.go("app.nonconformance.ncserialnumbersallocatecreate", {data: params});
    }
    
    navToCloseNC(data) {
        $log.info("navToCloseNC");
        this.$state.go("app.nonconformance.ncclosure");        
    }
    
    getKeysFromSelectedRow(data, key) {
        var values = [];
        var keys = key.split(',');
        for (var k in keys) {
            var kv = keys[k];
            var found = false;
            for (var prop in data) {
                if (prop == kv) {
                    found = true;
                    values.push(data[prop]);
                    break;
                }
            }
            if (!found) {
                values.push(undefined);
            }
        }
        return values;
    }    
}

NcListController.$inject = ['dataService', 'ncListService', '$state', '$q'];
export default NcListController;
