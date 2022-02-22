// LINT_TAG 35763FB49BB6CD1A4C87ADE05FE7F86B0D63AEC141EC20D18AFE85B1CB6DC2D2
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../components.controller';

var selfScope = {};

class FmeSubscriptionController extends ComponentController {
    constructor(fmeSubscriptionService, dataService, $state, $q, $scope, $compile, messageDialogBoxService) {
        super('fmeSubscription', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.$compile = $compile;
        selfScope = this;
        this.scope = $scope;
        this.fmeSubscriptionService = fmeSubscriptionService;
        this.fmeSubscriptionGridContainer = this.enums.FME_SUBSCRIPTION_GRID_CONTAINER;
        this.fmeSubscriptionGridGenericName = this.enums.FME_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
    }

    configure() {
        this.fmeSubscriptionGridData = [];
        this.currentGridResults = [];
        this.currentFmeSubIndex = -1;
        this.sortOptions = null;
        this.filter = null;
        this.fmeSubMapSource = null;
        this.findFormLoaded = {};
        this.fmeSubscriptionModified = false;
        this.fmeSubscriptionModifiedRow = null;
        this.fmeSubscriptionSavedRow = null;
        this.firstLoad = true;
        this.fmeSubscriptionGridConfig = this.getFmeSubscriptionGridConfig();
        this.loadFmeSubscriptionList();
    }

    loadFmeSubscriptionList() {
        let params = {
            "fmesn":        selfScope.parentInfo.fmesn,
            "businessUnit": this.userData.businessUnit
        };
        this.fmeSubscriptionService.getFmeSubscriptionList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeSubscriptionGridData = data.subscriptions;
                this.fmeSubMapSource = new DevExpress.data.DataSource({
                    "store":    angular.copy(this.fmeSubscriptionGridData),
                    "paginate": false
                });
                this.currentGridResults = this.fmeSubMapSource.store()._array;
            }
            getGridInstance(this.fmeSubscriptionGridContainer).refresh();
        });
    }

    getFmeSubscriptionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        let self = this;
        gridConfig.columns = this.fmeSubscriptionService.getFmeSubscriptionGridColumns( this.vari[0] );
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
            if (self.fmeSubscriptionGridData && self.fmeSubscriptionGridData.length > 0) {
                if (this.firstLoad) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                        self.currentFmeSubIndex = 0;
                    } else if (lastSelectedRow) {
                        self.currentFmeSubIndex = self.currentGridResults.findIndex(item => item.fmeSubscriptionRelationPk === keys[0].fmeSubscriptionRelationPk);
                    }
                    this.firstLoad = false;
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.fmeSubMapSource) {
                        self.fmeSubMapSource.filter(self.filter ? self.filter : null);
                        self.fmeSubMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        let lastSelectedRow = null;
                        if (self.currentFmeSubIndex != -1) {
                            lastSelectedRow = self.currentGridResults[self.currentFmeSubIndex];
                        }
                        self.currentGridResults = self.fmeSubMapSource.store() ? self.fmeSubMapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            self.fmeSubMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.currentGridResults = items;
                                    if (lastSelectedRow) {
                                        self.currentFmeSubIndex = self.currentGridResults.findIndex(row => row.fmeSubscriptionRelationPk === lastSelectedRow.fmeSubscriptionRelationPk);
                                    }
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.fmeSubscriptionModified = true;
                this.fmeSubscriptionModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.fmeSubscriptionModified && (e.row.data.fmeSubscriptionRelationPk != this.fmeSubscriptionModifiedRow.fmeSubscriptionRelationPk) ) {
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
                        if (!this.fmeSubscriptionModified && !this.fmeSubscriptionSavedRow) {
                            this.fmeSubscriptionSavedRow = angular.copy(e.row.data);
                        }
                        this.fmeSubscriptionModified = true;
                        this.fmeSubscriptionModifiedRow = e.row.data;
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
                                        self.fmeSubscriptionModified = true;
                                        self.fmeSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentFmeSubIndex]);
                                        self.fmeSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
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
            let index = self.currentGridResults.findIndex(row => row.fmeSubscriptionRelationPk === e.data.fmeSubscriptionRelationPk);
            if (index != self.currentFmeSubIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                if (self.fmeSubscriptionModified === false) {
                    self.currentFmeSubIndex = self.currentGridResults.findIndex(row => row.fmeSubscriptionRelationPk === e.selectedRowsData[0].fmeSubscriptionRelationPk);
                } else {
                    e.component.selectRowsByIndexes(self.currentFmeSubIndex);
                }
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.fmeSubscriptionModified === false) {
                let index = self.currentGridResults.findIndex(row => row.fmeSubscriptionRelationPk === e.data.fmeSubscriptionRelationPk);
                self.fmeSubscriptionSavedRow = angular.copy(e.data);
                if (index > -1) {
                    self.currentFmeSubIndex = index;
                }
                e.component.selectRowsByIndexes(self.currentFmeSubIndex);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.fmeSubscriptionGridContainer, this.fmeSubscriptionGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.fmeSubscriptionGridContainer, this.fmeSubscriptionGridGenericName, this.gridConfigList, this.vari[0] );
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
        this.fmeSubscriptionService.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = data.subscriptionIdentifierList;
            }
        });
    }

    openLoginIdFindForm (rowIndex) {
        if (!this.fmeSubscriptionModified || this.currentGridResults[rowIndex].fmeSubscriptionRelationPk == this.fmeSubscriptionModifiedRow.fmeSubscriptionRelationPk) {
            this.findFormLoaded.loginId = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, selfScope.parentInfo.supplier, selfScope.parentInfo.siteCode, selfScope.parentInfo.supplierRestricted, true, true);                openLoginIdFindForm(this, false, supplierRestObj);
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
                    this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentFmeSubIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentFmeSubIndex);
        }
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.fmeSubscriptionGridContainer);
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.fmeSubscriptionGridData.findIndex(row => row.fmeSubscriptionRelationPk === data.fmeSubscriptionRelationPk);
            if (!this.fmeSubscriptionModifiedRow) {
                this.fmeSubscriptionModified = true;
                this.fmeSubscriptionModifiedRow = this.fmeSubscriptionGridData[index];
                if (!this.fmeSubscriptionSavedRow) {
                    this.fmeSubscriptionSavedRow = angular.copy(this.fmeSubscriptionGridData[index]);
                }
            }
            this.fmeSubscriptionGridData[index].loginid = rows[0].loginId;
            this.fmeSubscriptionGridData[index].email = rows[0].email;
            this.fmeSubscriptionGridData[index].phone = rows[0].phone;
            this.fmeSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
            this.fmeSubscriptionGridData[index].deptNum = rows[0].deptNum;
            this.fmeSubscriptionGridData[index].lastName = rows[0].lastName;
            this.fmeSubscriptionGridData[index].firstName = rows[0].firstName;
            this.fmeSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
            this.fmeSubscriptionGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.fmeSubscriptionModified && this.currentFmeSubIndex != -1
            && this.currentFmeSubIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.fmeSubscriptionModified && this.currentFmeSubIndex != -1
            && this.currentFmeSubIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.navigateFmeSubRecord ( -1 );
    }

    nextRecord () {
        this.navigateFmeSubRecord ( 1 );
    }

    firstRecord () {
        this.navigateFmeSubRecord ( 0 );
    }

    lastRecord () {
        this.navigateFmeSubRecord( this.currentGridResults.length );
    }

    navigateFmeSubRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectFmeSubGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectFmeSubGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectFmeSubGridRow( this.currentFmeSubIndex + indexMove );
            }
        }
    }

    selectFmeSubGridRow(index) {
        let dataGrid = getGridInstance(this.fmeSubscriptionGridContainer);
        dataGrid.selectRowsByIndexes(index, false);
        this.currentFmeSubIndex = index;
    }

    canCreateFmeSubscription() {
        if (!this.fmeSubscriptionModified) {
            if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.fmeSubscriptionGridData) {
                    if (this.userData.loginId === row.loginid) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteFmeSubscription() {
        if (!this.fmeSubscriptionModified) {
            let dataGrid = getGridInstance(this.fmeSubscriptionGridContainer);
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

    canSaveFmeSubscription () {
        return this.fmeSubscriptionModified && this.fmeSubscriptionModifiedRow.loginid;
    }

    canCancelFmeSubscription () {
        return this.fmeSubscriptionModified;
    }

    createFmeSubscription() {
        let dataGrid = getGridInstance(this.fmeSubscriptionGridContainer);
        let fmeSubscription = {
            "fmesn":                     selfScope.parentInfo.fmesn,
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
            "fmeSubscriptionRelationPk": 0,
            "businessUnit":              this.userData.businessUnit
        };
        this.fmeSubscriptionGridData.push(fmeSubscription);
        this.currentGridResults.push(fmeSubscription);
        this.fmeSubscriptionModified = true;
        this.fmeSubscriptionModifiedRow = fmeSubscription;
        this.fmeSubscriptionSavedRow = null;
        dataGrid.refresh();
        this.currentFmeSubIndex = this.currentGridResults.findIndex(row => row.fmeSubscriptionRelationPk === 0);
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
        }, 0);
    }

    saveFmeSubscription() {
        let params = {
            "fmeSubscriptionRelation": this.fmeSubscriptionModifiedRow,
            "isNew":                   this.fmeSubscriptionModifiedRow.fmeSubscriptionRelationPk === 0,
            "businessUnit":            this.userData.businessUnit
        };
        return this.fmeSubscriptionService.updateSaveFmeSubscriptionRelation(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.fmeSubscriptionRelation) {
                    let index = this.fmeSubscriptionGridData.findIndex(item => item.loginid === this.fmeSubscriptionModifiedRow.loginid);
                    if (index != -1) {
                        this.fmeSubscriptionGridData[index] = data.fmeSubscriptionRelation;
                    }
                    this.currentGridResults[this.currentFmeSubIndex] = data.fmeSubscriptionRelation;
                    this.fmeSubscriptionModified = false;
                    this.fmeSubscriptionModifiedRow = null;
                    this.fmeSubscriptionSavedRow = null;
                }
                return true;
            }
        });
    }

    deleteFmeSubscription() {
        let dataGrid = getGridInstance(this.fmeSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            let row = this.currentGridResults[rowIndex];
            let params = {
                "fmesn":        row.fmesn,
                "loginId":      row.loginid,
                "businessUnit": row.businessUnit
            };
            this.fmeSubscriptionService.deleteFmeSubscriptionRelation(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.fmeSubscriptionGridData.findIndex(item => item.fmeSubscriptionRelationPk === row.fmeSubscriptionRelationPk);
                    if (index != -1) {
                        this.fmeSubscriptionGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                }
            });
        }
    }

    cancelFmeSubscriptionChanges () {
        if (this.fmeSubscriptionModifiedRow.fmeSubscriptionRelationPk === 0) {
            this.fmeSubscriptionGridData.splice(this.fmeSubscriptionGridData.length - 1, 1);
            this.currentGridResults.splice(this.fmeSubscriptionGridData.length - 1, 1);
            this.currentFmeSubIndex = -1;
        } else if (this.fmeSubscriptionSavedRow) {
            let index = this.fmeSubscriptionGridData.findIndex(item => item.fmeSubscriptionRelationPk === this.fmeSubscriptionModifiedRow.fmeSubscriptionRelationPk);
            if (index != -1) {
                this.fmeSubscriptionGridData[index] = this.fmeSubscriptionSavedRow;
            }
            this.currentGridResults[this.currentFmeSubIndex] = this.fmeSubscriptionSavedRow;
        }
        this.fmeSubscriptionModified = false;
        this.fmeSubscriptionModifiedRow = null;
        this.fmeSubscriptionSavedRow = null;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    fmeSubscriptionClickOk() {
        if (this.fmeSubscriptionModified) {
            this.saveFmeSubscription().then(data => {
                if (data) {
                    angular.element('#fmeSubscriptionModal').modal('hide');
                }
            });
        } else {
            angular.element('#fmeSubscriptionModal').modal('hide');
        }
    }
}

export function openFmeSubscriptionPrompt(params) {
    selfScope.parentInfo = params;
    selfScope.configure();
    angular.element('#fmeSubscriptionModal').modal('show');
}

export default FmeSubscriptionController;