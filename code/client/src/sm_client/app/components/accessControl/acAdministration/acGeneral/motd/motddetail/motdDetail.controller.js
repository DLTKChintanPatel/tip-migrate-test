// LINT_TAG 3F784FC602638E8466F47077C60C6A2601544A7DD538C0224A939658795E1D0E
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller'

class MotdDetailController extends MotdController {
    constructor(motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("motdDetail",motdDetailService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService)

        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.motdDetailService = motdDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        let self = this;
        this.changeRecordTo(this.domain.currentSelectedRecord);

        $scope.$on('MOTD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('CANCEL_MOTD_CHANGES', function() {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        $scope.$on('DELETE_MOTD_RECORD', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on('SAVE_MOTD_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }
    
    valueChanged() {
        this.recordIsEdited();
    }

    motdTextUpdated() {
        this.domain.currentSelectedRecord.motdTextUpdated = true;
        this.dataModified();
    }
    
    saveData(){
        let params = {
            motd: {
                ...this.record,
                readEveryLogin: this.record.readEveryLoginValue == true ? 'T' : 'F',
                appliesToAc: this.record.appliesToAcValue == true ? 'T' : 'F',
                appliesToCa: this.record.appliesToCaValue == true ? 'T' : 'F',
                appliesToGt: this.record.appliesToGtValue == true ? 'T' : 'F',
                appliesToIp: this.record.appliesToIpValue == true ? 'T' : 'F',
                appliesToNc: this.record.appliesToNcValue == true ? 'T' : 'F',
                appliesToRi: this.record.appliesToRiValue == true ? 'T' : 'F',
                appliesToSn: this.record.appliesToSnValue == true ? 'T' : 'F',
                appliesToSpc: this.record.appliesToSpcValue == true ? 'T' : 'F',
                appliesToSr: this.record.appliesToSrValue == true ? 'T' : 'F',
                appliesToAm: this.record.appliesToAmValue == true ? 'T' : 'F',
                appliesToCh: this.record.appliesToChValue == true ? 'T' : 'F',
                appliesToTm: this.record.appliesToTmValue == true ? 'T' : 'F',
                appliesToDm: this.record.appliesToDmValue == true ? 'T' : 'F',
                appliesToDmv: this.record.appliesToDmvValue == true ? 'T' : 'F',
                appliesToSpr: this.record.appliesToSprValue == true ? 'T' : 'F',
                appliesToSfe: this.record.appliesToSfeValue == true ? 'T' : 'F',
                dmvUnrestricted: this.record.dmvUnrestrictedValue == true ? 'T' : 'F'
            }
        };

        this.motdDetailService.saveOrUpdateMotd(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.motd){
                let motd = data.motd;
                motd.expireDateValue = this.dateToFrmtDateDetailed(motd.expireDate);
                motd.readEveryLoginValue = motd.readEveryLogin == 'T' ? true : false;
                motd.appliesToAcValue = motd.appliesToAc == 'T' ? true : false;
                motd.appliesToCaValue = motd.appliesToCa == 'T' ? true : false;
                motd.appliesToGtValue = motd.appliesToGt == 'T' ? true : false;
                motd.appliesToIpValue = motd.appliesToIp == 'T' ? true : false;
                motd.appliesToNcValue = motd.appliesToNc == 'T' ? true : false;
                motd.appliesToRiValue = motd.appliesToRi == 'T' ? true : false;
                motd.appliesToSnValue = motd.appliesToSn == 'T' ? true : false;
                motd.appliesToSpcValue = motd.appliesToSpc == 'T' ? true : false;
                motd.appliesToSrValue = motd.appliesToSr == 'T' ? true : false;
                motd.appliesToAmValue = motd.appliesToAm == 'T' ? true : false;
                motd.appliesToChValue = motd.appliesToCh == 'T' ? true : false;
                motd.appliesToTmValue = motd.appliesToTm == 'T' ? true : false;
                motd.appliesToDmValue = motd.appliesToDm == 'T' ? true : false;
                motd.appliesToSprValue = motd.appliesToSpr == 'T' ? true : false;
                motd.appliesToSfeValue = motd.appliesToSfe == 'T' ? true : false;
                motd.dmvUnrestrictedValue = motd.dmvUnrestricted == 'T' ? true : false;

                let index = this.domain.originalGridData.findIndex(row => row.GMotdPk == motd.GMotdPk);
                if(index != -1) {
                    this.domain.originalGridData[index] = motd;
                }

                index = this.domain.currentMotdGridResults.findIndex(row => row.GMotdPk == motd.GMotdPk);
                if(index != -1) {
                    this.domain.currentMotdGridResults[index] = motd;
                }

                this.domain.currentSelectedRecord = motd;
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearDomainFlags();
            }
        })
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.motd.motddetail") {
            return false;
        }
        return true;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                 if (this.domain.recordEdited && this.checkGoingToStateToSaveModifiedData()) {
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

export default MotdDetailController;
