// LINT_TAG CC54E4FD560FBDDB19D03C69A41364A41028F2FAFC18FF4C48172F1A2356305E
'use strict';
import $log from 'hlog';
import IpMasterRelationController from '../ipMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';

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
            this.domain.accessType = $stateParams.accessType; // Verify Whether it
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

        this.directionArray = [ '', 'T', 'R' ]; // ChangeDirection
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];

        if (!this.$state.previousState.name.includes('ipmasterrelation')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.ipMasterRelGridData);
    }

    initializeVariables() {
        this.domain.queryObject.rstatus = "T";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.operationCode = "";

        this.domain.queryObject.currLevel = "";
        this.domain.queryObject.previousLevel = "";
        this.domain.queryObject.changeDirection = "";
        this.domain.queryObject.changeReason = "";
        this.domain.queryObject.changeId = "";
        this.domain.queryObject.changeSource = "";
        this.domain.queryObject.reasonChangedSampling = "";
        this.domain.queryObject.currentLevelRevision = "";
        this.domain.queryObject.dateRevised = null;
        this.domain.queryObject.changeDateFrom = null;
        this.domain.queryObject.changeDateTo = null;
        this.domain.queryObject.discontinue = undefined;
        this.domain.queryObject.useAsSamp = undefined;
    }

    performQuery() {
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "partNumber":           this.domain.queryObject.partNumber,
            "operationCode":        this.domain.queryObject.operationCode,
            "currLevel":            this.domain.queryObject.currLevel,
            "prevLevel":            this.domain.queryObject.previousLevel,
            "changeDirection":      this.domain.queryObject.changeDirection,
            "changeId":             this.domain.queryObject.changeId,
            "changeSource":         this.domain.queryObject.changeSource,
            "changeReason":         this.domain.queryObject.changeReason,
            "currentLevelRevision": this.domain.queryObject.currentLevelRevision,
            "changeDateFrom":       this.domain.queryObject.changeDateFrom ? this.dateToFrmtDate(this.domain.queryObject.changeDateFrom) : this.domain.queryObject.changeDateFrom,
            "changeDateTo":         this.domain.queryObject.changeDateTo ? this.dateToFrmtDate(this.domain.queryObject.changeDateTo) : this.domain.queryObject.changeDateTo,
            "discontinue":          this.domain.queryObject.discontinue != undefined ? (this.domain.queryObject.discontinue ? "T" : "F") : null,
            "useAsSamp":            this.domain.queryObject.useAsSamp != undefined ? (this.domain.queryObject.useAsSamp ? "T" : "F") : null,
            "rStatus":              this.domain.queryObject.rstatus == "T" ? "A" : "I"
        };
        this.ipMasterRelationQueryService.getIpMasterRelationQueryResult(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#ipMasterRelationQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.headerFlagsReset();
                this.domain.ipMasterRelGridData = data.ipMasterList;
                this.domain.newQueryExecuted = true;
                this.$state.go( 'app.ipmasterrelation.ipmasterrelationlist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartFindFormForQuery () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.domain.queryObject.partNumber = rowData[0].partNumber;
        }
    }

    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
    }

    openOperationFindFormForQuery() {
        let params = {
            "unsetAll": true,
        };
        openOperationFindForm(this, params);
        setTimeout(() => {
            angular.element("#OperationFind").modal("show");
        }, 0);
    }

    selectOperationFind(selectRow) {
        angular.element("#OperationFind").modal("hide");
        if (selectRow && selectRow.length > 0) {
            this.domain.queryObject.operationCode = selectRow[0].operationCode;
        }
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
