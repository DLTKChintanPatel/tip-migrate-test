// LINT_TAG 14DD2983B919133AC05A83791EF4DA778EB3886A779C32F016478031F024F933
'use strict';
import mdRoutingController from '../mdRouting.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openWorkCenterFindForm } from '../../../common/workCenterFind/workCenterFind.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';

import $log from 'hlog';

class mdRoutingQueryController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingQueryservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( dataService, mdroutingdomain, mdroutingQueryservice, $state, $stateParams, $q, $scope, $timeout );
        this.domain = mdroutingdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingQueryService = mdroutingQueryservice;
        this.vari = this.dataService.returnLanguage();
        this.queryData = [];
        this.active = true;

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

    queryRouting() {
        this.domain.selectedRouting = null;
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
            "dateRevised":      this.queryData.dateRevised ? this.queryData.dateRevised : null,
            "whoModified":      this.queryData.whoModifiedwhoModified,
            "routingType":      this.queryData.routingType,
            "operationCode":    this.queryData.operationCode ? this.queryData.operationCode.toUpperCase() : "",
            "workCenter":       this.queryData.workCenter ? this.queryData.workCenter.toUpperCase() : "",
            "departmentCode":   this.queryData.departmentCode ? this.queryData.departmentCode.toUpperCase() : "",
            "processCode":      this.queryData.processCode ? this.queryData.processCode.toUpperCase() : "",
            "toolNumber":       this.queryData.toolNumber ? this.queryData.toolNumber.toUpperCase() : "",
            "skillLevel":       this.queryData.skillLevel ? this.queryData.skillLevel.toUpperCase() : "",
            "rStatus":          (this.active == true ? "A" : "I"),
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
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        this.queryData = [];
        this.queryRouteType = [];
    }

    queryRouteTypeChange(type) {
        if (type == 'primary') {
            this.queryRouteType.standard = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.primary == true) {
                this.queryData.routeType = "P";
            } else {
                this.queryRouteType.primary = null;
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }
        } else if (type == 'standard') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.standard == true) {
                this.queryData.routeType = "S";
            } else {
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }
        } else if (type == 'rework') {
            this.queryRouteType.primary = false;
            this.queryRouteType.standard = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.rework == true) {
                this.queryData.routeType = "R";
            } else {
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }
        } else if (type == 'other') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.standard = false;
            if (this.queryRouteType.other == true) {
                this.queryData.routeType = "O";
            } else {
                this.queryRouteType = null;
                this.queryData.routeType = null;
            }
        } else {
            this.queryRouteType = null;
            this.queryData.routeType = null;
        }
    }

    openNcNumber() {
        angular.element('#nonconformanceQuery').modal('show');
        openNonconformanceFindForm(this);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.ncNumber = rowData.ncnumber;
    }

    openOperation() {
        var params = {
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        };
        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, params);
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        this.queryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        angular.element('#workCenterQuery').modal('show');
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(rowData) {
        angular.element('#workCenterQuery').modal('hide');
        this.queryData.workCenter = rowData.workCenter;
    }

    openDepartmentCode() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(rowData) {
        angular.element('#departmentQuery').modal('hide');
        this.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        angular.element('#processCodeQuery').modal('show');
        openProcessCodeFindForm(this);
    }

    processCodeFindFormGridClickOK(rowData) {
        angular.element('#processCodeQuery').modal('hide');
        this.queryData.processCode = rowData[0].processCode;
    }
}

export default mdRoutingQueryController;