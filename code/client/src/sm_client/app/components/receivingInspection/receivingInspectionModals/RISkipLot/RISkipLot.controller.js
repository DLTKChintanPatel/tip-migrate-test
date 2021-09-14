// LINT_TAG 3A1CF03D6BFB0835D97028CEA562B2628ED63BA02A75467439B89668400ADA
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../../receivingInspection.controller';
import { openRITraceabilityModal } from '../RITraceability/RITraceability.controller';

var risl;
class RISkipLotController extends ReceivingInspectionController {
    constructor(RISkipLotService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("RISkipLot", RISkipLotService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.RISkipLotService = RISkipLotService;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.inspectorsRemarksSettings = {
            "isViewOnly":          this.fieldReadOnly,
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.misc = {};
        this.misc.labelPrint = false;

        let self = this;
        risl = this;

        this.scope.$on('RECEIVING_INSPECTION_SKIPLOT_LAYOUT', () => {
            this.getDefaultUIConfig();
            this.assignUILayoutDataSources(this.criticalView);
        });

        this.initializeUILayout();
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCriticalView = {
            "connectWith": '#RISkipLotParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            self.updateRIIdenntification(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    getLocalDates() {
        if (this.domain.skipMaster && this.domain.skipMaster.lastSkipDate) {
            this.misc.lastSkipDate = new Date(this.domain.skipMaster.lastSkipDate);
        } else {
            this.misc.lastSkipDate = null;
        }
        if (this.domain.skipMaster && this.domain.skipMaster.lastInspection) {
            this.misc.lastInspection = new Date(this.domain.skipMaster.lastInspection);
        } else {
            this.misc.lastInspection = null;
        }
    }

    initializeUILayout() {
        this.remarkWarned = false;
        this.printWarned = false;
        this.getLocalDates();

        if (this.objectIsEmpty(this.domain.modifiedRiIdentRec) && !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            let params = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            this.dataService.getRIIdent(params).then(result => {
                let data = result.data;
                $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#warningMessRiIdent').modal('show');
                } else {
                    data.riRecord.dateInsp = data.riRecord.dateInsp ? new Date(data.riRecord.dateInsp) : null;
                    this.domain.riIdentRec = data;
                    if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                        this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                    }
                    this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                    this.initializeUILayout();
                }
            });
        } else {
            this.getDefaultUIConfig();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.criticalView);
        }
    }

    getDefaultUIConfig() {
        this.criticalView = [
            {
                "id":                      "partNumber",
                "elementType":             "input",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "partNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "partRevision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "maxlength":               20,
                "isValidationIconVisible": false
            },
            {
                "id":                      "supplier",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "supplier",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen"
            },
            {
                "id":                      "siteCode",
                "elementType":             "input",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "siteCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "manufacturer",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "skipFrequency",
                "elementType":             "number",
                "displayLabelID":          "SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.skipMaster",
                "bindValue":               "skipFrequency",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lotsSkipped",
                "elementType":             "number",
                "displayLabelID":          "SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.skipMaster",
                "bindValue":               "lotsSkipped",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lastSkipDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_LAST_SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "misc",
                "bindValue":               "lastSkipDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lastInspection",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_LAST_INSPECT",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "misc",
                "bindValue":               "lastInspection",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "printLabels",
                "elementType":             "uicheckbox",
                "displayLabelID":          "PRINT_LABELS",
                "isVisible":               this.domain.riSetup.labelSn > 0 && this.userData.businessUnitObj.printCsvLblFile == "C",
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "misc",
                "bindValue":               "labelPrint",
                "ngChangeEventName":       "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
    }

    clickContinue() {
        this.parentscope.doInitiation();
        angular.element('#riskiplotmodal').modal('hide');
    }

    clickSkip() {
        let params = {};
        params.inspectorMemoText = this.resultText ? this.resultText.trim() : ""; //TODO - Remove in future if not used at other place
        params.lotResultText = this.resultText ? this.resultText.trim() : "";
        params.inspectorMemoChanged = false;

        if (this.resultText != this.domain.riIdentRec.riRecord.resultText) {
            params.inspectorMemoChanged = true;
        }

        params.attachmentGrp = this.attachmentGrp;
        params.printLabels = this.misc.labelPrint;
        // Added Server side validation to be consiatant with validation on other places in RI
        // if (this.domain.riSetup.reqInspectorAttach == "T" && (!this.attachmentGrp || this.attachmentGrp == 0)) {
        //     this.warningMessage = this.vari[0].REQ_ONE_ATTACHMENT;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // } else if (this.domain.riSetup.reqInspectorRemarks == "P" && !params.lotResultText) {
        //     this.warningMessage = this.vari[0].INSPECT_REMARKS_HARD;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // } else if (this.domain.riSetup.reqInspectorRemarks == "M" && !params.lotResultText && !this.remarkWarned) {
        //     this.warningMessage = this.vari[0].INSPECT_REMARKS_SOFT;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
        //         if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //             this.remarkWarned = true;
        //             this.clickSkip();
        //         }
        //     });
        //     return;
        // }
        if (this.misc.labelPrint) {
            if (this.domain.riSetup.prmptBfLblPrint == "T" && !this.printWarned) {
                this.warningMessage = this.vari[0].PRINT_A_LABEL; // Not sure if this is correct meesage but INSPECT_REMARKS_SOFT is definately a wrong one
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                    if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printWarned = true;
                    } else {
                        this.misc.labelPrint = false;
                        this.printWarned = false;
                    }
                    this.clickSkip();
                });
                return;
            }
        }

        this.parentscope.doSkipLot(params, false);
    }

    openRITraceabilityModal() {
        openRITraceabilityModal(false, { "parentscope": this, "saveevent": 'updateTransactList' });
    }

    updateTransactList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(false).then(res => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            angular.element('#riTraceabilityModal').modal('hide');
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    canAddOrRemoveTraceability() {
        return (this.isSerialized() || this.isTraceControlled()) && this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length;
    }
}

export function openRISkipLotModal() {
    angular.element('#riskiplotmodal').modal('show');
    risl.initializeUILayout();
}

export default RISkipLotController;
