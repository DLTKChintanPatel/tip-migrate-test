'use strict';
import $log from 'src/client/hiram-logger.js';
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

        this.ncReassignService = ncReassignService;
        this.resultParameters = {};
        this.queryResultsPerson = [];
        this.queryResultsGroup = [];
        this.showPerson = false;
        this.showGroup = false;
        this.columnsPerson = this.ncReassignService.getResultGridColumnDefinitions();
        this.columnsGroup = this.ncReassignService.getApprovalGridColumnDefinitions();
        this.gridConfigurationPerson = this.getGridConfigurationPerson();        
        this.gridConfigurationGroup = this.getGridConfigurationGroup();
        this.gridLayout = null;   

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
		this.gridConfiguration['stateStoring'] = {
			enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncreassignPerson');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncreassignPerson',e);
                }
		}
        
        return gridConfig;
    }
    getGridConfigurationGroup() {
        let gridConfiguration = {
            bindingOptions: {
                dataSource: 'vm.queryResultsGroup'
            },
            columns: this.columnsGroup,
            allowColumnReordering: true,
            allowColumnResizing: true,            
            wordWrapEnabled: true,
            rowAlternationEnabled: true,            
            onRowClick: (e) => {
                $log.info('onRowClick', e);
                const data = e.data;
                if (angular.isDefined(data)) {
                    this.resultParameters = {
                        department: data.department,
                        loginId: data.loginId,
                        approvalGroup: data.approvalGroup
                    };
                }
            },
            //onContentReady: (e) => {
            //    $log.info('onContentReady', e);
               // e.component.selection = e.component.element[0];
            //},
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncreassignGroup');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncreassignGroup',e);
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
    retrieveData(isPerson) {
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
            searchItem: (isPerson ? 0 : 1)
        };
        return this.ncReassignService.getData(queryData).then(result => {
            $log.info('ncReassign data source result ', result);
            if (this.isPerson()) {                    
                this.queryResultsPerson = result;   
            } else {                               
                this.queryResultsGroup = result; 
            }  
        });
    }
    onClickQueryOk() {        
        $log.info('onClickQueryOk()');        
        this.retrieveData(this.isPerson());        
        this.resultListTabActive = true;
        this.queryListTabActive = false;
        this.showPerson = this.isPerson();
        this.showGroup = !this.showPerson;         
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
    onClickQueryTab() {
        this.queryListTabActive = true;
        this.resultListTabActive = false;    
    }
    onClickResultsTab() {
        this.queryListTabActive = false;
        this.resultListTabActive = true; 
    }  
}


export default NcReassignController;
