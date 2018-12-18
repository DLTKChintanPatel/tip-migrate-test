// LINT_TAG B30A51F9ACF0FC4E292B05B79C0D5473A21E97465F1099457BF68B3A8FCFBC90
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
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

}

export default RIResultController;
