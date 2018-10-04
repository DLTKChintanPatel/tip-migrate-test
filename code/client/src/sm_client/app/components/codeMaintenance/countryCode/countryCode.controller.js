// LINT_TAG ADFB232A7CEC230749C5257EB3E4F36E6BB1AF92D7D1934DE4A85A0C266B5E1C
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class CountryCodeController extends ComponentController {
    constructor(name, countryCodeService, dataService, $state, countryCodeDomain, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = countryCodeDomain;
        this.Scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.countryCodeService = countryCodeService;
        this.vari = this.dataService.returnLanguage();
        console.log("CountryCode:", this);
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        if(!this.$state.previousState.name.includes("app.codemaintenance.countrycode")){
            this.domain.clear();
        }

        this.readOnly = this.userData.menuAccessMap.ACfrmAcCountryCode330.accessType == 'E' ? false : true;
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentCountryCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;
        
        if (this.domain.currentCountryCodeGridResults && this.domain.currentCountryCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentCountryCodeGridResults.length - 1;
            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.Scope.$broadcast('COUNTRY_CODE_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element("#countryCodeDeleteWarningModal").modal('show');
    }

    reactivateSelectedRecord() {
        let params = {
            gCountryCode: {
                ...this.domain.currentSelectedRecord,
                rstatus: 'A'
            }
        };

        this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
            if (!data.success) {
                this.warningMessage = data.message;
                angular.element("#countryCodeWarningModal").modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    deleteSelectedRecord() {
        let params = {
            gCountryCode: {
                ...this.domain.currentSelectedRecord,
                rstatus: 'I'
            }
        };

        this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
            if (!data.success) {
                this.warningMessage = data.message;
                angular.element("#countryCodeWarningModal").modal('show');
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentCountryCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !angular.equals(item,this.domain.currentSelectedRecord));
        if (this.domain.currentCountryCodeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentCountryCodeGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.$state.go('app.codemaintenance.countrycode.countrycodeformview');
        this.Scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.Scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.newRecord || this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#countryCodeWarningModal').modal('show');
    }

    checkGoingToStateToSaveModifiedData () {
        let goingToState = super.getGoingToState();
        if (goingToState == "app.codemaintenance.countrycode.countrycodeformview") {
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
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#countryCodeWarningModal' ).modal( 'show' );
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

export default CountryCodeController;
