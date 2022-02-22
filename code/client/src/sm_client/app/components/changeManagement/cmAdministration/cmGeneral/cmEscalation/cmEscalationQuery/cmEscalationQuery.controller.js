// LINT_TAG 2717B5405BFAC1092AF5A0978CDBBF8826C7ADEF3D51A1A16F870B60B612A42D
'use strict';
import $log from 'hlog';
import cmEscalationController from '../cmEscalation.controller';

class cmEscalationQueryController extends cmEscalationController {
    constructor(cmEscalationQueryService, dataService, $state, cmescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('cmEscalationQuery', dataService, cmescalationdomain, cmEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.cmEscalationQueryService = cmEscalationQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL", "VD" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("cmEscalationQuery tip:logout");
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
        this.getCMTypeList();
    }

    getCMTypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.cmEscalationQueryService.getCmTypeListforCurrentBu(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmTypeList = data.cmTypeList ? data.cmTypeList : [];
                    this.cmTypeList.forEach(cmType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(cmType.typeDesc)) {
                            cmType.fullDesc = cmType.type + TYPE_DESCRIPTION_SEPARATOR + cmType.typeDesc;
                        } else {
                            cmType.fullDesc = cmType.type;
                        }
                    });
                }
            });
    }

    queryCM() {
        if (this.queryData.selectedStatus) {
            this.domain.queriedData = this.queryData;
            let params = {
                "selectedCMType":      this.queryData.cmType ? this.queryData.cmType : null,
                "cmNumber":            this.queryData.cmNumber ? this.queryData.cmNumber : null,
                "nextEscDate":         this.queryData.nextEscDate ? this.dateToFrmtDate(this.queryData.nextEscDate) : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedCMStatus":    this.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.cmEscalationQueryService.getCmListForEscCm(params)
                .then(data => {
                    $log.info('CMList: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = angular.copy(data.cmList);
                        for (let i = 0; i < this.domain.originalGridData.length; i++) {
                            this.domain.originalGridData[i].dateModified = this.dateToFrmtDateDetailedCorrectHours( this.domain.originalGridData[i].dateModified );
                        }
                        this.domain.EscalationList = angular.copy(this.domain.originalGridData);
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
            this.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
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

export default cmEscalationQueryController;