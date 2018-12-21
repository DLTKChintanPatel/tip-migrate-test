// LINT_TAG 8F2606ACB5C8FF1C19BCA6806F3AF8BD9934938B3209E238309595CBFEC5CB2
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
import { openRiNcHistoryModal } from "../receivingInspectionModals/RiNcHistory/RiNcHistory.controller";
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
        this.faiPartTypes = [{
            "id": 'D',
            "name": this.vari[0].DETAIL
        }, {
            "id": 'A',
            "name": this.vari[0].ASSEMBLY
        }];
        this.faiFaiTypes = [{
            "id": 'P',
            "name": this.vari[0].PARTIAL
        }, {
            "id": 'F',
            "name": this.vari[0].FULL
        }];

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            this.loadData();
        });

        $scope.$on('RELOAD_RI_RESULT', () => {
            this.loadData();
        });

        $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            this.saveRiResult();
        });

        $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', () => {
            this.domain.setFlagChange(false);
            this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
            this.loadUILayout();
            this.loadGridData();
            this.loadResultRemarks();
            if(this.quantities) {
                this.clearQuantities();
            }
        });

        this.fieldReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI);
        this.getAttachmentSettings();
        this.loadUILayout();

        if(!this.objectIsEmpty(this.domain.currentSelectedRI) && (this.objectIsEmpty(this.domain.modifiedRiIdentRec) || this.domain.modifiedRiIdentRec.riRecord.risn != this.domain.currentSelectedRI.risn)) {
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
            if (this.quantities) {
                this.clearQuantities();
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
                data.riRecord.dateInsp = new Date(data.riRecord.dateInsp);
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(data);
                this.loadUILayout();
                this.loadGridData();
                this.loadResultRemarks();
                if (this.quantities) {
                    this.clearQuantities();
                }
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
        this.faiScopeSettings = {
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

    // Fai Completion
    faiScopeAttachSaveEvent(attachmentGrp){
        this.riFirstArticle.faiScopeAttachGrp = attachmentGrp;
    }

    openFaiCompletion() {
        let params = {
            risn: this.domain.currentSelectedRI.risn,
            businessUnit: this.userData.businessUnit,
        };
        this.receivingInspectionService.riGetRiFirstArticle(params).then(data => {
            if(data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.riFirstArticle = data.riFirstArticle ? data.riFirstArticle : {};
                this.riFaTrans = data.riFaTrans ? data.riFaTrans : [];
                if(this.riFirstArticle.faiComplete == 'T') {
                    this.saveRiResult();
                } else {
                    this.initializeFaiCompletion();
                }
            }
        });
    }

    inspectionComplete() {
        if (this.domain.modifiedRiIdentRec.riRecord.iitype == 'F' &&
            "T" == this.domain.riSetup.activateFirstArticle) {
                // TODO:
            this.openFaiCompletion();
        } else {
            this.saveRiResult();
        }
    }

    initializeFaiCompletion() {
        angular.element('#faiCompletionModal').modal('show');
        this.siteCodeList = this.riFirstArticle ? this.getSiteCode(this.riFirstArticle.vnumber) : [];
        this.initializeFaiMemo();
        if (this.name == 'traceableResultRI') {
            this.initializeFaiCompleteGrid();
        }
    }

    initializeFaiMemo() {
        this.getMemoText(this.riFirstArticle.faiScopeMtsn).then(data => {
            this.timeout(()=>{
                this.scopeMemoText = data;
            }, 0);
            this.actualScopeMemoText = data;
        }).catch(err => {
            this.showWarningMessages(err);
        });
    }

    saveRiResult(fai) {
        let params = {
            risn: this.domain.modifiedRiIdentRec.riRecord.risn,
            businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            riRecord: this.domain.modifiedRiIdentRec.riRecord,
            inspectorMemoChanged: false,
        };
        if (this.name == "nonTraceableResultRI") {
            params.riRecord.qtyAccepted = this.quantities.qtyAcceptedNew;
            params.riRecord.qtyRejected = this.quantities.qtyRejectedNew;
            params.riRecord.qtyMrb = this.quantities.qtyMrbNew;
            params.riRecord.qtyScrap = this.quantities.qtyScrapNew;
            params.riRecord.qtyDestroyed = this.quantities.qtyDestroyedNew;
            params.riRecord.qtyOpen = this.quantities.qtyOpenNew;
        }
        params.riRecord.dateInsp = this.dateToFrmtDate(new Date(params.riRecord.dateInsp));
        if (this.domain.modifiedRiIdentRec.riRecord.resultText != this.domain.riIdentRec.riRecord.resultText) {
            params.inspectorMemoText = this.domain.modifiedRiIdentRec.riRecord.resultText;
            params.inspectorMemoChanged = true;
        }
        if(fai){
            params.riFirstArticle = this.riFirstArticle;
            params.faiScopeMemoChanged = false;
            if (this.actualScopeMemoText != this.scopeMemoText){
                params.faiScopeMemoText = this.scopeMemoText;
                params.faiScopeMemoChanged = true;
            }
            params.riFirstArticleTransact = this.riFaTrans;
        }
        this.receivingInspectionService.saveRiResult(params).then(data=> {
            if(data.message) {
                this.showWarningMessages(data.message);
            } else {
                this.domain.setFlagChange(false);
                this.scope.$broadcast('RELOAD_RI_RESULT');
            }
        });
    }

    openRiNcHistoryModal(){
        openRiNcHistoryModal();
    }

    showWarningMessages(message) {
        message = this.vari[0][message] ? this.vari[0][message] : message;
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

}

export default RIResultController;
