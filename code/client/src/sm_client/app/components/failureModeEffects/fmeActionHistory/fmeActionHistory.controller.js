// LINT_TAG 7F2ACA01E8334DCFF810DACDA6B757F71FB6CDBBD96A6FD337632CC672583A39
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import FailureModeEffectsController from '../failureModeEffects.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class FmeActionHistoryController extends FailureModeEffectsController {
    constructor (fmeActionHistoryService, dataService, failureModeEffectsDomain, $state, $stateParams, $q, $scope, $compile, $timeout, failureModeEffectsService, notificationService, messageDialogBoxService) {
        super('fmeActionHistory', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.fmeActionHistoryService = fmeActionHistoryService;
        this.fmeActionHistoryGridContainer = this.enums.FME_ACTION_HISTORY_GRID_CONTAINER;
        this.fmeActionHistoryGenericName = this.enums.FME_ACTION_HISTORY_GENERIC_NAME;
        this.fmeActionHistoryData = [];
        this.$compile = $compile;
        this.departmentMap = new Map();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.activate();

        this.scope.$on(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            self.activate();
        });

        this.domain.currentTab = this.name;
    }

    activate() {
        this.fmeRecord = this.domain.getFmeRecord();
        this.fmeActionHistoryGridConfig = this.getActionHistoryGridConfig();
        if (this.fmeRecord && this.fmeRecord.fmesn) {
            let dataGrid = getGridInstance(this.fmeActionHistoryGridContainer);
            if (dataGrid) {
                dataGrid.clearSelection();
            }
            let params = {
                "fmesn":        this.fmeRecord.fmesn,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeActionHistoryService.getFmeActionHistoryList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeActionHistoryData = data.fmeAgingList ? data.fmeAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.fmeActionHistoryService.getDepartmentList(params).then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        data.departmentList.forEach(item => {
                            this.departmentMap.set(item.deptNumber, item.deptName);
                        });
                    }
                });
            }
        } else {
            this.fmeActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.fmeActionHistoryService.getActionHistoryGridColumns(this.vari[0], this.scope, this.$compile, this.departmentMap);
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.fmeActionHistoryData && this.fmeActionHistoryData.length > 0) {
                let dataGrid = e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.setActionHistoryComments(e.selectedRowsData[0].agingMtsn);
            this.setActionHistoryAttachmentSetting(e.selectedRowsData[0].attachmentGrp);
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.fmeActionHistoryGridContainer, this.fmeActionHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.fmeActionHistoryGridContainer, this.fmeActionHistoryGenericName, this.fmeActionHistoryGridConfig, this.vari[0]);
        return gridConfig;
    }

    setActionHistoryComments(mtsn) {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params = {
                "mtsn":         mtsn,
                "moduleType":   "FME",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.fmeActionHistoryService.getMemo(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.currentActionHistoryComments = data.text;
                }
            });
        }
    }

    setActionHistoryAttachmentSetting(attachmentGrp) {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "FME",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       attachmentGrp ? attachmentGrp : 0,
            "viewingDoc":          false
        };
    }

    drillDownInfo(index, whichResp) {
        let datagrid = getGridInstance(this.fmeActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data[whichResp], this.vari[0].AFTER_RESP, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default FmeActionHistoryController;
