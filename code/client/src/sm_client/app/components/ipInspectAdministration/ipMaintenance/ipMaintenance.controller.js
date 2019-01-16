// LINT_TAG 291156F5F820C4312DFBFB417FD551458DC870BAEAE191130DA843F89BF2BD10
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

    setConditionalAttributes ( self, rec, luobj ) {
        $log.info( "setConditionalAttributes", self.myType );
        let item;

        if ( self.myType ) {
            rec.typeRev = self.myType.typeRev;
            //
            // work order
            item = luobj.workOrder;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.woValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.woValidate === 'D' ) {
                item.isVisible = false;
            }
            // part number
            item = luobj.partNumber;
            item.isVisible = true;
            luobj.partDesc.isVisible = true;
            luobj.partRevision.isVisible = true;
            item.isRequired = false;
            if ( self.myType.pnValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.pnValidate === 'D' ) {
                item.isVisible = false;
                luobj.partDesc.isVisible = false;
                luobj.partRevision.isVisible = false;
            }
            if ( self.myType.editPn === 'T' ) {
                item.isReadOnly = false;
            } else {
                item.isReadOnly = true;
            }
            // operation code
            item = luobj.operationCode;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.operationValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.operationValidate === 'D' ) {
                item.isVisible = false;
            }
            // step order
            item = luobj.stepOrder;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.operationValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.requireStepOrder === 'T' ) {
                item.isRequired = true;
                item.isVisible = true;
            }
            // sub step order
            item = luobj.stepOrderSub;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.operationValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.requireStepOrderSub === 'T' ) {
                item.isRequired = true;
                item.isVisible = true;
            }
            // factoryCode
            item = luobj.factoryCode;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.factoryValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.factoryValidate === 'D' ) {
                item.isVisible = false;
            }
            // warehouse
            item = luobj.warehouse;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.warehouseValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.warehouseValidate === 'D' ) {
                item.isVisible = false;
            }
            // work center
            item = luobj.workCenter;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.wcValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.wcValidate === 'V' ) {
                item.isRequired = true;
            }
            // program
            item = luobj.programCode;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.programValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.programValidate === 'V' ) {
                item.isRequired = true;
            }
            // project
            item = luobj.project;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.projectValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.projectValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.editProject === 'T' ) {
                item.isReadOnly = false;
            } else {
                item.isReadOnly = true;
            }
            // contract
            item = luobj.contract;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.contractValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.contractValidate === 'V' ) {
                item.isRequired = true;
            }
            if ( self.myType.editContract === 'T' ) {
                item.isReadOnly = false;
            } else {
                item.isReadOnly = true;
            }
            // location
            item = luobj.location;
            item.isVisible = true;
            item.isRequired = false;
            if ( self.myType.locationValidate === 'D' ) {
                item.isVisible = false;
            }
            if ( self.myType.locationValidate === 'V' ) {
                item.isRequired = true;
            }
            // part revision
            item = luobj.partRevision;
            if ( self.myType.allowModPartRev === 'T' ) {
                item.isReadOnly = false;
                item.isVisible = true;
            } else {
                item.isReadOnly = true;
            }
            // Host order Number
            item = luobj.hostOrderNumber;
            if ( self.myType.hostOrderNumValidate === 'D' ) {
                item.isReadOnly = true;
                item.isVisible = false;
            } else {
                item.isReadOnly = false;
                item.isVisible = true;
            }

            // Inspection Type
            if ( self.myType.dfltNewInspType ) {
                self.newRec.iptype = self.myType.dfltNewInspType
            } 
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
                }
            } );
        }
        return promise;
    }
    
}

export default IpMaintenanceController;
