// LINT_TAG 131D0246EC9EC1D790F21FC7C0CE47A055DCED3BC45FC90608EEBF7AC9067A05
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import Enums from '../../common/enums';

class IpMaintenanceController extends ComponentController {
    constructor ( name, dataService, ipmaintenancedomain, ipmaintenanceservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.name = "ipMaintenance";
        this.dataService = dataService;
        this.domain = ipmaintenancedomain;
        this.ipMaintenanceService = ipmaintenanceservice;
        this.timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.$stateParams = $stateParams;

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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                let goingTo = super.getGoingToState();
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() && !goingTo.includes("ipmaintenance") ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", goingTo );
                if ( !goingTo.includes("ipmaintenance")) {
                    this.unlockIP( false );
                }
                doLogout = false;
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.unlockIP( true );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setConditionalValues () {
        this.myType = this.getIPType( this.newRec.typeCode );

        if ( this.myType && this.myType.defaultManProcRefToWo === 'T' ) {
            this.newRec.mfgProcessRef = this.newRec.workOrder;
        } else {
            this.newRec.mfgProcessRef = "";
        }
    }

    unlockIP ( cleanup ) {
        if ( this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn && cleanUp) {
            let params = {
                "ipsn":         this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
            };
            $log.info( 'params: ' + params );
            this.dataService.unlockIP( params, cleanup );
        }
    }

    getIPInspectDTO ( params ) {
        return this.dataService.getIpInspectionDetails( params ).then( data => data.data );
    }

    getInspectionData () {
        let promise = null;
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk ) {
            let params = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            };
            var self = this;
            promise = this.getIPInspectDTO( params ).then( data => {
                $log.info( "getInspectionData: ", data );
                if ( data.message ) {
                    self.setIpInspectMessage( this.getVariMessage( data.message ) );
                    angular.element( '#ipInspectWarn' ).modal( 'show' );
                } else {
                    this.domain.inspectDetails = data;
                    angular.copy( this.domain.inspectDetails, this.domain.origDetails );
                    this.domain.setFlagChange( false );
                    this.getGSerialAssign();
                }
            } );
        }
        return promise;
    }

    getGSerialAssign() {
        let params = {
            "workOrder":    this.domain.inspectDetails.ipRec.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findSerialAssignList( params ).then( data => {
            $log.info( "serialAssign: ", data );
            if ( data.data.message ) {
                //
            } else {
                this.domain.gSerialAssign = data.data.serialAssignList;
                if (this.domain.gSerialAssign.length > 0) {
                    //get avaliable serial numbers
                    this.getSerialNumbers();
                }
            }
        } );
    }

    getSerialNumbers() {
        this.domain.inspectDetails.assignedSerialNumbers = [];
        for (var i = 0;i < this.domain.inspectDetails.serialList.length;i++) {
            //only allow O status to be moved otherwise you can curupt your data
            if (this.domain.inspectDetails.serialList[i].mrpStatus == "O") {
                this.domain.inspectDetails.assignedSerialNumbers.push(this.domain.inspectDetails.serialList[i].serialNum);
            }
        }
        //get serial numbers
        let params = {
            "workOrder":     this.domain.inspectDetails.ipRec.workOrder,
            "businessUnit":  this.userData.businessUnit,
            "partNumber":    this.domain.inspectDetails.ipRec.partNumber,
            "operationCode": this.domain.inspectDetails.ipRec.operationCode,
            "stepOrder":     this.domain.inspectDetails.ipRec.stepOrder,
            "stepOrderSub":  this.domain.inspectDetails.ipRec.stepOrderSub,
            "reinspect":     this.domain.inspectDetails.ipRec.reinspect
        };
        var self = this;
        this.dataService.getWorkOrderSerialList( params ).then( data => {
            $log.info( "serialNum: ", data );
            if ( data.data.message ) {
                if ( self.vari[0][data.data.message] ) {
                    //self.setIpInspectMessage( self.vari[0][data.data.message] );
                } else {
                    //self.setIpInspectMessage( data.data.message );
                }
                //angular.element( '#ipInspectWarn' ).modal( 'show' );
            } else {
                self.scrapStatusBySerial = data.data.serialList;
                self.domain.inspectDetails.serialNumbers = Object.keys(data.data.serialList);
            }
        } );
    }

    setHasChanged () {
        this.setFlagChange( true );
    }

    setFlagChange ( newVal ) {
        this.domain.setFlagChange( newVal );
    }

    getFlagChange () {
        return this.domain.getFlagChange();
    }

    canEditIP () {
        if ( this.userData.menuAccessMap.IPfrmIpRecord121.accessType != 'E' ||  this.getFlagChange() ) {
            return false;
        } else {
            return true;
        }
    }

    canReverse () {
        if ( this.userData.menuAccessMap.IPfrmIpRecord121.accessType != 'E' ||  this.getFlagChange() ) {
            return false;
        } else {
            if (this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.inspStatus != "W") {
                return true;
            } else {
                return false;
            }
        }
    }

    noSaveCancel () {
        let result = this.domain.getFlagChange() ? false : true;
        $log.info( "noSaveCancel: ", result );
        return result;
    }

    cancelIpChanges () {
        this.scope.$broadcast( 'IP_RECORD_CANCEL' );
    }

    navToFormViewTab () {
        this.$state.go('app.ipmaintenance.ipmaintenanceident');
    }

    allowPrevIP () {
        if ( this.domain.currentIpGridResults && this.domain.currentIpRecordIndex > 0 && !this.domain.getFlagChange() ) {
            return true;
        }
        return false;
    }

    allowNextIP () {
        if ( this.domain.currentIpGridResults && this.domain.currentIpRecordIndex < ( this.domain.currentIpGridResults.length - 1 )  && !this.domain.getFlagChange() ) {
            return true;
        }
        return false;
    }

    firstIP () {
        this.domain.currentIpRecordIndex = 0;
        this.doRecordChange();
    }

    prevIP () {
        this.domain.currentIpRecordIndex--;
        this.doRecordChange();
    }

    nextIP () {
        this.domain.currentIpRecordIndex++;
        this.doRecordChange();
    }

    lastIP () {
        this.domain.currentIpRecordIndex = this.domain.currentIpGridResults.length - 1;
        this.doRecordChange();
    }

    doRecordChange () {
        this.domain.ipSelectRow = this.domain.currentIpGridResults[this.domain.currentIpRecordIndex];
        this.getInspectionData().then( data => {
            this.scope.$broadcast( 'IP_RECORD_CHANGED' );
        });
    }
}

export default IpMaintenanceController;
