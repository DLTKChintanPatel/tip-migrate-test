// LINT_TAG CC1A94ADE41A78E57DB35D256A2760BE52F0AFAEBA94EAA336FC667B01C0ECB3
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class MotdController extends ComponentController {
    constructor(name, dataService, motdDomain, motdService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = motdDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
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
        params.gMotdIdentifierPk = this.domain.selectedRow.gmotdIdentifierPk;
        params.motdIdentifier = this.domain.selectedRow.motdIdentifier;
        params.businessUnit = this.domain.selectedRow.businessUnit ? this.domain.selectedRow.businessUnit : this.userData.businessUnit;
        params.rStatus = status ? status : this.domain.selectedRow.rstatus;
        params.description = this.domain.selectedRow.description;
        let self = this;
        let isNew = (!this.domain.selectedRow.gmotdIdentifierPk);
        return this.dataService.saveMotdIdentifier(params).then(result => {
            $log.info("saveMotdData result: ", result);
            let data = result.data;
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.recordEdited = false;

                if (isNew) {
                    this.domain.motdListGridData.push(data.gMotdIdentier);
                    this.domain.currentRecordIndex = this.domain.motdListGridData.length - 1;
                    this.changeRecord();
                } else {
                    self.domain.selectedRow.gmotdIdentifierPk = data.gMotdIdentier.gmotdIdentifierPk;
                    self.domain.selectedRow.rstatus = data.gMotdIdentier.rstatus;
                    this.domain.origRow = angular.copy(this.domain.selectedRow);
                }
            }
        });
    }

    addMotd() {
        this.domain.selectedRow = {};
        this.domain.selectedRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedRow.rStatus = "A";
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