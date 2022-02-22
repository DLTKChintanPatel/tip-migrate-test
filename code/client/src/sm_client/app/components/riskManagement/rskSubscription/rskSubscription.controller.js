// LINT_TAG B9D747BAA9530AC2896D943DA5C8A2F1F388A7DF9FFFDDC4C5115D7E4D382CDB
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../components.controller';

var selfScope = {};

class RskSubscriptionController extends ComponentController {
    constructor(rskSubscriptionService, dataService, $state, $q, $scope, $compile, messageDialogBoxService) {
        super('rskSubscription', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.$compile = $compile;
        selfScope = this;
        this.scope = $scope;
        this.rskSubscriptionService = rskSubscriptionService;
        this.rskSubscriptionGridContainer = this.enums.RSK_SUBSCRIPTION_GRID_CONTAINER;
        this.rskSubscriptionGridGenericName = this.enums.RSK_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
    }

    configure() {
        this.rskSubscriptionGridData = [];
        this.currentGridResults = [];
        this.currentRskSubIndex = -1;
        this.sortOptions = null;
        this.filter = null;
        this.rskSubMapSource = null;
        this.findFormLoaded = {};
        this.rskSubscriptionModified = false;
        this.rskSubscriptionModifiedRow = null;
        this.rskSubscriptionSavedRow = null;
        this.firstLoad = true;
        this.rskSubscriptionGridConfig = this.getRskSubscriptionGridConfig();
        this.loadRskSubscriptionList();
    }

    loadRskSubscriptionList() {
        let params = {
            "rsksn":        selfScope.parentInfo.rsksn,
            "businessUnit": this.userData.businessUnit
        };
        this.rskSubscriptionService.getRskSubscriptionList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskSubscriptionGridData = data.subscriptions;
                this.rskSubMapSource = new DevExpress.data.DataSource({
                    "store":    angular.copy(this.rskSubscriptionGridData),
                    "paginate": false
                });
                this.currentGridResults = this.rskSubMapSource.store()._array;
            }
            getGridInstance(this.rskSubscriptionGridContainer).refresh();
        });
    }

    getRskSubscriptionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        let self = this;
        gridConfig.columns = this.rskSubscriptionService.getRskSubscriptionGridColumns( this.vari[0] );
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
            superOnContentReady( e );
            if (self.rskSubscriptionGridData && self.rskSubscriptionGridData.length > 0) {
                if (this.firstLoad) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                        self.currentRskSubIndex = 0;
                    } else if (lastSelectedRow) {
                        self.currentRskSubIndex = self.currentGridResults.findIndex(item => item.rskSubscriptionRelationPk === keys[0].rskSubscriptionRelationPk);
                    }
                    this.firstLoad = false;
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.rskSubMapSource) {
                        self.rskSubMapSource.filter(self.filter ? self.filter : null);
                        self.rskSubMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        let lastSelectedRow = null;
                        if (self.currentRskSubIndex != -1) {
                            lastSelectedRow = self.currentGridResults[self.currentRskSubIndex];
                        }
                        self.currentGridResults = self.rskSubMapSource.store() ? self.rskSubMapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            self.rskSubMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.currentGridResults = items;
                                    if (lastSelectedRow) {
                                        self.currentRskSubIndex = self.currentGridResults.findIndex(row => row.rskSubscriptionRelationPk === lastSelectedRow.rskSubscriptionRelationPk);
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.rskSubscriptionModified = true;
                this.rskSubscriptionModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.rskSubscriptionModified && (e.row.data.rskSubscriptionRelationPk != this.rskSubscriptionModifiedRow.rskSubscriptionRelationPk) ) {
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
                        if (!this.rskSubscriptionModified && !this.rskSubscriptionSavedRow) {
                            this.rskSubscriptionSavedRow = angular.copy(e.row.data);
                        }
                        this.rskSubscriptionModified = true;
                        this.rskSubscriptionModifiedRow = e.row.data;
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
                                        self.rskSubscriptionModified = true;
                                        self.rskSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentRskSubIndex]);
                                        self.rskSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
                                        this.getLoginIdAdditionalValues(e.value.toLowerCase());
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
            let index = self.currentGridResults.findIndex(row => row.rskSubscriptionRelationPk === e.data.rskSubscriptionRelationPk);
            if (index != self.currentRskSubIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.rskSubscriptionModified === false) {
                self.currentRskSubIndex = self.currentGridResults.findIndex(row => row.rskSubscriptionRelationPk === e.selectedRowsData[0].rskSubscriptionRelationPk);
            } else {
                e.component.selectRowsByIndexes(self.currentRskSubIndex);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.rskSubscriptionModified === false) {
                let index = self.currentGridResults.findIndex(row => row.rskSubscriptionRelationPk === e.data.rskSubscriptionRelationPk);
                self.rskSubscriptionSavedRow = angular.copy(e.data);
                if (index > -1) {
                    self.currentRskSubIndex = index;
                }
                e.component.selectRowsByIndexes(self.currentRskSubIndex);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.rskSubscriptionGridContainer, this.rskSubscriptionGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.rskSubscriptionGridContainer, this.rskSubscriptionGridGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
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
        this.rskSubscriptionService.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = data.subscriptionIdentifierList;
            }
        });
    }

    openLoginIdFindForm (rowIndex) {
        if (!this.rskSubscriptionModified || this.currentGridResults[rowIndex].rskSubscriptionRelationPk == this.rskSubscriptionModifiedRow.rskSubscriptionRelationPk) {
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
            this.dataService.getLoginIdList(params).then(data =>{
                if (data.data.message) {
                    this.showMessageBox(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.loginIdList) {
                    this.logindIdRecords = data.data.loginIdList;
                    this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentRskSubIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentRskSubIndex);
        }
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.rskSubscriptionGridContainer);
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.rskSubscriptionGridData.findIndex(row => row.rskSubscriptionRelationPk === data.rskSubscriptionRelationPk);
            if (!this.rskSubscriptionModifiedRow) {
                this.rskSubscriptionModified = true;
                this.rskSubscriptionModifiedRow = this.rskSubscriptionGridData[index];
                if (!this.rskSubscriptionSavedRow) {
                    this.rskSubscriptionSavedRow = angular.copy(this.rskSubscriptionGridData[index]);
                }
            }
            this.rskSubscriptionGridData[index].loginid = rows[0].loginId;
            this.rskSubscriptionGridData[index].email = rows[0].email;
            this.rskSubscriptionGridData[index].phone = rows[0].phone;
            this.rskSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
            this.rskSubscriptionGridData[index].deptNum = rows[0].deptNum;
            this.rskSubscriptionGridData[index].lastName = rows[0].lastName;
            this.rskSubscriptionGridData[index].firstName = rows[0].firstName;
            this.rskSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
            this.rskSubscriptionGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.rskSubscriptionModified && this.currentRskSubIndex != -1
            && this.currentRskSubIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.rskSubscriptionModified && this.currentRskSubIndex != -1
            && this.currentRskSubIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.navigateRskSubRecord ( -1 );
    }

    nextRecord () {
        this.navigateRskSubRecord ( 1 );
    }

    firstRecord () {
        this.navigateRskSubRecord ( 0 );
    }

    lastRecord () {
        this.navigateRskSubRecord( this.currentGridResults.length );
    }

    navigateRskSubRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectRskSubGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectRskSubGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectRskSubGridRow( this.currentRskSubIndex + indexMove );
            }
        }
    }

    selectRskSubGridRow(index) {
        let dataGrid = getGridInstance(this.rskSubscriptionGridContainer);
        dataGrid.selectRowsByIndexes(index, false);
        this.currentRskSubIndex = index;
    }

    canCreateRskSubscription() {
        if (!this.rskSubscriptionModified) {
            if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.rskSubscriptionGridData) {
                    if (this.userData.loginId === row.loginid) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteRskSubscription() {
        if (!this.rskSubscriptionModified) {
            let dataGrid = getGridInstance(this.rskSubscriptionGridContainer);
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

    canSaveRskSubscription () {
        return this.rskSubscriptionModified && this.rskSubscriptionModifiedRow.loginid;
    }

    canCancelRskSubscription () {
        return this.rskSubscriptionModified;
    }

    createRskSubscription() {
        let dataGrid = getGridInstance(this.rskSubscriptionGridContainer);
        let rskSubscription = {
            "rsksn":                     selfScope.parentInfo.rsksn,
            "subscriptionIdent":         '',
            "loginid":                   selfScope.parentInfo.allowSubscribeAllLogin != 'T' ? this.userData.loginId : '',
            "firstName":                 '',
            "lastName":                  '',
            "deptNum":                   '',
            "deptName":                  '',
            "personnelTitle":            '',
            "phone":                     '',
            "phoneExtension":            '',
            "email":                     '',
            "dateModified":              null,
            "whoModified":               '',
            "rskSubscriptionRelationPk": 0,
            "businessUnit":              this.userData.businessUnit
        };
        this.rskSubscriptionGridData.push(rskSubscription);
        this.currentGridResults.push(rskSubscription);
        this.rskSubscriptionModified = true;
        this.rskSubscriptionModifiedRow = rskSubscription;
        this.rskSubscriptionSavedRow = null;
        dataGrid.refresh();
        this.currentRskSubIndex = this.currentGridResults.findIndex(row => row.rskSubscriptionRelationPk === 0);
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
        }, 0);
    }

    saveRskSubscription() {
        let params = {
            "rskSubscriptionRelation": this.rskSubscriptionModifiedRow,
            "isNew":                   this.rskSubscriptionModifiedRow.rskSubscriptionRelationPk === 0,
            "businessUnit":            this.userData.businessUnit
        };
        return this.rskSubscriptionService.updateSaveRskSubscriptionRelation(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.rskSubscriptionRelation) {
                    let index = this.rskSubscriptionGridData.findIndex(item => item.loginid === this.rskSubscriptionModifiedRow.loginid);
                    if (index != -1) {
                        this.rskSubscriptionGridData[index] = data.rskSubscriptionRelation;
                    }
                    this.currentGridResults[this.currentRskSubIndex] = data.rskSubscriptionRelation;
                    this.rskSubscriptionModified = false;
                    this.rskSubscriptionModifiedRow = null;
                    this.rskSubscriptionSavedRow = null;
                    this.loadRskSubscriptionList();
                }
                return true;
            }
        });
    }

    deleteRskSubscription() {
        let dataGrid = getGridInstance(this.rskSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            let row = this.currentGridResults[rowIndex];
            let params = {
                "rsksn":        row.rsksn,
                "loginId":      row.loginid,
                "businessUnit": row.businessUnit
            };
            this.rskSubscriptionService.deleteRskSubscriptionRelation(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.rskSubscriptionGridData.findIndex(item => item.rskSubscriptionRelationPk === row.rskSubscriptionRelationPk);
                    if (index != -1) {
                        this.rskSubscriptionGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                }
            });
        }
    }

    cancelRskSubscriptionChanges () {
        if (this.rskSubscriptionModifiedRow.rskSubscriptionRelationPk === 0) {
            this.rskSubscriptionGridData.splice(this.rskSubscriptionGridData.length - 1, 1);
            this.currentGridResults.splice(this.rskSubscriptionGridData.length - 1, 1);
            this.currentRskSubIndex = -1;
        } else if (this.rskSubscriptionSavedRow) {
            let index = this.rskSubscriptionGridData.findIndex(item => item.rskSubscriptionRelationPk === this.rskSubscriptionModifiedRow.rskSubscriptionRelationPk);
            if (index != -1) {
                this.rskSubscriptionGridData[index] = this.rskSubscriptionSavedRow;
            }
            this.currentGridResults[this.currentRskSubIndex] = this.rskSubscriptionSavedRow;
        }
        this.rskSubscriptionModified = false;
        this.rskSubscriptionModifiedRow = null;
        this.rskSubscriptionSavedRow = null;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    rskSubscriptionClickOk() {
        if (this.rskSubscriptionModified) {
            this.saveRskSubscription().then(data => {
                if (data) {
                    angular.element('#rskSubscriptionModal').modal('hide');
                }
            });
        } else {
            angular.element('#rskSubscriptionModal').modal('hide');
        }
    }
}

export function openRskSubscriptionPrompt(params) {
    selfScope.parentInfo = params;
    selfScope.configure();
    angular.element('#rskSubscriptionModal').modal('show');
}

export default RskSubscriptionController;