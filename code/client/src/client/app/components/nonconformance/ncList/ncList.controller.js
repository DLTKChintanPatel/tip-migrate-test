'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcListController extends NonConformanceController{

    constructor(dataService, ncListService, $state, $q, domain) {
        super('ncList',dataService, $state, $q, domain);

        this.ncListService = ncListService;

        //var postMessage = null;
        //this.getGridAndData(super.getUser(), postMessage);

        //$log.info("NcListController Constructor");

        this.gridConfiguration = null;
        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.activate();

        //$log('domain', this.domainNonconformance);
        debugger;
    }

    activate() {
        let result = {
            allowColumnReordering: true,
            allowColumnResizing: true,
            bindingOptions: {
                dataSource:'vm.results'
            },
            columns: [
                {
                    alignment: 'center',
                    dataField: 'SerialNumber'
                },{
                    alignment: 'center',
                    dataField: 'NCNumber',
                    caption: 'NC Number'
                },{
                    alignment: 'center',
                    dataField: 'Status'
                },{
                    alignment: 'center',
                    dataField: 'StepOrder'
                },{
                    alignment: 'center',
                    dataField: 'Operation'
                },{
                    alignment: 'center',
                    dataField: 'SubStepOrder'
                },{
                    alignment: 'center',
                    dataField: 'DateStarted',
                    dataType: 'date'
                },{
                    alignment: 'center',
                    dataField: 'StartedBy'
                },{
                    alignment: 'center',
                    dataField: 'DateCompleted',
                    dataType: 'date'
                },{
                    alignment: 'center',
                    dataField: 'CompletedBy'
                }
            ],
            headerFilter: {
                visible: true
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
            },
            onRowClick: function (selecteditems) {
                //this.partNumber = selecteditems.data.PartNumber;
                //this.description = selecteditems.data.PartDescription;
                //this.vm.$state.go("app.nonconformance.ncclosure");
                this.NavToNcCriteriaSelect(e.data);
            },
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDesc;
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            paging: {
                pageSize: 10
            },
            rowAlternationEnabled: true,
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ncListingStorage'
            },
            wordWrapEnabled: true
        };

        this.gridConfiguration = result;

        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('ncListController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                debugger;
                if (hasMoreThanOne) {
                    //selecting row!
                    //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                    $log.info('selecting row ', this.results[0]);
                    this.gridInstance.selectRows(this.results[0]);
                    dataToAddToDomain=this.results[0];
                } else {
                    dataToAddToDomain=this.results;
                    //this.navToIpInspectionDetail(this.results);
                }

                //add the ipdata
                //this.ipInspection.addIpData(dataToAddToDomain);
            });
    }
    getGridAndData() {
        return this.ncListService.getData()
            .then(data => {
                //$log.info('nclist service data: ', data);
                this.result = data;
                debugger;
                return (this.hasMoreThanOneRow(data));
            });
    }

    //getGridAndData() {
    //    debugger;
    //    return this.ncListService.getData(user)
    //        .then(data => {
    //            if (data.length === 1){
    //                //this.$state.go(
    //                //    "app.nonconformance.",
    //                //    {
    //                //        //serialNum:data.serialNum,
    //                //        //stepOrder:data.stepOrder,
    //                //        //stepOrderSub:data.stepOrderSub
    //                //    });
    //            }
    //            else if (data.length === 0){
    //                //this.$state.go("app.nonconformance.");
    //            }
    //            else{
    //                this.gridConfig = this.gridConfiguration;
    //                this.gridConfig.dataSource = data;
    //                this.partNumber = data[0].PartNumber;
    //                this.description = data[0].PartDescription;
    //            }
    //            return this.gridConfig;
    //        });
    //}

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
