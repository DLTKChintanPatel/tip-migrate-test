// LINT_TAG 4A25616EEF8FC67B206AEE0EA42ADCBA106756B9DE5E487C74636EC2AD7892E7
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openWorkShiftFindForm } from '../../../common/workShiftFindForm/workShiftFindForm.controller';
import { openPersonnelTitleFindForm } from '../../../common/personnelTitleFindForm/personnelTitleFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';

class CurrentBusinessUnitController extends LoginIdController {
    constructor(currentBusinessUnitService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('currentBusinessUnit', dataService, loginIdDomain, currentBusinessUnitService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.currentBusinessUnitService = currentBusinessUnitService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        var self = this;

        $scope.$on('CANCEL_EDIT_MODE', function(event,arg){

        });
        
        $scope.$on('LOGIN_ID_RECORD_CHANGED', function(event,arg){
            self.loadLoginIdDetails();
        });

        if(!this.domain.currentSelectedLoginIdDetail.loginid) {
            this.loadLoginIdDetails();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("currentBusinessUnit tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }
    
    currentBusinessUnitAuditTrail() {
        if(this.domain.currentSelectedLoginIdDetail.loginid) {
            let self = this;
            this.currentBusinessUnitAuditTrailListGridContainer = this.enums.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GRID_CONTAINER;
            this.currentBusinessUnitAuditTrailListGenericName = this.enums.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GENERIC_NAME;
            this.currentBusinessUnitAuditTrailGridCanEdit = false;
            this.currentBusinessUnitAuditTrailGridData = [];
            this.qyeryButton = false;
            let params = {
                loginid: this.domain.currentSelectedLoginIdDetail.loginid
            }
            angular.element("#currentBusinessUnitAuditTrailModal").modal("show");
            this.currentBusinessUnitService.getCurrentBusinessUnitAuditTrail(params).then(data => {
                if(data.message) {
                    self.warningMessage = data.message;
                    angular.element("#currentBusinessUnitAuditTrailModal").modal("hide");
                    angular.element("#currentBusinessUnitWarningModal").modal("show");
                } else {
                    self.currentBusinessUnitAuditTrailListGridConfig = self.getCurrentBusinessUnitAuditTrailGridConfig(self);
                    if(data.acIdsBumAuditList) {
                        self.currentBusinessUnitAuditTrailGridData = data.acIdsBumAuditList;
                    } else {
                        self.currentBusinessUnitAuditTrailGridData = [];
                    }
                }
            })
        }
    }

    getCurrentBusinessUnitAuditTrailGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.currentBusinessUnitService.getCurrentBusinessUnitAuditTrailGridColumns(self.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.stateStoring = initGridStateStoring( self, self.currentBusinessUnitAuditTrailListGridContainer, self.currentBusinessUnitAuditTrailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.currentBusinessUnitAuditTrailListGridContainer, self.currentBusinessUnitAuditTrailListGenericName, self.currentBusinessUnitAuditTrailListGridConfig, self.vari[0], self.qyeryButton );
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( self.currentBusinessUnitAuditTrailGridData.length > 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };

        return gridConfig;
    }

    changeWorkShift() {
        
    }

    currentBusinessUnitDataChanged() {
        if(!this.domain.currentBusinessUnitDetail.businessUnit) {
            let newCurrentBusinessUnit = this.createNewBusinessUnit();
            for(var property in this.domain.currentBusinessUnitDetail) {
                if (this.domain.currentBusinessUnitDetail.hasOwnProperty(property)) {
                    newCurrentBusinessUnit[property] = this.domain.currentBusinessUnitDetail[property];
                }
            }
            this.domain.currentBusinessUnitDetail = newCurrentBusinessUnit;
        }
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }

    commentTextUpdated() {
        this.currentBusinessUnitDataChanged();
        this.domain.currentBusinessUnitDetail.commentTextUpdated = true;
    }

    //Change BU
    updateBU(BU) {
        this.newBU = BU;
        console.log("NEW BU", this.newBU);
    }

    changeBusinessUnit() {
        let self = this;
        var gridConfig = new GridController().getGridDefaultConfig();
        var customGridConfig = {
            "dataSource": {
                "store": {
                    "type": "array",
                    "key": "businessUnit",
                    "data": []
                }
            },
            "columnAutoWidth": false,
            "height": 200,
            "headerFilter": { "visible": false },
            "wordWrapEnabled": false,
            "onRowClick": (info) => {
                self.updateBU(info.data.businessUnit);
                document.getElementById("currentBusinessUnitDefaultBUBtn").disabled = false;
                document.getElementById("currentBusinessUnitSubmitBU").disabled = false;
                console.log("CliCKED");
            },
            "columns": [{
                "dataField": "businessUnit",
                "caption": "Business Unit"
            },
            {
                "dataField": "parentBu",
                "caption": "Parent Business Unit"
            },
            {
                "dataField": "businessUnitDesc",
                "caption": "Business Unit Description"
            },
            {
                "dataField": "buIsMasterBu",
                "caption": "Master Business Unit?"
            },
            {
                "dataField": "defaultBU",
                "caption": "Default BU ?"
            }
            ],
            "masterDetail": {
                "enabled": true,
                "template": function (container, options) {
                    var ChildData = options.data;

                    container.addClass("internal-grid-container");

                    $("<div>")
                        .addClass("internal-grid")
                        .dxDataGrid({
                            "allowColumnReordering": true,
                            //allowColumnResizing: true,
                            "headerFilter": {
                                "visible": false
                            },
                            "rowAlternationEnabled": true,
                            "selection": {
                                "mode": 'single'
                            },
                            "wordWrapEnabled": false,
                            "columnAutoWidth": true,
                            "onRowClick": (info) => {
                                self.updateBU(info.data.childBU);
                                document.getElementById("currentBusinessUnitDefaultBUBtn").disabled = false;
                                document.getElementById("currentBusinessUnitSubmitBU").disabled = false;
                                console.log(" CHILD CliCKED");
                                // this.isSelectedBU = true;
                                $('#currentBusinessUnitSubmitBU,#currentBusinessUnitDefaultBUBtn').removeClass("disabled");
                                info.jQueryEvent.stopPropagation();
                            },
                            "columns": [{
                                "dataField": "childBU",
                                "caption": "Business Unit"
                            },
                            {
                                "dataField": "parentBu",
                                "caption": "Parent Business Unit"
                            },
                            {
                                "dataField": "businessUnitDesc",
                                "caption": "Business Unit Description"
                            },
                            {
                                "dataField": "buIsMasterBu",
                                "caption": "Master Business Unit?"
                            },
                            {
                                "dataField": "defaultBU",
                                "caption": "Default BU?"
                            }
                            ],
                            "dataSource": ChildData.childBU
                        }).appendTo(container);
                }
            }
        };
        this.myConfig = angular.merge({}, gridConfig, customGridConfig);
        $("#currentBusinessUnitGridContainerBU").dxDataGrid(this.myConfig);

        this.dataService.getBUList({ "loginId": this.dataService.getUser().getUserData().loginId }).then(result => {
            let resultData = [];
            console.log("Mbu Cbu List ", result);
            if (result.data.masterBUList && result.data.masterBUList.length > 1) {
                let userObject = self.dataService.getUser().getUserData();
                let defaultBU = userObject.defaultBU;
                resultData = result.data.masterBUList;
                for (var i = 0; i < resultData.length; i++) {
                    if (resultData[i].businessUnit == defaultBU/* DEFAULT BU*/) {
                        resultData[i].defaultBU = "Yes";
                        break;
                    } else {
                        for (var j = 0; resultData[i].childBU && j < resultData[i].childBU.length; j++) {
                            if (resultData[i].childBU[j].childBU == defaultBU) {
                                resultData[i].childBU[j].defaultBU = "Yes";
                            }
                        }
                    }
                }
            } else {
                resultData = [];
            }
            $("#currentBusinessUnitGridContainerBU").dxDataGrid({
                "dataSource": {
                    "store": {
                        "data": resultData
                    }
                }
            });
            angular.element("#currentBusinessUnitSelectBU").modal('show');
        });
    }

    newBUSubmit() {
        let self = this;
        let buObj = { "businessUnit": this.newBU };
        this.dataService.getUserFromServerWhenChangeBusinessUnit(buObj).then(result => {
            console.log("NEW User Data", result.data);
            if (result.data.message) {
                angular.element("#currentBusinessUnitSelectBU").modal("hide");
                angular.element("#currentBusinessUnitBuChangeFailed").modal("hide");
            } else {
                self.dataService.getUser().setUserData(result.data);
                console.log("NEW Dataservice user Data", self.dataService.getUser().getUserData());
                self.scope.$emit('BUSINESS_UNIT_CHANGED');
                self.scope.$emit('LOGIN_ID_RECORD_CHANGED');
                super.updateUserData(self.newBU);
                angular.element("#currentBusinessUnitSelectBU").modal("hide");
                document.getElementById("currentBusinessUnitDefaultBUBtn").disabled = true;
                document.getElementById("currentBusinessUnitSubmitBU").disabled = true;
            }
        });
    }

    cancelBUModal() {
        this.newBU ="";
        $('#currentBusinessUnitSubmitBU,#currentBusinessUnitDefaultBUBtn').addClass("disabled");
    }

    setDefaultBU() {
        let loginId = this.dataService.getUser().getUserData().loginId;
        let defaultBU = this.newBU;
        console.log("SET DEFAULTdata",defaultBU);
        let obj ={
            "loginId" : loginId,
            "defaultBU" : defaultBU
        }
        this.dataService.setDefaultBusinessUnit(obj).then(result =>{
            console.log("SET DEFAULT",result.data);
            if(result.data.message == "Success"){
                let userObj = self.dataService.getUser().getUserData();
                userObj.defaultBU = defaultBU;
                console.log(self.dataService.getUser().getUserData());
                // angular.element('#successUpdate').modal('show');
            }
        });
    }
    //Change BU

    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }

    openLoginIdForm(){
        angular.element("#loginIdQuery").modal("show")
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRoe){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRoe && selectedRoe[0].loginId){
            this.domain.currentBusinessUnitDetail.supervisor = selectedRoe[0].loginId;
            this.domain.currentBusinessUnitDetail.supervisorFirstName = selectedRoe[0].firstName;
            this.domain.currentBusinessUnitDetail.supervisroLastName = selectedRoe[0].lastName;
            this.currentBusinessUnitDataChanged();
        }
    }

    openPersonnelTitleFindForm() {
        angular.element('#personnelTitleQuery').modal('show');
        openPersonnelTitleFindForm(this);
    }

    personnelTitleFindFormGridClickOK(selectedRows) {
        if(selectedRows != null && selectedRows[0] != null) {
            this.domain.currentBusinessUnitDetail.personnelTitle = selectedRows[0].personnelTitle;
            this.domain.currentBusinessUnitDetail.personnelTitleDescription = selectedRows[0].personnelTitleDesc;
            this. currentBusinessUnitDataChanged();
        }
        angular.element('#personnelTitleQuery').modal('hide');
    }

    openWorkShiftForm(){
        angular.element("#workShiftFind").modal("show");
        openWorkShiftFindForm(this);
    }

    workShiftFindFormGridClickOK(selectedRow){
        angular.element('#workShiftFind').modal('hide');
        if(selectedRow && selectedRow[0].workShift){
            this.domain.currentBusinessUnitDetail.workShift = selectedRow[0].workShift;
            this.domain.currentBusinessUnitDetail.workShiftDescription = selectedRow[0].workShiftDesc;
            this.currentBusinessUnitDataChanged();
        }
    }

    openCustomerFindForm() {
        angular.element("#customerQuery").modal("show")
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element("#customerQuery").modal("hide");
        if(selectedRow && selectedRow[0].customer) {
            this.domain.currentBusinessUnitDetail.restrictCustomer = selectedRow[0].customer;
            this.domain.currentBusinessUnitDetail.restrictCustomerName = selectedRow[0].customerName;
            this.currentBusinessUnitDataChanged();
        }
    }
}

export default CurrentBusinessUnitController;
