// LINT_TAG DE5DCE425566556FEEA809A6E26EBE49908AFA16E6A7D860A8E563C69E99B6B1
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import RiskManagementController from '../riskManagement.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class RskActionHistoryController extends RiskManagementController {
    constructor (rskActionHistoryService, dataService, riskManagementDomain, $state, $stateParams, $q, $scope, $compile, $timeout, riskManagementService, notificationService, messageDialogBoxService) {
        super('rskActionHistory', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

        this.rskActionHistoryService = rskActionHistoryService;
        this.rskActionHistoryGridContainer = this.enums.RSK_ACTION_HISTORY_GRID_CONTAINER;
        this.rskActionHistoryGenericName = this.enums.RSK_ACTION_HISTORY_GENERIC_NAME;
        this.rskActionHistoryData = [];
        this.$compile = $compile;
        this.departmentMap = new Map();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "rskList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            self.activate();
        });
    }

    activate() {
        this.rskRecord = this.domain.getRskRecord();
        this.rskActionHistoryGridConfig = this.getActionHistoryGridConfig();
        if (this.rskRecord && this.rskRecord.rsksn) {
            let dataGrid = getGridInstance(this.rskActionHistoryGridContainer);
            if (dataGrid) {
                dataGrid.clearSelection();
            }
            let params = {
                "rsksn":        this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskActionHistoryService.getRskActionHistoryList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskActionHistoryData = data.rskAgingList ? data.rskAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.rskActionHistoryService.getDepartmentList(params).then(data => {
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
            this.rskActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.rskActionHistoryService.getActionHistoryGridColumns(this.vari[0], this.scope, this.$compile, this.departmentMap);
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.rskActionHistoryData && this.rskActionHistoryData.length > 0) {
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
        gridConfig.stateStoring = initGridStateStoring(this, this.rskActionHistoryGridContainer, this.rskActionHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.rskActionHistoryGridContainer, this.rskActionHistoryGenericName, this.rskActionHistoryGridConfig, this.vari[0]);
        return gridConfig;
    }

    setActionHistoryComments(mtsn) {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params = {
                "mtsn":         mtsn,
                "moduleType":   "RSK",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.rskActionHistoryService.getMemo(params).then(data => {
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
            "moduleType":          "RSK",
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
        let datagrid = getGridInstance(this.rskActionHistoryGridContainer);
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

export default RskActionHistoryController;
