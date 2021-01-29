// LINT_TAG 1AC26BCB39D93A179DBD426646559F6BE02DA2CB5D31C8BEDC98AD45E3A06A45
'use strict';
import $log from 'hlog';
import IpMasterRelationController from '../ipMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";

class IpMasterRelationQueryController extends IpMasterRelationController {
    constructor(ipMasterRelationQueryService, dataService, $state, ipmasterrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipMasterRelationQuery', dataService, ipmasterrelationdomain, ipMasterRelationQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = ipmasterrelationdomain;
        this.ipMasterRelationQueryService = ipMasterRelationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        this.directionArray = [ '', 'T', 'R' ];
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];

        if (!this.$state.previousState.name.includes('ipmasterrelation')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.ipMasterRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        // this.activeDeactive = true;
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.operationCode = "";

        this.domain.queryObject.currentLevel = "";
        this.domain.queryObject.previousLevel = "";
        this.domain.queryObject.changeDirection = "";
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.changeSource = "";
        this.domain.queryObject.reasonChangedSampling = "";
        this.domain.queryObject.currentLevelRevision = "";
        this.domain.queryObject.dateRevised = null;
        this.domain.queryObject.disContSampl = undefined;
        this.domain.queryObject.recordUsedInSampling = undefined;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        // this.domain.saveDataDisable = true;
    }

    performQuery() {
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "partNumber":           this.domain.queryObject.partNumber,
            "operationCode":        this.domain.queryObject.operationCode,
            "currLevel":            this.domain.queryObject.currLevel,
            "previousLevel":        this.domain.queryObject.previousLevel,
            "changeDirection":      this.domain.queryObject.changeDirection,
            "changeId":             this.domain.queryObject.changeId,
            "changeSource":         this.domain.queryObject.changeSource,
            "changeReason":         this.domain.queryObject.changeReason,
            "currentLevelRevision": this.domain.queryObject.currentLevelRevision,
            "changeDateFrom":       this.domain.queryObject.changeDateFrom ? this.dateToFrmtDate(this.domain.queryObject.changeDateFrom) : this.domain.queryObject.changeDateFrom,
            "changeDateTo":         this.domain.queryObject.changeDateTo ? this.dateToFrmtDate(this.domain.queryObject.changeDateTo) : this.domain.queryObject.changeDateTo,
            "discontinue":          this.domain.queryObject.discontinue ? (this.domain.queryObject.discontinue == true ? "T" : "F") : null,
            "useAsSamp":            this.domain.queryObject.recordUsedInSampling ? (this.domain.queryObject.useAsSamp == true ? "T" : "F") : null,
            "rStatus":              this.domain.queryObject.rstatus == "T" ? "A" : "I"
        };
        this.ipMasterRelationQueryService.getIpMasterRelationQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#riMasterRelationQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.headerFlagsReset();
                this.domain.ipMasterRelGridData = data.ipMasterRelationList;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                // this.domain.clear();
                this.$state.go( 'app.ipmasterrelation.ipmasterrelationlist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartFindForQuery () {
        this.findPartFamily = false;
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            if (this.findPartFamily) {
                this.domain.queryObject.partFamily = rowData[0].partNumber;
            } else {
                this.domain.queryObject.partNumber = rowData[0].partNumber;
                this.domain.queryObject.partCriticalityCode = rowData[0].partCriticalityCode;
            }
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openLoginIdFindFormForQuery() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        if (rowData && rowData[0].loginId) {
            this.domain.queryObject.changeId = rowData[0].loginId;
        }
    }
}

export default IpMasterRelationQueryController;
