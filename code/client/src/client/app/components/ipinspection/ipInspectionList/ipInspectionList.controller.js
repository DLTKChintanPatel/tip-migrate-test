'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';

class IpInspectionListController extends IpInspectionController {
    constructor(ipInspectionListService, dataService, $state, $stateParams, $q, ipInspection) {
        //debugger;
        super('ipinspectionlist', dataService, $state, $stateParams, $q, ipInspection,true);
        this.hidden = true;
        this.allSerialsHaveInspections = true;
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
                dataSource: 'vm.results.ipList'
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
            onContentReady: (e) => {
               e.component.selectRowsByIndexes(0);
               
               var selectedRowKey = e.component.getKeyByRowIndex(0);
               $log.info('Selected row keys are : ', selectedRowKey);
               //e.component.getSelectedRowKeys();
               //e.component.getSelectedRowsData();
               //this.selectedPartNumber = this.getKeysFromSelectedRow(selectedRowKey, 'partNumber');
               //this.selectedDescription = this.getKeysFromSelectedRow(selectedRowKey, 'partDesc');
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                this.gridInstance = e.component;
            },
            selection: {mode: 'single'},
            // stateStoring: {
            //     enabled: true,
            //     type: 'localStorage',
            //     storageKey: 'ipInspectionStorage'
            // },
            paging: {
                pageSize: 8
            },
            // pager: {
            //     showPageSizeSelector: true,
            //     showNavigationButtons: true,
            //     allowedPageSizes: [8],
            //     showInfo: true
            // },
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDesc;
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
                    $log.info('selecting row ', this.results.ipList[0]);
                    this.gridInstance.selectRows(this.results.ipList[0]);
                    dataToAddToDomain=this.results.ipList;
                } else {
                    dataToAddToDomain=this.results.ipList;
                    this.navToIpInspectionDetail(this.results.ipList);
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
                this.allSerialsHaveInspections = true;
                if (angular.isObject(this.results.availableSerials)) {
                    if (this.results.availableSerials.length > 0) {
                        this.allSerialsHaveInspections = false;
                    }
                }
                
                return (this.hasMoreThanOneRow(data.ipList));
            });
    }

    navToIpInspectionDetail(data) {
        let parms = {};
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        } else {
            if(this.allSerialsHaveInspections) {
                return;
            }
            //parms = this.setQueryParms(this.results[0]);
            //TODO : Sent the serial numbers that do not have inspection
            
            parms = this.setQueryParms(this.results.availableSerials);
            //parms = super.getUser().getUserData();
            parms['serials'] = this.results.availableSerials;
        }
        $log.info('navToIpInspectionDetail');
        this.$state.go("app.ipinspection.ipinspectiondetail", {data: parms});
    }

    setQueryParms(data) {
        return angular.merge({},super.getUser().getUserData(),data);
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

export default IpInspectionListController;
