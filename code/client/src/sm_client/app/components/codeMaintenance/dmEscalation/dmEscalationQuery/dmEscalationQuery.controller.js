// LINT_TAG E0C78A7CF8AB3237DC079D0EEE9B20282DEA5FE9E99F69AED6605F78840112DA
'use strict';
import $log from 'hlog';
import moment from 'moment';
import dmEscalationController from '../dmEscalation.controller';
import {
    openDmTypeFindForm
} from '../../../common/dmTypeFindForm/dmTypeFindForm.controller.js';
import {
    openDmNumberFindForm
} from '../../../common/dmNumberFindForm/dmNumberFindForm.controller.js';
class dmEscalationQueryController extends dmEscalationController {
    constructor(dmEscalationQueryService, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout, dmescalationservice, messageDialogBoxService) {
        super('dmEscalationQuery', dmescalationservice, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.domain = dmescalationdomain;
        this.dmEscalationQueryService = dmEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.dmNumberMRUValues = this.dataService.getMRUList("dmNumberMRU");
    }

    queryData() {
        if (this.domain.queryData.selectedStatus && this.domain.queryData.selectedStatus.length) {
            let nextEscDateFrom = angular.copy(this.domain.queryData.nextEscDateFrom);
            let nextEscDateTo = angular.copy(this.domain.queryData.nextEscDateTo);

            if (nextEscDateFrom && !nextEscDateTo) {
                nextEscDateTo = nextEscDateFrom;
            } else if (!nextEscDateFrom && nextEscDateTo) {
                nextEscDateFrom = nextEscDateTo;
            }

            nextEscDateTo = nextEscDateTo ? moment(new Date(nextEscDateTo)).add(1, 'days').subtract(1, 'second').toDate() : null;

            if (this.domain.queryData.dmsn) {
                this.dataService.addMRUEntry('dmNumberMRU', this.domain.queryData.dmsn);
            }
            let params = {
                "dmTypeCode":          this.domain.queryData.dmTypeCode ? this.domain.queryData.dmTypeCode : null,
                "dmsn":                this.domain.queryData.dmsn ? this.domain.queryData.dmsn : null,
                "nextEscDateFrom":     nextEscDateFrom,
                "nextEscDateTo":       nextEscDateTo,
                "businessUnit":        this.userData.businessUnit,
                "dmStatusList":        this.domain.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.dataService.getDmEscalationList(params)
                .then(data => {
                    if (data.data.message) {
                        this.showWarningMessage(data.data.message);
                    } else {
                        this.domain.originalGridData = data.data.dmDocumentList ? data.data.dmDocumentList : [];
                        this.domain.currentGridDataResults = this.domain.originalGridData.slice();
                        this.domain.currentSelectedRecord = {};
                        this.domain.currentRecordIndex = 0;
                        this.navigateToListTab();
                    }
                });
        } else {
            this.showWarningMessage("YOU_MUST_SELECT_RECORD_STATUS_BEFORE_CONTINUING");
        }
    }

    navigateToListTab() {
        this.$state.go('app.dmescalation.dmescalationlist');
    }

    selectAllOpenStatus() {
        if (this.domain.toggleBtn == 1) {
            this.domain.queryData.selectedStatus = [ "WE", "WA", "WR", "REL" ];
            this.domain.toggleBtn = 0;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = 1;
        }
    }

    dateChanged(dateField) {
        if (this.domain.queryData.nextEscDateFrom && this.domain.queryData.nextEscDateTo && this.domain.queryData.nextEscDateFrom > this.domain.queryData.nextEscDateTo) {
            this.domain.queryData[dateField] = null;
            let warningMessage = this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    clearQueryData() {
        this.domain.queryData = {};
        this.domain.toggleBtn = 1;
    }

    openDmNumberFindForm() {
        openDmNumberFindForm(this);
    }

    dmNumberFindFormGridClickOK(data) {
        this.domain.queryData.dmsn = data.dmsn;
    }

    openDmTypeFindForm() {
        angular.element('#dmTypeFormQuery').modal('show');
        openDmTypeFindForm(this);
    }

    dmTypeFindFormGridClickOK(data) {
        this.domain.queryData.dmTypeCode = data[0].dmTypeCode;
        angular.element('#dmTypeFormQuery').modal('hide');
    }
}

export default dmEscalationQueryController;
