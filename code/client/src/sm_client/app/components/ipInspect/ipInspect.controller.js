'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { openIpCreateForm } from '../common/ipCreateForm/ipCreateForm.controller';

class IpInspectController extends ComponentController {

    // constructor(name, dataService, $state, $stateParams, $q, doSync, $scope) {
    //     super(name, dataService, $state, $q, $scope);
    constructor(name, dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope)   

        this.dataService = dataService;
        this.domain = ipinspectdomain;
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        this.domain.sfeIPAccess = this.userData.menuAccessMap.IPfrmIpInspect4.accessType;
        $log.info("sfeIPAccess: ", this.domain.sfeIPAccess);

        this.ipInspectService = ipinspectservice;
        this.$stateParams = $stateParams;
        $log.info("IPInspect Constructor for[",name,"]");

        this.newRec = {};

        // this.activate();
        var self = this;
        this.dataService.getIPTypeList().then( data => {
            $log.info("IPTypeList: ", data);
            if ( data.data.message ) {
                if ( self.vari[0][data.data.message] ) {
                    self.ipInspectMessage = self.vari[0][data.data.message];
                } else {
                    self.ipInspectMessage = data.data.message;
                }
                angular.element('#ipInspectWarn').modal('show');
            } else {
                self.domain.ipTypes = data.data.types;
                let blank = {
                    "typeCode": '',
                    "typeDesc": " "
                }
                self.domain.ipTypes.push(blank);
            }
        });

    }

    activate() {
        super.activate();
    }

    createIPInspect() {
        $log.info("createIPInspect");

        this.newRec.workOrder = this.domain.step.workOrder;
        this.newRec.operationCode = this.domain.step.operationCode;
        this.newRec.stepOrder = this.domain.step.stepOrder;
        this.newRec.stepOrderSub = this.domain.step.stepOrderSub;
        this.newRec.workCenter = this.domain.step.workCenter;
        
        this.newRec.contract = this.domain.woInfo.contract;
        this.newRec.partNumber = this.domain.woInfo.partNumber;
        this.newRec.partDesc = this.domain.woInfo.partDesc;
        this.newRec.factoryCode = this.domain.woInfo.factoryCode;
        this.newRec.warehouse = this.domain.woInfo.warehouse;
        this.newRec.project = this.domain.woInfo.project;

        openIpCreateForm(this);
    }

    saveIPRecord() {
        $log.info("saveIPRecord");
        //TODO
    }

    serialNum() {
        $log.info("serialNum");
        //TODO
    }

    traceability() {
        $log.info("traceability");
        //TODO
    }

    processCodes() {
        $log.info("processCodes");
        //TODO
    }

    getIPType(findType) {
        for ( let i = 0; i < this.domain.ipTypes.length; i++ ) {
            let ipType = this.domain.ipTypes[i];
            if ( ipType.typeCode === findType) {
                return ipType;
            }
        }
    }

    fullScreenModal(){
        if(angular.element('#pageContent').hasClass("no-margin")){
            angular.element("#stickySidebar").show();
            angular.element("#shopFloorUiTop").show();
            angular.element('#pageContent').removeClass("no-margin");
        }else{
            angular.element("#stickySidebar").hide();
            angular.element("#shopFloorUiTop").hide();
            angular.element('#pageContent').addClass("no-margin");
        }
    }

    canEditIP() {
        if ( this.userData.menuAccessMap.IPfrmIpInspect4.accessType !== 'E' ) {
            return false;
        }
        if ( this.domain.locus === 'SFE' ) {
            return this.domain.sfePwAdmin.shopFloorInspection === 'T' ;
        } else {
            return true;
        }
    }

        
    
}

export default IpInspectController;
