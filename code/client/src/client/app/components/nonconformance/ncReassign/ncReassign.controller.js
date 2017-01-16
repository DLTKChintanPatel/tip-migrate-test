'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

class NcReassignController extends NonConformanceController {
    constructor(ncReassignService, dataService, $state, $q, $stateParams, ncdomain, $scope) {
        super('ncReassign', dataService, $state, $q, $scope);
        REST.set(this, dataService);  
        this.$stateParams = $stateParams;
        this.domain = ncdomain;
        this.dataService = dataService;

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
        this.gridConfiguration = {};
        this.queryResultsColumns = [];
        this.queryResults = [];

        this.ncReassignService = ncReassignService;
        this.queryListTabActive = true;
        this.resultListTabActive = false;
        this.gridContainer = 'gridContainer'
        this.activate();
        
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        
    }
    activate() {
		super.activate();
        this.gridConfiguration = new GridController().getGridDefaultConfig();
        this.gridConfiguration['bindingOptions'] = {
            // dataSource: 'vm.queryResults' ,
            dataSource: 'vm.results',
            columns: 'vm.queryResultsColumns'
        }
        this.gridConfiguration['onRowClick'] = (selectedItems) => {
            $log.info('onRowClick', selectedItems);
                const data = selectedItems.data;
                if (angular.isDefined(data)) {
                    this.resultParameters = {
                        department: data.department,
                        loginId: data.loginId,
                        approvalGroup: data.approvalGroup
                    };
                }
        }
        this.gridConfiguration['paging'] = {
            pageSize: 10
        }
        this.gridConfiguration['pager'] = {
            showNavigationButtons: true,
            allowedPageSizes: [10]
        }
        this.gridConfiguration['headerFilter'] = {
            visible: true
        }
        // this.gridConfiguration = {
        //     bindingOptions: {
        //         dataSource: 'vm.queryResults',
        //         columns: 'vm.queryResultsColumns'
        //     },

        //     wordWrapEnabled: true,
        //     rowAlternationEnabled: true,
        //     onRowClick: function(selectedItems) {
        //         $log.info('onRowClick', selectedItems);
        //         const data = selectedItems.data;
        //         if (angular.isDefined(data)) {
        //             this.vm.resultParameters = {
        //                 department: data.department,
        //                 loginId: data.loginId,
        //                 approvalGroup: data.approvalGroup
        //             };
        //         }
        //     },
        //     selection: { mode: 'single' },
        //     headerFilter: {
        //         visible: true
        //     },
        //     paging: {
        //         pageSize: 10
        //     },
        //     pager: {
        //         showNavigationButtons: true,
        //         allowedPageSizes: [10]
        //     }
        // };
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
