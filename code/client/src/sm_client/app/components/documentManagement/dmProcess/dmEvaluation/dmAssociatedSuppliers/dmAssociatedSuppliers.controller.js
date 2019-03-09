// LINT_TAG 3A6268B2E25626100DA379577583B06F2C89F93EB1BBEEFA5FF0621A9DB285F7
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from './../../../../grid/grid.controller';
import {getGridInstance} from './../../../../grid/grid.controller';
import {openCaCategoryFindForm} from '../../../../common/caCategoryFindForm/caCategoryFindForm.controller';
import {openSupplierFindForm} from '../../../../common/supplierFindForm/supplierFindForm.controller';

class DmAssociatedSuppliersController extends dmEvaluationController {
    constructor(dmAssociatedSuppliersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService, $http, $window) {
        super( dmAssociatedSuppliersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedSuppliersService = dmAssociatedSuppliersService;
        $log.info("dmAssociatedSuppliersService: ", dmAssociatedSuppliersService);
        this.parentScope = $scope.$parent.$parent;
        
        this.gridData = {};
        this.domain = dmprocessdomain;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.dataService = dataService;
        this.todayDate=new Date();
        //self.userData = self.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedSuppliers";
        this.gridConfig = this.getAssoSuppliersGridConfig();
        
        if(this.userData.menuAccessMap.CAfrmCaTypeToCategory160 && this.userData.menuAccessMap.CAfrmCaTypeToCategory160.accessType == 'E') {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }

        let self = this;
        this.scope.$on('CA_TYPE_RECORD_CHANGED',function(event,arg){
            self.loadGridData.call(self);
        });
        this.loadGridData();
    }

    // loadGridData() {
    //     this.gridConfig = this.getAssoSuppliersGridConfig();
    //     //if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
    //         let params = {
    //             //type: this.domain.currentSelectedRecord.type,
    //             dmsn:this.domain.documentBean.dmsn,
    //             businessUnit: this.userData.businessUnit
    //         };

    //         this.getdmAssociateRelList(params).then(data => {
    //             if(data.message) {
    //                 let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 if(data != null) {
    //                     this.gridData = data;
    //                 } else {
    //                     this.gridData = [];
    //                 }
    //             }
    //         })
    //     //}
    // }

    loadGridData() {
        if(this.domain.dmData.suppliers){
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
                this.updateSavedmAssociateRecord(params).then(data => {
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

        this.deleteAssociateSuplRecord(params).then(data => {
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
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'supplierName',
                caption: lang.SUPPLIER_NAME,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'srCategory',
                caption: lang.SR_CATEGORY,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'supplierType',
                caption: lang.SUPPLIER_TYPE,
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_REVISED,
                allowEditing: false,
                cssClass:     'readonly',
                // calculateCellValue: function (data) {
                //     return self.dateToFrmtDate(data.dateModified);
                // }
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY,
                allowEditing: false,
                cssClass:     'readonly'
            },
        ]
        return columns;
    }
}

export default DmAssociatedSuppliersController;