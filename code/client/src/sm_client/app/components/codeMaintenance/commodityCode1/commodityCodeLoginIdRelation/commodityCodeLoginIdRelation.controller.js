// LINT_TAG 6FB02C8CEB0C2CBF41EE087E5D51251BAD76816E95529746EA587A5CB51EDC1E
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class CommodityCodeLoginIdRelationController extends CommodityCodeController {
    constructor(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice, messageDialogBoxService) {
        super(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        super.activate();
        this.commodityCodeLoginIdRelationService = commodityCodeLoginIdRelationService;
        this.domain = commoditycodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.commodityCodeLoginIdRelationListGridContainer = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.commodityCodeLoginIdRelationListGenericName = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.commodityCodeLoginIdRelationListData = [];
        this.originalLoginIdRelationData = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clickOkAction = null;
        console.log(`$compile ${JSON.stringify($compile)}`);

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadCommodityCodeLoginIdRelationList();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self_.loadCommodityCodeLoginIdRelationList();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#commodityCodeLoginIdRelationWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadCommodityCodeLoginIdRelationList();
        this.commodityCodeLoginIdRelationListGridConfig = this.commodityCodeLoginIdRelationSetGridConfig( this );
    }

    commodityCodeLoginIdRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCommodityCodeLoginIdRelationGridColumns( this.vari[0] );
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.commodityCodeLoginIdRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if (col.dataField === 'loginId') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginId) {
                            container.append(`${options.data.loginId} `);
                        } else {
                            container.append(` `);
                        }
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        if (!(this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.$scope));
                        }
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
                                }
                            });
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        if (!(this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openLoginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.$scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.commodityCodeLoginIdRelationListData.indexOf(e.data);
            console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
            if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || (self.selectedRelationKey.businessUnit != self.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!self.domain.recordEditing) {
                self.selectedRelationKey = e.key;
                self.domain.relationIsEdited();
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!self.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                self.selectedRelationKey = key;
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = false;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.deleteRelation(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName, self.commodityCodeLoginIdRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadCommodityCodeLoginIdRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.listCommodityCodeLoginIdRelations( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commodityCodeLoginIdRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.commodityCodeLoginIdRelationListData = data.relationList;
                    } else {
                        this.commodityCodeLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = angular.copy( this.commodityCodeLoginIdRelationListData );
                }
            } );
        }
    }

    openLoginIdFindForm(rowIndex) {
        let grid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
        let loginIdKey = grid.getKeyByRowIndex(rowIndex);
        if (!this.domain.recordEdited || loginIdKey == this.selectedRelationKey) {
            this.loginIdKey = loginIdKey;
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this);
        }
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            let grid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            let rows = grid.getVisibleRows();
            let index = grid.getRowIndexByKey(this.loginIdKey);
            rows[index].data.loginId = selectedRow[0].loginId;
            rows[index].data.firstName = selectedRow[0].firstName;
            rows[index].data.lastName = selectedRow[0].lastName;
            this.domain.relationIsEdited();
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
            let entry = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "loginId":      '',
                "businessUnit": this.userData.businessUnit
            };
            this.commodityCodeLoginIdRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.domain.relationIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.getLoginIdList(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                    } else {
                        let found = false;
                        for (let loginIdEntry of data.loginIdList) {
                            if (loginIdEntry.loginId === keyData.loginId) {
                                let count = 0;
                                for (let relation of this.commodityCodeLoginIdRelationListData) {
                                    if (relation.loginId === keyData.loginId) {
                                        count++;
                                    }
                                }
                                if (count === 1) {
                                    this.saveData();
                                } else if (count > 1) {
                                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "loginId");
                                    };
                                    angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                                }
                                found = true;
                                break;
                            }
                        }
                        if (!found) {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "loginId");
                            };
                            angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                        }
                    }
                });
            });
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "isNew":                 this.newRelation,
                    "isUpdate":              !this.newRelation,
                    "isDelete":              false,
                    "commRefNum":            this.domain.currentSelectedRecord.commRefNum,
                    "gcommCodeToLoginRelPk": keyData.gcommCodeToLoginRelPk,
                    "loginId":               keyData.loginId,
                    "businessUnit":          this.userData.businessUnit
                };
                this.saveUpdateCommodityCodeLoginIdRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                    } else {
                        for (let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalLoginIdRelationData = angular.copy(this.commodityCodeLoginIdRelationListData);
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationKey = null;
                        this.newRelation = false;
                    }
                });
            });
        }
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmLogIdWarningDelete').modal('show');
    }

    triggerDeleteRelation () {
        let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.commodityCodeLoginIdRelationListGridContainer, row );
                gridDeleteRow( self.commodityCodeLoginIdRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRelation (record) {
        if (!this.domain.recordEdited) {
            let params = {
                "isNew":        false,
                "isUpdate":     false,
                "isDelete":     true,
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "loginId":      record.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.saveUpdateCommodityCodeLoginIdRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                } else {
                    this.loadCommodityCodeLoginIdRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.commodityCodeLoginIdRelationListData = angular.copy(this.originalLoginIdRelationData);
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listCommodityCodeLoginIdRelations(params) {
        return this.dataService.listCommodityCodeLoginIdRelations(params).then(result => result.data);
    }

    saveUpdateCommodityCodeLoginIdRelation(params) {
        return this.dataService.saveUpdateCommodityCodeLoginIdRelation(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }

    getCommodityCodeLoginIdRelationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'phoneNumber',
                "caption":      lang.TELEPHONE_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'departmentNumber',
                "caption":      lang.DEPARTMENT_NUMBER,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'title',
                "caption":      lang.TITLE_OCCUPATION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

export default CommodityCodeLoginIdRelationController;
