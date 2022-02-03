// LINT_TAG 7FDFF05528676F1B8755AFE528BD6881FB8A3C12EE75984A3A8D870FB22475F9
'use strict';
import masterDataController from '../masterData.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';
import $log from 'hlog';
import lodash from 'lodash';

class mdRoutingController extends masterDataController {
    constructor ( dataService, mdroutingdomain, mdroutingservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( 'mdRouting', dataService, mdroutingdomain, mdroutingservice, $state, $stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingService = mdroutingservice;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.selectFirstRouteHistory = false;
        this.$stateParams = $stateParams;

        this.continueModelGen = [];

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if (!$state.previousState.name.includes("app.masterdata.mdrouting")) {
            this.getSfeSetup();
        }

        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "mdRouting tip:logout" );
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
        this.validateUnAuthorizedAccess("MDfrmRouting953", "NOT_AUTHORIZED_ROUTING");

        this.getAccessTypeForCurrentModule();
        if ( this.domain.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        }

        if (!this.$state.previousState.name.includes("app.masterdata.mdrouting")) {
            this.domain.recordEdited = false;
            this.domain.newRecord = false;
        }
    }

    getAccessTypeForCurrentModule() {
        this.domain.screenIsViewOnly = false;
        if (this.$stateParams && this.$stateParams.accessType) {
            this.domain.accessType = this.$stateParams.accessType;
        }
    }

    getRouteCodeData(routeData, onClick) {
        if ( routeData ) {
            let params = {
                "businessUnit":      routeData.businessUnit,
                "routeCode":         routeData.routeCode,
                "alternate":         routeData.alternate,
                "routingSequenceId": routeData.routingSequenceId,
                "routeRev":          routeData.routeRev,
                "routeNumber":       routeData.routeNumber,
                "planNumber":        routeData.planNumber,
                "planRevision":      routeData.planRevision,
                "rStatus":           this.domain.active ? "A" : "I",
                "mrpRouteRev":       routeData.mrpRouteRev
            };
            this.dataService.getRoutingData(params)
                .then(data => {
                    $log.info('routingList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#generalRoutingWarningModal').modal('show');
                    } else {
                        this.domain.routingData = data.data;
                        if (this.domain.accessType == "V" || (this.domain.routingData && this.domain.routingData.routeCode && this.domain.routingData.routeCode.businessUnit != this.userData.businessUnit)) {
                            this.domain.screenIsViewOnly = true;
                        } else {
                            this.domain.screenIsViewOnly = false;
                        }
                        // this.setScreenViewOnly(this.domain.routingData.routeCode);
                        if (onClick) {
                            this.navigateToRouteTab();
                        } else {
                            this.Scope.$broadcast('ROUTING_CHANGED');
                        }
                    }
                });
        }
    }

    getSfeSetup() {
        return this.getSfePwadmin(this.messageDialogBoxService)
            .then(data => {
                if (this.isNullOrEmptyString(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.masterdata.mdrouting.mdroutinglist');
    }

    navigateToRouteTab() {
        this.$state.go('app.masterdata.mdrouting.mdroutingroute');
    }

    //navigation
    prevRecord() {
        this.domain.selectedRoutingIndex--;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

    nextRecord() {
        this.domain.selectedRoutingIndex++;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

    firstRecord() {
        this.domain.selectedRoutingIndex = 0;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

    lastRecord() {
        this.domain.selectedRoutingIndex = this.domain.gridDataResults.length - 1;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

    allowFirst() {
        let result = (this.domain.selectedRoutingIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.selectedRoutingIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.gridDataResults ) {
            result = (this.domain.selectedRoutingIndex < (this.domain.gridDataResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.gridDataResults ) {
            result = (this.domain.selectedRoutingIndex < (this.domain.gridDataResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowCreate() {
        let result = true;
        if (this.domain.accessType != "E"
            || this.domain.recordEdited == true
            || this.domain.active == false) {
            result = false;
        }
        return result;
    }

    allowDelete() {
        let result = true;
        if (this.domain.recordEdited == true || this.domain.active == false) {
            result = false;
        }
        return result;
    }

    allowCopy() {
        let result = false;
        if (this.domain.recordEdited != true && this.domain.routingData && this.domain.routingData.routeCode
                && this.domain.routingData.routeCode.planApprovalStatus == 'APPROVED' && this.domain.active != false) {
            result = true;
        }
        return result;
    }

    validateNewRouteCodeData() {
        let warningMessage = "";
        if (!this.newRouteCode || !this.newRouteCode.trim()) {
            warningMessage = this.vari[0].PLEASE_ENTER_NEW_ROUTE_CODE_BEFORE;
        } else if (!this.newRouteCodeNumber) {
            warningMessage = this.vari[0].PLEASE_ENTER_NEW_ROUTE_NUMBER_BEFORE;
        }
        if (warningMessage) {
            this.warningMessage = warningMessage;
            angular.element("#generalRoutingWarningModal").modal("show");
            return false;
        }
        return true;
    }

    copyRouting() {
        if (this.validateNewRouteCodeData()) {
            this.domain.newRecord = true;
            this.domain.recordEdited = true;
            this.domain.selectedRouting = null;
            this.copyRoute.routeRev = 1;
            this.copyRoute.whoModified = this.userData.loginId;
            this.copyRoute.routingSequenceId = 0;
            this.copyRoute.routeCode = this.newRouteCode;
            this.copyRoute.routeNumber = this.newRouteCodeNumber;
            this.copyRoute.routeDesc = this.newRouteCodeDesc;
            this.copyRoute.mrpRouteRev = this.mrpRouteRev;
            // this.domain.routingData.routeCode.routeRev = 1;
            // this.domain.routingData.routeCode.whoModified = this.userData.loginId;
            // this.domain.routingData.routeCode.routingSequenceId = 0;
            // this.domain.routingData.routeCode.routeCode = this.newRouteCode;
            // this.domain.routingData.routeCode.routeNumber = this.newRouteCodeNumber;
            // this.domain.routingData.routeCode.routeDesc = this.newRouteCodeDesc;
            //this.Scope.$broadcast('ROUTING_CREATE');
            //this.navigateToRouteTab()
            this.saveCopy();
        }
    }

    openCopyRouting() {
        this.newRouteCode = "";
        this.newRouteCodeDesc = "";
        this.newRouteCodeNumber = "";
        this.mrpRouteRev = null;
        this.copyRoute = angular.copy(this.domain.routingData.routeCode);
        this.copyRoute.planNumber = null;
        this.copyRoute.planRevision = null;
        angular.element('#copyRouteCodeModal').modal('show');
    }

    saveCopy () {
        let copyOperationSteps = angular.copy(this.domain.routingData.operationSteps);
        if (copyOperationSteps != null && copyOperationSteps.length > 0) {
            copyOperationSteps.forEach(item => {
                item.planNumber = null;
                item.planRevision = null;
            });
        }
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          true,
            "routeCode":      this.copyRoute,
            "operationSteps": copyOperationSteps
        };
        this.dataService.saveUpdateRouting( params )
            .then( data => {
                $log.info( 'routingList: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                        angular.element( '#generalRoutingWarningModal' ).modal( 'show' );
                    } else if ( data.data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                        angular.element( '#generalRoutingWarningModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element( '#generalRoutingWarningModal' ).modal( 'show' );
                    }
                } else {
                    let routeCode = data.data.routeCode;
                    if (this.domain.newRecord) {
                        this.domain.routingList.push(routeCode);
                        this.domain.gridDataResults.push(routeCode);
                        this.domain.selectedRoutingIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.routingList.indexOf(this.domain.selectedRouting);
                        if (index != -1) {
                            this.domain.routingList.splice(index, 1, routeCode);
                        }
                        this.domain.gridDataResults[this.domain.selectedRoutingIndex] = routeCode;
                    }
                    this.domain.selectedRouting = routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    angular.element('#copyRouteCodeModal').modal('hide');
                    this.Scope.$broadcast('ROUTING_CHANGED_AND_GRID_UPDATED');
                }
            } );
    }

    createRouting() {
        this.domain.selectedRouting = null;
        this.domain.routingData = [];
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.routingData.routeCode = {
            "routeRev":           1,
            "whoModified":        this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "workOrder":          "N/A",
            "supersedePrev":      "F",
            "routingSequenceId":  0,
            "routeType":          "S",
            "routeReleased":      "T",
            "routeNumber":        1,
            "planApprovalStatus": "APPROVED"
        };
        // this.setScreenViewOnly(this.domain.routingData.routeCode);
        this.Scope.$broadcast('ROUTING_CREATE');
    }

    requestSave() {
        if (this.domain.newRecord) {
            this.saveRouting();
        } else {
            this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
            this.continueModelGen = this.saveRouting;
            angular.element('#yesRoutingWarningModal').modal('show');
        }
    }

    requestDelete() {
        this.warningMessage = this.vari[0].DELETE_ROUTING;
        this.continueModelGen = this.deleteRouting;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    modelYes() {
        this.continueModelGen();
    }

    saveRouting() {
        this.Scope.$broadcast('ROUTING_SAVE');
    }

    deleteRouting() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         this.domain.selectedRouting.routeCode,
            "routeRev":          this.domain.selectedRouting.routeRev,
            "alternate":         this.domain.selectedRouting.alternate,
            "routingSequenceId": this.domain.selectedRouting.routingSequenceId,
            "planNumber":        this.domain.selectedRouting.planNumber,
            "planRevision":      this.domain.selectedRouting.planRevision,
            "mrpRouteRev":       this.domain.selectedRouting.mrpRouteRev
        };
        this.dataService.deleteRoutingData(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.removeFromGrid();
                }
            });
    }

    reactivateRoutingInit() {
        this.continueModelGen = this.reactivateRouting;
        this.warningMessage = this.vari[0].REACTIVATE_ROUTING;
        angular.element('#yesRoutingWarningModal').modal('show');
    }

    reactivateRouting() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.domain.selectedRouting,
        };
        this.dataService.reactivateRouting( params )
            .then( data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.removeFromGrid();
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.routingList.indexOf(this.domain.selectedRouting);
        if (index != -1) {
            this.domain.routingList.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.selectedRoutingIndex, 1);
            if (this.domain.selectedRoutingIndex > 0) {
                this.domain.selectedRoutingIndex--;
            } else {
                this.domain.routingData = [];
            }
            this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        }
        if (this.$state && this.$state.current && this.$state.current.name.includes("app.masterdata.mdrouting.mdroutinglist")) {
            this.Scope.$broadcast('ROUTING_CHANGED_AND_GRID_UPDATED');
        } else {
            this.navigateToListTab();
        }
    }

    cancelRouting() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
    }

    openAuditHistory() {
        this.historyRouteCodeGridData = [];
        this.historyRouteCodeGridContainer = this.enums.HISTORY_ROUTE_CODE_GRID_CONTAINER;
        this.historyRouteCodeGenericName = this.enums.HISTORY_ROUTE_CODE_GENERIC_NAME;
        if (!this.historyRouteCodeGridConfig) {
            this.historyRouteCodeGridConfig = this.getHistoryRouteCodeGridConfig(this);
        }

        this.historyOpStepsGridData = [];
        this.historyOpStepsGridContainer = this.enums.HISTORY_OP_STEPS_GRID_CONTAINER;
        this.historyOpStepsGenericName = this.enums.HISTORY_OP_STEPS_GENERIC_NAME;
        if (!this.historyOpStepsGridConfig) {
            this.historyOpStepsGridConfig = this.getHistoryOpStepsGridConfig(this);
        }

        const routeData = this.domain.selectedRouting;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routingNumber":     routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "mrpRouteRev":       routeData.mrpRouteRev
        };
        this.dataService.getRoutingAuditList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.selectFirstRouteHistory = true;
                    let historyGrid = getGridInstance(this.historyRouteCodeGridContainer);
                    if (historyGrid) {
                        historyGrid.deselectAll();
                    }
                    this.historyRouteCodeGridData = data.data.routeCodeList;
                    angular.element('#auditModal').modal('show');
                }
            });
    }

    getHistoryRouteCodeGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryRouteCodeColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 || this.selectFirstRouteHistory) {
                this.selectFirstRouteHistory = false;
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.getRouteCodeAuditData(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.historyRouteCodeGridContainer, self.historyRouteCodeGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.historyRouteCodeGridContainer, self.historyRouteCodeGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        return gridConfig;
    }

    getHistoryOpStepsGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryOpStepsColumns( this.vari[0] );
        gridConfig.columnMinWidth = 100;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.historyOpStepsGridContainer, self.historyOpStepsGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.historyOpStepsGridContainer, self.historyOpStepsGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        return gridConfig;
    }

    getRouteCodeAuditData(routeData) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "routeRev":          routeData.routeRev,
            "alternate":         routeData.alternate,
            "rStatus":           routeData.rstatus,
            "routingSequenceId": routeData.routingSequenceId,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routeNumber":       routeData.routeNumber,
            "mrpRouteRev":       routeData.mrpRouteRev
        };
        this.dataService.getRoutingData(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.historyOpStepsGridData = data.data.operationSteps;
                }
            });
    }

    getHistoryRouteCodeColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORG
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    getHistoryOpStepsColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "dataType":     'date',
                "caption":      lang.HOST_IMPORT_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTING_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
        ];
        return columns;
    }
}

export default mdRoutingController;
