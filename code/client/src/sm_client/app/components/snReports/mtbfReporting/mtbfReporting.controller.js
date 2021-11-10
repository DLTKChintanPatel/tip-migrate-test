// LINT_TAG B21639A41844359671E103625E1B6985771920362A3BF158C83FC6F71E026CE3
'use strict';
import $log from 'hlog';

import SnReportsController from '../snReports.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openModelNumberFindForm } from '../../common/modelNumberFindForm/modelNumberFindForm.controller';
import { openPartCriticalityFindForm } from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class MtbfReportingController extends SnReportsController {
    constructor(dataService, $state, $q, $scope, snReportsDomain, snReportsService, mtbfReportingService, $timeout, messageDialogBoxService) {
        super('mtbfReporting', dataService, $state, $q, $scope, snReportsDomain, snReportsService, messageDialogBoxService);

        let self = this;
        this.record = {};
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = snReportsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.mtbfReportingService = mtbfReportingService;
        this.timeout = $timeout;
        this.validateUnAuthorizedAccess('SNfrmMTBFReporting1147');
        this.activate();

        $scope.$on('tip:logout', () => {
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
    }

    activate() {
        this.segmentTypeList = [
            { "id": null, "name": '' },
            { "id": 'checkbox', "name": this.getVariMessage('CHECK_BOX') },
            { "id": 'date', "name": this.getVariMessage('DATE') },
            { "id": 'datetimewithstamp', "name": this.getVariMessage('DATE_AND_TIME') },
            { "id": 'input', "name": this.getVariMessage('TEXT_FIELD') },
            { "id": 'number', "name": this.getVariMessage('NUMERIC_FIELD') },
            { "id": 'textarea', "name": this.getVariMessage('TEXT_BOX') },
            { "id": 'attachmentbarWithTextarea', "name": this.getVariMessage('TEXT_BOX_WITH_ATTACHMENT') },
            { "id": 'dropdown', "name": this.getVariMessage('DROPDOWN_SELECT') }
        ];

        let promises = [
            this.getEventTypeList(),
        ];
        this.$q.all(promises).then(() => {
            this.resetFields();
        });
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            this.downloadReport();
        } else {
            this.warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {
            "success":  true,
            "messages": []
        };

        if (this.validateDates(this.record.dateEvaluateFrom, this.record.dateEvaluateTo) < 0) {
            result.success = false;
            result.messages.push(this.getVariMessage("ENTER_VALID_DATE_RANGE_FOR_EVALUATION_PERIOD"));
        }

        return result;
    }

    validateDates(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    downloadReport() {
        downloadFileFromServer('PUT', 'fm/getMtbfReporting', this.prepareParamsForReport());
    }

    prepareParamsForReport() {
        let dateFields = [
            "dateEvaluateFrom", "dateEvaluateTo"
        ];

        let params = {
            ...this.record,
            "reportType":   this.record.reportType,
            "dataSource":   this.record.dataSource,
            "orderBy":      this.record.orderBy,
            "businessUnit": this.userData.businessUnit,
        };

        dateFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? this.dateToFrmtDate(this.record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "partNumber", "serialNumber", "modelNumber", "eventType", "segmentType", "segmentName",
            "dateEvaluateFrom", "dateEvaluateTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.reportType = "Hours";
        this.record.dataSource = "partNumber";
        this.record.orderBy = "eventType";
    }

    getEventTypeList() {
        this.eventTypeList = [ "" ];
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        return this.dataService.getEventList(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.eventList) {
                this.eventTypeList.splice(1, 0, ...data.eventList.map(event => event.eventType));
            }
        });
    }

    validatePartNumber () {
        if (this.record.partNumber) {
            let params = {
                "partNumber":             this.record.partNumber,
                "intervalControlledItem": 'T',
                "availableForMtbf":       'T',
                "businessUnit":           this.userData.businessUnit
            };
            this.dataService.getPartNumberList(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data.gItemMasterList || data.gItemMasterList.length == 0) {
                        this.messageDialogBoxService.show(this.getVariMessage('ENTER_A_VALID_PART_NUMBER_WITH_AVAILABLE_FOR_MTBF_REPORTING_SET'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                $('#partNumber').focus();
                            }, 100);
                        });
                    }
                }
            });
        }
    }

    openPartFind() {
        let params = {
            "forceAvailableForMtbf": true
        };
        openPartNumberFindForm(this, true, params);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
            this.record.partBuyer = rowData[0].partBuyer;
        }
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element('#programQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.programCode = selectedRow[0].programCode;
        }
    }

    openCommodityFindForm() {
        angular.element('#commodityQuery').modal('show');
        openCommodityFindForm(this);
    }

    commodityFindFormGridClickOK(selectedRow) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.commRefNum = selectedRow[0].commRefNum;
        }
    }

    OpenModelNumberFindForm() {
        setTimeout(() => {
            angular.element('#modelNumberQuery').modal('show');
            openModelNumberFindForm(this);
        }, 0);
    }

    modelNumberFindFormGridClickOK(row) {
        angular.element('#modelNumberQuery').modal('hide');
        if (row) {
            this.record.modelNumber = row.modelNumber;
        }
    }

    openPartCriticalityForm() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.partCriticalityCode) {
            this.record.partCriticalityCode = selectedRow.partCriticalityCode;
        }
    }

    openProdGroupFindForm() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0) {
            this.record.productGroup = selectedRow[0].productGroup;
        }
    }
}

export default MtbfReportingController;