'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcListController extends NonConformanceController{

    constructor(dataService, ncListService, $state, $q) {
        super('ncList',dataService, $state, $q);

        this.ncListService = ncListService;
        this.partNumber = null;
        this.description = null;

        var postMessage = null;
        this.getGridAndData(super.getUser(), postMessage);

        $log.info("NcListController Constructor");
    }

    getGridAndData(user) {
        debugger;
        return this.ncListService.getData(user)
            .then(data => {
                if (data.length === 1){
                    //this.$state.go(
                    //    "app.nonconformance.",
                    //    {
                    //        //serialNum:data.serialNum,
                    //        //stepOrder:data.stepOrder,
                    //        //stepOrderSub:data.stepOrderSub
                    //    });
                }
                else if (data.length === 0){
                    //this.$state.go("app.nonconformance.");
                }
                else{
                    this.gridConfig = this.gridConfiguration;
                    this.gridConfig.dataSource = data;
                    this.partNumber = data[0].PartNumber;
                    this.description = data[0].PartDescription;
                }
                return this.gridConfig;
            });
    }

    get gridConfiguration() {
        var gridColumns = [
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
        ];
        let result = {
            columns: gridColumns,
            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            onRowClick: function (selecteditems) {
                this.partNumber = selecteditems.data.PartNumber;
                this.description = selecteditems.data.PartDescription;
                //this.vm.$state.go("app.nonconformance.ncclosure");
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ncListingStorage'
            },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 10
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            }
        };

        return result;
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
