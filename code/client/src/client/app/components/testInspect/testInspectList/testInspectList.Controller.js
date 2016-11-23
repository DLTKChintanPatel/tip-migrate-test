'use strict';

import $log from 'hlog';
import TestInspectController from '../testinspect.controller';

class TestInspectListController extends TestInspectController {

    constructor(testInspectListService, dataService, $state, $q, $stateParams, $scope) {

        super('testInspectList', dataService, $state, $q, $stateParams, true, $scope);
        this.ipService = testInspectListService;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.results = null;
        this.disabledMessage = null;
        this.gridConfiguration = this.getGridConfiguration();
        this.activate();
}

activate(){
    super.activate();    
        
        this.getGridAndData()
            .then(hasMoreThanOne => {    
                $log.info('TestInspectListController', hasMoreThanOne);
                //    $log.info('selecting row ', this.results.testInspectList[0]);
                //    this.gridInstance.selectRows(this.results.testInspectList[0]);
            });
    }

    getGridConfiguration() {
        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.results.testInspectList'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
            columns: this.ipService.getTestInspectListColumns(this.isSerialized),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
            onRowClick: (e) => {
               // let onHold = e.data.partOnHold ? e.data.partOnHold : false;
               // this.allSerialsHaveInspections = onHold;
               // this.showOnHoldMessage = onHold;
               // if (!onHold)
               //     this.navToTestInspectDetail(e.data, false);
            },
            onContentReady: (e) => {
                e.component.selectRowsByIndexes(0);

                var selectedRowKey = e.component.getKeyByRowIndex(0);
                $log.info('Selected row keys are : ', selectedRowKey);
            },
            onInitialized: (e) => {
                $log.info('Setting gridInstance to ', e.component);
                //this.gridInstance = e.component;
            },
            selection: { mode: 'single' },
            paging: {
                pageSize: 10
            },
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'testinspectlist');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'testinspectlist',e)                    ;
                }
            },
            onSelectionChanged: (selectedItems) => {
                $log.info('onSelectionChanged');
            },
            wordWrapEnabled: true
        };
        return gridConfiguration;
    }

    getGridAndData() {
        let parms = this.setQueryParms({data: ""});
        return this.ipService.getTestInspectionListing(parms)
            .then(data => {
                $log.info('Received: ', data);
                this.results = data;
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDescription;
                this.selectedPartOnHold = data.partOnHold;
                this.userHasSkillLevel = data.userHasSkillLevel;

                if (!this.userHasSkillLevel){
                    this.disabledMessage = "Skill not assigned";
                } else if (this.selectedPartOnHold){
                    this.disabledMessage = "Part on hold";
                }

                return (this.hasMoreThanOneRow(data.testInspectList));
            });
    }
    navToTestInspectDetail(data, autoNavigated) {
        let parms = {};
        if (angular.isObject(data)) {
            parms = this.setQueryParms(data);
        } else {
            parms = this.setQueryParms(this.results.availableSerials);
            parms['serials'] = this.results.availableSerials;
        }        
        $log.info('navToTestInspectDetail');
        parms.autoNavigated = autoNavigated;   //JPC 4/5/16 ID#31948 Tell IP Detail the navigation state
        this.$state.go('app.testinspect.testinspectcreate', { data: parms });
    }
    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }
}
export default TestInspectListController;