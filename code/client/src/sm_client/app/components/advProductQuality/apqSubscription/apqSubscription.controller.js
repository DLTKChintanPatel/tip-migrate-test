// LINT_TAG 9F7960007DFB7100C76422717446F596F360EE101A08F7B5930E817B848AA982
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../components.controller';

var pageScope = {};

class ApqSubscriptionController extends ComponentController {
    constructor(apqSubscriptionService, dataService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('apqSubscription', dataService, $state, $q, $scope);
        this.dataService = dataService;
        pageScope = this;
        this.apqSubscriptionService = apqSubscriptionService;
        this.apqSubscriptionGridContainer = this.enums.APQ_SUBSCRIPTION_GRID_CONTAINER;
        this.apqSubscriptionGridGenericName = this.enums.APQ_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
        this.configure();
        this.apqSubscriptionGridConfig = null;
    }

    configure() {
        if (!this.apqSubscriptionGridConfig) {
            this.apqSubscriptionGridConfig = this.getApqSubscriptionGridConfig();
        }
        this.apqSubscriptionGridData = [];
        this.currentGridResults = [];
        this.currentApqSubIndex = -1;
        this.sortOptions = null;
        this.filter = null;
        this.apqSubMapSource = null;
        this.findFormLoaded = {};
        this.apqSubscriptionModified = false;
        this.apqSubscriptionModifiedRow = null;
        this.apqSubscriptionSavedRow = null;
    }

    loadApqSubscriptionList() {
        let params = {
            "apqsn":        pageScope.parentInfo.apqsn,
            "businessUnit": this.userData.businessUnit
        };
        this.apqSubscriptionService.getApqSubscriptionList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqSubscriptionGridData = data.subscriptions;
            }
            getGridInstance(this.apqSubscriptionGridContainer).refresh();
        });
    }

    getApqSubscriptionGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        let self = this;
        gridConfig.columns = this.apqSubscriptionService.getApqSubscriptionGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": pageScope.parentInfo.allowSubscribeOwnLogin === 'T' ||
                                pageScope.parentInfo.allowSubscribeAllLogin === 'T'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = getGridInstance(self.apqSubscriptionGridContainer);
            if (self.apqSubscriptionGridData && self.apqSubscriptionGridData.length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.apqSubMapSource) {
                        self.apqSubMapSource.filter(self.filter ? self.filter : null);
                        self.apqSubMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        self.currentGridResults = self.apqSubMapSource.store() ? self.apqSubMapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            self.apqSubMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.currentGridResults = items;
                                });
                        }
                    }
                }
            }
        };

        gridConfig.onRowUpdating = (e) => {
            if (!this.apqSubscriptionModified && !this.apqSubscriptionSavedRow) {
                this.apqSubscriptionSavedRow = angular.copy(e.oldData);
            }
            if (e.newData.subscriptionIdent != null) {
                e.newData.subscriptionIdent = e.newData.subscriptionIdent ? e.newData.subscriptionIdent.toUpperCase() : null;
            }
            if (e.newData.loginId != null) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            if ( e.newData.loginId ) {
                e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.apqSubscriptionModified = true;
                this.apqSubscriptionModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if ( this.apqSubscriptionModified && (e.row.data.apqsn != this.apqSubscriptionModifiedRow.apqsn ||
                                                     e.row.data.loginId != this.apqSubscriptionModifiedRow.loginId ||
                                                     e.row.data.apqSubscriptionRelationPk != this.apqSubscriptionModifiedRow.caSubscriptionRelationPk) ) {
                    e.editorOptions.disabled = true;
                } else if (e.dataField === 'loginId') {
                    if (pageScope.parentInfo.allowSubscribeOwnLogin === 'T' &&
                        'T' != pageScope.parentInfo.allowSubscribeAllLogin) {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                } else if (e.dataField === 'subscriptionIdent') {
                    if (pageScope.parentInfo.allowSubscribeOwnLogin !== 'T' &&
                        pageScope.parentInfo.allowSubscribeAllLogin !== 'T') {
                        e.editorOptions.disabled = true;
                    } else {
                        e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        e.editorOptions.onValueChanged = (args) => {
                            $log.info('onValueChanged', args);
                            e.row.data['subscriptionIdent'] = args.value ? args.value.toUpperCase() : null;
                            if (!this.apqSubscriptionModified && !this.apqSubscriptionSavedRow) {
                                this.apqSubscriptionSavedRow = angular.copy(e.row.data);
                            }
                            this.apqSubscriptionModified = true;
                            this.apqSubscriptionModifiedRow = e.row.data;
                        };
                    }
                } else {
                    e.editorOptions.disabled = false;
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'loginId') {
                    if (pageScope.parentInfo.allowSubscribeAllLogin === 'T') {
                        col.cellTemplate = (container, options) => {
                            if (options.data.loginId) {
                                container.append(`${options.data.loginId} `);
                            } else {
                                container.append(`${""} `);
                            }
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(thisScope));
                        };
                        col.editCellTemplate = (cellElement, options) => {
                            $('<div>')
                                .appendTo(cellElement)
                                .dxTextBox({
                                    "value":     options.data.loginId,
                                    "inputAttr": {
                                        'style': "text-transform: lowercase"
                                    },
                                    "onValueChanged": (e) => {
                                        options.setValue(e.value ? e.value.toLowerCase() : '');
                                        self.apqSubscriptionModified = true;
                                        self.apqSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentApqSubIndex]);
                                        self.apqSubscriptionModifiedRow.loginId = e.value ? e.value.toLowerCase() : '';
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
            let index = self.currentGridResults.indexOf(e.data);
            if (index != self.currentApqSubIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.apqSubscriptionModified === false) {
                self.currentApqSubIndex = self.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes(self.currentApqSubIndex);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.apqSubscriptionModified === false) {
                let index = self.currentGridResults.indexOf(e.data);
                self.apqSubscriptionSavedRow = angular.copy(e.data);
                if (index > -1) {
                    self.currentApqSubIndex = index;
                }
                e.component.selectRowsByIndexes(self.currentApqSubIndex);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.apqSubscriptionGridContainer, this.apqSubscriptionGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.apqSubscriptionGridContainer, this.apqSubscriptionGridGenericName, this.gridConfigList, this.vari[0] );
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
        this.apqSubscriptionService.getSubscriptionIdentifierList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.subscriptionIdentifiers = data.subscriptionIdentifierList;
            }
        });
    }

    openLoginIdFindForm (rowIndex) {
        if (!this.apqSubscriptionModified || this.currentGridResults[rowIndex].apqSubscriptionRelationPk == this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk) {
            this.findFormLoaded.loginId = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.loginIdRowIndex = rowIndex;
                angular.element('#loginIdQuery').modal('show');
                openLoginIdFindForm(this);
            }, 0);
        }
    }

    loginIdFindFormGridClickOK (rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
            dataGrid.byKey(dataGrid.getKeyByRowIndex(this.loginIdRowIndex)).then(data => {
                let index = this.apqSubscriptionGridData.findIndex(row => row.apqSubscriptionRelationPk === data.apqSubscriptionRelationPk);
                if (!this.apqSubscriptionModifiedRow) {
                    this.apqSubscriptionModified = true;
                    this.apqSubscriptionModifiedRow = this.apqSubscriptionGridData[index];
                    if (!this.apqSubscriptionSavedRow) {
                        this.apqSubscriptionSavedRow = angular.copy(this.apqSubscriptionGridData[index]);
                    }
                }
                this.apqSubscriptionGridData[index].loginId = rows[0].loginId;
                this.apqSubscriptionGridData[index].email = rows[0].email;
                this.apqSubscriptionGridData[index].phone = rows[0].phone;
                this.apqSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
                this.apqSubscriptionGridData[index].deptNum = rows[0].deptNum;
                this.apqSubscriptionGridData[index].lastName = rows[0].lastName;
                this.apqSubscriptionGridData[index].firstName = rows[0].firstName;
                this.apqSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
                this.apqSubscriptionGridData[index].deptName = rows[0].departmentName;
            });
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqRecordIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqRecordIndex < ( this.currentGridResults.length - 1 ) );
    }

    prevRecord () {
        this.navigateApqSubRecord ( -1 );
    }

    nextRecord () {
        this.navigateApqSubRecord ( 1 );
    }

    firstRecord () {
        this.navigateApqSubRecord ( 0 );
    }

    lastRecord () {
        this.navigateApqSubRecord( this.currentGridResults.length );
    }

    navigateApqRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqSubGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectApqGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectApqGridRow( this.currentApqSubIndex + indexMove );
            }
        }
    }

    selectApqSubGridRow(index) {
        let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
        dataGrid.selectRowsByIndexes(index, false);
        this.currentApqSubIndex = index;
    }

    canCreateApqSubscription() {
        if (!this.caSubscriptionModified &&
            (pageScope.parentInfo.allowSubscribeOwnLogin === 'T' || pageScope.parentInfo.allowSubscribeAllLogin === 'T')) {
            if (pageScope.parentInfo.allowSubscribeOwnLogin === 'T' && pageScope.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.apqSubscriptionGridData) {
                    if (this.userData.loginId === row.loginId) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteApqSubscription() {
        if (!this.caSubscriptionModified && (pageScope.parentInfo.allowSubscribeOwnLogin === 'T' ||
                                             pageScope.parentInfo.allowSubscribeAllLogin === 'T')) {
            let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
            if (dataGrid) {
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length > 0 && pageScope.parentInfo.allowSubscribeOwnLogin === 'T'
                    && pageScope.parentInfo.allowSubscribeAllLogin != 'T') {
                    let index = dataGrid.getRowIndexByKey(keys[0]);
                    let row = this.currentGridResults[index];
                    return row && row.loginId === this.userData.loginId;
                }
                return keys.length > 0;
            }
        }
        return false;
    }

    canSaveApqSubscription () {
        return this.apqSubscriptionModified && this.apqSubscriptionModifiedRow.loginId;
    }

    canCancelApqSubscription () {
        return this.apqSubscriptionModified;
    }

    apqSubscriptionClickOk() {
        this.saveApqSubscriptions();
        angular.element('#apqSubscriptionModal').modal('hide');
    }

    saveApqSubscriptions() {

    }
}

export function openApqSubscriptionPrompt(params) {
    pageScope.parentInfo = params;
    pageScope.configure();
    pageScope.loadApqSubscriptionList();
    angular.element('#apqSubscriptionModal').modal('show');
}

export default ApqSubscriptionController;