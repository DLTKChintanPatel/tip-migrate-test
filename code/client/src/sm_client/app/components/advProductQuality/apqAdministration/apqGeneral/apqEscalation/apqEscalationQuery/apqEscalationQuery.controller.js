// LINT_TAG 547DBAB190E95F430EB59D5F3665597EC82EB7D0B39BE7FB6C809860DBE28C4
'use strict';
import $log from 'hlog';
import apqEscalationController from '../apqEscalation.controller';

class apqEscalationQueryController extends apqEscalationController {
    constructor(apqEscalationQueryService, dataService, $state, apqescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqEscalationQuery', dataService, apqescalationdomain, apqEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.apqEscalationQueryService = apqEscalationQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "WA", "WP", "WCL" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("apqEscalationQuery tip:logout");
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
        this.getAPQTypeList();
    }

    getAPQTypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.apqEscalationQueryService.getApqTypeListforCurrentBu(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqTypeList = data.apqTypeList ? data.apqTypeList : [];
                    this.apqTypeList.forEach(apqType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(apqType.typeDesc)) {
                            apqType.fullDesc = apqType.type + TYPE_DESCRIPTION_SEPARATOR + apqType.typeDesc;
                        } else {
                            apqType.fullDesc = apqType.type;
                        }
                    });
                }
            });
    }

    queryAPQ() {
        if (this.queryData.selectedStatus) {
            this.domain.queriedData = this.queryData;
            let params = {
                "selectedAPQType":     this.queryData.apqType ? this.queryData.apqType : null,
                "apqNumber":           this.queryData.apqNumber ? this.queryData.apqNumber : null,
                "nextEscDate":         this.queryData.nextEscDate ? this.dateToFrmtDate(this.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedAPQStatus":   this.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.apqEscalationQueryService.getApqListForEscApq(params)
                .then(data => {
                    $log.info('APQList: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = angular.copy(data.apqList);
                        this.domain.EscalationList = data.apqList;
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
            this.queryData.selectedStatus = [ "NEW", "WA", "WP", "WCL" ];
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

export default apqEscalationQueryController;