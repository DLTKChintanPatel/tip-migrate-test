// LINT_TAG CC0BEE40B5C6E0EE66E173B2A628E790A91439A4ACC306FA6A476EB8F87D5D5E
'use strict';
import $log from 'hlog';
import fmeEscalationController from '../fmeEscalation.controller';

class fmeEscalationQueryController extends fmeEscalationController {
    constructor(fmeEscalationQueryService, dataService, $state, fmeescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeEscalationQuery', dataService, fmeescalationdomain, fmeEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.fmeEscalationQueryService = fmeEscalationQueryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "WCA", "WA", "WFL", "WCL" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("fmeEscalationQuery tip:logout");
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
        this.getFMETypeList();
    }

    getFMETypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.fmeEscalationQueryService.getFmeTypeListforCurrentBu(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeTypeList = data.fmeTypeList ? data.fmeTypeList : [];
                    this.fmeTypeList.forEach(fmeType => {
                        fmeType.fullDesc = fmeType.type + TYPE_DESCRIPTION_SEPARATOR + fmeType.typeDesc;
                    });
                }
            });
    }

    queryFME() {
        if (this.queryData.selectedStatus) {
            this.domain.queriedData = this.queryData;
            let params = {
                "selectedFMEType":   this.queryData.fmeType ? this.queryData.fmeType : null,
                "fmeNumber":         this.queryData.fmeNumber ? this.queryData.fmeNumber : null,
                "nextEscDate":       this.queryData.nextEscDate ? this.dateToFrmtDate(this.queryData.nextEscDate) : null,
                "businessUnit":      this.userData.businessUnit,
                "selectedFMEStatus": this.queryData.selectedStatus
            };
            this.fmeEscalationQueryService.getFmeListForEscFme(params)
                .then(data => {
                    $log.info('FMEList: ', data);
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = angular.copy(data.fmeList);
                        this.domain.currentGridResults = data.fmeList;
                        this.domain.currentSelectedRecord = null;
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

export default fmeEscalationQueryController;