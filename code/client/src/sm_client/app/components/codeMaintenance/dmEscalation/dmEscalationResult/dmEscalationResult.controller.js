// LINT_TAG E86461E0ABA6BD4E514A25538A735809C9BA4C9811C52E939A68FA500074F11C
'use strict';
import $log from 'hlog';
import dmEscalationController from '../dmEscalation.controller';
import GridController from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openDmTypeFindForm } from '../../../common/dmTypeFindForm/dmTypeFindForm.controller.js';

class dmEscalationResultController extends dmEscalationController {
    constructor(dmEscalationResultService, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('dmEscalationResult', dataService, dmescalationdomain, dmEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = dmescalationdomain;
        this.dmEscalationResultService = dmEscalationResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if(this.domain.selectedEscalation){
            this.resultObject = this.domain.selectedEscalation;
            this.copySelectedEscalation = this.domain.selectedEscalation;
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate , true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('NONCONFORM_CHANGED', function (event, arg) {
            self.resultObject = self.domain.selectedEscalation;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedEscalation;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
        });


        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.escalationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#dmEscalationWarningModal').modal('show');
            }
        }); 

        $scope.$on('tip:logout', () => {
            $log.info("dmEscalationResult tip:logout");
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

    escalationUpdated(){
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveEscalationResultData() {
        $log.info("saveEscalationResultData", this.queryData);
        let params = angular.copy(this.resultObject);
        var self = this;
        this.dataService.updateDmVoidDocument(params).then( data=>{
            $log.info("updateDmVoidDocument - doVoid", data);
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element('#warningMessNcVoidForm').modal('show');
            } else {
                if ( data.success ) {
                    // self.removeCurrentRecord();
                    // if (self.domain.currentVoidIndex > -1) {
                    //     this.navigateToPage("ncvoidlist", null, true);
                    // } else {
                    //     this.navigateToPage("ncvoidquery", null, true);
                    // }
                    this.$state.go('app.dmescalation.dmescalationresult');
                }
            }
        });
    }

    
    //Find Form Start
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
            this.resultObject.lastEscLoginid = data[0].loginId;
    }
    //Find Form End

    validateEscalationId(deffered) {
        if(this.domain.escalationDataEdited && this.lastEscLoginid) {
            let params = {
                "loginId":      this.lastEscLoginid,
                "businessUnit": this.userData.businessUnit
            }
            this.dmEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element( '#dmEscalationWarningModal' ).modal( 'show' );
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

export default dmEscalationResultController;