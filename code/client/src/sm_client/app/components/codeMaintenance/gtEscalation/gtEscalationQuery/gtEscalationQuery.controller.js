// LINT_TAG C6BBDBEDFEB1D5EE670A20769BB82BA12BB4AA2727616FB4754C4869B6B4CAD3
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

class gtEscalationQueryController extends gtEscalationController {
    constructor(gtEscalationQueryService, dataService, $state, gtescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('gtEscalationQuery', dataService, gtescalationdomain, gtEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gtescalationdomain;
        this.gtEscalationQueryService = gtEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.allOpenStatusSelected = true;
        // this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("gtEscalationQuery tip:logout");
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
        this.getNcTypeList();
    }

    getNcTypeList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getDmVoidDocumentList(request)
            .then(data => {
                $log.info('Received: ', data.data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.ncTypeList = data.data.ncTypeList;
                }
            });
    }

    NcTypeModified(ncType) {
        this.selectedNcType = this.ncTypeList.find(t => t.typeCode === ncType);
        this.queryData.typeDesc = this.selectedNcType.typeDesc;
    }

    queryGt() {
        this.domain.queriedData = this.queryData;
        let params = {
            "gtype":        this.userData.gtData.gtype,
            "stockRoom":    this.userData.gtData.stockRoom,
            "toolNum":      this.queryData.toolNum ? this.queryData.toolNum : null,
            "escCalibDate": this.queryData.escCalibDate ? this.dateToFrmtDate(this.queryData.escCalibDate) : null,
            "escTransDate": this.queryData.escTransDate ? this.dateToFrmtDate(this.queryData.escTransDate) : null,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getGtEscalationResultList(params)
            .then(data => {
                $log.info('GtEscalationResultList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#gtEscalationQueryWarningModal').modal('show');
                } else {
                    this.domain.escalationList = data.data.gtMasterResponseList;
                    this.domain.selectedEscalation = null;
                    this.domain.selectedEscalationIndex = -1;
                    this.domain.gridSettings = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.gtescalation.gtescalationlist');
    }

    openToolNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        let gtData = {
            // "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T',
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList
        };
        openAssetNumberFindForm(this, false, gtData);
    }

    assetNumberFindFormGridClickOK(rows, multi) {
        angular.element('#assetNumberQuery').modal('hide');
        this.queryData.toolNum = rows[0].toolNum;
    }

    //Find Form End

    clearQueryData() {
        this.queryData = [];
    }
}

export default gtEscalationQueryController;