// LINT_TAG B735EB46BDE6014079EF72D502641B2BC47FD73D719108ED7F51EC4D4B6F6279
'use strict';
import $log from 'hlog';
import CommodityCodeController from '../commodityCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import lodash from 'lodash';
class CommodityCodeClauseCodeRelationController extends CommodityCodeController {
    constructor(commodityCodeClauseCodeRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, $location, $timeout, commoditycodeservice, messageDialogBoxService) {
        super(commodityCodeClauseCodeRelationService, dataService, $state, commoditycodedomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        super.activate();
        this.commodityCodeClauseCodeRelationService = commodityCodeClauseCodeRelationService;
        this.domain = commoditycodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.commodityCodeClauseCodeRelationListGridContainer = this.enums.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER;
        this.commodityCodeClauseCodeRelationListGenericName = this.enums.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME;
        this.commodityCodeClauseCodeRelationListData = [];
        this.originalClauseCodeRelationData = [];
        this.activeClauseList = [];
        this.activeInactiveClauseList = [];
        //this.gridConfig = this.getGridConfig();
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clauseCode = null;
        this.gcommCodeToClauseRelPk = 0;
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
            self_.loadData();
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self_.loadData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#commodityCodeClauseCodeRelationWarningModal').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.clauseCodeAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "RI",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
        this.loadCommodityCodeClauseCodeRelationList();
        this.getClauseList().then(() => {
            this.commodityCodeClauseCodeRelationListGridConfig = this.commodityCodeClauseCodeRelationSetGridConfig( this );
        });
    }

    commodityCodeClauseCodeRelationSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCommodityCodeClauseCodeRelationGridColumns( this.vari[0] );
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
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = getGridInstance( self.commodityCodeClauseCodeRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'clauseCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.activeInactiveClauseList
                            };
                            return dataSourceConfiguration;
                        }
                    };
                }
            });
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, ( index, col ) => {
        //         if(col.dataField === 'clauseCode'){
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.clauseCode) {
        //                     container.append(`${options.data.clauseCode} `);
        //                 } else {
        //                     container.append(` `);
        //                 }
        //                 let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
        //                 container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.domain.viewOnly || vm.domain.currentSelectedRecord.RStatus == 'I' || vm.currentSelectedRecord.businessUnit !== vm.userData.businessUnit || (vm.domain.recordEdited && ${options.rowIndex} != ${selectedRelationIndex})" ng-click="vm.openClauseCodeFindForm(${options.rowIndex})"></i>`)(self.$scope));
        //             };
        //         }
        //     } );
        // };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'clauseCode') {
                e.editorOptions.maxLength = 20;
                e.editorElement.addClass("uppercase");
                // e.editorOptions.onValueChanged = function ( args ) {
                //     $log.info( 'onValueChanged', args );
                //     self.domain.recordIsEdited();
                //     self.updateDesc(e.row.data);
                // };

                if (e.value != null) {
                    if (e.value == "" || this.activeClauseList.indexOf(e.value) != -1) {
                        e.editorOptions.dataSource = this.activeClauseList;
                    } else {
                        let clauseListWithCurrentAuditType = angular.copy(this.activeClauseList);
                        let currentClause = this.activeInactiveClauseList.filter(item => item == e.value)[0];
                        clauseListWithCurrentAuditType.push(currentClause);
                        e.editorOptions.dataSource = clauseListWithCurrentAuditType;
                    }
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.commodityCodeClauseCodeRelationListData.indexOf(e.data);
            console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
            if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || (self.selectedRelationKey.businessUnit != self.userData.businessUnit)) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!self.domain.recordEditing) {
                self.selectedRelationKey = e.key;
                self.domain.recordIsEdited();
            }
            e.newData.clauseCode = e.newData.clauseCode ? e.newData.clauseCode.toUpperCase() : null;
            let clause = lodash.get(this.clauseListMap, `[${e.newData.clauseCode}]`, {});
            e.newData.origBusinessUnit = clause.businessUnit;
            e.newData.clauseMtsn = clause.clauseMtsn;
            e.newData.attachmentGrp = clause.attachmentGrp;
            this.loadMemoAndAttachment(clause.clauseMtsn, clause.attachmentGrp, clause.businessUnit);
            self.clauseCode = e.newData.clauseCode;
            self.gcommCodeToClauseRelPk = e.oldData.gcommCodeToClauseRelPk;
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (self.domain.recordEdited) {
                e.cancel = true;
            } else {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowKeys.length > 0) {
                if (!self.domain.recordEdited) {
                    self.selectedRelationKey = e.selectedRowKeys[0];
                    self.clauseCode = e.selectedRowsData[0].clauseCode;
                    self.gcommCodeToClauseRelPk = e.selectedRowsData[0].gcommCodeToClauseRelPk;
                } else if (self.selectedRelationKey) {
                    e.component.selectRows(self.selectedRelationKey, false);
                }
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    this.loadMemoAndAttachment(keyData.clauseMtsn, keyData.attachmentGrp, keyData.origBusinessUnit);
                });
            } else {
                if (!self.domain.recordEdited) {
                    self.selectedRelationKey = null;
                    self.clauseCode = null;
                    self.gcommCodeToClauseRelPk = 0;
                }
                this.clauseCodeCommentsModel = "";
                this.clauseCodeAttachmentSettings.attachmentGrp = 0;
                this.setupAttachBars(this.clauseCodeAttachmentSettings);
            }
        };
        gridConfig.onRowRemoved = (e) => {
            self.domain.recordEdited = false;
            self.domain.saveDataDisable = true;
            self.selectedRelationKey = null;
            self.clauseCode = null;
            self.gcommCodeToClauseRelPk = 0;
            self.deleteRelation(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.commodityCodeClauseCodeRelationListGridContainer, self.commodityCodeClauseCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.commodityCodeClauseCodeRelationListGridContainer, self.commodityCodeClauseCodeRelationListGenericName, self.commodityCodeClauseCodeRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadMemoAndAttachment(mtsn, attachmentGrp, businessUnit) {
        let memoRequestDto = {
            "moduleType":   "RI",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": businessUnit
        };
        if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
            this.dataService.getMemo(memoRequestDto)
                .then(data => {
                    this.clauseCodeCommentsModel = data.data.memoHtml;
                });
        } else {
            this.clauseCodeCommentsModel = "";
        }
        this.clauseCodeAttachmentSettings.attachmentGrp = attachmentGrp;
        this.clauseCodeAttachmentSettings.businessUnit = businessUnit;
        this.setupAttachBars(this.clauseCodeAttachmentSettings);
    }

    loadCommodityCodeClauseCodeRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.listCommodityCodeClauseCodeRelations( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commodityCodeClauseCodeRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.commodityCodeClauseCodeRelationListData = data.relationList;
                        this.updateActiveInactiveClauseList();
                    } else {
                        this.commodityCodeClauseCodeRelationListData = [];
                    }
                    this.originalClauseCodeRelationData = angular.copy( this.commodityCodeClauseCodeRelationListData );
                    getGridInstance(this.commodityCodeClauseCodeRelationListGridContainer).refresh();
                }
            } );
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
            let entry = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "clauseCode":   '',
                "businessUnit": this.userData.businessUnit
            };
            this.commodityCodeClauseCodeRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.clauseCode = null;
            this.gcommCodeToClauseRelPk = 0;
            let dataGrid = getGridInstance(this.commodityCodeClauseCodeRelationListGridContainer);
            dataGrid.selectRows(entry, false);
            this.domain.recordIsEdited();
            dataGrid.refresh();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.commodityCodeClauseCodeRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "RStatus":      'A'
                };
                this.listClauseCodes(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#commodityCodeClauseCodeRelationWarningModal").modal("show");
                    } else {
                        let found = false;
                        for (let clauseCodeEntry of data.clauseCodeList) {
                            if (clauseCodeEntry.clauseCode === keyData.clauseCode) {
                                let count = 0;
                                for (let relation of this.commodityCodeClauseCodeRelationListData) {
                                    if (relation.clauseCode === keyData.clauseCode) {
                                        count++;
                                    }
                                }
                                if (count === 1) {
                                    let origBusinessUnit = keyData.origBusinessUnit;
                                    if (!origBusinessUnit) {
                                        origBusinessUnit = clauseCodeEntry.businessUnit;
                                    }
                                    this.saveData(origBusinessUnit);
                                } else if (count > 1) {
                                    this.warningMessage = this.vari[0].DUPLICATE_CLAUSE_CODE_RELATION;
                                    let clickOkAction = () => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "clauseCode");
                                    };
                                    angular.element("#commodityCodeClauseCodeRelationWarningModal").modal("show");
                                }
                                found = true;
                                break;
                            }
                        }
                        if (!found) {
                            this.warningMessage = this.vari[0].INVALID_CLAUSE_CODE;
                            let clickOkAction = () => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "clauseCode");
                            };
                            angular.element("#commodityCodeClauseCodeRelationWarningModal").modal("show");
                        }
                    }
                });
            });
        }
    }

    saveData (origBusinessUnit) {
        if ( this.domain.recordEdited && this.clauseCode ) {
            let params = {
                "isNew":                  this.newRelation,
                "isUpdate":               !this.newRelation,
                "isDelete":               false,
                "commRefNum":             this.domain.currentSelectedRecord.commRefNum,
                "gcommCodeToClauseRelPk": this.gcommCodeToClauseRelPk,
                "clauseCode":             this.clauseCode,
                "businessUnit":           this.userData.businessUnit,
                "origBusinessUnit":       origBusinessUnit ? origBusinessUnit : this.selectedRelationKey.origBusinessUnit
            };
            this.saveUpdateCommodityCodeClauseCodeRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#commodityCodeClauseCodeRelationWarningModal").modal("show");
                } else {
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = null;
                    this.newRelation = false;
                    this.clauseCode = null;
                    this.gcommCodeToClauseRelPk = 0;
                    this.loadCommodityCodeClauseCodeRelationList();
                }
            });
        }
    }

    triggerDeleteRelation () {
        if (!this.domain.recordEdited && this.clauseCode) {
            let dataGrid = getGridInstance(this.commodityCodeClauseCodeRelationListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                let self = this;
                angular.forEach(rowKeys, (key, index) => {
                    $log.info('clickDelete row', key);
                    let rIndex = gridGetRowIndexByKey(self.commodityCodeClauseCodeRelationListGridContainer, key);
                    gridDeleteRow(self.commodityCodeClauseCodeRelationListGridContainer, rIndex);
                });
            }
        }
    }

    deleteRelation (record) {
        if (!this.domain.recordEdited && record.clauseCode) {
            let params = {
                "isNew":        false,
                "isUpdate":     false,
                "isDelete":     true,
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "clauseCode":   record.clauseCode,
                "businessUnit": record.businessUnit
            };
            this.saveUpdateCommodityCodeClauseCodeRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#commodityCodeClauseCodeRelationWarningModal").modal("show");
                } else {
                    this.loadCommodityCodeClauseCodeRelationList();
                }
            });
        }
    }

    // updateDesc(row){
    //     for(var i = 0; i < this.clauseList.length ; i++){
    //         if(row.clauseCode == this.clauseList[i].clauseCode){
    //             row.clauseDesc = this.clauseList[i].clauseDesc;
    //             break;
    //         }else{
    //             row.clauseDesc = "";
    //         }
    //     }
    // }

    getClauseList() {
        let params = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "RStatus":      'A'
        };
        return this.listClauseCodes(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#commodityCodeClauseCodeRelationWarningModal').modal('show');
            } else {
                this.clauseList = data.clauseCodeList;
                this.clauseListMap = {};
                if (this.clauseList) {
                    this.clauseList.forEach(clause => {
                        this.clauseListMap[clause.clauseCode] = clause;
                    });
                    this.updateActiveInactiveClauseList();
                }
                this.activeClauseList = this.clauseList.map(item => item.clauseCode);
            }
        });
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.commodityCodeClauseCodeRelationListData = angular.copy(this.originalClauseCodeRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.commodityCodeClauseCodeRelationListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listCommodityCodeClauseCodeRelations(params) {
        return this.dataService.listCommodityCodeClauseCodeRelations(params).then(result => result.data);
    }

    saveUpdateCommodityCodeClauseCodeRelation(params) {
        return this.dataService.saveUpdateCommodityCodeClauseCodeRelation(params).then(result => result.data);
    }

    listClauseCodes(params) {
        return this.dataService.listClauseCodes(params).then(result => result.data);
    }

    getCommodityCodeClauseCodeRelationGridColumns(lang) {
        let columns = [
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'clauseCode',
                "caption":      lang.CLAUSE_ID
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'clauseDesc',
                "caption":      lang.DESCRIPTION,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.clauseCodeCommentsModel',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateActiveInactiveClauseList() {
        let list = angular.copy(this.activeClauseList);
        list = list.concat(this.commodityCodeClauseCodeRelationListData.map(item => item.clauseCode));
        this.activeInactiveClauseList = list.filter((item, index) => {
            return list.indexOf(item) == index;
        });
    }
}

export default CommodityCodeClauseCodeRelationController;
