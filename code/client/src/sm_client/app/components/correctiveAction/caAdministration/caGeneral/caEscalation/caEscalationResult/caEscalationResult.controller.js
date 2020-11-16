// LINT_TAG 7D1B6C4A7EC39F485173D87CED0FA15DF403435624B62AEFAF5CAB1CD54D9950
'use strict';
import $log from 'hlog';
import caEscalationController from '../caEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridSelectRows } from '../../../../../grid/grid.controller';

class caEscalationResultController extends caEscalationController {
    constructor(caEscalationResultService, dataService, $state, caescalationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('caEscalationResult', dataService, caescalationdomain, caEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = caescalationdomain;
        this.caEscalationResultService = caEscalationResultService;
        this.caTaskPlanGridContainer = 'caTaskPlanGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.caTaskPlanGridConfig = this.getTaskPlanGridConfig( this );
        this.gridCanEdit = !this.domain.screenIsViewOnly;
        this.orignalCaTaskPlanGridData = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if (this.domain.selectedEscalation) {
            this.resultObject = this.domain.selectedEscalation;
            this.copySelectedEscalation = this.domain.selectedEscalation;
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate, true);
            this.caFlwActionDue = this.frmtDateToDate( this.resultObject.caFlwActionDue, true);
            this.caDateReq = this.frmtDateToDate( this.resultObject.caDateReq, true);
            this.caExtension = this.frmtDateToDate( this.resultObject.caExtension, true);
            this.customerDueDate = this.frmtDateToDate( this.resultObject.customerDueDate, true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('CA_CHANGED', function () {
            self.caChanged(self);
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedEscalation;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.caFlwActionDue = self.frmtDateToDate( self.resultObject.caFlwActionDue, true);
            self.caDateReq = self.frmtDateToDate( self.resultObject.caDateReq, true);
            self.caExtension = self.frmtDateToDate( self.resultObject.caExtension, true);
            self.customerDueDate = self.frmtDateToDate( self.resultObject.customerDueDate, true);
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
            self.caTaskPlanGridData =angular.copy( self.orignalCaTaskPlanGridData);
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.escalationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#caEscalationWarningModal').modal('show');
            }
        });

        self.loadTaskPlanGrid();

        $scope.$on('tip:logout', () => {
            $log.info("caEscalationResult tip:logout");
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
    }

    caChanged(self) {
        self.resultObject = self.domain.selectedEscalation;
        self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
        self.caFlwActionDue = self.frmtDateToDate( self.resultObject.caFlwActionDue, true);
        self.caDateReq = self.frmtDateToDate( self.resultObject.caDateReq, true);
        self.caExtension = self.frmtDateToDate( self.resultObject.caExtension, true);
        self.customerDueDate = self.frmtDateToDate( self.resultObject.customerDueDate, true);
        self.lastEscLoginid = self.resultObject.lastEscLoginid;
        self.domain.escalationDataEdited = false;
        self.loadTaskPlanGrid();
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    
    loadTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.resultObject.casn,
            "letter":       null //Don't send anything if tasks are consolidated into one letter
        };
        this.caTaskPlanGridData = this.caEscalationResultService.taskPlanGridData( params )
            .then( data => {
                $log.info( 'Received: ', data );
                let message = data.message;
                if ( message && messageType === 'ERROR' ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#caEscalationWarningModal' ).modal( 'show' );
                } else {
                    this.caTaskPlanGridData = data.caTaskPlans;
                    this.orignalCaTaskPlanGridData = angular.copy(this.caTaskPlanGridData);
                    this.store = new DevExpress.data.ArrayStore( {
                        "key":  'taskSequence',
                        "data": this.caTaskPlanGridData
                    } );
                    if ( message && messageType === 'INFO' ) {
                        this.warningMessage = this.vari[0][message];
                        angular.element( '#caEscalationWarningModal' ).modal( 'show' );
                    }
                }
            } );
    }

    getTaskPlanGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caEscalationResultService.getTaskPlanGridColumns( this.vari[0], self, self.scope, self.$compile );
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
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
            var dataGrid = getGridInstance( this.caTaskPlanGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.caRowData = e.component.getSelectedRowsData( 0 )[0];
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'assignTo' ) {
                e.editorOptions.maxLength = 8;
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
            let currentRow = gridGetRowIndexByKey( this.caTaskPlanGridContainer, e.key );
            if ( this.selectedRowIndex !== currentRow ) {
                gridSelectRows( this.caTaskPlanGridContainer, e.key, false );
            }
        };
        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            this.escalationUpdated();
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( e.oldData.lastEscLoginid != e.newData.lastEscLoginid ) && e.newData.lastEscLoginid ) {
                let params = {
                    "loginId":      e.newData.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.caEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
                            angular.element( '#caEscalationWarningModal' ).modal( 'show' );
                        }
                        d.reject();
                    } else {
                        e.key.lastEscLoginid = e.newData.lastEscLoginid;
                        this.escalationUpdated();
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

    saveEscalationResultData() {
        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        this.dateToString();
        deffered.then(() => {
            this.domain.selectedEscalation.whoModified = this.userData.loginId;
            this.domain.selectedEscalation.dateModified = this.getCurrentDate();
            this.domain.selectedEscalation.lastEscLoginid = this.lastEscLoginid;
            this.domain.selectedEscalation.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
            let params = {
                "correct":          this.domain.selectedEscalation,
                "caType":           this.domain.queriedData.caType ? this.domain.queriedData.caType : null,
                "canumber":         this.domain.queriedData.canumber ? this.domain.queriedData.canumber : null,
                "nextEscDate":      this.domain.queriedData.nextEscDate ? this.dateToFrmtDate(this.domain.queriedData.nextEscDate) : null,
                "businessUnit":     this.userData.businessUnit,
                "selectedNcStatus": this.domain.queriedData.selectedStatus, // DDD: TODO - Change name
                "caTaskPlans":      this.caTaskPlanGridData
            };
            this.dataService.saveCaEscalationData(params)
                .then(data => {
                    $log.info('saveCaescalationData: ', data);
                    if (data.data.message) {
                        if ( data.data.message == "INVALID_LOGINID") {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            angular.element('#caEscalationWarningModal').modal('show');
                        } else {
                            this.warningMessage = data.data.message;
                            angular.element('#caEscalationWarningModal').modal('show');
                        }
                    } else {
                        this.domain.EscalationList = data.data.caList;
                        this.caChanged(this);
                        this.domain.disabledNavigationBar = false;
                    }
                });
        });
    }

    
    dateToString () {
        /**Convert date object to string before saving */
        for ( var i = 0; i < this.caTaskPlanGridData.length; i++ ) {
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
             */
            this.caTaskPlanGridData[i].nextEscDate = this.caTaskPlanGridData[i].nextEscDate instanceof Date ? this.dateToFrmtDate( this.caTaskPlanGridData[i].nextEscDate ) : this.caTaskPlanGridData[i].nextEscDate ? this.dateToFrmtDate( new Date( this.caTaskPlanGridData[i].nextEscDate ) ) : null;
        }
    }

    openLoginIdFindForm() {
        this.openFromGrid = false;
        this.openLoginIdFindForm();
    } 

    openLoginIdFindFormGrid(index) {
        this.openFromGrid = true;
        this.loginIdFindFormClickIndex = index;
        this.openLoginIdFindForm(index);
    } 

    //Find Form Start
    openLoginIdFindForm(index) {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.openFromGrid != true) {
            if (data && data.length > 0 && data[0] && data[0].loginId) {
                this.lastEscLoginid = data[0].loginId;
                this.escalationUpdated();
            }
        } else {
            let index = this.loginIdFindFormClickIndex;
            let datagrid = getGridInstance(this.caTaskPlanGridContainer);
            let key = datagrid.getKeyByRowIndex(index);
            if (data && data[0]) {
                datagrid.byKey(key).then(dataField => {
                    if (data[0].loginId) {
                        dataField.lastEscLoginid = data[0].loginId;
                        this.escalationUpdated();
                    }
                });
            }
        }

        
    }
    //Find Form End

    validateEscalationId(deffered) {
        if (this.domain.escalationDataEdited && this.lastEscLoginid) {
            let params = {
                "loginId":      this.lastEscLoginid,
                "businessUnit": this.userData.businessUnit
            };
            this.caEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element( '#caEscalationWarningModal' ).modal( 'show' );
                        deffered.reject();
                    }
                } else {
                    deffered.resolve();
                }
            } );
        } else {
            deffered.resolve();
        }
    }

    drilldownEscalationId () {
        this.viewInfoDrilldown( this.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}

export default caEscalationResultController;