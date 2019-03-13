// LINT_TAG EC6A14F1D8307AE941FB9AB6D4F5D758E0BBB8F240E95296B1CBEFF0C0DD41AB
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

import {openCaTaskPlanTemplateFindForm} from '../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.controller';
import {openCustomerFindForm} from '../../../../common/customerFindForm/customerFindForm.controller';
class DmAssociatedCustomersController extends dmEvaluationController {
    constructor(dmAssociatedCustomersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window) {
        super(dmAssociatedCustomersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedCustomersService = dmAssociatedCustomersService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.domain.relationDataEdited1 = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.dataService = dataService;
        //this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedCustomers";
        if(this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160 && this.userData.menuAccessMap.CAfrmCaTaskPlanTemplates160.accessType == 'E') {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        }); 
        this.loadGridData();
    }

    // loadGridData() {
    //     this.gridConfig = this.getGridConfig();
    //     if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
    //         let params = {
    //             dmDocumentPk: this.domain.dmData.dmRecord.dmDocumentPk,
    //             //businessUnit: this.userData.businessUnit
    //         }

    //         this.dmAssociatedCustomersService.getAssoCustList(params).then(data => {
    //             if(data.message) {
    //                 let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             } else {
    //                 if(data!= null) {
    //                     this.gridData = data;
    //                 } else {
    //                     this.gridData = [];
    //                 }
    //             }
    //         })
    //     }
    // }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if(this.domain.dmData.customers){
            this.gridData = this.domain.dmData.customers;
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dmAssociatedCustomersService.getGridColumns(this.vari[0]);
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
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("templateName", "allowEditing", true);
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
                if (col.dataField === 'templateName') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.templateName) {
                            container.append(`${options.data.templateName} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridTaskPlanTemplateFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE
                        },
                    ];
                }
                if(col.dataField === 'customerNumber'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.customerNumber) {
                            container.append(`${options.data.customerNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit==self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openCustomerFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "templateName") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.templateName = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }
    openCustomerFindForm(index){
        this.selectMultipleRelation = false;
        angular.element('#customerQuery').modal('show');
        openCustomerFindForm(this);
    }
    customerFindFormGridClickOK(res){
        angular.element('#customerQuery').modal('hide');
        this.gridData[this.selectedRelationIndex].customerNumber=res[0].customer;
        this.gridData[this.selectedRelationIndex].customerName=res[0].customerName;
        this.gridData[this.selectedRelationIndex].customerPk=res[0].customerPk;
        // this.gridData[this.selectedRelationIndex].siteId=res.siteId;
        // this.gridData[this.selectedRelationIndex].institution=res.institution;
        // this.gridData[this.selectedRelationIndex].state=res.state;
        // this.gridData[this.selectedRelationIndex].address1=res.address1;
        // this.gridData[this.selectedRelationIndex].address2=res.address2;
        // this.gridData[this.selectedRelationIndex].address3=res.address3;
        // this.gridData[this.selectedRelationIndex].address4=res.address4;
        this.gridData[this.selectedRelationIndex].dateModified=this.dateToFrmtDate(this.todayDate);
        this.gridData[this.selectedRelationIndex].whoModified=this.userData.loginID;
        this.domain.relationDataEdited = true;
        this.domain.relationDataEdited1 = false;
    }
    openGridTaskPlanTemplateFindForm(index) {
        this.selectMultipleRelation = false;
        if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            openCaTaskPlanTemplateFindForm(this, this.selectMultipleRelation);
        }
    }

    caTaskPlanTemplateFindFormGridClickOK(selectedRow) {
        if(selectedRow && selectedRow.templateName) {
            this.selectedRelation.templateName = selectedRow.templateName;
            this.selectedRelation.templateDesc = selectedRow.templateDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = false;
        this.domain.relationDataEdited1 = true;
        let newRelation = {
            dmDocumentPk: null, 
            customerNumber: null,
            customerPk:null,
            customerName: null,
            whoModified: null,
            dateModified: null,
            siteId:null,
            institution:null,
            state:null,
            address1:null,
            address2:null,
            address3:null,
            address4:null,
            GDmCustomerRelPk:null,
            businessUnit: this.userData.businessUnit
        }
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        //this.openGridTaskPlanTemplateFindForm(this.selectedRelationIndex);
        //this.openCustomerFindForm();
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
                GDmCustomerRelPk:0,
                dmDocumentPk:0,
                customerPk:this.gridData[this.selectedRelationIndex].customerPk,
                siteId:this.gridData[this.selectedRelationIndex].siteId,
                businessUnit:this.userData.businessUnit,
                whoModified:this.userData.loginId,
                dateModified:this.dateToFrmtDate(this.todayDate)
            }
            dataToSave.push(params);
        }
        if(dataToSave.length>0){
            let params = {
                dmDocumentPk:this.domain.dmData.dmRecord.dmDocumentPk,
                dmCustomerRelList:angular.copy(dataToSave)
            };
            if(params.dmDocumentPk>0){
                this.dmAssociatedCustomersService.updateSaveAssoCustRecord(params).then(data => {
                    if(data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index = this.gridData.indexOf(this.selectedRelation);
                        if(index != -1) {
                            this.gridData[index] = data.caTypeTaskPlanTempRelRecord;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                })
            }else {
                let warningMessage = this.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE;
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
            GDmCustomerRelPk:0,
                dmDocumentPk:this.domain.dmData.dmRecord.dmDocumentP,
                customerPk:this.gridData[this.selectedrelationIndex].customerPk,
                siteId:this.gridData[this.selectedRelationIndex].siteId,
                businessUnit:this.userData.businessUnit,
                whoModified:this.userData.loginId,
                dateModified:this.dateToFrmtDate(this.todayDate)
        }

        this.dmAssociatedCustomersService.deleteAssoCustRecord(params).then(data => {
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

export default DmAssociatedCustomersController;