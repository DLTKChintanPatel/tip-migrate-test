// LINT_TAG 9C839B49A5812CCFA37B93EA062A7417CCDEF1D586F2DDBDFD2B93B4DBD600F9
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openCountryCodeFindForm } from '../../../common/countryCodeFindForm/countryCodeFindForm.controller';
import { openDesignAuthorityFindForm } from '../../../common/designAuthorityFindForm/designAuthorityFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class ItemMasterIntegration extends ItemMasterController {
    constructor ( itemMasterIntegrationService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'itemMasterIntegration', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterIntegrationService = itemMasterIntegrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.findFormLoaded = {};

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterIntegration tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            self.updateDomainItemMasterObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.loadDataOnScreen();
        } );

        this.itemmasterdomain.createNewDisable = false;
        this.itemmasterdomain.deleteDisable = false;

        // this.isDataModified = false
        this.tcmOverConsumptionValidationArray = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.kDefectLimitArray = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
        this.reworkLimitArray = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
        this.dellidingLimitArray = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
        this.loadDataOnScreen();
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    convertStringToBoolean ( property ) {
        return property == "T" ? true : false;
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    updateDomainItemMasterObjectOnTabChange () {
        if ( this.itemMasterRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.itemmasterdomain.modifiedItemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? this.itemmasterdomain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.itemmasterdomain.saveDataDisable = false;
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
        }
    }

    openCountryCodeFind() {
        this.findFormLoaded.countryCodeFindForm = true;
        this.timeout(() => {
            angular.element('#countryCodeQuery').modal('show');
            openCountryCodeFindForm( this );
        }, 0);
    }

    countryCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#countryCodeQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].countryCode) {
            this.itemMasterRecord.countryCode = selectedRow[0].countryCode;
            this.dataChanged();
        }
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "RI";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.itemMasterRecord.dfltLocationAccept = selectedRows[0].locateCode;
            this.dataChanged();
        }
    }

    openDesignAuthFindForm() {
        this.findFormLoaded.designAuthorityFindForm = true;
        this.timeout(() => {
            angular.element('#designAuthorityQuery').modal('show');
            openDesignAuthorityFindForm( this );
        }, 0);
    }

    designAuthorityFindFormGridClickOK ( selectedRow ) {
        angular.element( '#designAuthorityQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0].designAuthority) {
            this.itemMasterRecord.designAuthority = selectedRow[0].designAuthority;
            this.dataChanged();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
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

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }
}

export default ItemMasterIntegration;
