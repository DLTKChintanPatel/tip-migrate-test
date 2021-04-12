// LINT_TAG 57E29B531D1072371E4FB197CDF7C92844EA60A86557329C8E628EC191267C92
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance } from './../../../../grid/grid.controller';
import lodash from 'lodash';
// import { openCategoryCodeFindForm } from '../../../../common/categoryCodeFindForm/categoryCodeFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';

class DmAssociatedSuppliersController extends dmEvaluationController {
    constructor(dmAssociatedSuppliersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService) {
        super(dmAssociatedSuppliersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedSuppliersService = dmAssociatedSuppliersService;
        $log.info("dmAssociatedSuppliersService: ", dmAssociatedSuppliersService);
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        this.gridData = [];
        this.domain = dmprocessdomain;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.dataService = dataService;
        this.todayDate = new Date();
        //self.userData = self.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedSuppliers";
        this.gridConfig = this.getAssoSuppliersGridConfig();

        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus === "WE" &&
            this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }

        let self = this;

        $scope.$on('tip:logout', () => {
            $log.info("dmParentDocument tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.loadGridData();

        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });
    }

    loadGridData() {
        if (this.domain.dmData.suppliers && this.domain.dmData.suppliers.length > 0) {
            this.gridData = this.domain.dmData.suppliers;
        }
    }

    getAssoSuppliersGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getAssoSuppliersGridColumns(this.vari[0]);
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
            superOnContentReady(e);
            $log.info('onContentReady', e);
            if (self.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !self.selectedRelationIndex) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.gridData[self.selectedRelationIndex];
                    self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
                } else {
                    e.component.selectRowsByIndexes(self.selectedRelationIndex);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.relationDataEdited == false) {
                self.selectedRelationIndex = self.gridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.gridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (self.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationIsScreenReadOnly || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("supplier", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("supplier", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if (e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gridData.indexOf(e.data);
            if (self.domain.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplier') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.supplier) {
                            container.append(`${options.data.supplier} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.supplier,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                    self.supplierChanged(e.value ? e.value.toUpperCase() : "");
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9) {
                                        let supplier = lodash.get(e, 'event.target.value');
                                        options.setValue(supplier ? supplier.toUpperCase() : null);
                                        if (supplier) {
                                            self.supplierChanged(supplier);
                                        }
                                    }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSupplierFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "caCategory") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.caCategory = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    openSupplierFindForm(index) {
        this.domain.findFormLoaded.tipsupplierfindform = true;
        this.timeout(() => {
            //this.selectMultipleRelation=false;
            // if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
            // }
        }, 0);
    }

    validateSupplierAndGetSiteCodes() {
        // DO NOTHING HERE
    }

    supplierFindFormGridClickOK(selectedRow) {
        //alert(selectedRow);
        this.gridData[this.selectedRelationIndex].supplier = selectedRow.supplierNumber;
        this.gridData[this.selectedRelationIndex].siteCode = selectedRow.siteCode;
        this.gridData[this.selectedRelationIndex].srCategory = selectedRow.srCategory;
        this.gridData[this.selectedRelationIndex].supplierName = selectedRow.vName;
        this.gridData[this.selectedRelationIndex].supplierType = selectedRow.vType;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.refresh();
        this.domain.relationDataEdited = true;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "GDmVendorRelPk": 0,
            "dmsn":           this.domain.dmData.dmRecord.dmsn,
            "supplier":       null,
            "siteCode":       null,
            "whoModified":    null,
            "dateModified":   null,
            "businessUnit":   this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = getGridInstance(this.gridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        let dataToSave = [];
        if (this.gridData.length > 0) {
            let new_record_Index = this.gridData.length - 1;
            let param_A = {
                "GDmVendorRelPk":   this.gridData[new_record_Index].GDmVendorRelPk ? this.gridData[new_record_Index].GDmVendorRelPk : 0,
                "dmsn":             this.gridData[new_record_Index].dmsn ? this.gridData[new_record_Index].dmsn : 0,
                "supplier":         this.gridData[new_record_Index].supplier,
                "siteCode":         this.gridData[new_record_Index].siteCode,
                "businessUnit":     this.userData.businessUnit,
                "dmsnBusinessUnit": this.gridData[new_record_Index].businessUnit
            };
            dataToSave.push(param_A);
        }
        if (dataToSave.length > 0) {
            let params = {
                "dmsn":            this.domain.dmData.dmRecord.dmsn,
                "dmVendorRelList": angular.copy(dataToSave),
                "businessUnit":    this.userData.businessUnit
            };
            if (params.dmsn > 0) {
                this.updateSavedmAssociateRecord(params).then(data => {
                    if ((data.message != "RECORD_UPDATE") && (data.message != "RECORD_SAVE")) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        // let index = this.gridData.indexOf(this.selectedRelation);
                        // if(index != -1) {
                        //     this.gridData[index] = data.caTypeCategoryCdRelRecord;
                        // }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                        this.selectedRelation.gdmVendorRelPk = data.dmVendorRel.gdmVendorRelPk;
                        this.selectedRelation.whoModified = data.dmVendorRel.whoModified;
                        this.selectedRelation.dateModified = data.dmVendorRel.dateModified;
                        this.selectedRelation.siteCode = data.dmVendorRel.siteCode;
                        this.domain.dmData.suppliers = angular.copy(this.gridData);
                    }
                });
            } else {
                //alert("Invalid Document Number");
                let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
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
            "supplier":     this.gridData[this.selectedRelationIndex].supplier,
            "siteCode":     this.gridData[this.selectedRelationIndex].siteCode,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };

        this.deleteAssociateSuplRecord(params).then(data => {
            if (data.message != "RECORD_DELETED") {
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
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = getGridInstance(this.gridContainer);
                    dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    // from service
    getdmAssociateRelList(params) {
        return this.dataService.getdmAssociateRelList(params).then(result => result.data);
    }

    updateSavedmAssociateRecord(params) {
        return this.dataService.updateSavedmAssociateRecord(params).then(result => result.data);
    }

    deleteAssociateSuplRecord(params) {
        return this.dataService.deleteAssociateSuplRecord(params).then(result => result.data);
    }

    getAssoSuppliersGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "dataType":     'string',
                "caption":      lang.SUPPLIER_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "dataType":     'string',
                "caption":      lang.SITE_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'srCategory',
                "dataType":     'string',
                "caption":      lang.SR_CATEGORY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'supplierType',
                "dataType":     'string',
                "caption":      lang.SUPPLIER_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
                // calculateCellValue: function (data) {
                //     return self.dateToFrmtDate(data.dateModified);
                // }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable = true;
                                        this.domain.resetDmData();
                                        this.$state.go(this.goingToStateWithoutSaving, {});
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!super.getGoingToState().includes("dmprocess") || super.getGoingToState().includes("dmprocess.dmlist")) {
                    this.unlockDocument();
                }
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                doLogout = false;
                break;
        }
        return doLogout;
    }

    supplierChanged(supplierCode) {
        let params = {
            "supplier":     supplierCode,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findSupplierList(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else if (data.data.gVendorDataList && data.data.gVendorDataList.length > 0) {
                this.supplierFindFormGridClickOK(data.data.gVendorDataList[0]);
            }
        });
    }
}

export default DmAssociatedSuppliersController;