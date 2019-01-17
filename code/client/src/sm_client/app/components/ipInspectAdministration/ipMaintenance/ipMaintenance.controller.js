// LINT_TAG BF17C494E0EAB7CB713EE55BDF9A477A31A4924E646DD06F466933F50D1A9EE0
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
    }

    setConditionalValues () {
        this.myType = this.getIPType( this.newRec.typeCode );

        if ( this.myType.defaultManProcRefToWo === 'T' ) {
            this.newRec.mfgProcessRef = this.newRec.workOrder;
        } else {
            this.newRec.mfgProcessRef = "";
        }
    }

    unlockIP ( cleanup ) {
        if ( this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn ) {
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
        //if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk ) {
            // let params = {
            //     "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
            //     "lockRecord": this.canEditIP()
            // };
            let params = {
                "ipRecordPk": 517,
                "lockRecord": false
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
                }
            } );
        //}
        return promise;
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

    noSaveCancel () {
        let result = this.domain.getFlagChange() ? false : true;
        $log.info( "noSaveCancel: ", result );
        return result;
    }

    cancelIpChanges () {
        this.scope.$broadcast( 'IP_RECORD_CANCEL' );
    }
    
}

export default IpMaintenanceController;
