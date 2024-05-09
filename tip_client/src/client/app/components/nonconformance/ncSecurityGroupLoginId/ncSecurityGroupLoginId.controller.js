'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

class NcSecurityGroupLoginIdController extends NonConformanceController{
    constructor($state, NCSecurityGroupLoginIdService, $stateParams, dataService, $q, $scope) {
        super('ncSecurityGroupLoginId', dataService, $state, $q, $scope);
        REST.set(this, dataService); 
        this.dataService = dataService;
        this.name = 'ncSecurityGroupLoginId';
        this.$state = $state;
        this.ncData = $stateParams.ncData;
        this.navToIP = $stateParams.navToIP;
        this.fromState = $stateParams.fromState;  //JPC 3/10/16 ID#31994
        this.ipStateData = $stateParams.ipStateData; 
        this.ncSecurityGroupLoginIdService = NCSecurityGroupLoginIdService;
        this.selectedUserId = '';
        this.selectedDept = "";
        this.loginId = super.getUser().getLoginId();
        this.businessUnit = super.getUser().getBusinessUnit();
        console.log("this.ncData",$stateParams.ncData); 
        this.queryData = {
            approvalGroup: this.ncData.ncTypeObject.dfltApprGrpWd,
            businessUnit: this.businessUnit,
            masterBusinessUnit: super.getUser().getUserData().masterBusinessUnit,
            searchItem: 0
        };        
        this.gridContainer = 'gridContainer';
        this.getResults();
        super.activate();
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });
        this.gridConfiguration = this.gridConfiguration(); 
        //console.log(this.vari[0]);
    }// End of Constructor


    gridConfiguration() {
        var resultGridColumnDefinitions = [
                {
                    alignment: "center",
                    dataField: 'loginId',
                    caption: 'Login ID'
                },{
                    alignment: "center",
                    dataField: 'firstName',
                    caption: 'First Name'
                },{
                    alignment: "center",
                    dataField: 'lastName',
                    caption: 'Last Name'
                },{
                    alignment: "center",
                    dataField: 'phone',
                    caption: 'Telephone'
                },{
                    alignment: "center",
                    dataField: 'email',
                    caption: 'Email'
                }
            ];
            let result = new GridController().getGridDefaultConfig();
            result['bindingOptions'] = {
                // dataSource: 'vm.queryResults'
                dataSource: 'vm.results'  
            }
            result['columns'] = resultGridColumnDefinitions;
            result['paging'] = {
                pageSize: 10
            }
            result['selectedRowKeys'] = [1];
            result['headerFilter'] = {
                visible: true
            }
            result['onRowClick']  = (e) => {
                this.onRowClick(e);
            }
			result['stateStoring'] = {
				enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'ncsecuritygrouplogin');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'ncsecuritygrouplogin',e);
                }
			}
			result['onContentReady'] = (e)=>{
				e.component.selectRowsByIndexes(-1);
                var selectedRowKey = e.component.getKeyByRowIndex(0);
                $log.info('Selected row keys are : ', selectedRowKey);
			}

        return result;
    }

    onclickSelectLogin() {
        $log.info('Assigned User: ' + this.selectedUserId);
        if(this.ncData){
            if (this.selectedUserId) {
                //this.ncData.loginId = this.selectedUserId; //lgh - 4/10/2016 - 32320: shouldn't assign to loginId. Used on the server to set whoModified.
                if(this.ncData.ncWhoResp != this.selectedUserId){
                    this.ncData.lastEscLoginid = "";
                    this.ncData.escsn = 0;
                }
                this.ncData.ncWhoResp = this.selectedUserId;
                this.ncData.ncDeptResp = this.selectedDept;
                this.ncSecurityGroupLoginIdService.saveExistingNonConformance(this.ncData).then(data=>{
                    this.unlockNC({
                        "businessUnit" : this.businessUnit,
                        "loginId" : this.loginId,
                        "ncsn" : this.ncData.ncsn
                    });
                    this.navBack();      //JPC 3/10/16 ID#31994       
                });
            } else {
                this.warningMessage = 'Please select a row before continuing.';
                angular.element('#warningMess').modal('show');
            }
        } else {
            this.warningMessage = 'Missing ncData error, please contact your system administrator.';
            angular.element('#warningMess').modal('show');
        }
    }
    navBack() {  //JPC 3/10/16 ID#31994 
        if (this.navToIP) {
            this.navigateBackToIP(this.ipStateData);
        } else if (this.fromState) {
            this.navigateBackTo(this.fromState, {ncsn: this.ncData.ncsn});
        } else {
            this.navigateToList();            
        }           
    }

    onRowClick(e) {
        //Somewhere either in the Dev Express or in the transpiling this funciton gets moved to a different level
        // and as such needs to drill back down into the 'vm' to be scoped correctly.
        this.selectedUserId = e.values[0];
        this.selectedDept = e.data.department;
        $log.info('Assigned User: ' + this.selectedUserId);
    }

    unlockNC(data){
        return this.ncSecurityGroupLoginIdService.unlock(data);
    }    
    clickHideWarning() {
        $log.info('clickHideWarning');
        angular.element('#warningMess').modal('hide');
    }  
    getResults(){
        return this.dataService.getNonConformanceReassignPersonOrApprovalGroup(this.queryData).then(result => {
            $log.info('ncSecurityGroupLoginIdService data source result ', result.data.findPersonResponse);
            this.queryResults = result.data.findPersonResponse;
//            $("#gridContainer").dxDataGrid("instance").refresh();            
            return result.data.findPersonResponse;
        });
    }
}


export default NcSecurityGroupLoginIdController;
