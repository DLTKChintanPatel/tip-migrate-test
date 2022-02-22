// LINT_TAG 84BB39D9FC273617BDEF205DBC79C13D2E5A408CC9DA73212C4F537692DD828F
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { initGridStateStoring, getGridInstance, getToolBarConfig } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../components.controller';

var selfScope = {};

class ApqSubscriptionController extends ComponentController {
    constructor(apqSubscriptionService, dataService, $state, $q, $scope, $compile, messageDialogBoxService) {
        super('apqSubscription', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.$compile = $compile;
        selfScope = this;
        this.scope = $scope;
        this.apqSubscriptionService = apqSubscriptionService;
        this.apqSubscriptionGridContainer = this.enums.APQ_SUBSCRIPTION_GRID_CONTAINER;
        this.apqSubscriptionGridGenericName = this.enums.APQ_SUBSCRIPTION_GRID_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.getSubscriptionIdentifiers();
    }

    configure() {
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
        this.firstLoad = true;
        this.apqSubscriptionGridConfig = this.getApqSubscriptionGridConfig();
        this.loadApqSubscriptionList();
    }

    loadApqSubscriptionList() {
        let params = {
            "apqsn":        selfScope.parentInfo.apqsn,
            "businessUnit": this.userData.businessUnit
        };
        this.apqSubscriptionService.getApqSubscriptionList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqSubscriptionGridData = data.subscriptions;
                this.apqSubMapSource = new DevExpress.data.DataSource({
                    "store":    angular.copy(this.apqSubscriptionGridData),
                    "paginate": false
                });
                this.currentGridResults = this.apqSubMapSource.store()._array;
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
            "allowUpdating": selfScope.parentInfo.allowSubscribeOwnLogin === 'T' ||
                                selfScope.parentInfo.allowSubscribeAllLogin === 'T'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            if (self.apqSubscriptionGridData && self.apqSubscriptionGridData.length > 0) {
                if (this.firstLoad) {
                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0) {
                        e.component.selectRowsByIndexes(0);
                        self.currentApqSubIndex = 0;
                    } else if (lastSelectedRow) {
                        self.currentApqSubIndex = self.currentGridResults.findIndex(item => item.apqSubscriptionRelationPk === keys[0].apqSubscriptionRelationPk);
                    }
                    this.firstLoad = false;
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    if (self.apqSubMapSource) {
                        self.apqSubMapSource.filter(self.filter ? self.filter : null);
                        self.apqSubMapSource.sort(self.sortOptions ? self.sortOptions : null);
                        let lastSelectedRow = null;
                        if (self.currentApqSubIndex != -1) {
                            lastSelectedRow = self.currentGridResults[self.currentApqSubIndex];
                        }
                        self.currentGridResults = self.apqSubMapSource.store() ? self.apqSubMapSource.store()._array : [];
                        if (newFilter || newSortOptions) {
                            self.apqSubMapSource.load()
                                .done(function (items) {
                                    $log.info('My filtered datasource', items);
                                    self.currentGridResults = items;
                                    if (lastSelectedRow) {
                                        self.currentApqSubIndex = self.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === lastSelectedRow.apqSubscriptionRelationPk);
                                    }
                                });
                        }
                    }
                }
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
                if ( this.apqSubscriptionModified && (e.row.data.apqSubscriptionRelationPk != this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk) ) {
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
                        if (!this.apqSubscriptionModified && !this.apqSubscriptionSavedRow) {
                            this.apqSubscriptionSavedRow = angular.copy(e.row.data);
                        }
                        this.apqSubscriptionModified = true;
                        this.apqSubscriptionModifiedRow = e.row.data;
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
                                        self.apqSubscriptionModified = true;
                                        self.apqSubscriptionModifiedRow = angular.copy(self.currentGridResults[self.currentApqSubIndex]);
                                        self.apqSubscriptionModifiedRow.loginid = e.value ? e.value.toLowerCase() : '';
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
            let index = self.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.data.apqSubscriptionRelationPk);
            if (index != self.currentApqSubIndex) {
                e.cancel = true;
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.apqSubscriptionModified === false) {
                self.currentApqSubIndex = self.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.selectedRowsData[0].apqSubscriptionRelationPk);
            } else {
                e.component.selectRowsByIndexes(self.currentApqSubIndex);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            if (self.apqSubscriptionModified === false) {
                let index = self.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === e.data.apqSubscriptionRelationPk);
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
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                    this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentApqSubIndex);
                }
            });
        } else {
            this.setLoginIdAdditionalValues(this.logindIdRecords.filter(item => item.loginId == loginId), this.currentApqSubIndex);
        }
    }

    setLoginIdAdditionalValues(rows, rowIndex) {
        if (rows.length > 0) {
            let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
            let data = dataGrid.getKeyByRowIndex(rowIndex);
            let index = this.apqSubscriptionGridData.findIndex(row => row.apqSubscriptionRelationPk === data.apqSubscriptionRelationPk);
            if (!this.apqSubscriptionModifiedRow) {
                this.apqSubscriptionModified = true;
                this.apqSubscriptionModifiedRow = this.apqSubscriptionGridData[index];
                if (!this.apqSubscriptionSavedRow) {
                    this.apqSubscriptionSavedRow = angular.copy(this.apqSubscriptionGridData[index]);
                }
            }
            this.apqSubscriptionGridData[index].loginid = rows[0].loginId;
            this.apqSubscriptionGridData[index].email = rows[0].email;
            this.apqSubscriptionGridData[index].phone = rows[0].phone;
            this.apqSubscriptionGridData[index].phoneExtension = rows[0].phoneExtension;
            this.apqSubscriptionGridData[index].deptNum = rows[0].deptNum;
            this.apqSubscriptionGridData[index].lastName = rows[0].lastName;
            this.apqSubscriptionGridData[index].firstName = rows[0].firstName;
            this.apqSubscriptionGridData[index].personnelTitle = rows[0].personnelTitle;
            this.apqSubscriptionGridData[index].deptName = rows[0].departmentName;
        }
    }

    allowPrev() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqSubIndex != -1
            && this.currentApqSubIndex > 0 );
    }

    allowNext() {
        return ( this.currentGridResults && !this.apqSubscriptionModified && this.currentApqSubIndex != -1
            && this.currentApqSubIndex < ( this.currentGridResults.length - 1 ) );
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

    navigateApqSubRecord ( indexMove ) {
        if ( this.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqSubGridRow( 0 );
            } else if ( indexMove >= this.currentGridResults.length - 1 ) {
                this.selectApqSubGridRow( this.currentGridResults.length - 1 );
            } else {
                this.selectApqSubGridRow( this.currentApqSubIndex + indexMove );
            }
        }
    }

    selectApqSubGridRow(index) {
        let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
        dataGrid.selectRowsByIndexes(index, false);
        this.currentApqSubIndex = index;
    }

    canCreateApqSubscription() {
        if (!this.apqSubscriptionModified) {
            if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                for (let row of this.apqSubscriptionGridData) {
                    if (this.userData.loginId === row.loginid) {
                        return false;
                    }
                }
            }
            return true;
        }
        return false;
    }

    canDeleteApqSubscription() {
        if (!this.apqSubscriptionModified) {
            let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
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

    canSaveApqSubscription () {
        return this.apqSubscriptionModified && this.apqSubscriptionModifiedRow.loginid;
    }

    canCancelApqSubscription () {
        return this.apqSubscriptionModified;
    }

    createApqSubscription() {
        let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
        let apqSubscription = {
            "apqsn":                     selfScope.parentInfo.apqsn,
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
            "apqSubscriptionRelationPk": 0,
            "businessUnit":              this.userData.businessUnit
        };
        this.apqSubscriptionGridData.push(apqSubscription);
        this.currentGridResults.push(apqSubscription);
        this.apqSubscriptionModified = true;
        this.apqSubscriptionModifiedRow = apqSubscription;
        this.apqSubscriptionSavedRow = null;
        dataGrid.refresh();
        this.currentApqSubIndex = this.currentGridResults.findIndex(row => row.apqSubscriptionRelationPk === 0);
        setTimeout(() => {
            dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.currentGridResults.length - 1), false);
            if (selfScope.parentInfo.allowSubscribeAllLogin != 'T') {
                this.getLoginIdAdditionalValues(apqSubscription.loginid);
            }
        }, 200);
    }

    saveApqSubscription() {
        let params = {
            "apqSubscriptionRelation": this.apqSubscriptionModifiedRow,
            "isNew":                   this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk === 0,
            "businessUnit":            this.userData.businessUnit
        };
        return this.apqSubscriptionService.updateSaveApqSubscriptionRelation(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                if (data.apqSubscriptionRelation) {
                    let index = this.apqSubscriptionGridData.findIndex(item => item.loginid === this.apqSubscriptionModifiedRow.loginid);
                    if (index != -1) {
                        this.apqSubscriptionGridData[index] = data.apqSubscriptionRelation;
                    }
                    this.currentGridResults[this.currentApqSubIndex] = data.apqSubscriptionRelation;
                    this.apqSubscriptionModified = false;
                    this.apqSubscriptionModifiedRow = null;
                    this.apqSubscriptionSavedRow = null;
                }
                return true;
            }
        });
    }

    deleteApqSubscription() {
        let dataGrid = getGridInstance(this.apqSubscriptionGridContainer);
        let keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 0) {
            let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
            let row = this.currentGridResults[rowIndex];
            let params = {
                "apqsn":        row.apqsn,
                "loginId":      row.loginid,
                "businessUnit": row.businessUnit
            };
            this.apqSubscriptionService.deleteApqSubscriptionRelation(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.apqSubscriptionGridData.findIndex(item => item.apqSubscriptionRelationPk === row.apqSubscriptionRelationPk);
                    if (index != -1) {
                        this.apqSubscriptionGridData.splice(index, 1);
                    }
                    this.currentGridResults.splice(rowIndex, 1);
                }
            });
        }
    }

    cancelApqSubscriptionChanges () {
        if (this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk === 0) {
            this.apqSubscriptionGridData.splice(this.apqSubscriptionGridData.length - 1, 1);
            this.currentGridResults.splice(this.apqSubscriptionGridData.length - 1, 1);
            this.currentApqSubIndex = -1;
        } else if (this.apqSubscriptionSavedRow) {
            let index = this.apqSubscriptionGridData.findIndex(item => item.apqSubscriptionRelationPk === this.apqSubscriptionModifiedRow.apqSubscriptionRelationPk);
            if (index != -1) {
                this.apqSubscriptionGridData[index] = this.apqSubscriptionSavedRow;
            }
            this.currentGridResults[this.currentApqSubIndex] = this.apqSubscriptionSavedRow;
        }
        this.apqSubscriptionModified = false;
        this.apqSubscriptionModifiedRow = null;
        this.apqSubscriptionSavedRow = null;
    }

    showMessageBox(message, option) {
        this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    apqSubscriptionClickOk() {
        if (this.apqSubscriptionModified) {
            this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            angular.element('#apqSubscriptionModal').modal('hide');
        }
    }
}

export function openApqSubscriptionPrompt(params) {
    selfScope.parentInfo = params;
    selfScope.configure();
    angular.element('#apqSubscriptionModal').modal('show');
}

export default ApqSubscriptionController;