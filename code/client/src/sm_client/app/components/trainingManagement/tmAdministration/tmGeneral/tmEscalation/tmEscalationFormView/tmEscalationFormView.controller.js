// LINT_TAG 7793E19072531C56ACE07D8803D820EBA75073580640C48E1798667F71934525
'use strict';
import $log from 'hlog';
import TmEscalationController from '../tmEscalation.controller'
import {openLoginIdFindForm} from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class TmEscalationFormViewController extends TmEscalationController {
    constructor(tmEscalationFormViewService, dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $location, $timeout, tmEscalationService, messageDialogBoxService) {
        super("tmEscalationFormView", tmEscalationService, dataService, $state, tmEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.tmEscalationFormViewService = tmEscalationFormViewService;
        let self = this;

        this.changeRecordTo(this.domain.currentSelectedRecord);

        $scope.$on('CH_ESCALATION_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_CH_ESCALATION_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }

    saveData(){
        this.record.nextEscDate = this.dateToFrmtDate(this.record.nextEscDateObject);
        let params = {
            escalation: {
                ...this.record
            },
            businessUnit: this.userData.businessUnit
        };

        this.tmEscalationFormViewService.updateTmEscalation(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.record.nextEscDateValue = this.dateToFrmtDateDetailed(this.record.nextEscDate);
                this.record.nextEscDateObject = this.frmtDateToDate(this.record.nextEscDate);

                this.domain.currentSelectedRecord = this.record;
                let index = this.domain.originalGridData.findIndex(item => item.chsn == this.domain.currentSelectedRecord.chsn);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.chsn == this.domain.currentSelectedRecord.chsn);
                if(index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        })
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRows != null && selectedRows[0].loginId) {
            this.record.lastEscLoginid = selectedRows[0].loginId
            this.dataModified();
        }
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                 if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TmEscalationFormViewController;
