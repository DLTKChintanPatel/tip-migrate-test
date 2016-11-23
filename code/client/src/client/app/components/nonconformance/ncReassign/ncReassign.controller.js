'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcReassignController extends NonConformanceController {
    constructor(ncReassignService, dataService, $state, $q, $stateParams, domain, $scope) {
        super('ncReassign', dataService, $state, $q, $scope);
        this.$stateParams = $stateParams;
        this.domain = domain;

        //from view
        this.email = '';
        this.lastName = '';
        this.firstName = '';
        this.department = '';
        this.inputLoginId = '';
        this.inputApprovalGroup = '';
        this.inputApprovalGroupDescription = '';
        this.searchContent = 'person';
        if (this.domain.nonconformCloseResponseDto) {
            this.currentlyAssignedTo = this.domain.nonconformCloseResponseDto.ncWhoResp;
        } else {
            if (this.$stateParams.ncCreateObj.ncData.ncWhoResp) {
                this.currentlyAssignedTo = this.$stateParams.ncCreateObj.ncData.ncWhoResp;            
            }
        }

        this.resultParameters = {};
        this.gridConfiguration = this.getGridConfiguration();
        this.queryResultsColumns = [];
        this.queryResults = [];

        this.ncReassignService = ncReassignService;
        this.queryListTabActive = true;
        this.resultListTabActive = false;
    }
    getGridConfiguration() {
        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.queryResults',
                columns: 'vm.queryResultsColumns'
            },
            allowColumnReordering: true,
            allowColumnResizing: true,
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
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncreassign');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncreassign',e);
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
        return gridConfiguration;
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
        this.gridConfiguration.stateStoring = {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncreassign');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncreassign',e);
                }
            };
    }
    onClickQueryCancel() {
        $log.info('onClickQueryCancel()');
        if (this.$state.previousState.name === 'app.nonconformance.nccreate') {
            // (ncCreateObj, nonconformanceListDto, ncSerial)
            this.navigateToCreate(this.$stateParams.ncCreateObj, null, null, null);
            //this.$state.go(this.$state.previousState.name, { ncCreateObj: this.$stateParams.ncCreateObj });
        } else {
            this.navigateToClosure(null, null, null);
        }
    }
    onClickResultListOk() {
        $log.info('onClickResultListOk()');

        var ncWhoResp = null;
        if (this.isPerson()) {
            ncWhoResp = this.resultParameters.loginId;
        } else {
            ncWhoResp = this.resultParameters.approvalGroup;
        }
        if (ncWhoResp) {
            if (this.$state.previousState.name === 'app.nonconformance.nccreate') {
                this.$stateParams.ncCreateObj.ncData.ncWhoResp = ncWhoResp;
                // TODO
                this.$state.go(this.$state.previousState.name, { ncCreateObj: this.$stateParams.ncCreateObj });
            } else {
                var temp = this.domain.nonconformCloseResponseDto;
                temp.ncWhoResp = ncWhoResp;
                temp.ncWhoRespIsDirty = true;
                this.domain.setNonconformCloseResponseDto(temp);
                //(nonconformanceListDto, taskPlanComplete)
                this.navigateToClosure(null, null);
            }
        } else {
            let entity = 'an Approval Group';
            if (this.isPerson()) {
                entity = 'a Person';
            }
            var message = 'Please choose ' + entity + ' before continuing.'; 
            $log.info(message);
            this.warningMessage = message;
            angular.element('#warningMess').modal('show');    
        }
    }
    onClickResultListCancel() {
        $log.info('onClickResultListCancel()');
        this.onClickQueryCancel();
    }
    onClickSearchOnPerson() {
        $log.info('onClickSearchOnPerson()');
        this.dataSource = [];
    }
    onClickSearchOnGroup() {
        $log.info('onClickSearchOnGroup()');
        this.dataSource = [];
    }
    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }
}


export default NcReassignController;
