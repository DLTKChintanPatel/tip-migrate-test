// LINT_TAG E96988D83DBB4BEEDE3FD47386AE393F7C725700BC8F7DD003F5BB18AF6159D9
'use strict';
import $log from 'hlog';
import TraceElementStatusController from '../traceElementStatus.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class TraceElementStatusFormViewController extends TraceElementStatusController {
    constructor(traceElementStatusFormViewService, dataService, $state, traceelementstatusdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('traceElementStatusFormView', dataService, traceelementstatusdomain, traceElementStatusFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = traceelementstatusdomain;
        this.traceElementStatusFormViewService = traceElementStatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.historyListGridContainer = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.findFormLoaded = {};
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("traceElementStatusFormView tip:logout");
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

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.loadDates();
        });

        this.loadDates();
    }

    loadDates() {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.opdatetime = this.domain.selectedListRow ? this.frmtDateToDate(this.domain.selectedListRow.opdatetime) : null;
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateModified) : "";
            this.domain.selectedListRow.dateUidConfirmedString = this.domain.selectedListRow ? this.dateToFrmtDateDetailed(this.domain.selectedListRow.dateUidConfirmed) : "";
        }
    }

    openPartNumberFindFormModal() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
            this.dataModified();
        }
    }

    openWorkOrderFindFormModal() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            this.domain.selectedListRow.workOrder = selectedListRow.workOrder;
            this.dataModified();
        }
    }

    openOperationFindFormModal(fld) {
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            this.fldType = fld;
            angular.element("#OperationFind").modal("show");
            let params = {
                "appliesTo": []
            };
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0 ) {
            if (this.fldType == "LO") {
                this.domain.selectedListRow.lastOperation = selectedListRows[0].operationCode;
            } else if (this.fldType == "NO") {
                this.domain.selectedListRow.nextOperation = selectedListRows[0].operationCode;
            }
            this.dataModified();
        }
    }

    openFactoryFindFormModal() {
        this.findFormLoaded.tipFactoryFindForm = true;
        this.timeout(() => {
            openFactoryFindForm(this);
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRows) {
        angular.element('#factoryQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.factoryCode = selectedRows[0].factoryCode;
            this.dataModified();
        }
    }

    openLocationFindFormModal() {
        this.findFormLoaded.tipLocationFindForm = true;
        this.timeout(() => {
            angular.element("#locationQuery").modal("show");
            openLocationFindForm(this, { "moduleType": "SN" }, false);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openWorkCenterFindFormModal() {
        this.findFormLoaded.tipWorkCenterFind = true;
        this.timeout(() => {
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(selectedListRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (selectedListRow) {
            this.domain.selectedListRow.workCenter = selectedListRow.workCenter;
            this.dataModified();
        }
    }

    openAuditTrail() {
        if (this.domain.selectedListRow) {
            let params = {
                "snsn":         this.domain.selectedListRow.snsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };
            this.traceElementStatusFormViewService.getTraceElementStatusHistory(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#traceElementStatusFormViewWarningModal").modal("show");
                } else {
                    angular.element("#traceElementStatusAuditModal").modal("show");
                    this.traceElementStatusHistoryListGridConfig = this.getHistoryListGridConfig();
                    this.historyList = data.snTransCurrAuditList;
                    getGridInstance(this.historyListGridContainer).refresh();
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceElementStatusFormViewService.getHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
        };
        gridConfig.editing = {
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#traceElementStatusFormViewWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TraceElementStatusFormViewController;
