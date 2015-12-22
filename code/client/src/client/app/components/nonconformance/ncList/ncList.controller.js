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
        this.flag = false;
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
                // this.navToIpInspectionDetail(e.data);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
                this.gridInstance.clearSelection();
            },
            selection: {mode: 'single'},
            //stateStoring: {
            //    enabled: true,
            //    type: 'localStorage',
            //    storageKey: 'ncListingStorage'
            //},
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            onSelectionChanged: (selectedItems) => {
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.ncPn;
                this.selectedDescription = data.partDesc;
                //debugger;
                this.navToIpInspectionDetail(selectedItems);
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
    //Status = WCL = Launch NC Closure Screen – editable based on security
    //Status = CLS = Launch NC Closure Screen - View Only

    navigateCreateScreen() {
    }

    navToIpInspectionDetail() {
        $log.info("navToIpInspectionDetail");
        this.$state.go("app.nonconformance.nctaskplan");
    }

    navToCreateNC() {
        $log.info("navToCreateNC");
        this.$state.go("app.nonconformance.ncserialnumbersallocatecreate");
    }
}

NcListController.$inject = ['dataService', 'ncListService', '$state', '$q'];
export default NcListController;
