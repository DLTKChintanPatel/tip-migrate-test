'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpinspectionController extends ComponentController {
    constructor(IpListingService, $state, $stateParams, dataService, $q) {
        super('ipinspection', dataService, $state, $q);
        this.hidden = true;
        this.ipService = IpListingService;
        this.gridConfiguration = null;
        this.results = null;
        this.gridInstance=null;
        this.activate();
    }

    activate() {

        this.gridConfiguration = {
            bindingOptions: {
              dataSource: 'vm.results'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.ipService.getIpInspectionListingColumnDefinitions(),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.navToIpInspectionDetail(e);
            },
            onInitialized:(e) => {
                $log.info('Setting gridInstance to ',e.component);
                this.gridInstance = e.component;
            },
            selection: {mode: 'single'},
            stateStoring: {
                enabled: true,
                type: 'localStorage',
                storageKey: 'ipInspectionStorage'
            },
            pager: {
                showPageSizeSelector: true,
                showNavigationButtons: true,
                allowedPageSizes: [5, 10, 20]
            },
            selectionChanged: (selecteditems) => {
                var data = selecteditems.selectedRowsData[0];
                $log.info(selectedItems);
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };


        this.getGridAndData()
            .then(hasMoreThanOne => {
                if(hasMoreThanOne){
                    $log.info('IpInspectionController::hasMoreThanOne() ',hasMoreThanOne);
                    if(hasMoreThanOne){
                        //selecting row!
                        //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                        $log.info('selecting row ',this.results[0]);
                        this.gridInstance.selectRows(this.results[0]);
                    }else{
                        this.navToIpInspectionDetail((this.results.length > 0 ? this.setQueryParms(this.results) : null));
                    }
                }
            });
    }

    getGridAndData() {
        return this.ipService.getIpInspectionListing()
            .then(data => {
                $log.info("Received: ",data);
                this.results = data;
                return(this.hasMoreThanOneRow(data));
            });
    }

    navToIpInspectionDetail(e) {
        $log.info('navToIpInspectionDetail');
        let parms = {};
        if (angular.isObject(e) && angular.isObject(e.data)) {
            $log.info('navToIpInspectionDetail, e.data is ', angular.toJson(e.data));
            this.partNumber = e.data.partNumber;
            this.description = e.data.partDesc;
            parms = this.setQueryParms(e.data);
        }

        this.$state.go("app.ipinspectiondetail", {data: parms});
    }

    setQueryParms(data) {
        let parms = super.getUser().getUserData();

        let serialArr = [];
        serialArr.push(data.serialNum);
        $log.info('serialArr is ',serialArr, ' parms.serials is ',parms.serials, ' data.serialNum is ',data.serialNum);
        parms.serials = serialArr;
        parms.stepOrder = data.stepOrder;
        parms.subStepOrder = data.stepOrderSub;

        $log.info('Parms for Detail: ' + JSON.stringify(parms));

        return parms;
    }
}

export default IpinspectionController;
