// LINT_TAG 55F01BAD3782E28ACCACAC0BDD51355DF8FE77ECA1CDE58E333F844BA519E146
'use strict';
import $log from 'hlog';
import PartGroupController from '../partGroup.controller';
import GridController from '../../../grid/grid.controller';
import { openRouteCodeFindForm } from '../../../common/clauseCodeFindForm/clauseCodeFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openClauseCodeFindForm } from '../../../common/clauseCodeFindForm/clauseCodeFindForm.controller';

class PartGroupClauseCodeRelationController extends PartGroupController {
    constructor(partGroupClauseCodeRelationService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, $location, $timeout, partgroupservice) {
        super(partGroupClauseCodeRelationService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile);
        super.activate();
        this.partGroupClauseCodeRelationService = partGroupClauseCodeRelationService;
        this.domain = partgroupdomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.partGroupClauseCodeRelationListGridContainer = this.enums.PART_GROUP_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.partGroupClauseCodeRelationListGenericName = this.enums.PART_GROUP_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.partGroupClauseCodeRelationListData = [];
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
            self_.loadClauseCodeRelationList();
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
                angular.element('#partGroupClauseCodeRelationWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadPartGroupClauseCodeRelationList();
        this.partGroupClauseCodeRelationListGridConfig = this.partGroupClauseCodeRelationSetGridConfig( this );
    }

    clauseCodeFindFormGridClickOK ( data ) {
        $log.info( 'queryhit: ', data );
        //TODO: take data from find form query and use create/update function
    }

    partGroupClauseCodeRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getPartGroupClauseCodeRelationGridColumns( this.vari[0] );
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
            "allowEditiing": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.partGroupClauseCodeRelationListGridContainer );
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
                if(col.dataField === 'clauseCode'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.clauseCode) {
                            container.append(`${options.data.clauseCode} `);
                        } else {
                            container.append(` `);
                        }
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited && ${options.rowIndex} != ${selectedRelationIndex})" ng-click="vm.openClauseCodeFindForm(${options.rowIndex})"></i>`)(self.$scope));
                    };
                }
            } );
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.partGroupClauseCodeRelationListData.indexOf(e.data);
            console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
            if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.domain.currentSelectedRecord.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if(!self.domain.recordEditing) {
                self.selectedRelationKey = e.key;
                self.domain.recordIsEdited();
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
        }
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!self.domain.recordEdited) {
                let key = e.selectedRowsKeys.length > 0? e.selectedRowsKeys[0] : null;
                self.selectedRelationKey = key;
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = false;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.deleteRelation(e.data);
        }
        gridConfig.stateStoring = initGridStateStoring( self, self.partGroupClauseCodeRelationListGridContainer, self.partGroupClauseCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.partGroupClauseCodeRelationListGridContainer, self.partGroupClauseCodeRelationListGenericName, self.partGroupClauseCodeRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadPartGroupClauseCodeRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.NCfrmGCommCode188.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup ) {
            let params = {
                "partGroup": this.domain.currentSelectedRecord.partGroup,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
            };
            this.listPartGroupClauseCodeRelations( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#partGroupClauseCodeRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.partGroupClauseCodeRelationListData = data.relationList;
                    } else {
                        this.partGroupClauseCodeRelationListData = [];
                    }
                    this.originalClauseCodeRelationData = angular.copy( this.partGroupClauseCodeRelationListData );
                }
            } );
        }
    }

    createNewRelation () {
        if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup) {
            let entry = {
                partGroup: this.domain.currentSelectedRecord.partGroup,
                clauseCode: ''
            }
            this.partGroupClauseCodeRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.domain.recordIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    businessUnit: this.userData.businessUnit
                };
                this.getClauseCodeList(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                    } else {
                        let found = false;
                        for(let clauseCodeEntry of data.clauseCodeList) {
                            if(clauseCodeEntry.clauseCode === keyData.clauseCode) {
                                let count = 0;
                                for(let relation of this.partGroupClauseCodeRelationListData.length) {
                                    if(relation.clauseCode === keyData.clauseCode) {
                                        count++;
                                    }
                                }
                                if(count === 1) {
                                    this.saveData();
                                } else if (count > 1) {
                                    this.warningMessage = this.vari[0].DUPLICATE_CLAUSE_CODE_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "clauseCode");
                                    }
                                    angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                                }
                                found = true;
                                break;
                            }
                        }
                        if(!found) {
                            this.warningMessage = this.vari[0].INVALID_CLAUSE_CODE;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "clauseCode");
                            }
                            angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                        }
                    }
                });
            });
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "isNew": this.selectedRelationKey === undefined,
                    "isUpdate": this.selectedRelationKey !== undefined,
                    "isDelete": false,
                    "partGroup": this.currentSelectedRecord.partGroup,
                    "clauseCode": keyData.clauseCode,
                    "businessUnit": this.userData.businessUnit
                };
                this.saveUpdateComodityCodeClauseCodeRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                    } else {
                        for(let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalClauseCodeRelationData = angular.copy(this.partGroupClauseCodeRelationListData);
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationKey = null;
                        this.newRelation = false;
                    }
                });
            });
        }
    }

    triggerDeleteRelation () {
        let dataGrid = getGridInstance( this.partGroupClauseCodeRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.partGroupClauseCodeRelationListGridContainer, row );
                gridDeleteRow( self.partGroupClauseCodeRelationListGridContainer, rIndex );
            } );
        }
    }

    deleteRelation (record) {
        if (this.domain.recordEdited) {
            let params = {
                "isNew": false,
                "isUpdate": false,
                "isDelete": true,
                "partGroup": this.currentSelectedRecord.partGroup,
                "clauseCode": record.clauseCode,
                "businessUnit": this.userData.businessUnit
            };
            this.saveUpdateComodityCodeClauseCodeRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.partGroupClauseCodeRelationListData = angular.copy(this.originalClauseCodeRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.partGroupClauseCodeRelationListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction();
        this.clickOkAction = null;
        if(action) {
            action();
        }
    }

    listPartGroupClauseCodeRelations(params){
        return this.dataService.listPartGroupClauseCodeRelations(params).then(result => result.data);
    }

    saveUpdatePartGroupClauseCodeRelation(params){
        return this.dataService.saveUpdatePartGroupClauseCodeRelation(params).then(result => result.data);
    }

    getClauseCodeList(params) {
        return this.dataService.getClauseCodeList(params).then(result => result.data);
    }
    
    getPartGroupClauseCodeRelationGridColumns(lang) {
        let columns = [
            {
                allowEditing: true,
                alignment: 'center',
                dataField: 'clauseCode',
                caption: lang.CLAUSE_ID
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'description',
                caption: lang.DESCRIPTION,
                cssClass: 'readonly'
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                cssClass: 'readonly'
            },
            {
                allowEditing: false,
                alignment: 'center',
                dataField: 'originatingBusinessUnit',
                caption: lang.ORIGINATING_BUSINESS_UNIT,
            }
        ];
        return columns;
    }
}

export default PartGroupClauseCodeRelationController;
