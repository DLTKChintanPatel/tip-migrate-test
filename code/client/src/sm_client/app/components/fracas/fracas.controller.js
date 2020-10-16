// LINT_TAG 8E02576E64597607E6686CDCEA93692B6B16DC97E6B96CABD52C4B89F81E03E9
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class FracasController extends ComponentController {
    constructor(name, dataService, fracasDomain, fracasService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.scope = $scope;
        this.domain = fracasDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        if (this.userData.menuAccessMap.MDfrmFracasIdentifier953.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        super.activate();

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

    saveFracasData(status) {
        let params = {};
        params.gFracasIdentifierPk = this.domain.selectedRow.gfracasIdentifierPk;
        params.fracasIdentifier = this.domain.selectedRow.fracasIdentifier;
        params.businessUnit = this.domain.selectedRow.businessUnit ? this.domain.selectedRow.businessUnit : this.userData.businessUnit;
        params.rStatus = status ? status : this.domain.selectedRow.rStatus;
        params.description = this.domain.selectedRow.description;
        let self = this;
        let isNew = (!this.domain.selectedRow.gfracasIdentifierPk);
        return this.dataService.saveFracasIdentifier(params).then(result => {
            $log.info("saveFracasData result: ", result);
            let data = result.data;
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.recordEdited = false;

                if (isNew) {
                    this.domain.fracasListGridData.push(data.gFracasIdentier);
                    this.domain.currentRecordIndex = this.domain.fracasListGridData.length - 1;
                    this.changeRecord();
                } else {
                    self.domain.selectedRow.gfracasIdentifierPk = data.gFracasIdentier.gfracasIdentifierPk;
                    self.domain.selectedRow.rstatus = data.gFracasIdentier.rstatus;
                    this.domain.origRow = angular.copy(this.domain.selectedRow);
                }
            }
        });
    }

    addFracas() {
        this.domain.recordEdited = true;
        this.domain.selectedRow = {};
        this.domain.selectedRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedRow.rStatus = "A";
        this.$state.go("app.fracas.fracasdetail", {}, { "reload": "app.fracas.fracasdetail" });
    }

    undeleteFracas() {
        this.saveFracas("A");
    }

    deleteFracas() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.saveFracas("I");
            }
        });
    }

    canSaveOrCancel() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    saveFracas(status) {
        this.saveFracasData(status).then(() => {
            this.domain.fracasListGridData.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.fracasListGridData.length > this.domain.currentRecordIndex) {
                // nop
                this.changeRecord();
            } else if (this.domain.fracasListGridData.length > 0) {
                this.domain.currentRecordIndex = this.domain.fracasListGridData.length - 1;
                this.changeRecord();
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.selectedRow = {};
                this.domain.origRow = angular.copy(this.domain.selectedRow);
                this.scope.$broadcast('FRACAS_CHANGED');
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
        if (this.domain.fracasListGridData) {
            result = (this.domain.currentRecordIndex < (this.domain.fracasListGridData.length - 1) ? true : false);
        }
        return result;
    }

    //navigation
    previous() {
        if (this.domain.fracasListGridData && this.domain.fracasListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.fracasListGridData && this.domain.fracasListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.fracasListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.fracasListGridData && this.domain.fracasListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.fracasListGridData && this.domain.fracasListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.fracasListGridData.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.fracasListGridData[this.domain.currentRecordIndex];
        this.domain.origRow = angular.copy(this.domain.selectedRow);
        this.scope.$broadcast('FRACAS_CHANGED');
    }
}

export default FracasController;