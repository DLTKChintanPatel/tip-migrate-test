// LINT_TAG B4EB43E053BD50A54082207D068A23EE2C011D0B6A0AC4F753B07C7B7354A387
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
// For handling the common functionality
class RIResultController extends ReceivingInspectionController {
    constructor(name, resultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService) {
        super(name, resultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.resultService = resultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.loadData();
        });

        this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI);
        this.getAttachmentSettings();
        this.loadUILayout();

        if(!this.objectIsEmpty(this.domain.currentSelectedRI) && this.objectIsEmpty(this.domain.modifiedRiIdentRec)) {
            if (this.objectIsEmpty(this.domain.riPwAdmin) || this.objectIsEmpty(this.domain.psPwAdmin)) {
                this.getPwAdmin().then(()=> {
                    this.loadData();
                });
            } else {
                this.loadData();
            }
        } else if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.loadUILayout();
            this.loadResultRemarks();
        }
    }

    loadData() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionService.getRIIdent(params).then(data => {
            if(data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(data);
                this.loadUILayout();
                this.loadGridData();
                this.loadResultRemarks();
            }
        });
    }

    loadUILayout() {
        if(this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && !this.domain.modifiedRiIdentRec.riRecord.country){
            this.domain.modifiedRiIdentRec.riRecord.country = this.domain.riSetup.country;
        }
        this.defaultUiFields();
        let uiView = this.getUILayoutView();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI)) {
            uiView.forEach(view => {
                this.assignUILayoutDataSources(view);
            });
        }
    }

    getAttachmentSettings() {
        this.inspectorsRemarksSettings = {
            "isViewOnly": this.fieldReadOnly,
            "moduleType": "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
        };
    }

    loadResultRemarks() {
        this.getMemoText(this.domain.modifiedRiIdentRec.riRecord.lotResultMtsn).then(data => {
            this.domain.modifiedRiIdentRec.riRecord.resultText = data;
            this.domain.riIdentRec.riRecord.resultText = data;
        }).catch(err => {
            this.showWarningMessages(err);
        })
    }

    getMemoText(mtsn) {
        if (!mtsn) {
            return new Promise((resolve, reject) => {
                resolve('');
            });
        }
        return new Promise((res, rej) => {
            if (this.userData) {
                let riMemoTextRequestDTO = {
                    "moduleType": "RI",
                    "rStatus": "A",
                    "mtsn": mtsn,
                    "businessUnit": this.userData.businessUnit
                };
                if (riMemoTextRequestDTO.mtsn != null && riMemoTextRequestDTO.mtsn != 0) {
                    this.receivingInspectionService.getMemoText(riMemoTextRequestDTO).then(data => {
                        if (data.message) {
                            rej(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                        } else {
                            res(data.memoHtml);
                        }
                    });
                } else {
                    res('');
                }
            } else {
                res('');
            }
        });
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.domain.modifiedRiIdentRec.riRecord.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    drilldownInspectedBy() {
        this.viewInfoDrilldown(this.domain.modifiedRiIdentRec.riRecord.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showWarningMessages(message) {
        message = this.vari[0][message] ? this.vari[0][message] : message;
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

}

export default RIResultController;
