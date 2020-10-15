// LINT_TAG 613A0451A3562CE8E711B41806EC8DE5A908D1F23565F9F36D1382933A947653
'use strict';
import $log from 'hlog';
import SnTestInspTcMaintenanceController from '../snTestInspTcMaintenance.controller';

class DeviceApprovalMaintenanceController extends SnTestInspTcMaintenanceController {
    constructor ( deviceApprovalMaintenanceService, dataService, $state, sntestinsptcmaintenancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'deviceApprovalMaintenance', dataService, sntestinsptcmaintenancedomain, deviceApprovalMaintenanceService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.deviceApprovalMaintenanceService = deviceApprovalMaintenanceService;
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on( 'tip:logout', () => {
            $log.info( "deviceApprMaintenance tip:logout" );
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

        this.defaultContacts = [];

        let self = this;

        this.snSetupObj = {};
        this.origSnSetup = {};

        this.activate();
        this.getSnSetUp();
        this.isDataModified = false;
        this.screenIsViewOnly = false;
        this.messageOptions = [ "N", "P", "M" ];
    }

    activate () {
        super.activate();
    }

    dataModified() {
        this.isDataModified = true;
        if (this.snSetupObj.pvtDvaprSerialNoAcptRidis == "F") {
            this.snSetupObj.alwDvaprSerialAccept = "F";
        }
        if (this.snSetupObj.prvntDevApprIncompWoRoute == "F") {
            this.snSetupObj.useAltOpDeviceApproval = "F";
        }
    }

    cancelChange() {
        this.snSetupObj = angular.copy(this.origSnSetup);
        this.isDataModified = false;
    }

    saveDeviceApprSetup() {
        if (!angular.equals(this.origSnSetup, this.snSetupObj) && this.isDataModified) {
            let params = {
                "snSetup":      this.snSetupObj,
                "businessUnit": this.userData.businessUnit
            };
            this.deviceApprovalMaintenanceService.saveSnSetup(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#warningDeviceApprSetup").modal('show');
                } else {
                    this.snSetupObj = data.snSetup;
                    this.origSnSetup = angular.copy(this.snSetupObj);
                    this.isDataModified = false;
                }
            });
        }
    }

    getSnSetUp() {
        this.deviceApprovalMaintenanceService.getSnSetup().then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningDeviceApprSetup").modal('show');
            } else {
                this.snSetupObj = data.snSetup;
                this.origSnSetup = angular.copy(this.snSetupObj);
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
                if ( !angular.equals(this.origSnSetup, this.snSetupObj) && this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningDeviceApprSetup' ).modal( 'show' );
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
                super.cleanup();
                this.saveDeviceApprSetup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default DeviceApprovalMaintenanceController;