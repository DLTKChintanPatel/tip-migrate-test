// LINT_TAG 7ED8D2A0368E04212635105CDDD6B6CAB508AB0F033E6B589B1E137AD2BDBC24
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class EndUsePartModelLoginIdRelationController extends EndUsePartModelController {
    constructor(endUsePartModelLoginIdRelationService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, endUsePartModelService) {
        super('endUsePartModelLoginIdRelation', endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.endUsePartModelLoginIdRelationService = endUsePartModelLoginIdRelationService;
        this.domain = endUsePartModelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.warningMessage = "";
        this.domain.firstLoad = false;
        this.$compile = $compile;
        this.$scope = $scope;
        this.qyeryButton = false;
        this.endUsePartModelLoginRelationListGridContainer = this.enums.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.endUsePartModelLoginIdRelationListGridGenericName = this.enums.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.endUsePartModelLoginIdRelationListData = [];
        this.originalLoginIdRelationData = [];
        this.domain.saveDataDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clickOkAction = null;

        this.loadData();
        let self_ = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'UPDATE_LANG', function ( ) {
            self_.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'END_USE_PART_MODEL_RECORD_CHANGED', function ( event, arg ) {
            self_.loadEndUsePartModelLoginIdRelationList();
        } );
        $scope.$on( 'SAVE_END_USE_PART_MODEL_CHANGES', function ( event, arg ) {
            self_.saveData();
        } );
        $scope.$on( 'CANCEL_END_USE_PART_MODEL_CHANGES', function ( event, arg ) {
            self_.cancelData();
        } );
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self_.domain.recordEdited ) {
                event.preventDefault();
                self_.warningMessage = self_.vari[0].SAVE_DATA_WARNING;
                angular.element('#endUsePartModelLoginIdRelationWarningModal').modal('show');
            }
        } );
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber && !this.domain.screenReadOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadEndUsePartModelLoginIdRelationList();
        this.endUsePartModelLoginIdRelationListGridConfig = this.getEndUsePartModelLoginIdRelationGridConfig( this );
    }

    getEndUsePartModelLoginIdRelationGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.endUsePartModelLoginIdRelationService.getEndUsePartModelLoginIdRelationGridColumns( this.vari[0] );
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
            let dataGrid = getGridInstance( self.endUsePartModelLoginRelationListGridContainer );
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
                        if (!(this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.$scope));
                        }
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
                                }
                            });
                        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
                        if (!(this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex) || !this.newRelation)) {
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
            if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || (self.selectedRelationKey.businessUnit != self.userData.businessUnit)) {
                e.cancel = true;
            }
        };


        gridConfig.onRowUpdating = (e) => {
            self.selectedRelationKey = e.key;
            self.recordIsEdited();
        };

        gridConfig.onCellClick = (e) => {
            if(e.data && (e.data.businessUnit != self.userData.businessUnit || this.domain.screenReadOnly || !this.newRelation)) {
                e.component.columnOption("loginId", "allowEditing", false);
            } else {
                e.component.columnOption("loginId", "allowEditing", true);
            }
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
        gridConfig.stateStoring = initGridStateStoring( self, self.endUsePartModelLoginRelationListGridContainer, self.endUsePartModelLoginIdRelationListGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.endUsePartModelLoginRelationListGridContainer, self.endUsePartModelLoginIdRelationListGridGenericName, self.endUsePartModelLoginIdRelationListGridConfig, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    loadEndUsePartModelLoginIdRelationList () {
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmGModelNumber953.accessType == "V" ) {
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber ) {
            let params = {
                "modelNumber":   this.domain.currentSelectedRecord.modelNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.endUsePartModelLoginIdRelationService.getEndUsePartModelLoginIdRelationList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#endUsePartModelLoginIdRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.relationList ) {
                        this.endUsePartModelLoginIdRelationListData = data.relationList;
                    } else {
                        this.endUsePartModelLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = angular.copy( this.endUsePartModelLoginIdRelationListData );
                }
            } );
        }
    }

    openLoginIdFindForm(rowIndex) {
        let grid = getGridInstance(this.endUsePartModelLoginRelationListGridContainer);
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
            let grid = getGridInstance(this.endUsePartModelLoginRelationListGridContainer);
            let rows = grid.getVisibleRows();
            let loginIdDetails = selectedRow[0];
            let row = rows[grid.getRowIndexByKey(this.loginIdKey)]
            row.data.loginId = loginIdDetails.loginId;
            row.data.firstName = loginIdDetails.firstName;
            row.data.lastName = loginIdDetails.lastName;
            row.data.phoneNumber = loginIdDetails.phoneNumber;
            row.data.departmentNumber = loginIdDetails.departmentNumber;
            row.data.title = loginIdDetails.title;
        }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber) {
            let entry = {
                "modelNumber":   this.domain.currentSelectedRecord.modelNumber,
                "loginId":      '',
                "businessUnit": this.userData.businessUnit
            };
            this.endUsePartModelLoginIdRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.recordIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.endUsePartModelLoginRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let loginIdRecords = this.endUsePartModelLoginIdRelationListData.filter(record => record.loginId == keyData.loginId);
                if(loginIdRecords && loginIdRecords.length > 1) {
                    this.warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_RELATION;
                    let clickOkAction = () => {
                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                        dataGrid.editCell(rowIndex, "loginId");
                    };
                    angular.element("#endUsePartModelLoginIdRelationWarningModal").modal("show");
                } else {
                    let params = {
                        "businessUnit": this.userData.businessUnit
                    };
                    this.endUsePartModelLoginIdRelationService.getLoginIdList(params).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element("#endUsePartModelLoginIdRelationWarningModal").modal("show");
                        } else {
                            let logInIdCheck = data.loginIdList.find(record => record.loginId == keyData.loginId);
                            if(!this.isNullOrEmpty(logInIdCheck)) {
                                this.saveData();
                            } else {
                                this.warningMessage = this.vari[0].INVALID_LOGINID;
                                let clickOkAction = () => {
                                    let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                    dataGrid.editCell(rowIndex, "loginId");
                                };
                                angular.element("#endUsePartModelLoginIdRelationWarningModal").modal("show");
                            }
                        }
                    });
                }
            });
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let dataGrid = getGridInstance(this.endUsePartModelLoginRelationListGridContainer);
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "newRelation":                 this.newRelation,
                    "updateRelation":              !this.newRelation,
                    "deleteRelation":              false,
                    "modelNumber":            this.domain.currentSelectedRecord.modelNumber,
                    "GModelToLoginidRelPk":    keyData.gmodelToLoginidRelPk,
                    "loginId":               keyData.loginId,
                    "emailRecipient":       keyData.emailRecipient ? "T" : "F",
                    "businessUnit":          this.userData.businessUnit
                };
                this.endUsePartModelLoginIdRelationService.saveEndUsePartModelLoginIdRelation(params).then(data => {
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element("#endUsePartModelLoginIdRelationWarningModal").modal("show");
                    } else {
                        for (let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalLoginIdRelationData = angular.copy(this.endUsePartModelLoginIdRelationListData);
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
        angular.element('#useEndPartLoginIdRelationDeleteWarning').modal('show');
    }

    triggerDeleteRelation () {
        let dataGrid = getGridInstance( this.endUsePartModelLoginRelationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber ) {
            let index = this.endUsePartModelLoginIdRelationListData.findIndex(record => record.loginId == selectedRows[0].loginId);
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.selectedRelationKey = null;
            let removed = this.endUsePartModelLoginIdRelationListData.splice(index, 1);
            this.deleteRelation(selectedRows[0]);

        }
    }

    deleteRelation (record) {
        if (!this.domain.recordEdited) {
            let params = {
                "newRelation":        false,
                "updateRelation":     false,
                "deleteRelation":     true,
                "modelNumber":   this.domain.currentSelectedRecord.modelNumber,
                "loginId":      record.loginId,
                "emailRecipient":       record.emailRecipient ? "T" : "F",
                "businessUnit": this.userData.businessUnit
            };
            this.endUsePartModelLoginIdRelationService.saveEndUsePartModelLoginIdRelation(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element("#endUsePartModelLoginIdRelationWarningModal").modal("show");
                } else {
                    this.loadEndUsePartModelLoginIdRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.endUsePartModelLoginIdRelationListData = angular.copy(this.originalLoginIdRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = getGridInstance( this.endUsePartModelLoginRelationListGridContainer );
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }
}

export default EndUsePartModelLoginIdRelationController;
