// LINT_TAG 316891BDB0A6EB9768757CD5DAF404B832E3DA0E31B95DD2DEA7B8DA95DED5C1
'use strict';
import $log from 'hlog';
import ChTypeController from '../../chType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../../../../grid/grid.controller';

class ChTypeRelCaTypeController extends ChTypeController {
    constructor(chTypeRelCaTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeRelCaType", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.chTypeRelCaTypeService = chTypeRelCaTypeService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelation = {};
        this.gridContainer = this.enums.CH_TYPE_REL_CA_TYPE_GRID_CONTAINER;
        this.gridGenericName = this.enums.CH_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME;
        this.caTypeLookUpData = [];
        this.caTypeDataMap = [];
        this.scope.$on('CH_SHOW_HISTORY_CHANGED', function(event, arg) {
            self.setRelationTabAccess();
        });
        this.scope.$on('CH_TYPE_RECORD_CHANGED', function(event, arg) {
            if (!self.domain.showHistory) {
                self.loadGridData.call(self);
            }
            self.setRelationTabAccess();
        });
        this.setRelationTabAccess();
        this.loadGridData();
    }

    setRelationTabAccess() {
        if (this.userData.menuAccessMap.CHfrmChType506 && this.userData.menuAccessMap.CHfrmChType506.accessType == 'E' && !this.domain.showHistory && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        if (this.caTypeLookUpData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chTypeRelCaTypeService.getCATypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTypeDataMap = data.caTypeList.reduce((acc, item) => Object.assign(acc, { [item.type]: item }), {});
                    this.caTypeLookUpData = data.caTypeList.map(item => item.type);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params = {
                "chType":       this.domain.currentSelectedRecord.chType,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.chTypeRelCaTypeService.getChTypeToCaTypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeRelList != null) {
                        this.gridData = data.caTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chTypeRelCaTypeService.getGridColumns(this.vari[0], this.caTypeLookUpData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelation, false);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRelation = e.data;
                }
            }
            e.component.selectRows(self.selectedRelation, false);
            if (self.relationIsScreenReadOnly || (this.selectedRelation.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(self.selectedRelation, false);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            }
            if (self.domain.relationDataEdited == true && self.selectedRelation != e.data) {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = function (args) {
                    if ( e.dataField == "caType" ) {
                        self.domain.relationDataEdited = true;
                        e.row.data.caType = args.value;
                        self.populateCaTypeDesc(args.value, e);
                    }
                };
            }
        };

        gridConfig.onRowUpdated = (row) => {
            self.domain.relationDataEdited = true;
            self.selectedRelation.description = self.caTypeDataMap[self.selectedRelation.caType].typeDesc;
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.gridGenericName, self.gridConfig, self.vari[0], false, gridConfig.columns);
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "chType":       this.domain.currentSelectedRecord.chType,
            "description":  null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelation = this.gridData[0];
            }
        } else {
            let index = this.gridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        let params = {
            "chTypeCaTypeRel": this.selectedRelation,
            "businessUnit":    this.userData.businessUnit
        };

        if (params.chTypeCaTypeRel.caType) {
            if (this.gridData.map(item => {
                return item.caType
                ;
            }).indexOf(this.selectedRelation.caType) == this.gridData.map(item => {
                return item.caType
                ;
            }).lastIndexOf(this.selectedRelation.caType)) {
                this.chTypeRelCaTypeService.saveUpdateChTypeToCaType(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeCaTypeRelWithDesc;
                            this.gridData[index] = this.selectedRelation;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                });
            } else {
                let warningMessage = this.vari[0].DUPLICATE_CH_TYPE_TO_CA_TYPE_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_CA_TYPE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = {
            "chTypeCaTypeRel": this.selectedRelation,
            "businessUnit":    this.userData.businessUnit
        };

        this.chTypeRelCaTypeService.deleteChTypeToCaType(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    this.selectedRelation = this.gridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    populateCaTypeDesc(caType, e) {
        if (caType)
            e.row.data.description = this.caTypeDataMap[caType].typeDesc;
        else
            e.row.data.description = "";
    }
}

export default ChTypeRelCaTypeController;