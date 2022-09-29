// LINT_TAG BB8350CECF6A3F6E2AD5FA8E6429969CDD51A3E7B01AE20CACD0DBF0B1C22C79
'use strict';
import $log from 'hlog';
import ApprovalGroupController from '../approvalGroup.controller';
import GridController from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';
import lodash from 'lodash';

class approvalGroupSupplierAccessController extends ApprovalGroupController {
    constructor(approvalGroupSupplierAccessService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('approvalGroupSupplierAccess', dataService, approvalgroupdomain, approvalGroupSupplierAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.domain = approvalgroupdomain;
        this.approvalGroupSupplierAccessService = approvalGroupSupplierAccessService;
        this.approvalGroupSupplierAccessGridContainer = this.enums.APPROVAL_GROUP_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.approvalGroupSupplierAccessGenericName = this.enums.APPROVAL_GROUP_SUPPLIER_ACCESS_GENERIC_NAME;
        this.approvalGroupSupplierAccessGridData = [];
        this.supplierHistoryGridContainer = this.enums.APPROVAL_GROUP_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.supplierHistoryGenericName = this.enums.APPROVAL_GROUP_SUPPLIER_HISTORY_GENERIC_NAME;
        this.supplierHistoryData = [];
        this.addOrDeleteSupplierAccessData = [];
        this.userData = this.dataService.getUser().getUserData();
        this.approvalGroupSupplierAccessGridConfig = this.listGetGridConfig(this);
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
        this.loadApprovalGroupSupplierAccess();
        var self = this;
        self.result = {};

        $scope.$on( 'RECORD_CHANGED',  () =>  {
            this.loadApprovalGroupSupplierAccess();
        } );

        $scope.$on( 'SAVE_DATA',  () =>  {
            this.saveChanges();
        } );

        $scope.$on( 'CANCEL_DATA',  () =>  {
            this.cancelEditMode();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.approvalGroupSupplierAccessGridData.slice(),
            "paginate": false
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.approvalGroupSupplierAccessService.getListGridColumns(this.vari[0]);
        gridConfig.export = {
            "enabled": true
        };

        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.approvalGroupSupplierAccessGridContainer);

            if (this.approvalGroupSupplierAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.currentSelectedSupplierAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes(0);
                    let supplierAccessRowData = e.component.getSelectedRowsData(0)[0];
                    if (supplierAccessRowData) {
                        this.currentSelectedSupplierAccessRecord = supplierAccessRowData;
                    }
                } else {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.approvalGroupSupplierAccessGridData = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.approvalGroupSupplierAccessGridData = items;
                            if (!self.domain.firstLoad) {
                                self.currentSelectedSupplierAccessRecord = self.approvalGroupSupplierAccessGridData[0];
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.approvalGroupSupplierAccessGridContainer, self.approvalGroupSupplierAccessGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.approvalGroupSupplierAccessGridContainer, self.approvalGroupSupplierAccessGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    loadApprovalGroupSupplierAccess() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.approvalGroup) {
            let params = {
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "businessUnit":  this.userData.businessUnit
            };

            return this.approvalGroupSupplierAccessService.getApprovalGroupSupplierAccessList(params)
                .then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateGridAndCurrentRecord(data);
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.approvalGroupSupplierAccessGridContainer);
        if (dataGrid) {
            dataGrid.selectRows(this.currentSelectedSupplierAccessRecord, false);
        }
    }

    addOrDeleteSupplierAccess(isDelete) {
        if (isDelete) {
            let deletedRowIndex;
            let deletedSupplierAccess = this.currentSelectedSupplierAccessRecord;
            let index = this.addOrDeleteSupplierAccessData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
            if (index > -1) {
                this.addOrDeleteSupplierAccessData.splice(index, 1);
                deletedRowIndex = this.approvalGroupSupplierAccessGridData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
                this.approvalGroupSupplierAccessGridData.splice(deletedRowIndex, 1);
                deletedRowIndex--;
            } else {
                deletedRowIndex = this.approvalGroupSupplierAccessGridData.findIndex((element) => element.supplierNumber === deletedSupplierAccess.supplierNumber && element.siteCode === deletedSupplierAccess.siteCode);
                this.approvalGroupSupplierAccessGridData.splice(deletedRowIndex, 1);
                this.addOrDeleteSupplierAccessData.push({
                    "gApprGrpSuppRelPk": this.currentSelectedSupplierAccessRecord.gApprGrpSuppRelPk,
                    "deleted":           true,
                    "businessUnit":      this.userData.businessUnit
                });
                deletedRowIndex--;
            }
            if (deletedRowIndex < 0) {
                deletedRowIndex = 0;
            }
            this.currentSelectedSupplierAccessRecord = (deletedRowIndex < lodash.size(this.approvalGroupSupplierAccessGridData)) ?  this.approvalGroupSupplierAccessGridData[deletedRowIndex] : null;
            this.changeSelectedRow();
            this.dataModified();
        } else {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }
    }

    supplierFindFormGridClickOK(data) {
        this.dataService.getCurrentDBTime().then(result => {
            let isDuplicate = this.approvalGroupSupplierAccessGridData &&
                this.approvalGroupSupplierAccessGridData.some(row => (row.supplierNumber === data.supplierNumber && row.siteCode === data.siteCode));

            if (isDuplicate) {
                let warningMessage = this.vari[0].DUPLICATE_SUPPLIER_FOR_APPROVAL_GROUP;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data && data.supplierNumber) {
                let newSupplierAccess = {
                    "supplierNumber": data.supplierNumber,
                    "supplierName":   data.vName,
                    "whoModified":    this.dataService.getUser().getUserData().loginId,
                    "dateModified":   result.data.currentDate,
                    "siteCode":       this.activateBySiteCode ? data.siteCode : null,
                    "deleted":        false,
                    "approvalGroup":  this.domain.currentSelectedRecord.approvalGroup,
                    "businessUnit":   this.userData.businessUnit
                };

                this.addOrDeleteSupplierAccessData.push({
                    "approvalGroup":  this.domain.currentSelectedRecord.approvalGroup,
                    "supplierNumber": data.supplierNumber,
                    "siteCode":       this.activateBySiteCode ? data.siteCode : null,
                    "deleted":        false,
                    "businessUnit":   this.userData.businessUnit
                });
                this.currentSelectedSupplierAccessRecord = newSupplierAccess;
                this.changeSelectedRow();
                this.approvalGroupSupplierAccessGridData.push(newSupplierAccess);
                this.dataModified();
                getGridInstance(this.approvalGroupSupplierAccessGridContainer).refresh();
            }
        });
    }

    getAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.approvalGroupSupplierAccessService.getAuditGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.supplierHistoryGridContainer, self.supplierHistoryGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.supplierHistoryGridContainer,
                self.supplierHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.supplierHistoryGridContainer);
        };

        return gridConfig;
    }

    openAuditTrailModal() {
        this.supplierHistoryGridConfig = this.getAuditTrailGridConfig();
        let params = {
            "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":  this.userData.businessUnit
        };
        this.supplierHistoryData = [];
        this.approvalGroupSupplierAccessService.getApprovalGroupSupplierAccessAuditList(params).then(data => {
            let message = this.getVariMessage(data.message);
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.approvalGroupSupplierAccessList) > 0) {
                    this.supplierHistoryData = data.approvalGroupSupplierAccessList;
                } else {
                    this.supplierHistoryData = [];
                }
            }
        });
        angular.element("#supplierAccessAuditTrail").modal('show');
    }

    saveChanges() {
        let params = {
            "apprGrSuppRelRecordList": this.addOrDeleteSupplierAccessData,
            "businessUnit":            this.userData.businessUnit,
            "approvalGroup":           this.domain.currentSelectedRecord.approvalGroup
        };
        this.approvalGroupSupplierAccessService.addOrDeleteApprGrSuppRel(params).then(data => {
            let message = this.getVariMessage(data.message);
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.updateSaveDataFlags();
                this.addOrDeleteSupplierAccessData = [];
                this.updateGridAndCurrentRecord(data);
            }
        });
    }

    cancelEditMode() {
        this.updateSaveDataFlags();
        this.addOrDeleteSupplierAccessData = [];
        this.loadApprovalGroupSupplierAccess();
    }

    updateSaveDataFlags() {
        this.domain.saveDataDisable = true;
        this.domain.recordEdited = false;
    }

    updateGridAndCurrentRecord(data) {
        if (lodash.size(data.approvalGroupSupplierAccessList) > 0) {
            this.approvalGroupSupplierAccessGridData = data.approvalGroupSupplierAccessList;
            this.currentSelectedSupplierAccessRecord = this.approvalGroupSupplierAccessGridData[0];
            this.domain.approvalGroupHasSupplier = true;
            this.domain.currentSelectedRecord.forceLoginidUse = 'F';
        } else {
            this.approvalGroupSupplierAccessGridData = [];
            this.currentSelectedSupplierAccessRecord = null;
            this.domain.approvalGroupHasSupplier = false;
        }
    }

    addDeleteDisableForSupplierAccess() {
        return !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.approvalGroup
         || this.checkScreenIsViewOnly();
    }

    checkScreenIsViewOnly() {
        return this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit || !this.userData.menuAccessMap.ACfrmGApprGroups330 ||
        this.userData.menuAccessMap.ACfrmGApprGroups330.accessType != "E";
    }
    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                if (!this.domain.saveDataDisable) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                break;
        }
    }
}

export default approvalGroupSupplierAccessController;
