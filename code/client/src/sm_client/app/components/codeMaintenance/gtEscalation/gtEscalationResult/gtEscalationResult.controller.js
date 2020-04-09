// LINT_TAG D88FA7293D45384573064E5238CC8FFB9E8271FD4E92D5ED21E9FA82EE06C54E
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class gtEscalationResultController extends gtEscalationController {
    constructor(gtEscalationResultService,   dataService, $state, gtescalationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('gtEscalationResult', dataService, gtescalationdomain, gtEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = gtescalationdomain;
        this.gtEscalationResultService = gtEscalationResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.EscalationListGridData = [];
        this.gridListContainer = 'gridListContainer';

        this.record = {};
        let self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        // if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
        //     this.record = angular.copy(this.domain.currentSelectedRecord);
        //     this.record.priority =(this.domain.currentSelectedRecord.priority).toString();
        //     this.record.isDefault =  this.record.isDefault === 'T' ? true:false;
        // }

        // this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if (this.domain.selectedEscalation) {
            //this.resultObjsect = this.domain.selectedEscalation;
            this.copySelectedEscalation = this.domain.selectedEscalation;
            //this.nextEscDate = this.frmtDateToDate( this.gtMasterResponseList.nextEscDate , true);
            //this.lastEscLoginid = this.gtMasterResponseList.lastEscLoginid;
            let params = {
                // toolNum:this.domain.selectedEscalation.toolNum,
                "toolNum":      "",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getGtEscalationResultList2(params)
                .then(data => {
                    $log.info('getGtEscalationResultList2: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#gtEscalationQueryWarningModal').modal('show');
                    } else {
                        this.gridListConfig = this.getListGridConfigs(this);
                        this.domain.EscalationFormGridData = data.data.gtPreventMaintenanceList;
                        this.domain.selectedEscalation = null;
                        this.record = data.data.gtPreventMaintenanceList[0];
                        // this.navigateToListTab();
                    }
                });
        }

        /* NEW FROM CRITICALITY CODE */
        // $scope.$on( 'RECORD_CHANGED', function ( ) {
        //     self.resultObject = self.domain.selectedEscalation;
        //     self.record = angular.copy(self.domain.currentSelectedRecord);
        //     self.record.priority =(self.domain.currentSelectedRecord.priority).toString();
        // } );
        // $scope.$on( 'SAVE_DATA', function ( ) {
        //     if(self.record.toolCriticalityCode && self.record.toolCriticalityCode != ""){
        //         self.saveData(self.record);
        //     }else{
        //         self.warningMessage = self.vari[0].ENTER_ASSET_CRITICALITY_CODE;
        //         this.warningMessOkClickAction = () => {
        //             setTimeout(() => { $('#assetCriticalitycode').focus(); }, 500);
        //         }

        //         angular.element('#warningMessAssetCriticalityFormView').modal('show');
        //     }
        // } );

        // $scope.$on( 'CANCEL_DATA', function ( ) {
        //     self.record = angular.copy(self.domain.currentSelectedRecord);
        // });

        /*END OF CRITICALITY*/

        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            // self.resultObject = self.domain.selectedEscalation;
            self.selectedEscalation = angular.copy(self.domain.currentSelectedRecord);
            // self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            // self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedEscalation;
            // self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            // self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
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

        /*new started*/

        // var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        this.activate();
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveEscalationResultData() {
        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        deffered.then(() => {
            //this.domain.selectedEscalation.whoModified = this.userData.loginId;
            //this.domain.selectedEscalation.dateModified = this.getCurrentDate();
            //this.domain.selectedEscalation.lastEscLoginid = this.lastEscLoginid;

        // this.domain.selectedEscalation.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
            let params = {

                "businessUnit":            this.userData.businessUnit,
                "certificateNum":          this.record.certificateNum,
                "commRefNum":              this.record.commRefNum,
                "completeDate":            this.record.completeDate,
                "dateModified":            this.record.dateModified,
                "escPmDate":               "12012018",
                "escPmLoginid":            this.record.PmLoginid,
                "gtPmSn":                  this.record.gtPmSn,
                "gtsn":                    this.record.gtsn,
                "intervalType":            this.record.intervalType,
                "intervalsQtyToDate":      this.record.intervalsQtyToDate,
                "lastPmDate":              this.record.lastPmDate,
                "maintainedIntOrExt":      "",
                "ncsn":                    this.record.ncsn,
                "nextPmDate":              "",
                "pmCalUses":               this.record.pmCalUses,
                "pmComplete":              this.record.pmComplete,
                "pmDueDate":               this.record.pmDueDate,
                "pmFrequency":             this.record.pmDueDate,
                "pmIntervalFrequency":     this.record.pmIntervalFrequency,
                "pmIntervalsDue":          "",
                "pmLastIntervalCompleted": this.record.pmLastIntervalCompleted,
                "pmMaintUpdated":          this.record.pmMaintUpdated,
                "pmStatus":                this.record.pmStatus,
                "pmTotalNumUses":          this.record.pmTotalNumUses,
                "pmType":                  this.record.pmType,
                "toolNum":                 this.record.toolNum,
                "vnumber":                 this.record.vnumber,
                "whoModified":             this.record.whoModified,
                "isNew":                   false

            // toolNum : "YOURS",
            // pmType : "LOVING",
            // businessUnit : this.userData.businessUnit,
            // commRefNum : null,
            // maintainedIntOrExt : null,
            // lastPmDate : null,
            // pmDueDate : null,
            // certificateNum : null,
            // whoModified: null,
            // dateModified: null,
            // escPmDate: "12012019",
            // escPmLoginid: "sri",
            // pmStatus: "Y",
            // pmComplete: "T",
            // completeDate: null,
            // ncsn: null,
            // gtsn: null,
            // nextPmDate: null,
            // pmFrequency: null,
            // pmTotalNumUses: null,
            // pmCalUses: null,
            // intervalType: null,
            // pmIntervalFrequency: null,
            // intervalsQtyToDate: null,
            // gtPmSn: 0,
            // pmMaintUpdated: "T",
            // pmIntervalsDue: null,
            // pmLastIntervalCompleted: null,
            // vnumber: null,
            // isNew : false,

            };
            this.dataService.updateGtEscalationVoidDocument(params)
                .then(data => {
                    $log.info('updateGtEscalationVoidDocument: ', data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element('#gtEscalationWarningModal').modal('show');
                    } else {
                        this.domain.EscalationList = data.data.gtPreventMaintenanceList;
                        this.domain.escalationDataEdited = false;
                        this.domain.disabledNavigationBar = false;
                    }
                });
        });
    }

    //Find Form Start
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        this.lastEscLoginid = data[0].loginId;
    }
    //Find Form End

    validateEscalationId(deffered) {
        if (this.domain.escalationDataEdited && this.lastEscLoginid) {
            let params = {
                // "loginId":      this.record.escPmLoginid,
                "businessUnit": this.userData.businessUnit
            };
            this.gtEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element( '#gtEscalationWarningModal' ).modal( 'show' );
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

    /*grid started*/

    activate() {
        if (this.domain.EscalationList) {
            this.EscalationListGridData = this.domain.EscalationList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedEscalation, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedEscalation == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedEscalationIndex = 0;
                self.domain.selectedEscalation = (self.domain.EscalationList && self.domain.EscalationList.length > 0) ? self.domain.EscalationList[0] : {};
            } else {
                // if (self.domain.EscalationList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.EscalationList.indexOf(self.domain.selectedEscalation));
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(self.domain.selectedEscalation);
                self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(self.domain.selectedEscalation)];
                //  }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedEscalation = self.domain.EscalationList[self.domain.EscalationList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                this.$state.go('app.gtescalation.gtescalationresult');
            } else {
                self.domain.selectedEscalationIndex = self.domain.EscalationList.indexOf(e.data);
                self.domain.selectedEscalation = e.data;
                this.record = e.data;
            }
        };
        return gridConfig;
    }
    // getListGridColumns ( lang, userData) {
    getListGridColumns ( lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'pmType',
                //  "dataField":    'toolNum',
                "caption":   lang.PREVENTIVE_MAINTENANCE_TYPE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'nextEscDate',
                //"dataType":     'escPmDate',
                "caption":   lang.DATE_NEXT_PM_ESCALATION_DUE,
                "cssClass":  'readonly',
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'escCalibLoginid',
                "caption":   lang.LAST_PM_ESCALATION_PM_ID,
                "cssClass":  'readonly'
            },

        ];
        return columns;
    }
}

export default gtEscalationResultController;