// LINT_TAG 42EF4B38C7B0937D4A719D3992450749243A702D6F822219CD84ADE365D0A0A7
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import AdvProductQualityController from '../advProductQuality.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class ApqActionHistoryController extends AdvProductQualityController {
    constructor (apqActionHistoryService, dataService, advProductQualityDomain, $state, $stateParams, $q, $scope, $compile, $timeout, advProductQualityService, notificationService, messageDialogBoxService) {
        super('apqActionHistory', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.apqActionHistoryService = apqActionHistoryService;
        this.apqActionHistoryGridContainer = this.enums.APQ_ACTION_HISTORY_GRID_CONTAINER;
        this.apqActionHistoryGenericName = this.enums.APQ_ACTION_HISTORY_GENERIC_NAME;
        this.apqActionHistoryData = [];
        this.$compile = $compile;
        this.departmentMap = new Map();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            self.activate();
        });
    }

    activate() {
        this.apqRecord = this.domain.getApqRecord();
        this.apqActionHistoryGridConfig = this.getActionHistoryGridConfig();
        if (this.apqRecord && this.apqRecord.apqsn) {
            let dataGrid = getGridInstance(this.apqActionHistoryGridContainer);
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            let params = {
                "apqsn":        this.apqRecord.apqsn,
                "businessUnit": this.userData.businessUnit
            };
            this.apqActionHistoryService.getApqActionHistoryList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqActionHistoryData = data.apqAgingList ? data.apqAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.apqActionHistoryService.getDepartmentList(params).then(data => {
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
            this.apqActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqActionHistoryService.getActionHistoryGridColumns(this.vari[0], this.scope, this.$compile, this.departmentMap);
        gridConfig.scrolling = {
            "mode": "standard"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.apqActionHistoryData && this.apqActionHistoryData.length > 0) {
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
            if (e.selectedRowsData.length > 0) {
                this.setActionHistoryComments(e.selectedRowsData[0].agingMtsn);
                this.setActionHistoryAttachmentSetting(e.selectedRowsData[0].attachmentGrp);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.apqActionHistoryGridContainer, this.apqActionHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.apqActionHistoryGridContainer, this.apqActionHistoryGenericName, this.apqActionHistoryGridConfig, this.vari[0]);
        return gridConfig;
    }

    setActionHistoryComments(mtsn) {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params = {
                "mtsn":         mtsn,
                "moduleType":   "APQ",
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.apqActionHistoryService.getMemo(params).then(data => {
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
            "moduleType":          "APQ",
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
        let datagrid = getGridInstance(this.apqActionHistoryGridContainer);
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

export default ApqActionHistoryController;
