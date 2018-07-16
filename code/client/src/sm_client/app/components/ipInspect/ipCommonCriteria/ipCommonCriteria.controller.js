'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';

class IpCommonCriteriaController extends IpInspectController {
    constructor ( name, dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout ) {
        super( name, dataService, ipinspectdomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout );
        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.ipdomain = ipinspectdomain;
        this.sfedomain = shopfloorexecutiondomain;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.critCodeScope = $scope;
        this.ipCommonCriteriaWarningMessage = '';
        this.focusId = null;

        this.ipdomain.showIpInspectHeader = false;
        if(this.sfedomain) {
            this.sfedomain.showSfeHeader = false;
        }
        
        this.commonCriteria = {
            commonCriteriaCode: "",
            criteriaStatus: "",
            businessUnit: ""
        };

        this.ipCommonCriteriaService.getIpSetup({}).then(data => {
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.ipSetup = data.ipSetup;
            }
        });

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
        return this.ipcommoncriteriadomain.currentGridResults && this.ipcommoncriteriadomain.currentGridResults.length > 1 && this.ipcommoncriteriadomain.currentCritRecordIndex > 0;
    }

    allowNextRecord() {
        return this.ipcommoncriteriadomain.currentGridResults && this.ipcommoncriteriadomain.currentGridResults.length > 1 && this.ipcommoncriteriadomain.currentCritRecordIndex < this.specificcriteriadomain.currentGridResults.length - 1;
    }

    canCreateRecord() {
        return this.ipcommoncriteriadomain.editAccess && !this.ipcommoncriteriadomain.editingRecord;
    }

    canDeleteRecord() {
        return this.ipcommoncriteriadomain.editAccess && this.ipcommoncriteriadomain.selectedListRow && !this.newRecord;
    }

    canSaveCancel() {
        return this.ipcommoncriteriadomain.editAcess && this.ipcommoncriteriadomain.selectedListRow;
    }

    setRecord(record, scope){
        this.ipcommoncriteriadomain.selectedListRow = record;
        this.critCodeScope.$broadcast('CRIT_RECORD_CHANGED');
    }

    // Navigation
    prevRecord() {
        $log.info( 'prevRecord');
        if (allowPrevRecord()) {
            this.ipcommoncriteriadomain.currentCritRecordIndex--;
            this.setRecord(this.ipcommoncriteriadomain.currentGridResults[this.ipcommoncriteriadomain.currentCritRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        $log.info( 'nextRecord');
        if (allowNextRecord()) {
            this.ipcommoncriteriadomain.currentCritRecordIndex++;
            this.setRecord(this.ipcommoncriteriadomain.currentGridResults[this.ipcommoncriteriadomain.currentCritRecordIndex], this.Scope);
        }

    }

    firstRecord() {
        $log.info( 'firstRecord');
        if (this.ipcommoncriteriadomain.currentGridResults && this.ipcommoncriteriadomain.currentGridResults.length > 1) {
            this.ipcommoncriteriadomain.currentCritRecordIndex = 0;
            this.setRecord(this.ipcommoncriteriadomain.currentGridResults[this.ipcommoncriteriadomain.currentCritRecordIndex], this.Scope);
        }

    }

    lastRecord() {
        $log.info( 'lastRecord');
        if (this.ipcommoncriteriadomain.currentGridResults && this.ipcommoncriteriadomain.currentGridResults.length > 1) {
            this.ipcommoncriteriadomain.currentCritRecordIndex = this.ipcommoncriteriadomain.currentGridResults.length - 1;
            this.setRecord(this.ipcommoncriteriadomain.currentGridResults[this.ipcommoncriteriadomain.currentCritRecordIndex], this.Scope);
        };
    }

    createRecord() {
        if(this.canCreateRecord()) {
            this.ipcommoncriteriadomain.selectedListRow = this.newRecord();
        }
    }

    deleteRecord() {
        if(this.canDeleteRecord()) {
            if(!this.ipcommoncriteriadomain.newRecord) {
                let params = {
                    critCode: this.ipcommoncriteriadomain.selectedRow.critCode,
                    critRev: this.ipcommoncriteriadomain.selectedRow.critRev,
                    businessUnit: this.ipcommoncriteriadomain.selectedRow.businessUnit
                };
                this.ipCommonCriteriaService.deleteIpCommonCriterion({params}).then(data => {
                    if (data.message) {
                        this.ipCommonCriteriaWarningMessage = this.vari[0][data.message] || data.message;
                        this.focusId = null;
                        angular('#ipCommonCriteriaWarningMess').modal('show');
                    } else {
                        this.critCodeScope.$broadcast('CRIT_LIST_UPDATED');
                    }
                });
            } else {
                this.cancelNewRecord();
            }
        }
    }

    saveRecordChanges() {
        if(this.canSaveCancel()) {
            if(!this.ipcommoncriteriadomain.selectedListRow.critCode) {
                this.ipCommonCriteriaWarningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_CODE_BEFORE_CONTINUING;
                this.focusId = "commonCriteriaCode";
                angular('#ipCommonCriteriaWarningMess').modal('show');
                return;
            }
            let params = {
                record: this.ipcommoncriteriadomain.selectedListRow,
                newRecord: this.ipcommoncriteriadomain.newRecord
            };
            this.ipCommonCriterionService.saveIpCommonCriterion(params).then(data => {
                if (data.message) {
                    this.ipCommonCriteriaWarningMessage = this.vari[0][data.message] || data.message;
                    this.focusId = null;
                    angular('#ipCommonCriteriaWarningMess').modal('show');
                } else {
                    let newRecord = false;
                    if (this.ipcommoncriteriadomain.newRecord) {
                        this.ipcommoncriteriadomain.criteriaGridData.push(this.ipcommoncriteriadomain.selectedListRow);
                        newRecord = true;
                    }
                    this.ipcommoncriteriadomain.editingRecord = false;
                    this.ipcommoncriteriadomain.newRecord = false;
                    if (newRecord) {
                        this.critCodeScope.$broadcast('CRIT_LIST_UPDATED');
                    }
                }
            }, () => {
            });
        }
    }

    cancelRecordChanges() {
        if(this.canSaveCancel()) {
            if(!this.ipcommoncriteriadomain.newRecord) {
                this.ipcommoncriteriadomain.selectedListRow = this.ipcommoncriteriadomain.originalSelectedListRow;
                this.ipcommoncriteriadomain.editingRecord = false;
            } else {
                this.cancelNewRecord();
            }
        }
    }

    newRecord() {
        return {};
    }

    cancelNewRecord() {
        this.ipcommoncriteriadomain.selectedListRow = null;
        this.ipcommoncriteriadomain.editingRecord = false;
        this.ipcommoncriteriadomain.newRecord = false;
    }

    copyCommonCriterion(commonCriterion) {
        let newCommonCriterion = {};
        for(let key in commonCriterion) {
            newCommonCriterion[key] = commonCriterion[key];
        }
        return newCommonCriterion;
    }

    warningOk() {
        if(this.focusId) {
            $(`#${this.focusId}`).focus();
            this.focusId = null;
        }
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
