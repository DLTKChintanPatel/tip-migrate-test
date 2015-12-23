'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpInspectionListController extends IpInspectionController {
    constructor(ipInspectionListService, dataService, $state, $stateParams, $q, ipInspection) {
        //debugger;
        super('ipinspectionlist', dataService, $state, $stateParams, $q, ipInspection,true);
        this.hidden = true;
        this.ipService = ipInspectionListService;

        this.gridConfiguration = null;
        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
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
                this.navToIpInspectionDetail(e.data);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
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
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDesc;
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };


        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('IpInspectionController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                if (hasMoreThanOne) {
                    //selecting row!
                    //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                    $log.info('selecting row ', this.results[0]);
                    this.gridInstance.selectRows(this.results[0]);
                    dataToAddToDomain=this.results[0];
                } else {
                    dataToAddToDomain=this.results;
                    this.navToIpInspectionDetail(this.results);
                }

                //add the ipdata
                this.ipInspection.addIpData(dataToAddToDomain);
            });
    }

    getGridAndData() {
        return this.ipService.getIpInspectionListing()
            .then(data => {
                $log.info("Received: ", data);
                this.results = data;
                return (this.hasMoreThanOneRow(data));
            });
    }

    navToIpInspectionDetail(data) {
        let parms = {};
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        }
        $log.info('navToIpInspectionDetail');
        this.$state.go("app.ipinspection.ipinspectiondetail", {data: parms});
    }

    setQueryParms(data) {
        return angular.merge({},super.getUser().getUserData(),data);
    }
}

export default IpInspectionListController;
