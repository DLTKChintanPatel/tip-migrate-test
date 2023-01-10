// LINT_TAG EA435248E36601CEAAB594DE75472DAA8681F4B56C8FC861A4B0DD5CBBF1B8A7
'use strict';
import $log from 'hlog';
import PartGroupController from '../partGroup.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';

class PartGroupClauseCodeRelationController extends PartGroupController {
    constructor(partGroupClauseCodeRelationService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, $location, $timeout, partgroupservice, messageDialogBoxService) {
        super(partGroupClauseCodeRelationService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
        super.activate();
        this.partGroupClauseCodeRelationService = partGroupClauseCodeRelationService;
        this.domain = partgroupdomain;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.partGroupClauseCodeRelationListGridContainer = this.enums.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER;
        this.partGroupClauseCodeRelationListGenericName = this.enums.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME;
        this.partGroupClauseCodeRelationListData = [];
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
        this.clickOkAction = null;
        console.log(`$compile ${JSON.stringify($compile)}`);
        //test

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self_.loadPartGroupClauseCodeRelationList();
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
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self_.loadPartGroupClauseCodeRelationList();
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup && !this.domain.viewOnly && this.domain.currentSelectedRecord.RStatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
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
        this.loadPartGroupClauseCodeRelationList();
        this.getClauseList().then(() => {
            this.partGroupClauseCodeRelationListGridConfig = this.partGroupClauseCodeRelationSetGridConfig( this );
        });
    }

    getClauseList() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "loginId":            userData.loginId,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "rStatus":            'A'
        };
        return this.dataService.getPurchasingDetailClauseList(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#commodityCodeClauseCodeRelationWarningModal').modal('show');
            } else {
                this.activeClauseList = data.data.map(item => item.clauseCode);
                this.updateActiveInactiveClauseList();
            }
        });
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
            let dataGrid = getGridInstance( self.partGroupClauseCodeRelationListGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( 0 );
            }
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
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'clauseCode') {
                e.editorOptions.maxLength = 20;
                e.editorElement.addClass("uppercase");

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
            let index = self.partGroupClauseCodeRelationListData.indexOf(e.data);
            console.log(`domain.recordEdited: ${JSON.stringify(self.domain.recordEdited)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(self.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != self.selectedRelationKey)}`);
            if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || self.selectedRelationKey.businessUnit != self.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdating = (e) => {
            if (!self.domain.recordEditing) {
                self.selectedRelationKey = e.key;
                self.domain.recordIsEdited();
            }
            e.newData.clauseCode = e.newData.clauseCode ? e.newData.clauseCode.toUpperCase() : null;
            self.clauseCode = e.newData.clauseCode;
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes(e.rowIndex);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowKeys.length > 0) {
                if (!self.domain.recordEdited) {
                    self.selectedRelationKey = e.selectedRowKeys[0];
                    self.clauseCode = e.selectedRowsData[0].clauseCode;
                }
                e.component.byKey(e.selectedRowKeys[0]).then(keyData => {
                    let memoRequestDto = {
                        "moduleType":   "RI",
                        "rStatus":      "A",
                        "mtsn":         keyData.clauseMtsn,
                        "businessUnit": keyData.businessUnit
                    };
                    if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                        this.dataService.getMemo(memoRequestDto)
                            .then(data => {
                                this.clauseCodeCommentsModel = data.data.memoHtml;
                            });
                    } else {
                        this.clauseCodeCommentsModel = "";
                    }
                    this.clauseCodeAttachmentSettings.attachmentGrp = keyData.attachmentGrp;
                    this.setupAttachBars(this.clauseCodeAttachmentSettings);
                });
            } else {
                if (!self.domain.recordEdited) {
                    self.selectedRelationKey = null;
                    self.clauseCode = null;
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
            self.deleteRelation(e.data);
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.partGroupClauseCodeRelationListGridContainer, self.partGroupClauseCodeRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.partGroupClauseCodeRelationListGridContainer, self.partGroupClauseCodeRelationListGenericName, self.partGroupClauseCodeRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadPartGroupClauseCodeRelationList () {
        this.screenIsViewOnly = false;
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V" ) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup ) {
            let params = {
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            };
            this.listPartGroupClauseCodeRelations( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#partGroupClauseCodeRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.partGroupClauseCodeRelationListData = data.relationList;
                        this.updateActiveInactiveClauseList();
                    } else {
                        this.partGroupClauseCodeRelationListData = [];
                    }
                    this.originalClauseCodeRelationData = angular.copy( this.partGroupClauseCodeRelationListData );
                    getGridInstance(this.partGroupClauseCodeRelationListGridContainer).refresh();
                }
            } );
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup) {
            let entry = {
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "clauseCode":   '',
                "businessUnit": this.userData.businessUnit
            };
            this.partGroupClauseCodeRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.clauseCode = null;
            this.domain.recordIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "businessUnit": this.userData.businessUnit
                };
                this.listClauseCodes(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                    } else {
                        let found = false;
                        for (let clauseCodeEntry of data.clauseCodeList) {
                            if (clauseCodeEntry.clauseCode === keyData.clauseCode) {
                                let count = 0;
                                for (let relation of this.partGroupClauseCodeRelationListData) {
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
                                    angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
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
                            angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                        }
                    }
                });
            });
        }
    }

    saveData (origBusinessUnit) {
        if ( this.domain.recordEdited && this.clauseCode ) {
            let params = {
                "isNew":            this.newRelation,
                "isUpdate":         !this.newRelation,
                "isDelete":         false,
                "partGroup":        this.domain.currentSelectedRecord.partGroup,
                "clauseCode":       this.clauseCode,
                "businessUnit":     this.userData.businessUnit,
                "origBusinessUnit": origBusinessUnit
            };
            this.saveUpdatePartGroupClauseCodeRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                } else {
                    this.domain.recordEdited = false;
                    this.domain.saveDataDisable = true;
                    this.selectedRelationKey = null;
                    this.newRelation = false;
                    this.clauseCode = null;
                    this.loadPartGroupClauseCodeRelationList();
                }
            });
        }
    }

    triggerDeleteRelation () {
        if (!this.domain.recordEdited && this.clauseCode) {
            let dataGrid = getGridInstance(this.partGroupClauseCodeRelationListGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.partGroup) {
                $log.info('clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys());
                let rowKeys = dataGrid.getSelectedRowKeys();
                let self = this;
                angular.forEach(rowKeys, (key, index) => {
                    $log.info('clickDelete row', key);
                    let rIndex = gridGetRowIndexByKey(self.partGroupClauseCodeRelationListGridContainer, key);
                    gridDeleteRow(self.partGroupClauseCodeRelationListGridContainer, rIndex);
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
                "partGroup":    this.domain.currentSelectedRecord.partGroup,
                "clauseCode":   record.clauseCode,
                "businessUnit": record.businessUnit
            };
            this.saveUpdatePartGroupClauseCodeRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#partGroupClauseCodeRelationWarningModal").modal("show");
                } else {
                    this.loadPartGroupClauseCodeRelationList();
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
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    listPartGroupClauseCodeRelations(params) {
        return this.dataService.listPartGroupClauseCodeRelations(params).then(result => result.data);
    }

    saveUpdatePartGroupClauseCodeRelation(params) {
        return this.dataService.saveUpdatePartGroupClauseCodeRelation(params).then(result => result.data);
    }

    listClauseCodes(params) {
        return this.dataService.listClauseCodes(params).then(result => result.data);
    }

    getPartGroupClauseCodeRelationGridColumns(lang) {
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
        list = list.concat(this.partGroupClauseCodeRelationListData.map(item => item.clauseCode));
        this.activeInactiveClauseList = list.filter((item, index) => {
            return list.indexOf(item) == index;
        });
    }
}

export default PartGroupClauseCodeRelationController;
