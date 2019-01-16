// LINT_TAG DA06457431BA9A3DD53D3FF32041E99EB287712C02120D5B0CDF2CBC7B0B3E5B
'use strict';
import $log from 'hlog';
import DocumentManagementController from '../../documentManagement.controller'
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

import {openCaCategoryFindForm} from '../../../../common/caCategoryFindForm/caCategoryFindForm.controller';
import {openSupplierFindForm} from '../../../../common/supplierFindForm/supplierFindForm.controller';
class DmAssociatedSuppliersController extends DocumentManagementController {
    constructor(dmAssociatedSuppliersService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super("dmAssociatedSuppliers", dataService, documentManagementdomain, dmAssociatedSuppliersService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedSuppliersService = dmAssociatedSuppliersService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.dataService = dataService;
        this.todayDate=new Date();
        //this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedSuppliers";
        if(this.userData.menuAccessMap.CAfrmCaTypeToCategory160 && this.userData.menuAccessMap.CAfrmCaTypeToCategory160.accessType == 'E') {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        this.scope.$on('CA_TYPE_RECORD_CHANGED',function(event,arg){
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        //if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                //type: this.domain.currentSelectedRecord.type,
                dmsn:this.domain.documentBean.dmsn,
                businessUnit: this.userData.businessUnit
            };

            this.dmAssociatedSuppliersService.getdmAssociateRelList(params).then(data => {
                if(data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data != null) {
                        this.gridData = data;
                    } else {
                        this.gridData = [];
                    }
                }
            })
        //}
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dmAssociatedSuppliersService.getGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };

        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if(self.gridData.length > 0) {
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
                e.component.columnOption("caCategory", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("caCategory", "allowEditing", true);
            }
            if (self.domain.relationDataEdited == false) {
                if(e.data) {
                    self.selectedRecordIndex = self.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes(self.selectedRecordIndex);
                }
                self.selectedRelationOriginalData = angular.copy(self.selectedRelation);
            } else {
                e.cancel = true;
            }
        }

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
                if (col.dataField === 'caCategory') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.caCategory) {
                            container.append(`${options.data.caCategory} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridCategoryCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_CATEGORY_CODE
                        },
                    ];
                }
                if(col.dataField === 'supplier'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.supplier) {
                            container.append(`${options.data.supplier} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit==self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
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

    openGridCategoryCodeFindForm(index) {
        this.selectMultipleRelation = false;
        if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            openCaCategoryFindForm(this, this.selectMultipleRelation);
        }
    }
    openSupplierFindForm(index){
        //this.selectMultipleRelation=false;
        this.userData.restrictSupplier=false;
       // if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
        //}
    }
    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        openCaCategoryFindForm(this, this.selectMultipleRelation);
    }
    supplierFindFormGridClickOK(selectedRow){
        //alert(selectedRow);
        this.gridData[this.selectedRelationIndex].supplier=selectedRow.supplierNumber;
        this.gridData[this.selectedRelationIndex].siteCode=selectedRow.siteCode;
        this.gridData[this.selectedRelationIndex].srCategory=selectedRow.srCategory;
        this.gridData[this.selectedRelationIndex].supplierName=selectedRow.vName;
        this.gridData[this.selectedRelationIndex].supplierType=selectedRow.vType;
        this.domain.relationDataEdited = true;
        this.domain.relationDataEdited1 = false;
    }
    caCategoryFindFormGridMutipleClickOK(selectedRows) {
        if(selectedRows && selectedRows.length > 0) {
            let exist = selectedRows.some(item => this.gridData.some(item2 => item2.caCategory == item.caCategory));
            if(exist) {
                let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_CATEGORY_CD_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let self = this;
                selectedRows.forEach(function(element){
                    if(element.caCategory) {
                        let params = {
                            caTypeCategoryCdRelRecord: {
                                caType: self.domain.currentSelectedRecord.type,
                                caCategory: element.caCategory,
                                origBusinessUnit: element.businessUnit,
                                businessUnit: self.userData.businessUnit
                            },
                            isNew: true
                        }

                        self.dmAssociatedSuppliersService.updateSaveCaTypeCategoryCdRelRecord(params).then(data => {
                            if(data.message) {
                                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                self.gridData.push(data.caTypeCategoryCdRelRecord);
                            }
                        });
                    }
                });
            }
        }
    }

    caCategoryFindFormGridClickOK(selectedRow) {
        if(selectedRow && selectedRow.caCategory) {
            this.selectedRelation.caCategory = selectedRow.caCategory;
            this.selectedRelation.origBusinessUnit= selectedRow.businessUnit;
            this.selectedRelation.categoryDesc = selectedRow.caCategoryDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = false;
        this.domain.relationDataEdited1 = true;
        let newRelation = {
            GDmVendorRelPk: 0,
            dmsn: this.domain.documentBean.dmsn, 
            supplier: null,
            siteCode: null,
            whoModified: null,
            dateModified: null,
            businessUnit: this.userData.businessUnit
        }
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        //this.openGridCategoryCodeFindForm(this.selectedRelationIndex);
        //this.openSupplierFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        if(this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if(this.gridData.length > 0) {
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
        for(let i=0;i<this.gridData.length;i++){
            let params={
                GDmItemMasterRelPk:0,
                dmsn:0,
                supplier:this.gridData[this.selectedRelationIndex].supplier,
                siteCode:this.gridData[this.selectedRelationIndex].siteCode,
                businessUnit:this.userData.businessUnit,
                whoModified:this.userData.loginId,
                dateModified:this.dateToFrmtDate(this.todayDate),
                dmsnBusinessUnit:this.userData.businessUnit
            }
            dataToSave.push(params);
        }
        if(dataToSave.length>0)
        {
            let params = {
                dmsn:this.domain.documentBean.dmsn,
                dmVendorRelList:angular.copy(dataToSave)
            };
            if(params.dmsn>0) {
                this.dmAssociatedSuppliersService.updateSavedmAssociateRecord(params).then(data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if(index != -1) {
                            this.gridData[index] = data.caTypeCategoryCdRelRecord;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                })
            } else {
                //alert("Invalid Document Number");
                let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        else{
            let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        let warningMessage = this.vari[0].NO_RECORD_FOUND;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_REC_YES_NO, this.enums.MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            supplier: this.gridData[this.selectedRelationIndex].supplier,
            siteCode: this.gridData[this.selectedRelationIndex].siteCode,
            dmsn:this.domain.documentBean.dmsn,
            businessUnit: this.userData.businessUnit
        }

        this.dmAssociatedSuppliersService.deleteAssociateSuplRecord(params).then(data => {
            if(data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        })

    }

    removeFromRelationGrid() {
        if(this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if(index != -1) {
                this.gridData.splice(index, 1);
                if(this.gridData.length > 0) {
                    if(this.gridData.length == index) {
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
}

export default DmAssociatedSuppliersController;