// LINT_TAG A24E02DB786D588D3FB80F409ACA2FF5DC4A0CE525BA2ADF053965F7F39DFC7A
'use strict';
import mdRoutingController from '../mdRouting.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openSkillLevelFindForm } from '../../../common/skillLevelFindForm/skillLevelFindForm.controller';

import $log from 'hlog';

class mdRoutingQueryController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingQueryservice, $state, $stateParams, $q, $scope, $timeout, $compile ) {
        super( dataService, mdroutingdomain, mdroutingQueryservice, $state, $stateParams, $q, $scope, $timeout, $compile );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingQueryService = mdroutingQueryservice;
        this.vari = this.dataService.returnLanguage();
        this.queryData = [];
        this.active = true;
        this.usingChildren = false;
        this.timeout = $timeout;
        this.findFormLoaded = {};
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("mdRoutingQuery tip:logout");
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

        $scope.$on('ROUTING_CREATE', function() {
            self.navigateToRouteTab();
        });
    }

    getRoutingTypeList() {
        let routingTypeList = [];
        if (!this.queryRouteType) {
            return routingTypeList;
        }
        if (this.queryRouteType.primary) {
            routingTypeList.push("P");
        }

        if (this.queryRouteType.standard) {
            routingTypeList.push("S");
        }

        if (this.queryRouteType.rework) {
            routingTypeList.push("R");
        }

        if (this.queryRouteType.other) {
            routingTypeList.push("O");
        }
        return routingTypeList;
    }

    queryRouting() {
        this.domain.selectedRouting = null;
        if (this.queryData.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.queryData.workCenter);
        }
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "routeCode":        this.queryData.routeCode ? this.queryData.routeCode.toUpperCase() : "",
            "description":      this.queryData.description,
            "routingNumber":    this.queryData.routingNumber,
            "routingReleased":  this.queryData.routingReleased,
            "routeRev":         this.queryData.routeRev,
            "mrpRevision":      this.queryData.mrpRevision,
            "alternate":        this.queryData.alternate,
            "hostOrganization": this.queryData.hostOrganization,
            "orgRouteCode":     this.queryData.orgRouteCode ?  this.queryData.orgRouteCode.toUpperCase() : "",
            "ncNumber":         this.queryData.ncNumber ? this.queryData.ncNumber.toUpperCase() : "",
            "dateRevisedFrom":  this.queryData.dateRevisedFrom ? this.dateToFrmtDate(this.queryData.dateRevisedFrom) : null,
            "dateRevisedTo":    this.queryData.dateRevisedTo ? this.dateToFrmtDate(this.queryData.dateRevisedTo) : null,
            "whoModified":      this.queryData.revisedBy,
            "routingTypeList":  this.getRoutingTypeList(),
            "operationCode":    this.queryData.operationCode ? this.queryData.operationCode.toUpperCase() : "",
            "workCenter":       this.queryData.workCenter ? this.queryData.workCenter.toUpperCase() : "",
            "workCenterDesc":   this.queryData.workCenterDesc ? this.queryData.workCenterDesc : "",
            "departmentCode":   this.queryData.departmentCode ? this.queryData.departmentCode.toUpperCase() : "",
            "processCode":      this.queryData.processCode ? this.queryData.processCode.toUpperCase() : "",
            "toolNumber":       this.queryData.toolNumber ? this.queryData.toolNumber.toUpperCase() : "",
            "skillLevel":       this.queryData.skillLevel ? this.queryData.skillLevel.toUpperCase() : "",
            "rStatus":          (this.active == true ? "A" : "I"),
            "planNumber":       this.queryData.planNumber,
            "queryLbu":         this.usingChildren,
            "planRevision":     this.queryData.planRevision,
            "partNumber":       this.queryData.partNumber,
            "partRevision":     this.queryData.partRevision
        };
        this.dataService.getRoutingList(params)
            .then(data => {
                $log.info('routingList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.domain.routingList = data.data.routeList;
                    this.domain.active = this.active;
                    this.domain.selectedRoutingIndex = -1;
                    this.domain.selectedRouting = null;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        let self = this;
        self.queryData = {};
        self.queryRouteType = {};
        self.active = true;
        self.usingChildren = false;
    }

    openNcNumber() {
        this.findFormLoaded.tipNonconformanceFindForm = true;
        this.timeout(() => {
            angular.element('#nonconformanceQuery').modal('show');
            openNonconformanceFindForm(this);
        }, 0);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.ncNumber = rowData.ncnumber;
    }

    openOperation() {
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            var params = {
                "appliesTo":      [ "APPLIES_TO_ROUTING" ],
                "nullPlanNumber": true
            };
            angular.element('#OperationFind').modal('show');
            openOperationFindForm(this, params);
        }, 0);
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        this.queryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        this.findFormLoaded.tipWorkCenterFind = true;
        this.timeout(() => {
            angular.element('#workCenterQuery').modal('show');
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        this.queryData.workCenter = rowData.workCenter;
        this.queryData.workCenterDesc = rowData.wcDesc;
    }

    openDepartmentCode() {
        this.findFormLoaded.tipDepartmentFindForm = true;
        this.timeout(() => {
            angular.element('#departmentQuery').modal('show');
            openDepartmentFindForm(this);
        }, 0);
    }

    departmentFindFormGridClickOK(rowData) {
        angular.element('#departmentQuery').modal('hide');
        this.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        this.findFormLoaded.tipProcessCodeFindForm =  true;
        this.timeout(() => {
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this);
        }, 0);
    }

    processCodeFindFormGridClickOK(rowData) {
        angular.element('#processCodeQuery').modal('hide');
        this.queryData.processCode = rowData[0].processCode;
    }

    openAssetNumberFindForm() {
        this.findFormLoaded.tipAssetNumberFindForm = true;
        this.timeout(() => {
            angular.element( '#assetNumberQuery' ).modal( 'show' );
            openAssetNumberFindForm( this );
        }, 0);
    }

    assetNumberFindFormGridClickOK(data) {
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
        this.queryData.toolNumber = data[0].toolNum;
    }

    findSkillLevel() {
        this.findFormLoaded.tipSkillLevelFindForm = true;
        this.timeout(() => {
            openSkillLevelFindForm(this);
            angular.element("#skillLevelQuery").modal("show");
        }, 0);
    }

    skillLevelFindFormGridClickOK(result) {
        this.queryData.skillLevel = result.skillLevel;
        angular.element("#skillLevelQuery").modal("hide");
    }
}

export default mdRoutingQueryController;
