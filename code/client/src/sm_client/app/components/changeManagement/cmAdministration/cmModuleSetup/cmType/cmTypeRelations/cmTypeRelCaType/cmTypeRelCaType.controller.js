// LINT_TAG CB0892EB8CEE72B541D75BFBF0A93A1B2C38E9CC16F83C6B65BAAD0364E83FB5
'use strict';
import $log from 'hlog';
import CmTypeController from '../../cmType.controller';
import GridController from '../../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridGetRowIndexByKey
} from '../../../../../../grid/grid.controller';
import { isNull } from 'lodash';

class CmTypeRelCaTypeController extends CmTypeController {
    constructor(cmTypeRelCaTypeService, dataService, $state, cmTypeDomain, $q, $scope, $timeout, cmTypeService, messageDialogBoxService) {
        super("cmTypeRelCaType", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.cmTypeRelCaTypeService = cmTypeRelCaTypeService;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelation = {};
        this.gridContainer = this.enums.CM_TYPE_REL_CA_TYPE_GRID_CONTAINER;
        this.gridGenericName = this.enums.CM_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME;
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly;
        this.caTypeLookUpData = [];
        this.scope.$on('CM_TYPE_RECORD_CHANGED', () => {
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    loadGridData() {
        if (this.caTypeLookUpData.length < 1) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.cmTypeRelCaTypeService.getCATypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTypeLookUpData = data.caTypeList.map(item => item.type);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type":         this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.cmTypeRelCaTypeService.getCmTypeToCaTypeList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeCaTypeRelList != null) {
                        this.gridData = data.cmTypeCaTypeRelList;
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
        gridConfig.columns = self.cmTypeRelCaTypeService.getGridColumns(this.vari[0], this.caTypeLookUpData);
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

        gridConfig.onSelectionCmanged = (e) => {
            $log.info('onSelectionCmanged', e);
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
                e.editorOptions.onValueCmanged = function (args) {
                    if ( e.dataField == "caType" ) {
                        self.domain.relationDataEdited = true;
                        e.row.data.caType = args.value;
                    }
                };
            }
        };

        gridConfig.onRowUpdated = (row) => {
            self.domain.relationDataEdited = true;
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
            "cmType":       this.domain.currentSelectedRecord.type,
            "description":  null,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
    }

    cancelRelationCmanges() {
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
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.saveEditData().then(() => {
            this.saveRelation();
        });
    }

    saveRelation() {
        let params = {
            "cmTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":          this.userData.businessUnit
        };

        if (params.cmTypeCaTypeRelRecord.caType) {
            let self = this;
            this.cmTypeRelCaTypeService.saveUpdateCmTypeToCaType(params).then(data => {
                if (data.message) {
                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        if (data.message == "DUPLICATE_CM_TYPE_TO_CA_TYPE_REL" || data.message == "PLEASE_ENTER_VALID_CA_TYPE") {
                            let dataGrid = getGridInstance(self.gridContainer);
                            let index = gridGetRowIndexByKey(self.gridContainer, self.selectedRelation);
                            dataGrid.focus(dataGrid.getCellElement(index, 'caType'));
                            dataGrid.editCell(index, "caType");
                        }
                    });
                } else {
                    let index = self.gridData.indexOf(self.selectedRelation);
                    self.selectedRelation = data.cmTypeCaTypeRelRecord;
                    if (index != -1) {
                        self.gridData[index] = self.selectedRelation;
                    } else {
                        self.gridData.push(self.selectedRelation);
                    }
                    self.isCreatingNewRelation = false;
                    self.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].PLEASE_ENTER_VALID_CA_TYPE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = getGridInstance(this.gridContainer);
                let index = gridGetRowIndexByKey(this.gridContainer, this.selectedRelation);
                dataGrid.focus(dataGrid.getCellElement(index, 'caType'));
                dataGrid.editCell(index, "caType");
            });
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
            "cmTypeCaTypeRelRecord": this.selectedRelation
        };

        this.cmTypeRelCaTypeService.deleteCmTypeToCaType(params).then(data => {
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.relationDataEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CmTypeRelCaTypeController;