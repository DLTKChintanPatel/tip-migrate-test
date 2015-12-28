'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcListController extends TraceableConfigurationController {
    constructor(tcListService, dataService, $state, $stateParams, $q, traceConfig) {
        super('tcList', dataService, $state, $stateParams, $q, traceConfig);
        this.hidden = true;
        this.tcListService = tcListService;

        $log.info('tcList controller', $state.current);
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
                dataSource: 'vm.results.tclist'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.tcListService.getTcListingColumnDefinitions(),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                this.navToTcDetail(e.data);
            },
            onContentReady: (e) => {
               e.component.selectRowsByIndexes(0);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
            },
            selection: {mode: 'single'},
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
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.ulPartNumber;
                this.selectedDescription = data.partDesc;
            },
            paging: {
                pageSize: 8
            },
            wordWrapEnabled: true
        };


        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('TcListController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                if (hasMoreThanOne) {
                    //selecting row!
                    //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                    $log.info('selecting row ', this.results.tclist[0]);
                    this.gridInstance.selectRows(this.results.tclist[0]);
                    dataToAddToDomain=this.results.tclist;
                } else {
                    dataToAddToDomain=this.results.tclist;
                    this.navToTcDetail(this.results.tclist);
                }

                //add the ipdata
                this.traceConfig.addTcData(dataToAddToDomain);
                $log.info('tc traceConfig in list', this.traceConfig.getTcData());

            });
    }

    getGridAndData() {
        return this.tcListService.getTCList()
            .then(data => {
                $log.info("Received: ", data);
                this.results = data;
                return (this.hasMoreThanOneRow(data.tclist));
            });
    }

    navToTcDetail(data) {
        let parms = {};
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        }
        $log.info('navToTcDetail');
        this.$state.go("app.traceableconfiguration.tcdetail", {data: parms});
    }

    setQueryParms(data) {
        return angular.merge({},super.getUser().getUserData(),data);
    }
}

export default TcListController;
