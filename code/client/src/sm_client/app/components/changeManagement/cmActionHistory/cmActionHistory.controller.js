// LINT_TAG A110DEB4B32BB9BBBA54498F6F2AFBD4FF0C70E1B49BDCA84768EA1E1892E5FD
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import ChangeManagementController from '../changeManagement.controller';
import { getToolBarConfig, initGridStateStoring, getGridInstance } from '../../grid/grid.controller';

class CmActionHistoryController extends ChangeManagementController {
    constructor (cmActionHistoryService, dataService, changeManagementDomain, $state, $stateParams, $q, $scope, $compile, $timeout, changeManagementService, notificationService, messageDialogBoxService, cmTypeDomain) {
        super('cmActionHistory', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain);
        this.cmActionHistoryService = cmActionHistoryService;
        this.cmActionHistoryGridContainer = this.enums.CM_ACTION_HISTORY_GRID_CONTAINER;
        this.cmActionHistoryGenericName = this.enums.CM_ACTION_HISTORY_GENERIC_NAME;
        this.cmActionHistoryData = [];
        this.$compile = $compile;
        this.departmentMap = new Map();
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "cmList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            self.activate();
        });
        this.domain.currentTab = this.name;
    }

    activate() {
        this.cmRecord = this.domain.getCmRecord();
        this.setActionHistoryAttachmentSetting();
        this.cmActionHistoryGridConfig = this.getActionHistoryGridConfig();
        if (this.cmRecord && this.cmRecord.cmsn) {
            let dataGrid = getGridInstance(this.cmActionHistoryGridContainer);
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            let params = {
                "cmsn":         this.cmRecord.cmsn,
                "businessUnit": this.cmRecord.businessUnit
            };
            this.cmActionHistoryService.getCmActionHistoryList(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmActionHistoryData = data.cmAgingList ? data.cmAgingList : [];
                }
            });
            if (this.departmentMap.size < 1) {
                params = {
                    "businessUnit": this.cmRecord.businessUnit
                };
                this.cmActionHistoryService.getDepartmentList(params).then(data => {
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
            this.cmActionHistoryData = [];
            this.currentActionHistoryComments = "";
        }
    }

    getActionHistoryGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmActionHistoryService.getActionHistoryGridColumns(this.vari[0], this.scope, this.$compile, this.departmentMap);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.cmActionHistoryData && this.cmActionHistoryData.length > 0) {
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
        gridConfig.stateStoring = initGridStateStoring(this, this.cmActionHistoryGridContainer, this.cmActionHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.cmActionHistoryGridContainer, this.cmActionHistoryGenericName, this.cmActionHistoryGridConfig, this.vari[0]);
        return gridConfig;
    }

    setActionHistoryComments(mtsn) {
        this.currentActionHistoryComments = "";
        if (mtsn > 0) {
            let params = {
                "mtsn":         mtsn,
                "moduleType":   "CM",
                "rStatus":      "A",
                "businessUnit": this.cmRecord.businessUnit
            };
            this.cmActionHistoryService.getMemo(params).then(data => {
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
            "moduleType":          "CM",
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
        let datagrid = getGridInstance(this.cmActionHistoryGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            this.findFormLoaded.infoDrillDown = true;
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data[whichResp], this.vari[0].AFTER_RESP, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                // setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                // }, 0);
            });
        }
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.currentActionHistoryComments',
            "readOnly": 'true'
        };
        return editorConfig;
    }
}

export default CmActionHistoryController;
