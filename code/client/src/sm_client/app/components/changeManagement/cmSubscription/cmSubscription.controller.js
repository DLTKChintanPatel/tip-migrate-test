// LINT_TAG A0E2F1A2A778E4B4AB45325631208387035196046E34095E5EBE4A66B79371C9
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig, getAllSortOptions } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../components.controller';
import lodash from 'lodash';

var selfScope = {};

class CmSubscriptionController extends ComponentController {
    constructor(cmSubscriptionService, dataService, $state, $q, $scope, $compile, messageDialogBoxService) {
        super('cmSubscription', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.$compile = $compile;
        selfScope = this;
        this.scope = $scope;
        this.cmSubscriptionService = cmSubscriptionService;
        this.cmSubscriptionGridContainer = this.enums.CM_SUBSCRIPTION_GRID_CONTAINER;
        this.cmSubscriptionGridGenericName = this.enums.CM_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
    }

    configure() {
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.sortOptions = null;
        this.filter = null;
        this.mapSource = null;
        this.findFormLoaded = {};
        this.cmSubscriptionModified = false;
        this.cmSubscriptionModifiedRow = null;
        this.cmSubscriptionSavedRow = null;
        this.firstLoad = true;
        this.gridSettings = {};
        this.isNewRecord = false;
        this.cmSubscriptionGridConfig = this.getCmSubscriptionGridConfig();
        this.loadCmSubscriptionList();
    }

    loadCmSubscriptionList() {
        let params = {
            "cmsn":         selfScope.parentInfo.cmsn,
            "businessUnit": this.userData.businessUnit
        };
        this.cmSubscriptionService.getCmSubscriptionList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.originalGridData = data.subscriptions;
                this.createMapSource();
            }
        });
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
        this.currentGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
        getGridInstance(this.cmSubscriptionGridContainer).refresh();
    }

    updateGridRow() {
        if (!lodash.isNull(this.currentSelectedRecord) && this.currentSelectedRecordIndex > -1) {
            let dataGrid = getGridInstance( this.cmSubscriptionGridContainer );
            dataGrid.selectRows(this.currentSelectedRecord, false ).then(() => {
                setTimeout(()=> {
                    this.scrollToSelectedListRow(dataGrid, this.currentSelectedRecordIndex);
                }, 300);
            });
        }
    }

    getCmSubscriptionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        let self = this;
        gridConfig.columns = this.cmSubscriptionService.getCmSubscriptionGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": selfScope.parentInfo.allowSubscribeOwnLogin === 'T' ||
                                selfScope.parentInfo.allowSubscribeAllLogin === 'T'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady( e );
            if (self.originalGridData && self.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.gridSettings, {})) {
                        self.gridSettings.selectedRowKeys = [];
                        e.component.state(self.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.currentSelectedRecord == null) {
                        self.currentSelectedRecord = self.currentGridResults[0];
                    }
                    self.currentSelectedRecordIndex = self.currentGridResults.indexOf(self.currentSelectedRecord);
                    if (self.currentSelectedRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.currentGridResults = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.currentGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                } else {
                    self.updateGridRow();
                }
            }
            self.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.cmSubscriptionModified = true;
                this.cmSubscriptionModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.cmSubscriptionModified && (e.row.data.cmSubscriptionRelationPk != this.cmSubscriptionModifiedRow.cmSubscriptionRelationPk) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginid') {
                    if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    e.editorOptions.maxLength = 30;
                    e.editorOptions.onValueChanged = (args) => {
                        $log.info('onValueChanged', args);
                        e.row.data['subscriptionIdent'] = args.value;
                        if (!this.cmSubscriptionModified && !this.cmSubscriptionSavedRow) {
                            this.cmSubscriptionSavedRow = angular.copy(e.row.data);
                        }
                        this.cmSubscriptionModified = true;
                        this.cmSubscriptionModifiedRow = e.row.data;
                    };
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'loginid') {
                    if (selfScope.parentInfo.allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginid) {
                                container.append(`${options.data.loginid} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.scope));
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginid,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value ? e.value.toLowerCase() : '');
                                        self.cmSubscriptionModified = true;
                                        self.cmSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentSelectedRecordIndex]);
                                        self.cmSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
                                        self.getLoginIdAdditionalValues(e.value.toLowerCase());
                                    }
                                });
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        };
                    }
                } else if (col.dataField === 'subscriptionIdent') {
                    col.lookup = {
                        "dataSource": options => {
                            let dataSourceConfiguration = {
                                "store": this.subscriptionIdentifiers
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'subscriptionIdent',
                        "displayExpr": 'subscriptionIdent'
                    };
                }
            });
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);

            if (!this.cmSubscriptionModified) {
                this.cmSubscriptionSavedRow = lodash.cloneDeep(e.data);
            }

            let index = self.currentGridResults.findIndex(row => row.cmSubscriptionRelationPk === e.data.cmSubscriptionRelationPk);
            if (index != self.currentSelectedRecordIndex) {
                e.cancel = true;
            }
            if (selfScope.parentInfo.allowSubscribeAllLogin != "T" && selfScope.parentInfo.allowSubscribeOwnLogin == "T" &&
             selfScope.userData.loginId != selfScope.currentSelectedRecord.loginid) {
                if (!lodash.isNull(e.data)) {
                    self.currentSelectedRecord = e.data;
                    self.currentSelectedRecordIndex = self.currentGridResults.indexOf(e.data);
                    self.updateGridRow();
                }
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.currentSelectedRecord = e.selectedRowsData[0];
                self.currentSelectedRecordIndex = self.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.updateGridRow();
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.cmSubscriptionModified === false && e.data) {
                self.currentSelectedRecord = e.data;
                self.currentSelectedRecordIndex = self.currentGridResults.indexOf(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.cmSubscriptionGridContainer, this.cmSubscriptionGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.cmSubscriptionGridContainer, this.cmSubscriptionGridGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentSelectedRecordIndex = this.currentGridResults.indexOf(this.currentSelectedRecord);
        if (this.currentSelectedRecordIndex == -1) {
            if (this.currentGridResults.length > 0) {
                this.currentSelectedRecordIndex = 0;
                this.currentSelectedRecord = this.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.currentSelectedRecordIndex = -1;
        this.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getSubscriptionIdentifiers () {
        this.subscriptionIdentifiers = [];
        let params = {
            "subscriptionIdent": null,
            "subscriptionDesc":  null,
            "rStatus":           'A',
            "businessUnit":      this.userData.businessUnit,
            "includeChild":      false
        };
        this.cmSubscriptionService.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = data.subscriptionIdentifierList;
            }
        });
    }

    openLoginIdFindForm (rowIndex) {
        if (!this.cmSubscriptionModified || this.currentGridResults[rowIndex].cmSubscriptionRelationPk == this.cmSubscriptionModifiedRow.cmSubscriptionRelationPk) {
            this.findFormLoaded.loginId = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, selfScope.parentInfo.supplier, selfScope.parentInfo.siteCode, selfScope.parentInfo.supplierRestricted, true, true);
                openLoginIdFindForm(this, false, supplierRestObj);
            }, 0);
        }
    }

    loginIdFindFormGridClickOK (rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.setLoginIdAdditionalValues(rows, this.loginIdRowIndex);
    }

    getLoginIdAdditionalValues(loginId) {
        if (!(this.logindIdRecords && this.logindIdRecords.length > 0)) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmSubscriptionService.getLoginIdList(params).then(data =>{
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.loginIdList) {
                    this.logindIdRecords = data.loginIdList;
                    this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentSelectedRecordIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentSelectedRecordIndex);
        }
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.cmSubscriptionGridContainer);
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.originalGridData.findIndex(row => row.cmSubscriptionRelationPk === data.cmSubscriptionRelationPk);
            if (!this.cmSubscriptionModifiedRow) {
                this.cmSubscriptionModified = true;
                this.cmSubscriptionModifiedRow = this.originalGridData[index];
                if (!this.cmSubscriptionSavedRow) {
                    this.cmSubscriptionSavedRow = angular.copy(this.originalGridData[index]);
                }
            }
            this.originalGridData[index].loginid = rows[0].loginId;
            this.originalGridData[index].email = rows[0].email;
            this.originalGridData[index].phone = rows[0].phone;
            this.originalGridData[index].phoneExtension = rows[0].phoneExtension;
            this.originalGridData[index].deptNum = rows[0].deptNum;
            this.originalGridData[index].lastName = rows[0].lastName;
            this.originalGridData[index].firstName = rows[0].firstName;
            this.originalGridData[index].personnelTitle = rows[0].personnelTitle;
            this.originalGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.cmSubscriptionModified && this.currentSelectedRecordIndex != -1
            && this.currentSelectedRecordIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.cmSubscriptionModified && this.currentSelectedRecordIndex != -1
            && this.currentSelectedRecordIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.currentSelectedRecordIndex--;
        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
        this.updateGridRow();
    }

    nextRecord () {
        this.currentSelectedRecordIndex++;
        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
        this.updateGridRow();
    }

    firstRecord () {
        this.currentSelectedRecordIndex = 0;
        this.currentSelectedRecord = this.currentGridResults[0];
        this.updateGridRow();
    }

    lastRecord () {
        this.currentSelectedRecordIndex = this.currentGridResults.length - 1;
        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
        this.updateGridRow();
    }

    canCreateCmSubscription() {
        if (!this.cmSubscriptionModified) {
            if (selfScope.parentInfo && selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.originalGridData) {
                    if (this.userData.loginId === row.loginid) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteCmSubscription() {
        if (!this.cmSubscriptionModified) {
            let dataGrid = getGridInstance(this.cmSubscriptionGridContainer);
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0 && selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                    let index = dataGrid.getRowIndexByKey(keys[0]);
                    let row = this.currentGridResults[index];
                    return row && row.loginid === this.userData.loginId;
                }
                return keys.length > 0;
            }
        }
        return false;
    }

    canSaveCmSubscription () {
        return this.cmSubscriptionModified && this.cmSubscriptionModifiedRow.loginid;
    }

    canCancelCmSubscription () {
        return this.cmSubscriptionModified;
    }

    createCmSubscription() {
        let dataGrid = getGridInstance(this.cmSubscriptionGridContainer);
        let cmSubscription = {
            "cmsn":                     selfScope.parentInfo.cmsn,
            "subscriptionIdent":        '',
            "loginid":                  selfScope.parentInfo.allowSubscribeAllLogin != 'T' ? this.userData.loginId : '',
            "firstName":                '',
            "lastName":                 '',
            "deptNum":                  '',
            "deptName":                 '',
            "personnelTitle":           '',
            "phone":                    '',
            "phoneExtension":           '',
            "email":                    '',
            "dateModified":             null,
            "whoModified":              '',
            "cmSubscriptionRelationPk": 0,
            "businessUnit":             this.userData.businessUnit
        };
        this.originalGridData.push(cmSubscription);
        this.currentGridResults.push(cmSubscription);
        this.cmSubscriptionModified = true;
        this.cmSubscriptionModifiedRow = cmSubscription;
        this.cmSubscriptionSavedRow = null;
        this.isNewRecord = true;
        dataGrid.refresh();
        this.currentSelectedRecordIndex = this.currentGridResults.length - 1;
        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
            if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                this.getLoginIdAdditionalValues(cmSubscription.loginid);
            }
        }, 200);
    }

    validateNewOrModifiedSubScriptionRow(modifiedRow) {
        if (!modifiedRow) {
            return false;
        }
        let rowsWithSameLoginId = this.currentGridResults.filter(record => record.loginid == modifiedRow.loginid);
        if (rowsWithSameLoginId.length > 1) {
            this.showMessageBox("A_DUPLICATE_RECORD_ALREADY_EXISTS_IN_THE_DATABASE_PLEASE_REENTER", this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    initiateCmSubscriptionSave() {
        if (this.validateNewOrModifiedSubScriptionRow(this.cmSubscriptionModifiedRow)) {
            this.saveCmSubscription();
        }
    }

    saveCmSubscription() {
        let params = {
            "cmSubscriptionRelation": this.cmSubscriptionModifiedRow,
            "isNew":                  this.isNewRecord,
            "businessUnit":           this.userData.businessUnit
        };
        return this.cmSubscriptionService.updateSaveCmSubscriptionRelation(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.cmSubscriptionRelation) {
                    let index = this.originalGridData.findIndex(item => item.loginid === this.cmSubscriptionModifiedRow.loginid);
                    if (index != -1) {
                        this.originalGridData[index] = data.cmSubscriptionRelation;
                    }
                    this.currentGridResults[this.currentSelectedRecordIndex] = data.cmSubscriptionRelation;
                    this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
                    this.cmSubscriptionModified = false;
                    this.cmSubscriptionModifiedRow = null;
                    this.cmSubscriptionSavedRow = null;
                }
                this.isNewRecord = false;
                return true;
            }
        });
    }

    deleteCmSubscription() {
        let dataGrid = getGridInstance(this.cmSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            let row = this.currentGridResults[rowIndex];
            let params = {
                "cmsn":         row.cmsn,
                "loginId":      row.loginid,
                "businessUnit": row.businessUnit
            };
            this.cmSubscriptionService.deleteCmSubscriptionRelation(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.originalGridData.findIndex(item => item.cmSubscriptionRelationPk === row.cmSubscriptionRelationPk);
                    if (index != -1) {
                        this.originalGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                    if (this.currentSelectedRecordIndex > 0) {
                        this.currentSelectedRecordIndex--;
                        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
                    } else if (this.currentGridResults.length > 0 && this.currentSelectedRecordIndex == 0) {
                        this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
                    } else {
                        this.currentSelectedRecordIndex = -1;
                        this.currentSelectedRecord = null;
                    }
                }
            });
        }
    }

    cancelCmSubscriptionChanges () {
        if (this.isNewRecord) {
            this.originalGridData.splice(this.originalGridData.length - 1, 1);
            this.currentGridResults.splice(this.currentGridResults.length - 1, 1);
            this.currentSelectedRecordIndex = 0;
            this.currentSelectedRecord = this.currentGridResults[0];
        } else if (this.currentGridResults.length > 0) {
            let index = this.originalGridData.findIndex(item => item.cmSubscriptionRelationPk === this.cmSubscriptionModifiedRow.cmSubscriptionRelationPk);
            if (index != -1) {
                this.originalGridData[index] = this.cmSubscriptionSavedRow;
            }
            this.currentGridResults[this.currentSelectedRecordIndex] = this.cmSubscriptionSavedRow;
            this.currentSelectedRecord = this.currentGridResults[this.currentSelectedRecordIndex];
        }
        this.cmSubscriptionModified = false;
        this.cmSubscriptionModifiedRow = null;
        this.cmSubscriptionSavedRow = null;
        this.isNewRecord = false;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    cmSubscriptionClickOk() {
        if (this.cmSubscriptionModified) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            angular.element('#cmSubscriptionModal').modal('hide');
        }
    }
}

export function openCmSubscriptionPrompt(params) {
    selfScope.parentInfo = params;
    selfScope.configure();
    angular.element('#cmSubscriptionModal').modal('show');
}

export default CmSubscriptionController;