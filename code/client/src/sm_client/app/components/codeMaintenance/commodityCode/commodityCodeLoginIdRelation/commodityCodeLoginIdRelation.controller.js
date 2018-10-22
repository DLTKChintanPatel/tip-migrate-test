// LINT_TAG AD16DFE1D8654DEB7C049AD89CB234F5A258FF61220FED99D876632FCF199D30
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class CommodityCodeLoginIdRelationController extends CommodityCodeController {
    constructor(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice) {
        super(commodityCodeLoginIdRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope);
        super.activate();
        this.commodityCodeLoginIdRelationService = commodityCodeLoginIdRelationService;
        this.domain = commoditycodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.commodityCodeLoginIdRelationListGridContainer = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.commodityCodeLoginIdRelationListGenericName = this.enums.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.commodityCodeLoginIdRelationListData = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.recordEdited = false;
        this.selectedRelationKey = null;
        this.savedRow = null;
        this.clickOkAction = null;
        this.$compile = $compile;

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadLoginIdRelationList();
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
                angular.element('#warningMessCommodityCodeFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.loadCommodityCodeLoginIdRelationList();
        this.commodityCodeLoginIdRelationListGridConfig = this.commodityCodeLoginIdRelationSetGridConfig( this );
    }

    loginIdFindFormGridClickOK ( data ) {
        $log.info( 'queryhit: ', data );
        //TODO: take data from find form query and use create/update function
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
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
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
                if(col.dataField === 'loginId'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginId) {
                            container.append(`${options.data.loginId} `);
                        } else {
                            container.append(` `);
                        }
                        container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(this.scope));
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.commodityCodeLoginIdRelationListData.indexOf(e.data);
            if ((this.domain.recordEdited && e.key != this.selectedRelationKey) || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if(!this.domain.recordEditing) {
                this.selectedRelationKey = e.key;
                this.savedRow = e.oldData;
                this.domain.recordIsEdited();
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != this.userData.businessUnit ) ) {
                e.component.columnOption("loginId", "allowEditing", false);
            } else {
                e.component.columnOption("loginId", "allowEditing", true);
            }
            e.component.selectRowsByIndexes(e.rowIndex);
        }
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let key = e.selectedRowsKeys.length > 0? e.selectedRowsKeys[0] : null;
                self.selectedRelationKey = key;
            }
        };
        gridConfig.onRowRemoved = (e) => {
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.selectedRelationKey = null;
            this.deleteRecord(e.data);
        }
        gridConfig.stateStoring = initGridStateStoring( self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.commodityCodeLoginIdRelationListGridContainer, self.commodityCodeLoginIdRelationListGenericName, self.commodityCodeLoginIdRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadCommodityCodeLoginIdRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.NCfrmGCommCode188.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params = {
                "commRefNum": this.domain.currentSelectedRecord.commRefNum,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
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

    openLoginIdForm(rowIndex){
        let grid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
        let loginIdKey = grid.getKeyByRowIndex(rowIndex);
        if(!this.domain.recordEdited || loginIdKey == this.selectedRelationKey) {
            this.loginIdKey = loginIdKey;
            angular.element("#loginIdQuery").modal("show")
            openLoginIdFindForm(this);
        }
    }

    loginIdFindFormGridClickOK(selectedRow){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRow && selectedRow[0].loginId){
            let grid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            let rows = grid.getVisibleRows();
            rows[grid.getRowIndexByKey(this.loginIdKey)].data.loginId = selectedRow[0].loginId;
        }
    }

    createNewRelation () {
        if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
            let entry = {
                commRefNum: this.domain.currentSelectedRecord.commRefNum,
                loginId: ''
            }
            this.commodityCodeLoginIdRelationListData.push(entry);
            let dataGrid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            let rows = dataGrid.getVisibleRows();
            for(let row of rows) {
                if(row.rowType === 'data') {
                    if(!row.data.loginId) {
                        this.selectedRelationKey = row.key;
                    }
                    break;
                }
            }
            this.domain.recordIsEdited();
            this.savedRow = angular.copy(entry);
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.commodityCodeLoginIdRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    businessUnit: this.userData.businessUnit
                };
                this.getLoginIdList(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                    } else {
                        let found = false;
                        for(let loginIdEntry of data.loginIdList) {
                            if(loginIdEntry.loginId === keyData.loginId) {
                                let count = 0;
                                for(let relation of this.commodityCodeLoginIdRelationListData.length) {
                                    if(relation.loginId === keyData.loginId) {
                                        count++;
                                    }
                                }
                                if(count === 1) {
                                    this.saveData();
                                } else if (count > 1) {
                                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "loginId");
                                    }
                                    angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                                }
                                found = true;
                                break;
                            }
                        }
                        if(!found) {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "loginId");
                            }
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
                    "isNew": this.selectedRelationKey === undefined,
                    "isUpdate": this.selectedRelationKey !== undefined,
                    "isDelete": false,
                    "commRefNum": this.currentSelectedRecord.commRefNum,
                    "loginId": keyData.loginId
                };
                this.saveUpdateComodityCodeLoginIdRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                    } else {
                        for(let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalLoginIdRelationData = angular.copy(this.commodityCodeLoginIdRelationListData);
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationKey = null;
                        this.savedRow = null;
                    }
                });
            });
        }
    }

    triggerDelete () {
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

    deleteRecord (record) {
        if (this.domain.recordEdited) {
            let params = {
                "isNew": false,
                "isUpdate": false,
                "isDelete": true,
                "commRefNum": this.currentSelectedRecord.commRefNum,
                "loginId": record.loginId
            };
            this.saveUpdateComodityCodeLoginIdRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#commodityCodeLoginIdRelationWarningModal").modal("show");
                }
            });
        }
    }

    cancelData () {
        this.commodityCodeLoginIdRelationListData = this.originalLoginIdRelationData;
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        if(this.savedRow) {
            let dataGrid = getGridInstance( this.commodityCodeLoginIdRelationListGridContainer );
            dataGrid.byKey(this.selectedRelationKey).byKey().then(data => {
                for(let field of Object.getOwnPropertyNames(this.savedRow)) {
                    data[field] = this.savedRow[field];
                }
            });
        }
        this.selectedRelationKey = null;
        this.savedRow = null;
    }

    warningModalOkClick() {
        let action = this.clickOkAction();
        this.clickOkAction = null;
        if(action) {
            action();
        }
    }

    listCommodityCodeLoginIdRelations(params){
        return this.dataService.listCommodityCodeLoginIdRelations(params).then(result => result.data);
    }

    saveUpdateCommodityCodeLoginIdRelation(params){
        return this.dataService.saveUpdateCommodityCodeLoginIdRelation(params).then(result => result.data);
    }

    getLoginIdList(params) {
        return this.dataService.getLoginIdList(params).then(result => result.data);
    }
    
    getCommodityCodeLoginIdRelationGridColumns(lang) {
        let columns = [
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'loginID',
                caption: lang.LOGIN_ID
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'firstName',
                caption: lang.FIRST_NAME
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'lastName',
                caption: lang.LAST_NAME
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'phoneNumber',
                caption: lang.TELEPHONE_NUMBER
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'departmentNumber',
                caption: lang.DEPARTMENT_NUMBER,
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'title',
                caption: lang.TITLE_OCCUPATION
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default CommodityCodeLoginIdRelationController;
