// LINT_TAG CC1A94ADE41A78E57DB35D256A2760BE52F0AFAEBA94EAA336FC667B01C0ECB3
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

class MotdController extends ComponentController {
    // constructor(name, dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
    constructor(name, motdService, dataService, $state, motdDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, motdDomain);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = motdDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.motdService = motdService;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        console.log("Motd:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "motd tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    isViewOnly() {
        if (this.domain.accessType != 'E') {
            return true;
        }
        if (this.domain.selectedRow && this.domain.selectedRow.businessUnit != this.userData.businessUnit) {
            return true;
        }
        return false;
    }

    saveMotdData(status) {
        let params = {};
        params.gmotdPk = this.domain.selectedRow.gmotdPk;
        params.motdTitle = this.domain.selectedRow.motdTitle;
        params.businessUnit = this.domain.selectedRow.businessUnit ? this.domain.selectedRow.businessUnit : this.userData.businessUnit;
        params.expireDate = this.domain.selectedRow.expireDate;
        params.readEveryLogin = this.domain.selectedRow.readEveryLogin;
        params.appliesToAc = this.domain.selectedRow.appliesToAc;
        params.appliesToCa = this.domain.selectedRow.appliesToCa;
        params.appliesToGt = this.domain.selectedRow.appliesToGt;
        params.appliesToIp = this.domain.selectedRow.appliesToIp;
        params.appliesToNc = this.domain.selectedRow.appliesToNc;
        params.appliesToRi = this.domain.selectedRow.appliesToRi;
        params.appliesToSn = this.domain.selectedRow.appliesToSn;
        params.appliesToSpc = this.domain.selectedRow.appliesToSpc;
        params.appliesToSr = this.domain.selectedRow.appliesToSr;
        params.appliesToAm = this.domain.selectedRow.appliesToAm;
        params.appliesToCh = this.domain.selectedRow.appliesToCh;
        params.appliesToTm = this.domain.selectedRow.appliesToTm;
        params.appliesToDm = this.domain.selectedRow.appliesToDm;
        params.appliesToDmv = this.domain.selectedRow.appliesToDmv;
        params.appliesToSpr = this.domain.selectedRow.appliesToSpr;
        params.appliesToSfe = this.domain.selectedRow.appliesToSfe;
        params.dmvUnrestricted = this.domain.selectedRow.dmvUnrestricted;

        let self = this;
        let isNew = (!this.domain.selectedRow.gmotdPk);
        return this.dataService.saveMotd(params).then(result => {
            $log.info("saveMotdData result: ", result);
            let data = result.data;
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.recordEdited = false;

                if (isNew) {
                    this.domain.motdListGridData.push(data.gMotdTitle);
                    this.domain.currentRecordIndex = this.domain.motdListGridData.length - 1;
                    this.changeRecord();
                } else {
                    self.domain.selectedRow.gmotdPk = data.gMotd.gmotdPk;
                    this.domain.origRow = angular.copy(this.domain.selectedRow);
                }
            }
        });
    }

    addMotd() {
        this.domain.selectedRow = {};
        this.domain.selectedRow.businessUnit = this.userData.businessUnit;
        this.$state.go("app.motd.motddetail", {}, { "reload": "app.motd.motddetail" });
    }

    undeleteMotd() {
        this.saveMotd("A");
    }

    deleteMotd() {
        let warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.saveMotd("I");
            }
        });
    }

    canSaveOrCancel() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    saveMotd(status) {
        this.saveMotdData(status).then(() => {
            this.domain.motdListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.motdListGridData.length > this.domain.currentRecordIndex) {
                // nop
                this.changeRecord();
            } else if (this.domain.motdListGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.motdListGridData.length - 1;
                this.changeRecord();
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.selectedRow = {};
                this.domain.origRow = angular.copy(this.domain.selectedRow);
                this.scope.$broadcast('MOTD_CHANGED');
            }
        });
    }

    cancelChanges() {
        this.domain.selectedRow = angular.copy(this.domain.origRow);
    }

    // navigation
    allowPrev() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = false;
        if (this.domain.motdListGridData) {
            result = (this.domain.currentRecordIndex < (this.domain.motdListGridData.length - 1) ? true : false);
        }
        return result;
    }

    //navigation
    previous() {
        if (this.domain.motdListGridData && this.domain.motdListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.motdListGridData && this.domain.motdListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.motdListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.motdListGridData && this.domain.motdListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.motdListGridData && this.domain.motdListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.motdListGridData.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.motdListGridData[this.domain.currentRecordIndex];
        this.domain.origRow = angular.copy(this.domain.selectedRow);
        this.scope.$broadcast('MOTD_CHANGED');
    }
}

export default MotdController;