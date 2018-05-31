'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};

//TODO Not used as of 4/6/2018, remove this all if still not used in a year.

class LoginIdFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.name = 'loginIdFindForm';
        this.dataService = dataService
        this.scope = $scope;
        this.loginIdListGridContainer = 'loginIdListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.loginIdListGridConfig = this.getLoginIdListGridConfig();
        this.loginIdListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findLoginIdCodes(){
        angular.element('#findlogResult').trigger('click');
        this.loginIdListGridData = [];
        let params ={
            loginId: this.findForm.loginId,
            departmentNumber: this.findForm.departmentNumber,
            firstName: this.findForm.firstName,
            lastName: this.findForm.lastName,
            inspectionStamp: this.findForm.inspectionStamp,
            countryCode: this.findForm.countryCode,
            supervisor: this.findForm.supervisor,
            securityGroup: this.findForm.securityGroup,
            businessUnit: this.userData.businessUnit,
        }
        this.dataService.getLoginIdList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#loginIdQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                this.loginIdListGridData = data.data.loginIdList;
                if(!this.loginIdListGridData || !(this.loginIdListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    getLoginIdListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getLoginIdListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        }
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.loginIdListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.loginIdRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.loginIdRowData = e.data;
        }
        return gridConfig; 
    }

    getLoginIdListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'loginId',
                caption: 'Login Id'
            }, 
            {
                alignment: 'center',
                dataField: 'firstName',
                caption: 'First Name'
            }, 
            {
                alignment: 'center',
                dataField: 'lastName',
                caption: 'Last Name'
            },
            {
                alignment: 'center',
                dataField: 'inspStamp',
                caption: 'Inspection Stamp'
            },
            {
                alignment: 'center',
                dataField: 'phone',
                caption: 'Phone Number'
            },
            {
                alignment: 'center',
                dataField: 'phoneExtension',
                caption: 'Phone Extension'
            },
            {
                alignment: 'center',
                dataField: 'email',
                caption: 'Email Address'
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: 'Buyer'
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption: 'Planner'
            },
            {
                alignment: 'center',
                dataField: 'deptNum',
                caption: 'Department Number'
            },
            
        ];
        return columns;
    }

    clickLoginIdOkFunction(){
        let dataGrid = getGridInstance(this.loginIdListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.loginIdFindFormGridClickOK(selectedRows);
        
    }

    loginIdGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.loginIdRowData = {}
    }


}

export function openLoginIdFindForm(pageScope){
    angular.element('#findlogQuery').trigger('click');
    parentScope = pageScope;
    
}

export default LoginIdFindFormController;