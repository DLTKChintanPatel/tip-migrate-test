'use strict';
import $log from 'src/client/hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

class TcListController extends TraceableConfigurationController {
    constructor(tcListService, dataService, $state, $stateParams, $q, traceConfig, $scope) {
        super('tcList', dataService, $state, $stateParams, $q, traceConfig, $scope);
        this.hidden = true;
        this.tcListService = tcListService;
        REST.set(this, dataService); 

        this.isSerialized = super.getUser().getIsSerialized();
        $log.info('tcList controller', $state.current);
        this.gridContainer = 'gridContainer';
        this.gridConfiguration = null;
        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.ipStateData = null;
        this.fromState = null;
        this.ipSerials = null;
        if ($stateParams.data) {
            this.fromState = $stateParams.data.fromState;
            this.ipStateData = angular.isDefined($stateParams.data.ipStateData) ? $stateParams.data.ipStateData : null;
            this.ipSerials = angular.isDefined($stateParams.data.serials) ? $stateParams.data.serials : null;
        }
        this.fromIP = this.ipStateData ? true : false; //this.$state.previousState.name === 'app.ipinspection.ipinspectiondetail';

        this.activate();
        this.vari;
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });

    }

    activate() {
        super.activate();
        this.gridConfiguration = new GridController().getGridDefaultConfig();
        this.gridConfiguration['bindingOptions'] = {
            // dataSource: 'vm.results.tclist'  //without tipgrid
            dataSource: 'vm.results'    //with tipgrid
        }
        this.gridConfiguration['columns'] = this.tcListService.getTcListingColumnDefinitions()
        this.gridConfiguration['onRowClick'] = (e) => {
            this.navToTcDetail(e.data);
        }
        this.gridConfiguration['onContentReady'] = (e) => {
            e.component.selectRowsByIndexes(0);
        }
        this.gridConfiguration['onInitialized'] = (e) => {
            $log.info('Setting gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        this.gridConfiguration['selection'] = {mode: 'single'}
        this.gridConfiguration['stateStoring'] = {
            enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'tclist');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'tclist', e);
                }
        }
        this.gridConfiguration['onSelectionChanged'] = (selectedItems) => {
            $log.info('onSelectionChanged');
            var data = selectedItems.selectedRowsData[0];
            this.selectedPartNumber = data.ulPartNumber;
            this.selectedDescription = data.partDesc;
        }   
        // this.gridConfiguration = {
        //     bindingOptions: {
        //         dataSource: 'vm.results.tclist'
        //     },
        //     allowColumnReordering: true,
        //     allowColumnResizing: true,
        //     columns: this.tcListService.getTcListingColumnDefinitions(),
        //     headerFilter: {
        //         visible: true
        //     },
        //     rowAlternationEnabled: true,
        //     onRowClick: (e) => {
        //         this.navToTcDetail(e.data);
        //     },
        //     onContentReady: (e) => {
        //        e.component.selectRowsByIndexes(0);
        //     },
        //     onInitialized: (e) => {
        //         $log.info('Setting gridInstance to ', e.component);
        //         this.gridInstance = e.component;
        //     },
        //     selection: {mode: 'single'},
        //     stateStoring: {
        //         enabled: true,
        //         type: 'localStorage',
        //         storageKey: 'tcListStorage'
        //     },
        //     // pager: {
        //     //     showPageSizeSelector: true,
        //     //     showNavigationButtons: true,
        //     //     allowedPageSizes: [5, 10, 20]
        //     // },
        //     onSelectionChanged: (selectedItems) => {
        //         $log.info('onSelectionChanged');
        //         var data = selectedItems.selectedRowsData[0];
        //         this.selectedPartNumber = data.ulPartNumber;
        //         this.selectedDescription = data.partDesc;
        //     },
        //     paging: {
        //         pageSize: 10
        //     },
        //     wordWrapEnabled: true
        // };


        this.getGridAndData()
            .then(hasMoreThanOne => {
                $log.info('TcListController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                dataToAddToDomain=this.results.tclist;

                //add the ipdata
                this.traceConfig.addTcData(this.results);
                $log.info('tc traceConfig in list', this.traceConfig.getTcData());
                
                if(this.results.tclist){
                    if (hasMoreThanOne) {
                        //selecting row!
                        //TODO: why doesn't this work? Is it because the view hasn't actually rendered yet because this is the initial dataSource load???
                        $log.info('selecting row ', this.results.tclist[0]);
                        this.gridInstance.selectRows(this.results.tclist[0]);
                    } 
                    else {
                        if (this.results.tclist.length > 0){
                            $log.info('only one row, navigate to detail screen.');
                            this.navToTcDetail(this.results.tclist[0]);                            
                        } else {
                            $log.info('No records returned from the server, staying on list view');
                        }
                    }
                }
               this.vari = REST.get(this).returnLanguage();
            //    console.log(this.vari[0]);
            });
    }

    getGridAndData() {
        let qryParms = angular.merge({}, this.getUser().getUserData());
        qryParms.isSerialized = this.isSerialized;
        if (this.fromIP || this.fromState) {
            qryParms.serials = this.ipSerials
        }
        return this.tcListService.getTCList(qryParms)
            .then(data => {
                $log.info("Received: ", data);
                this.results = data;
                return (this.hasMoreThanOneRow(data.tclist));
            });
    }

    navToTcDetail(data) {
        let parms = {};
        $log.info('navToTcDetail', data);
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        }
        if (this.fromIP) {
            parms.ipStateData = this.ipStateData;
        } else {
            if (this.fromState) {
                parms.fromState = this.fromState;
            }
        }
        parms.ulLotCode = parms.orderNum;
        parms.isSerialized = this.isSerialized;
        $log.info('parms', parms);
        this.$state.go("app.traceableconfiguration.tcdetail", {data: parms});
        this.$state.go("app.traceableconfiguration.tcdetail", { data: parms });
    }

    navBackTo() {
        $log.info('navBackTo');

        if(this.fromIP) {
            $log.info('navBackToIP');
            this.$state.go('app.ipinspection.ipinspectiondetail', { data: this.ipStateData });
        } else {
            if (this.fromState) {
                $log.info('navBackTo � ' + this.fromState);
                this.$state.go(this.fromState);
            }
        }
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }
}

export default TcListController;
