// LINT_TAG 26A150F2FF6E8F71DCE01E7AFAA405AD540AF3C26D44328C886C751A2E9AD847
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';


class issuetoUpdateController extends CodeMaintenanceController {
    constructor(issuetoUpdateService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('issuetoUpdate', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.issuetoUpdateService = issuetoUpdateService;
        this.record = [];
        this.activate();
        this.domain.queryData = [];
        
    }
    activate(){
        let params = {
             businessUnit: "ORA"
        };
        this.dataService.listissuetoUpdate( params )
            .then( data => {
                $log.info( 'listissuetoUpdate: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gtToolUseList;
                    this.domain.queryData=data.data.gtToolUseList[0];
                    this.domain.queryData.isNew=false;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                   // this.navToListTab();
                }
            } );
    }
    listissuetoUpdate( params ) {
        return this.dataService.listissuetoUpdate(params).then(result => result.data);
    }
    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = [];
        this.queryData = [];
    }
    queryData() {
        $log.info('queryData');
        let params = {
            loginId: this.domain.queryData.loginId,
            firstName: this.domain.queryData.firstName,
            lastName: this.domain.queryData.lastName,
            deptNum: this.domain.queryData.deptNum,
            toolNum: this.domain.queryData.toolNum,
            locateCode: this.domain.queryData.locateCode,
            workCenter: this.domain.queryData.workCenter,
            comments: this.domain.queryData.comments
        };
        this.listStockRoomLocation(params)
            .then(data => {
                $log.info('listStockRoomLocation: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistStockRoomLocationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtLocationList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            });
    }

    // triggerSave() {
    //     this.segmentScope.$broadcast('SAVE_DATA');
    // }

    saveData() {
        let params = {
            

            toolNum: this.domain.queryData.toolNum,
            gtype:this.domain.queryData.gtype,
            toolNumStatus:this.domain.queryData.toolNumStatus,
            outEmployee: this.domain.queryData.outEmployee,
            inEmployee: this.domain.queryData.inEmployee,
            outDate: this.domain.queryData.outDate,
            inDate: this.domain.queryData.inDate,
            dueDate: this.domain.queryData.dueDate,
            toolUseInMtsn: this.domain.queryData.toolUseInMtsn,
            toolUseOutMtsn: this.domain.queryData.toolUseOutMtsn,
            workOrder: this.domain.queryData.workOrder,
            outQty:this.domain.queryData.outQty,
            outLocation:this.domain.queryData.outLocation,
            inLocation: this.domain.queryData.inLocation,
            outStockRoom:this.domain.queryData.outStockRoom,
            inStockRoom: this.domain.queryData.inStockRoom,
            project: this.domain.queryData.project,
            deptNum: this.domain.queryData.deptNum,
            toolUseGroup: this.domain.queryData.toolUseGroup,
            businessUnit: this.domain.queryData.businessUnit,
            parentToolNum: this.domain.queryData.parentToolNum,
            factoryCode: this.domain.queryData.factoryCode,
            programCode: this.domain.queryData.programCode,
            contract:this.domain.queryData.contract,
            gtStatusCode:this.domain.queryData.gtStatusCode,
            
            workCenter: this.domain.queryData.workCenter,
            issuedToLocation: this.domain.queryData.locateCode,
            
        }
        this.SaveOrUpdateIssuetoUpdate(params)
            .then(data => {
                $log.info('SaveOrUpdateIssuetoUpdate: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetCategoryFormView').modal('show');
                } else {
                    // if (this.domain.newRecord == true) {
                    //     this.domain.originalGridData.push(data.category);
                    //     this.domain.originalGridData.push(data.categoryDesc);
                    //     this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                    // } else {
                    //     this.domain.originalGridData[this.domain.currentRecordIndex].category = data.category;
                    //     this.domain.originalGridData[this.domain.currentRecordIndex].categoryDesc = data.categoryDesc;
                    // }
                    // this.domain.currentSelectedRecord.category = data.category;
                    // this.domain.currentSelectedRecord.categoryDesc = data.categoryDesc;
                    // //this.domain.viewOnly = true;
                    // this.domain.saveCancel();
                    // this.segmentScope.$broadcast('RECORD_CHANGED');
                    alert("successfully updated");
                    this.domain.queryData.loginId="";
                    this.domain.queryData.firstName="";
                    this.domain.queryData.lastName="";
                    this.domain.queryData.deptNum="";
                    this.domain.queryData.toolNum="";
                    this.domain.queryData.locateCode="";
                    this.domain.queryData.workCenter="";
                    this.domain.queryData.comments="";
                }

            });

    }
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        //this.domain.queryData = rowData[0];
        this.domain.queryData.loginId = rowData[0].loginId;
        this.domain.queryData.firstName = rowData[0].firstName;
        this.domain.queryData.lastName = rowData[0].lastName;
        this.domain.queryData.deptNum = rowData[0].deptNum;
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this);
    }
    locationFindFormGridClickOK(rowData) {
        angular.element('#locationQuery').modal('hide');
       // this.domain.queryData = rowData[0];
        this.domain.queryData.locateCode = rowData[0].locateCode;
    }
    openWorkCenterFindForm() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }
    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        //this.domain.queryData = rowData[0];
        this.domain.queryData.workCenter = rowData[0].workCenter;
    }
    openAssetNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(data) {
        angular.element('#assetNumberQuery').modal('hide');
        //this.domain.queryData = rowData[0];
        this.domain.queryData.assetNumber = rowData[0].assetNumber;
    }

    
    SaveOrUpdateIssuetoUpdate(params) {
        return this.dataService.SaveOrUpdateIssuetoUpdate(params).then(result => result.data);
    }
}
export default issuetoUpdateController;