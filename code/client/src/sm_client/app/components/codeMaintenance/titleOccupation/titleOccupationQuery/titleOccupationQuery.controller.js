// LINT_TAG FAB737E30DA14AF1A3856333BACEC3207D2A8A2A75C9B3A6B5F15A1BA6576F8C
'use strict';
import $log from 'hlog';
import TitleOccupationController from '../titleOccupation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller'
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';


class TitleOccupationQueryController extends TitleOccupationController {
    constructor(titleOccupationQueryService, dataService, $state, titleOccupationDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('titleoccupationquery', dataService, titleOccupationDomain, titleOccupationQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.titleOccupationQueryService = titleOccupationQueryService;
        this.dataService = dataService;
        this.domain = titleOccupationDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.domain.isCreatingNewTitleOccupation = false;
        this.vari = this.dataService.returnLanguage();

        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "titleOccupationList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        if(!this.$state.previousState.name.includes("app.codemaintenance.titleoccupation")){
            this.domain.clearDomain();
        }
        this.initializeVariables();
    }

    initializeVariables() {
        this.titleOccupationQuery = {
            activeRecords: true
        };
    }

    clear() {
        this.initializeVariables();
    }

    operationCodeSet() {

    }

    performQuery() {
        let params = {
            personnelTitle: this.titleOccupationQuery.personnelTitle,
	        personnelTitleDesc: this.titleOccupationQuery.personnelTitleDesc,
            rStatus: this.titleOccupationQuery.activeRecords == true
                ? "A"
                : (this.titleOccupationQuery.activeRecords == false ? "I" : this.titleOccupationQuery.activeRecords),
            includeChildBU: this.titleOccupationQuery.includeChildBU
        }

        this.titleOccupationQueryService.getTitleOccupationQueryResult(params).then(data => {
            if(data.message) {
                this.warningMessage = data.message
                angular.element("#titleOccupationQueryWarningModal").modal("show");
            } else {
                if(data.personnelTitleList) {
                    this.domain.titleOccupationGridData = data.personnelTitleList;
                } else {
                    this.domain.titleOccupationGridData = [];
                }
                this.domain.firstLoad = true;
                if(this.domain.titleOccupationGridData.length == 1 && !this.titleOccupationQuery.activeRecords) {
                    this.domain.currentSelectedTitleOccupationRecord = this.domain.titleOccupationGridData[0];
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationdetails");
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = {};
                    this.$state.go("app.codemaintenance.titleoccupation.titleoccupationlist");
                }
            }
        })
    }

    openPartNumber() {
        angular.element("#partNumberQuery").modal("show");
        openPartNumberFindForm(this);
    }

    partNumberFindFormGridClickOK(partNumberSelectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if(partNumberSelectedRows.length > 0) {
            this.titleOccupationQuery.partNumber = partNumberSelectedRows[0].partNumber;
        }
    }

    openOperationFindForm() {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_ROUTING" );
        angular.element("#OperationFind").modal("show");
        openOperationFindForm( this, findFormParams );
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        this.titleOccupationQuery.operationCode = selectRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element("#WorkOrderFind").modal("hide");
        this.titleOccupationQuery.workOrder = selectedRow.workOrder;
    }
}

export default TitleOccupationQueryController
