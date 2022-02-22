// LINT_TAG 8405D0FCD16E0142B0F361277531C868BCF99A15AF0651070C4ED4F9EF844E26
'use strict';
import $log from 'hlog';
import rskEscalationController from '../rskEscalation.controller';

class rskEscalationQueryController extends rskEscalationController {
    constructor(rskEscalationQueryService, dataService, $state, rskescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rskEscalationQuery', dataService, rskescalationdomain, rskEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.rskEscalationQueryService = rskEscalationQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("rskEscalationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.activate();
    }

    activate() {
        this.getRSKTypeList();
    }

    getRSKTypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.rskEscalationQueryService.getRskTypeListforCurrentBu(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskTypeList = data.rskTypeList ? data.rskTypeList : [];
                    this.rskTypeList.forEach(rskType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(rskType.typeDesc)) {
                            rskType.fullDesc = rskType.type + TYPE_DESCRIPTION_SEPARATOR + rskType.typeDesc;
                        } else {
                            rskType.fullDesc = rskType.type;
                        }
                    });
                }
            });
    }

    queryRSK() {
        if (this.queryData.selectedStatus) {
            this.domain.queriedData = this.queryData;
            let params = {
                "selectedRSKType":     this.queryData.rskType ? this.queryData.rskType : null,
                "rskNumber":           this.queryData.rskNumber ? this.queryData.rskNumber : null,
                "nextEscDate":         this.queryData.nextEscDate ? this.dateToFrmtDate(this.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedRSKStatus":   this.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.rskEscalationQueryService.getRskListForEscRsk(params)
                .then(data => {
                    $log.info('RSKList: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = angular.copy(data.rskList);
                        this.domain.EscalationList = data.rskList;
                        this.domain.selectedEscalation = null;
                        this.navigateToListTab();
                    }
                });
        } else {
            let warningMessage = this.getVariMessage('SELECT_AT_LEAST_ONE_STATUS');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.queryData.selectedStatus = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    clearQueryData() {
        this.queryData = [];
        this.toggleBtn = this.vari[0].ALL_OPEN;
        this.allOpenStatusSelected = false;
    }
}

export default rskEscalationQueryController;