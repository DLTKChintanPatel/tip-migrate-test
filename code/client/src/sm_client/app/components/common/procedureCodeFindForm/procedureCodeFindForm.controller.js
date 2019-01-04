// LINT_TAG 45D6FAA34D8AC37704C0765DB2D480BBA2120F457148DE4E7161B2C0068457DE
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import Enums from '../../common/enums';

var parentScope = {};
var multiSelect = false;

//class LoginIdFindFormController{
	class ProcedureCodeFindFormController{
	constructor($stateParams, $state, $q, $scope, $compile, dataService){
        //this.name = 'loginIdFindForm';
		this.name = 'procedureCodeFindForm';
        this.dataService = dataService
        this.scope = $scope;
        //this.loginIdListGridContainer = 'loginIdListGridContainer'
		this.procedureCodeListGridContainer = 'procedureCodeListGridContainer'
        this.enums = new Enums();
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        //this.loginIdListGridConfig = this.getLoginIdListGridConfig();
		this.procedureCodeListGridConfig = this.getProcedureCodeListGridConfig();
        //this.loginIdListGridData = [];
		this.procedureCodeListGridData = [];
        this.findForm ={}
        this.isOKDisabled = false
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    //findLoginIdCodes(){
	findProcedureCodeCodes(){
        //angular.element('#findlogResult').trigger('click');
		angular.element('#findProcResult').trigger('click');
        //this.loginIdListGridData = [];
		this.procedureCodeListGridData = [];
        let params ={
            // loginId: this.findForm.loginId,
            // departmentNumber: this.findForm.departmentNumber,
            // firstName: this.findForm.firstName,
            // lastName: this.findForm.lastName,
            // inspectionStamp: this.findForm.inspectionStamp,
            // countryCode: this.findForm.countryCode,
            // supervisor: this.findForm.supervisor,
            // securityGroup: this.findForm.securityGroup,
            businessUnit: 'ORA',
			status:'A'
        }
        //this.dataService.getLoginIdList(params).then(data =>{
			//this.dataService.getProcedureCodeList(params).then(data =>{
                this.dataService.listProcedureCode(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                //angular.element('#loginIdQuery').modal('hide');
				angular.element('#ProcedureCodeQuery').modal('hide');
                angular.element('#warningMess').modal('show');
            }
            else{
                //this.loginIdListGridData = data.data.loginIdList;
				this.procedureCodeListGridData = data.data.gtCommCodeList;
                //if(!this.loginIdListGridData || !(this.loginIdListGridData.length > 0) ){
				if(!this.procedureCodeListGridData || !(this.procedureCodeListGridData.length > 0) ){
                    this.isOKDisabled = true
                }
            }
        });
    }

    //getLoginIdListGridConfig(){
	getProcedureCodeListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        //gridConfig['columns'] = this.getLoginIdListGridColumns(this.vari[0]);
		gridConfig['columns'] = this.getProcedureCodeListGridColumns(this.vari[0]);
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
            if ( multiSelect ) {
                //getGridInstance( this.loginIdListGridContainer ).option( 'selection.mode', 'multiple' );
				getGridInstance( this.procedureCodeListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.procedureCodeListGridContainer ).option( 'selection.mode', 'single' );
            }  
            var dataGrid = getGridInstance(this.procedureCodeListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                //this.loginIdRowData = e.component.getSelectedRowsData(0)[0];
				this.procedureCodeRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            //this.loginIdRowData = e.data;
			this.procedureCodeRowData = e.data;
        }
        return gridConfig; 
    }

    //getLoginIdListGridColumns(lang){
	getProcedureCodeListGridColumns(lang){
        let columns = [
		{
			alignment:'center',
			dataField:'commRefNum',
			caption:'Procedure Code'
		},
		{
			alignment:'center',
			dataField:'commDesc',
			caption:'Description'
		},
		{
			alignment:'center',
			dataField:'appliesToCalibration',
			caption:'Applies To Calibration'
		},
		{
			alignment:'center',
			dataField:'appliesToPm',
			caption:'Applies To Premetives'
		}
            // {
                // alignment: 'center',
                // dataField: 'loginId',
                // caption: 'Login Id',
                // cellTemplate: (container, options) => {
                    // if(options.data.loginId) {
                        // container.append(`${options.data.loginId} `);
                        // container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownLoginId(${options.rowIndex})"></i>`)(this.$scope));
                    // }
                // }
            // }, 
            // {
                // alignment: 'center',
                // dataField: 'firstName',
                // caption: 'First Name'
            // }, 
            // {
                // alignment: 'center',
                // dataField: 'lastName',
                // caption: 'Last Name'
            // },
            // {
                // alignment: 'center',
                // dataField: 'inspStamp',
                // caption: 'Inspection Stamp'
            // },
            // {
                // alignment: 'center',
                // dataField: 'phone',
                // caption: 'Phone Number'
            // },
            // {
                // alignment: 'center',
                // dataField: 'phoneExtension',
                // caption: 'Phone Extension'
            // },
            // {
                // alignment: 'center',
                // dataField: 'email',
                // caption: 'Email Address'
            // },
            // {
                // alignment: 'center',
                // dataField: 'partBuyer',
                // caption: 'Buyer',
                // cellTemplate: (container, options) => {
                    // if(options.data.partBuyer) {
                        // container.append(`${options.data.partBuyer} `);
                        // container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownBuyer(${options.rowIndex})"></i>`)(this.$scope));
                    // }
                // }
            // },
            // {
                // alignment: 'center',
                // dataField: 'partPlanner',
                // caption: 'Planner',
                // cellTemplate: (container, options) => {
                    // if(options.data.partPlanner) {
                        // container.append(`${options.data.partPlanner} `);
                        // container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.$scope));
                    // }
                // }
            // },
            // {
                // alignment: 'center',
                // dataField: 'deptNum',
                // caption: 'Department Number'
            // },
            
        ];
        return columns;
    }

    //clickLoginIdOkFunction(){
	clickProcedureCodeOkFunction(){
        //let dataGrid = getGridInstance(this.loginIdListGridContainer);
		let dataGrid = getGridInstance(this.procedureCodeListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        //parentScope.loginIdFindFormGridClickOK(selectedRows);
		parentScope.procedureCodeFindFormGridClickOK(selectedRows);
        
    }

    //loginIdGridClickCancel(){
	procedureCodeGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm ={}
        this.loginIdRowData = {}
    }

    drilldownLoginId(index) {
        //let datagrid = getGridInstance(this.loginIdListGridContainer);
		let datagrid = getGridInstance(this.procedureCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginId, this.vari[0].LOGIN_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownBuyer(index) {
        //let datagrid = getGridInstance(this.loginIdListGridContainer);
        let datagrid = getGridInstance(this.procedureCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
            });
        }
    }
    
    drilldownPlanner(index) {
        //let datagrid = getGridInstance(this.loginIdListGridContainer);
        let datagrid = getGridInstance(this.procedureCodeListGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.findForm.supervisor, this.vari[0].SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    viewInfoDrilldown ( value, caption, type ) {
        //caption is the title for said drilldown
        if ( !this.isNullOrEmpty( value ) && type != null ) {
            let userData = this.dataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown( this, caption, params );
        }
    }

}

// export function openLoginIdFindForm(pageScope, selectionModeMultiple){
    // angular.element('#findlogQuery').trigger('click');
    // parentScope = pageScope;

    // if ( selectionModeMultiple ) {
        // if ( selectionModeMultiple == true ) {
            // multiSelect = true;
        // } else {
            // multiSelect = false;
        // }
    // } else {
        // multiSelect = false;
    // }
    
// }
export function openProcedureCodeFindForm(pageScope, selectionModeMultiple){
    angular.element('#findProcQuery').trigger('click');
    parentScope = pageScope;

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }
    
}
//export default LoginIdFindFormController;
export default ProcedureCodeFindFormController;