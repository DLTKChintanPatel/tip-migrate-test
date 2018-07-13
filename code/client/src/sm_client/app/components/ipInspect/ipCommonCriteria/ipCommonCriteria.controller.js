'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';

class IpCommonCriteriaController extends IpInspectController {
    constructor ( ipCommonCriteriaService, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipCommonCriteria', dataService, ipinspectdomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout );

        this.domain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.ipdomain.showIpInspectHeader = false;
        if(this.sfedomain) {
            this.sfedomain.showSfeHeader = false;
        }
        
        this.commonCriteria = {
            commonCriteriaCode: "",
            criteriaStatus: "",
            businessUnit: ""
        };


        this.determineAccess();

        $log.info( "ipInspectController-state: ", $state );

        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.activate();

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

    determineAccess() {
        this.domain.editAccess = this.userData.menuAccessMap.IPfrmIpInspect4 === 'E';
        this.domain.viewAccess = this.userData.menuAccessMap.IPfrmIpInspect4 === 'V' || this.userData.menuAccessMap.IPfrmIpInspect4 === 'E';
    }

    activate () {
        super.activate();
    }

    updateHeader() {
        // Update the IP Common Criteria header here
    }

    allowPrevRecord() {
        return this.domain.commonCriteriaIndex != 0;
    }

    allowNextRecord() {
        return this.domain.commonCriteriaIndex < this.domain.commonCriteriaList.length - 1;
    }

    canEditRecord() {
        return this.domain.editAccess;
    }

    noSaveCancel() {
        return !this.domain.editAccess || !this.domain.changeMade;
    }

    updateCurrentRecord() {
        if (this.domain.commonCriteriaList.length > 0) {
            this.domain.currentCommonCriterion = this.commonCriterionList[this.domain.commonCriteriaIndex];
        } else {
            this.domain.currentCommonCriterion = {};
        }
    }

    firstRecord() {
        if(this.allowPrevRecord()) {
            this.domain.commonCriteriaIndex = 0;
            this.updateCurrentRecord();
            this.updateHeader();
            this.scope.$broadcast('SELECTED_COMMON_CRITERION');
        }
    }

    prevRecord() {
        if(this.allowPrevRecord()) {
            this.domain.commonCriteriaIndex--;
            this.updateCurrentRecord();
            this.updateHeader();
            this.scope.$broadcast('SELECTED_COMMON_CRITERION');
        }
    }

    nextRecord() {
        if(this.allowNextRecord()) {
            this.domain.commonCriteriaIndex++;
            this.updateCurrentRecord();
            this.updateHeader();
            this.scope.$broadcast('SELECTED_COMMON_CRITERION');
        }
    }

    lastRecord() {
        if(this.allowNextRecord()) {
            this.domain.commonCriteriaIndex = this.domain.commonCriteriaList.length - 1;
            this.updateCurrentRecord();
            this.updateHeader();
            this.scope.$broadcast('SELECTED_COMMON_CRITERION');
        }
    }

    createRecord() {
        if(this.canEditRecord()) {
            this.domain.commonCriteriaList.push(this.newCommonCriteria());
            this.domain.commonCriteriaIndex = this.domain.commonCriteriaList.length - 1;
            this.updateCurrentRecord();
            this.domain.changeMade = true;
            this.updateHeader();
            this.scope.$broadcast('CREATED_COMMON_CRITERION');
        }
    }

    deleteRecord() {
        if(this.canEditRecord() && this.domain.commonCriteriaList.length > 0 && this.domain.commonCriteriaIndex != null) {
            let deleted = this.domain.commonCriteriaList.splice(this.domain.commonCriteriaIndex, 1);
            if(deleted.length > 0) {
                this.domain.deletedCommonCriteriaList.push(deleted[0]);
            }
            if(this.domain.commonCriteriaIndex > 0) {
                this.domain.commonCriteriaIndex--;
            }
            this.updateCurrentRecord();
            this.domain.changeMade = true;
            this.updateHeader();
            this.scope.$broadcast('DELETED_COMMON_CRITERION');
        }
    }

    saveRecordChanges() {
        if(!this.noSaveCancel()) {
            this.doSave().then(() => {
                this.domain.changeMade = false;
                this.scope.$broadcast('SAVED_COMMON_CRITERIA_CHANGES');
            }, () => {
            });
        }
    }

    cancelRecordChanges() {
        if(!this.noSaveCancel()) {
            this.domain.commonCriteriaList.splice(0, this.domain.commonCriteriaList.length);
            this.domain.deletedCommonCriteriaList.splice(0, this.domain.deletedCommonCriteriaList.length);
            for(let commonCriterion of this.domain.oldCommonCriteriaList) {
                this.domain.commonCriteriaList.push(this.copyCommonCriterion(commonCriterion));
            }
            this.domain.commonCriteriaIndex = 0;
            this.domain.changeMade = false;
            this.updateHeader();
            this.scope.$broadcast('CANCELED_COMMON_CRITERIA_CHANGES');
        }
    }

    copyCommonCriterion(commonCriterion) {
        let newCommonCriterion = {};
        for(let key in commonCriterion) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default IpCommonCriteriaController;
