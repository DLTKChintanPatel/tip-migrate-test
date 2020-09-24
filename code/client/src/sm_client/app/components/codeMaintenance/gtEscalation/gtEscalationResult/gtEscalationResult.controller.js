// LINT_TAG D88FA7293D45384573064E5238CC8FFB9E8271FD4E92D5ED21E9FA82EE06C54E
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridSelectRows }from '../../../grid/grid.controller';

class gtEscalationResultController extends gtEscalationController {
    constructor(gtEscalationResultService,   dataService, $state, gtescalationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('gtEscalationResult', dataService, gtescalationdomain, gtEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = gtescalationdomain;
        this.gtEscalationResultService = gtEscalationResultService;
        this.gtEscalationListGridContainer = 'gtEscalationListGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.escalationEdited = false;
        this.gridListConfig = this.getListGridConfigs(this);
        this.gridCanEdit = true;
        if (this.domain.screenIsViewOnly) {
            this.gridCanEdit = false;
        }
        this.orignalEscalationListGridData = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.domain.selectedEscalation) {
            this.resultObject = this.domain.selectedEscalation;
            this.copySelectedEscalation = this.domain.selectedEscalation;
            this.escCalibDate = this.frmtDateToDate( this.resultObject.escCalibDate, true);
            this.escCalibLoginid = this.resultObject.escCalibLoginid;
            this.escTransDate = this.frmtDateToDate( this.resultObject.escTransDate, true);
            this.escTransLoginid = this.resultObject.escTransLoginid;

            this.loadGtMasterPreventiveMaintenanceGrid();
        }

        this.record = {};
        let self = this;
        $scope.$on('GT_CHANGED', function (event, arg) {
            self.gtChanged(self);
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedEscalation;
            self.escCalibDate = self.frmtDateToDate( self.resultObject.escCalibDate, true);
            self.escCalibLoginid = self.resultObject.escCalibLoginid;
            self.escTransDate = self.frmtDateToDate( self.resultObject.escTransDate, true);
            self.escTransLoginid = self.resultObject.escTransLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
            self.domain.gtEscalationFormGridData = angular.copy(self.orignalEscalationListGridData);
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.escalationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#gtEscalationWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("gtEscalationResult tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }

    gtChanged(self) {
        self.resultObject = self.domain.selectedEscalation;
        self.escCalibDate = self.frmtDateToDate( self.resultObject.escCalibDate, true);
        self.escCalibLoginid = self.resultObject.escCalibLoginid;
        self.escTransDate = self.frmtDateToDate( self.resultObject.escTransDate, true);
        self.escTransLoginid = self.resultObject.escTransLoginid;
        self.domain.escalationDataEdited = false;
        self.loadGtMasterPreventiveMaintenanceGrid();
    }

    loadGtMasterPreventiveMaintenanceGrid() {
        let params = {
            "toolNum":      this.resultObject.toolNum,
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                data = data.data;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#gtEscalationWarningModal').modal('show');
                } else {
                    this.domain.gtEscalationFormGridData = data.gtPreventMaintenanceList;
                    this.orignalEscalationListGridData = angular.copy(this.domain.gtEscalationFormGridData);
                }
            });
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
        this.escalationEdited = true;
    }

    escalationPmUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveEscalationResultData() {
        let deffered = $.Deferred();
        this.dateToString();
        deffered.then(() => {
            let params = {
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "toolNum":      this.resultObject.toolNum ? this.resultObject.toolNum : null,
                "businessUnit": this.userData.businessUnit,
                "escCalibLoginid":  this.escCalibLoginid,
                "escCalibDate":   this.escCalibDate ? this.dateToFrmtDate( this.escCalibDate) : null,
                "escTransLoginid":   this.escTransLoginid,
                "escTransDate":  this.escTransDate ? this.dateToFrmtDate( this.escTransDate) : null,
                "gtPreventMaintenances":    this.domain.gtEscalationFormGridData,
                "escalationModified": this.escalationEdited
            };
            this.dataService.saveGtEscalationData(params)
                .then(data => {
                    $log.info('saveGtEscalationData: ', data);
                    if (data.data.message) {
                        if ( data.data.message == "INVALID_LOGINID") {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            angular.element('#gtEscalationWarningModal').modal('show');
                        } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element('#gtEscalationWarningModal').modal('show');
                        }
                    } else {
                        this.domain.EscalationList[this.domain.selectedEscalationIndex].escCalibLoginid = this.escCalibLoginid;
                        this.domain.EscalationList[this.domain.selectedEscalationIndex].escTransLoginid = this.escTransLoginid;
                        this.domain.EscalationList[this.domain.selectedEscalationIndex].escCalibDate = this.escCalibDate;
                        this.domain.EscalationList[this.domain.selectedEscalationIndex].escTransDate = this.escTransDate;
                        this.domain.escalationDataEdited = false;
                        this.domain.disabledNavigationBar = false;
                        this.escalationEdited = false;
                    }
                });
        });
    }

    dateToString () {
        /**Convert date object to string before saving */
        for ( var i = 0; i <  this.domain.gtEscalationFormGridData.length; i++ ) {
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
             */
            this.domain.gtEscalationFormGridData[i].escPmDate = this.domain.gtEscalationFormGridData[i].escPmDate instanceof Date ? this.dateToFrmtDate( this.domain.gtEscalationFormGridData[i].escPmDate ) : this.domain.gtEscalationFormGridData[i].escPmDate ? this.dateToFrmtDate( new Date( this.domain.gtEscalationFormGridData[i].escPmDate ) ) : null;
        }
    }

    //Find Form Start
    openLoginIdFindFormCalib() {
        angular.element('#loginIdQuery').modal('show');
        this.openFrom = "CalibID";
        openLoginIdFindForm(this, false);
    }
    openLoginIdFindFormTrans() {
        angular.element('#loginIdQuery').modal('show');
        this.openFrom = "Trans";
        openLoginIdFindForm(this, false);
    }
    openLoginIdFindFormPm(index) {
        angular.element('#loginIdQuery').modal('show');
        this.loginIdFindFormClickIndex = index;
        this.openFrom = "PM";
        openLoginIdFindForm(this, false);

    }


    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.openFrom == "CalibID") {
            this.escCalibLoginid = data[0].loginId;
        }
        if (this.openFrom == "Trans") {
            this.escTransLoginid = data[0].loginId;
        }
        if (this.openFrom == "PM") {
            let index = this.loginIdFindFormClickIndex;
            let datagrid = getGridInstance(this.gtEscalationListGridContainer);
            let key = datagrid.getKeyByRowIndex(index);
            if (data && data[0]) {
                datagrid.byKey(key).then(dataField => {
                    if (data[0].loginId) {
                        dataField.escPmLoginid = data[0].loginId;
                        this.escalationPmUpdated();
                    }
                });
            }
        }
        
    }
    //Find Form End

    validateEscalationId(loginId) {
        if (this.domain.escalationDataEdited && loginId) {
            let params = {
                "loginId": loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.gtEscalationResultService.validateAssignToDataForNc(params).then(data => {
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element('#gtEscalationWarningModal').modal('show');
                    }
                }
            });
        }
    }

    drilldownEscalationCalibLoginId () {
        this.viewInfoDrilldown( this.escCalibLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownEscalationTransLoginId () {
        this.viewInfoDrilldown( this.escTransLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    activate() {
        if (this.domain.EscalationList) {
            this.EscalationListGridData = this.domain.EscalationList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gtEscalationListGridContainer);
        dataGrid.selectRows(this.domain.selectedEscalation, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0], self, self.scope, self.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 400;
        gridConfig.paging = {
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.gtRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onCellClick = ( e ) =>{
            $log.info( 'onCellClick ', e );
            if ( e.columnIndex != 0 ) { //Exclude multi select checkbox
                e.component.selectRows( e.key, false );
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = gridGetRowIndexByKey( this.gtEscalationListGridContainer, e.key );
            if ( this.selectedRowIndex !== currentRow ) {
                gridSelectRows( this.gtEscalationListGridContainer, e.key, false );
            }
        };
        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            this.escalationPmUpdated();
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( e.oldData.escPmLoginid != e.newData.escPmLoginid ) && e.newData.escPmLoginid ) {
                let params = {
                    "loginId":      e.newData.escPmLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.gtEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#gtEscalationWarningModal' ).modal( 'show' );
                        }
                        d.reject();
                    } else {
                        e.key.escPmLoginid = e.newData.escPmLoginid;
                        this.escalationPmUpdated();
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    getListGridColumns ( lang, self, $scope, $compile) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'pmType',
                "caption":   lang.PREVENTIVE_MAINTENANCE_TYPE,
                "cssClass":  'readonly',
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'escPmDate',
                "caption":   lang.DATE_NEXT_PM_ESC_DUE,
                "dataType":  'date',
                "allowEditing": true
            },
            {
                "alignment": 'center',
                "dataField": 'escPmLoginid',
                "caption":   lang.LAST_PM_ESC_ID,
                "allowEditing": true,
                "cellTemplate": (container, options) => {
                    if (options.data.escPmLoginid) {
                        container.append(`${options.data.escPmLoginid} `);
                    }
                    
                    container.append($compile(`<i class="fa fa-ellipsis-v cell-findform"
                    style="pointer-events: auto;cursor:pointer; margin-left: 80%;" ng-click="vm.openLoginIdFindFormPm(${options.rowIndex})"></i>`)($scope));
                    // container.append($compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindFormGrid(${options.rowIndex})"></i>`)($scope));
                },
            },
        ];
        return columns;
    }
}

export default gtEscalationResultController;