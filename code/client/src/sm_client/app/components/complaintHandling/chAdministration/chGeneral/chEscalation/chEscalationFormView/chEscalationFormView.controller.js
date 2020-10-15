// LINT_TAG 6E8318BE48DAE78860A7307E0F5773F1F1DA8B31E7BFE496EA29E8790A5E83B1
'use strict';
import $log from 'hlog';
import ChEscalationController from '../chEscalation.controller';

class ChEscalationFormViewController extends ChEscalationController {
    constructor(chEscalationFormViewService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $location, $timeout, chEscalationService, messageDialogBoxService) {
        super("chEscalationFormView", chEscalationService, dataService, $state, chEscalationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.chEscalationFormViewService = chEscalationFormViewService;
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

    saveData() {
        this.record.nextEscDate = this.record.nextEscDateObject.toLocaleDateString();
        let params = {
            "escalation": {
                ...this.record
            },
            "businessUnit": this.userData.businessUnit
        };

        this.chEscalationFormViewService.chEscalationUpdate(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.escalation) {
                this.domain.currentSelectedRecord = data.escalation;
                this.domain.currentSelectedRecord.nextEscDateObject = this.domain.currentSelectedRecord.nextEscDate ? new Date(this.domain.currentSelectedRecord.nextEscDate) : null;
                let index = this.domain.originalGridData.findIndex(item => item.chsn == this.domain.currentSelectedRecord.chsn);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.chsn == this.domain.currentSelectedRecord.chsn);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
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

export default ChEscalationFormViewController;
