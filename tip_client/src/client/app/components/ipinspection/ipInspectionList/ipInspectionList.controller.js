'use strict';
import $log from '../../../../hiram-logger.js';
import IpInspectionController from '../ipinspection.controller';

class IpInspectionListController extends IpInspectionController {
    constructor(ipInspectionListService, dataService, $state, $stateParams, $q, ipInspection, $scope) {
        super('ipinspectionlist', dataService, $state, $stateParams, $q, ipInspection, true, $scope);
        this.hidden = true;
        this.ipService = ipInspectionListService;
        this.onHoldMessage = "Part on Hold";
        this.dataService = dataService;
        this.allSerialsHaveInspections = null;
        this.gridConfiguration = this.getGridConfiguration();;
        this.results = null;
        this.gridInstance = null;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.onHold = false; 
        
        this.isSerialized = super.getUser().getIsSerialized();

        let operationRequestDTO = {
            operation : super.getUser().getOperation(),
            businessUnit : super.getUser().getBusinessUnit()
        };
         this.dataService.getOperation(operationRequestDTO).then(response => {
             if (response.data.launchExternalType === 'S') {
                $state.go('app.testinspect.testinspectlist');
            } else {
                this.activate();
            }
        });
    }
 
    activate() {
        super.activate();
             
        this.getGridAndData()
            .then(hasMoreThanOne => {                
                $log.info('IpInspectionController::hasMoreThanOne() ', hasMoreThanOne);
                let dataToAddToDomain = {};
                if (hasMoreThanOne) {  //Need to determine if it's zero inspections or 1 or more than 1.
                    let uniqueIpsns = this.results.ipList.map( item => {
                        return item.ipsn;
                    }).filter( (val, idx, self) => {
                        return self.indexOf(val) == idx;
                    });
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
                        $("#gridContainer").dxDataGrid('instance').selectRows(this.results.ipList[0]);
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
                        if (this.userHasSkill) {
                            this.navToIpInspectionDetail(null, true);
                        } else {
                            this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
                            angular.element('#warningMess').modal('show');
                        }
                    }
                }
                //add the ipdata
                this.ipInspection.addIpData(dataToAddToDomain);
            });
    }
    getGridConfiguration() {
        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.results.ipList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.ipService.getIpInspectionListingColumnDefinitions(this.isSerialized),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
                if (e.data.userHasSkill && !this.onHold) {
                    this.navToIpInspectionDetail(e.data, false);
                } else {
                    if (this.onHold) {
                        this.warningMessage = "The Part is on Hold, editing the Inspection is not allowed.";
                        angular.element('#warningMess').modal('show');
                    } else if (!e.data.userHasSkill) {
                        this.warningMessage = "You have not been assigned the required Skill Level or the required Skill Level has expired.";
                        angular.element('#warningMess').modal('show');
                    }
                }
            },
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);

                var selectedRowKey = e.component.getKeyByRowIndex(0);
                $log.info('Selected row keys are : ', selectedRowKey);
            },
            selection: { mode: 'single' },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ipinspectionlist');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ipinspectionlist',e);
                }
            },
            paging: {
                pageSize: 10
            },
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
                var data = selectedItems.selectedRowsData[0];
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDesc;
            },
            wordWrapEnabled: true
        };
        return gridConfiguration;
    }

    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }

    getGridAndData() {
        return this.ipService.getIpInspectionListing()
            .then(data => {
                $log.info('Received: ', data);
                this.results = data;
                this.onHold = data.partIsOnHold;
                this.userHasSkill = data.userHasSkill;
                this.allSerialsHaveInspections = true;
                if (angular.isObject(this.results.availableSerials)) {
                    if (this.results.availableSerials.length > 0) {
                        this.allSerialsHaveInspections = false;
                    }
                }
                let moreThanOne = this.hasMoreThanOneRow(data.ipList);
                return (moreThanOne);
            });
    }
    navToIpInspectionDetail(data, autoNavigated) {
        if (!this.onHold && (!data || (data && data.userHasSkill))){
            let parms = {};
            if (angular.isObject(data)) {
                parms = this.setQueryParms(data);
            } else {
                //parms = this.setQueryParms(this.results[0]);
                //TODO : Sent the serial numbers that do not have inspection

                parms = this.setQueryParms(this.results.availableSerials);
                parms['serials'] = this.results.availableSerials;
            }        
            $log.info('navToIpInspectionDetail');
            parms.autoNavigated = autoNavigated;   //JPC 4/5/16 ID#31948 Tell IP Detail the navigation state
            this.$state.go('app.ipinspection.ipinspectiondetail', { data: parms, fromState: 'app.ipinspection.ipinspectionlist', readOnly: false });
        }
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
}

export default IpInspectionListController;
