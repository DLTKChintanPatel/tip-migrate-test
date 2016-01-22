'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcReassignController extends NonConformanceController {
    constructor(ncReassignService, dataService, $state, $q, $stateParams) {
        super('ncReassign', dataService, $state, $q);
        this.$stateParams = $stateParams;
        //from view
        this.email = '';
        this.lastName = '';
        this.firstName = '';
        this.department = '';
        this.inputLoginId = '';
        this.inputApprovalGroup = '';
        this.inputApprovalGroupDescription = '';
        this.searchContent = 'person';
        this.currentlyAssignedTo = super.getUser().getLoginId();


        this.resultParameters = {};
        this.gridConfiguration = {};
        this.queryResultsColumns = [];
        this.queryResults = [];


        this.ncReassignService = ncReassignService;
        this.queryListTabActive = true;
        this.resultListTabActive = false;

        this.activate();
    }
    activate() {

        this.gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.queryResults',
                columns: 'vm.queryResultsColumns'
            },

            wordWrapEnabled: true,
            rowAlternationEnabled: true,
            onRowClick: function(selectedItems) {
                $log.info('onRowClick', selectedItems);
                const data = selectedItems.data;
                if (angular.isDefined(data)) {
                    this.vm.resultParameters = {
                        department: data.department,
                        loginId: data.loginId,
                        approvalGroup: data.approvalGroup
                    };
                }
            },
            selection: { mode: 'single' },
            headerFilter: {
                visible: true
            },
            paging: {
                pageSize: 10
            },
            pager: {
                showNavigationButtons: true,
                allowedPageSizes: [10]
            }
        };
    }
    isPerson() {
        return angular.equals(this.searchContent, 'person');
    }
    onClickQueryOk() {
        $log.info('onClickQueryOk()');
        const queryData = {
            approvalGroup: this.inputApprovalGroup,
            description: this.inputApprovalGroupDescription,
            loginId: this.inputLoginId,
            firstName: this.firstName,
            lastName: this.lastName,
            department: this.department,
            email: this.email,
            businessUnit: super.getUser().getBusinessUnit(),
            masterBusinessUnit: super.getUser().getUserData().masterBusinessUnit,
            searchItem: (this.isPerson() ? 0 : 1)
        };
        this.ncReassignService.getData(queryData).then(result => {
            $log.info('ncReassign data source result ', result);

            if (this.isPerson()) {
                this.queryResultsColumns = this.ncReassignService.resultGridColumnDefinitions;
            } else {
                this.queryResultsColumns = this.ncReassignService.approvalGridColumnDefinitions;
            }

            this.queryResults = result;
            return this.queryResults;
        });

        this.resultListTabActive = true;
    }
    onClickQueryCancel() {
        $log.info('onClickQueryCancel()');
        if (this.$state.previousState.name === 'app.nonconformance.nccreate') {
            this.$state.go(this.$state.previousState.name, { ncCreateObj: this.$stateParams.ncCreateObj });
        } else {
            this.$state.go('app.nonconformance.ncclosure', { data: this.resultParameters });
        }
    }
    onClickResultListOk() {
        $log.info('onClickResultListOk()');
        if (this.$state.previousState.name === 'app.nonconformance.nccreate') {
            if (this.isPerson()) {
                this.$stateParams.ncCreateObj.ncData.ncWhoResp = this.resultParameters.loginId;
            } else {
                this.$stateParams.ncCreateObj.ncData.ncWhoResp = this.resultParameters.approvalGroup;
            }
            this.$state.go(this.$state.previousState.name, { ncCreateObj: this.$stateParams.ncCreateObj });
        } else {
            this.$state.go('app.nonconformance.ncclosure', { data: this.resultParameters });
        }
    }
    onClickResultListCancel() {
        $log.info('onClickResultListCancel()');
        this.onClickQueryCancel();
        //this.queryListTabActive=true;
    }
    onClickSearchOnPerson() {
        $log.info('onClickSearchOnPerson()');
        this.dataSource = [];
    }
    onClickSearchOnGroup() {
        $log.info('onClickSearchOnGroup()');
        this.dataSource = [];
    }

}


export default NcReassignController;
