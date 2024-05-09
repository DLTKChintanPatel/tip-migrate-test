'use strict';

import $log from '../../../../hiram-logger.js';
import TestInspectController from '../testinspect.controller';

class TestInspectListController extends TestInspectController {

    constructor(testInspectListService, dataService, $state, $q, $stateParams, $scope) {

        super('testInspectList', dataService, $state, $q, $stateParams, true, $scope);
        this.tiService = testInspectListService;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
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
            columns: this.tiService.getTestInspectListColumns(this.isSerialized),
            headerFilter: {
                visible: true
            },
            rowAlternationEnabled: true,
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
                    return this.dataService.setGridLayout(super.getUser(), 'testinspectlist',e);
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
        return this.tiService.getTestInspectionListing(super.getUser().getUserData())
            .then(data => {
                $log.info('Received: ', data);
                this.results = data;
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDescription;
                this.selectedPartOnHold = data.partIsOnHold;
                this.userHasSkillLevel = data.userHasSkillLevel;

                if (!this.userHasSkillLevel){
                    this.disabledMessage = "Skill not assigned";
                } else if (this.selectedPartOnHold){
                    this.disabledMessage = "Part on hold";
                }

                if ((data.testInspectList && data.testInspectList.length === 0) && (this.userHasSkillLevel && !this.selectedPartOnHold)) {
                    this.navToTestInspectDetail(data, false);
                }

                return (this.hasMoreThanOneRow(data.testInspectList));
            });
    }
    navToTestInspectDetail(data, autoNavigated) {
        let parms = {};
        $log.info('navToTestInspectDetail');
        this.$state.go('app.testinspect.testinspectcreate', { data: parms });
    }
}
export default TestInspectListController;