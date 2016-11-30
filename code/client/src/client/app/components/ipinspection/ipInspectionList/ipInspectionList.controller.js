'use strict';
import $log from 'hlog';
import IpInspectionController from '../ipinspection.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

class IpInspectionListController extends IpInspectionController {
    constructor(ipInspectionListService, dataService, $state, $stateParams, $q, ipInspection, $scope) {
        super('ipinspectionlist', dataService, $state, $stateParams, $q, ipInspection, true, $scope);

        REST.set(this, dataService);  
        this.hidden = true;
        this.allSerialsHaveInspections = true;
        this.ipService = ipInspectionListService;
        this.gridContainer = 'gridContainer';
        this.gridConfiguration = null;
        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.dataService = dataService;
//        this.allSerialsHaveInspections = null;
        
        this.isSerialized = super.getUser().getIsSerialized();
        this.vari;
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        this.activate();
    }

    activate() {
        super.activate();
        this.vari = REST.get(this).returnLanguage();
        this.gridConfiguration = new GridController().getGridDefaultConfig();
        this.gridConfiguration['bindingOptions'] = {
            // dataSource: 'vm.results.ipList' 
            dataSource: 'vm.results'
        }
        this.gridConfiguration['columns'] = this.ipService.getIpInspectionListingColumnDefinitions(this.isSerialized);
        this.gridConfiguration['onRowClick'] = (e) => {
            this.navToIpInspectionDetail(e.data, false);
        }
        this.gridConfiguration['paging'] = {
            pageSize: 10
        }
        this.gridConfiguration['onInitialized'] = (e) => {
                $log.info('Setting gridInstance to ', e.component);
            this.gridInstance = e.component;
        }
        this.gridConfiguration['onSelectionChanged'] = (selectedItems) => {
                $log.info('onSelectionChanged');
            var data = selectedItems.selectedRowsData[0];
            this.selectedPartNumber = data.partNumber;
            this.selectedDescription = data.partDesc;
        }
        // this.gridConfiguration = {
        //     bindingOptions: {
        //         dataSource: 'vm.results.ipList'
        //     },
        //     allowColumnReordering: true,
        //     allowColumnResizing: true,
        //     columns: this.ipService.getIpInspectionListingColumnDefinitions(this.isSerialized),
        //     headerFilter: {
        //         visible: true
        //     },
        //     rowAlternationEnabled: true,
        //     onRowClick: (e) => {
        //         this.navToIpInspectionDetail(e.data, false);
        //     },
        //     onContentReady: (e) => {
        //         e.component.selectRowsByIndexes(0);

        //         var selectedRowKey = e.component.getKeyByRowIndex(0);
        //         $log.info('Selected row keys are : ', selectedRowKey);
        //         //e.component.getSelectedRowKeys();
        //         //e.component.getSelectedRowsData();
        //         //this.selectedPartNumber = this.getKeysFromSelectedRow(selectedRowKey, 'partNumber');
        //         //this.selectedDescription = this.getKeysFromSelectedRow(selectedRowKey, 'partDesc');
        //     },
        //     onInitialized: (e) => {
        //         $log.info('Setting gridInstance to ', e.component);
        //         this.gridInstance = e.component;
        //     },
        //     selection: { mode: 'single' },
        //     // stateStoring: {
        //     //     enabled: true,
        //     //     type: 'localStorage',
        //     //     storageKey: 'ipInspectionStorage'
        //     // },
        //     paging: {
        //         pageSize: 10
        //     },
        //     // pager: {
        //     //     showPageSizeSelector: true,
        //     //     showNavigationButtons: true,
        //     //     allowedPageSizes: [8],
        //     //     showInfo: true
        //     // },
        //     onSelectionChanged: (selectedItems) => {
        //         $log.info('onSelectionChanged');
        //         var data = selectedItems.selectedRowsData[0];
        //         this.selectedPartNumber = data.partNumber;
        //         this.selectedDescription = data.partDesc;
        //     },
        //     wordWrapEnabled: true
        // };
        
        this.getGridAndData()
            .then(hasMoreThanOne => { 
              
                $log.info('IpInspectionController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                
                if(!(super.getUser().getUserData().launchExternalType == "I" && super.getUser().getUserData().opControlInspection == "T")){
                     
                     return false; 
                }               
                
                if (hasMoreThanOne) {  //Need to determine if it's zero inspections or 1 or more than 1.
                    let ipsnList = []; 
                    this.results.ipList.forEach(row => {
                        ipsnList.push(row.ipsn);
                    });
                    let uniqueIpsns = this.unique(ipsnList);
                    if (uniqueIpsns.length == 1) {

                        $log.info("only one unique ipsn was found in the results list.");
                        $log.info("serialized:", this.isSerialized, ",  allSerialsHaveInspections:", this.allSerialsHaveInspections);
                        if (this.isSerialized && !this.allSerialsHaveInspections) {
                            $log.info("Stay on list view because not all serial numbers are used in inspections.")
                            return;
                        }                
                        this.navToIpInspectionDetail(this.results.ipList[0], true);                                                
                    } else {
                        $log.info('selecting row ', this.results.ipList[0]);
                        this.gridInstance.selectRows(this.results.ipList[0]);
                        dataToAddToDomain = this.results.ipList;
                    }
                } else {
                    dataToAddToDomain = this.results.ipList;
                    if (angular.isArray(this.results.ipList) && this.results.ipList.length > 0) {
                        if (this.isSerialized && !this.allSerialsHaveInspections) {
                            return;
                        }                        
                        this.navToIpInspectionDetail(this.results.ipList[0], true);                        
                    } else {
                        this.navToIpInspectionDetail(null, true);
                    }
                }
                //add the ipdata
                this.ipInspection.addIpData(dataToAddToDomain); 
    });

    }
    getGridAndData() {
        return this.ipService.getIpInspectionListing()
            .then(data => {
                $log.info('Received: ', data);
                this.results = data;
                this.allSerialsHaveInspections = true;
                console.log('allSerialsHaveInspections',super.getUser().getUserData());
                if (angular.isObject(this.results.availableSerials)) {
                    if (this.results.availableSerials.length > 0) {
                        this.allSerialsHaveInspections = false;
                    }else if(angular.isObject(super.getUser().getUserData().workOrderSerials)){
                        if(super.getUser().getUserData().workOrderSerials.length == 0){
                            if(this.results.ipList.length == 0){
                                this.allSerialsHaveInspections = false;
                            }      
                        }
                    }
                } 
                //   console.log(this.vari);

                return (this.hasMoreThanOneRow(data.ipList));
        });
    }
    navToIpInspectionDetail(data, autoNavigated) {
        let parms = {};
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        } else {
            //parms = this.setQueryParms(this.results[0]);
            //TODO : Sent the serial numbers that do not have inspection

            parms = this.setQueryParms(this.results.availableSerials);
            //parms = super.getUser().getUserData();
            parms['serials'] = this.results.availableSerials;
        }        
        parms.ipType ="DEFAULT";
        $log.info('navToIpInspectionDetail',parms);

        parms.autoNavigated = autoNavigated;   //JPC 4/5/16 ID#31948 Tell IP Detail the navigation state
        this.$state.go('app.ipinspection.ipinspectiondetail', { data: parms });
 
    }
    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    getKeysFromSelectedRow(data, key) {
        const values = [];
        const keys = key.split(',');
        for (let k in keys) {
            const kv = keys[k];
            let found = false;
            for (let prop in data) {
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
    unique(aList) {  //#2 from http://jszen.com/best-way-to-get-unique-values-of-an-array-in-javascript.7.html   
        let usedValues = {};
        let uniqueList = [];
        for(let i = 0; i < aList.length; i++) {
            if (!usedValues[aList[i]]) {
                usedValues[aList[i]] = true; 
                uniqueList.push(aList[i]); 
            }
        }
        return uniqueList;
    };

}

export default IpInspectionListController;
