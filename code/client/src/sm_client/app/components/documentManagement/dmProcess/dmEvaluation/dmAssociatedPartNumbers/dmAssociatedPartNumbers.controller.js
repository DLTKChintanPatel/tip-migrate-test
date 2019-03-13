// LINT_TAG 6A5FBA41DE54AE68FA0A8568B1A965575A910B70F80987712E4D148DBEFC36A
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

import {openCauseCodeFindForm} from '../../../../common/causeCodeFindForm/causeCodeFindForm.controller';
import {openPartNumberFindForm} from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
class DmAssociatedPartNumbersController extends dmEvaluationController {
    constructor(dmAssociatedPartNumbersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService, $http, $window) {
        super(dmAssociatedPartNumbersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedPartNumbersService = dmAssociatedPartNumbersService;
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
        this.gridContainer = "dmAssociatedPartNumbers";
        if(this.userData.menuAccessMap.CAfrmCaTypeToCC160 && this.userData.menuAccessMap.CAfrmCaTypeToCC160.accessType == 'E') {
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
    //     //if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
    //         let params = {
    //             dmsn: this.domain.dmData.dmRecord.dmsn,
    //             //dmsn: 19,
    //             businessUnit: this.userData.businessUnit
    //         }

    //         this.dmAssociatedPartNumbersService.getdmAssocPartNumist(params).then(data => {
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
        this.gridConfig = this.getGridConfig();
        if(this.domain.dmData.items){
            this.gridData = this.domain.dmData.items;
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dmAssociatedPartNumbersService.getGridColumns(this.vari[0]);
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
                e.component.columnOption("causeCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("causeCode", "allowEditing", true);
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
                if (col.dataField === 'causeCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.causeCode) {
                            container.append(`${options.data.causeCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridCauseCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_CAUSE_CODE
                        },
                    ];
                }
                if(col.dataField === 'partNumber'){
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit==self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openPartNumberFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "causeCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.causeCode = args.value;
                    self.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    openGridCauseCodeFindForm(index) {
        this.selectMultipleRelation = false;
        if(!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            angular.element('#causeCodeQuery').modal('show');
            openCauseCodeFindForm(this, 'CA', this.selectMultipleRelation);
        }
    }
    openPartNumberFindForm(){
        this.selectMultipleRelation = true;
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this,this.selectMultipleRelation);
    }
    partNumberFFindFormGridMutipleClickOK(res){
        angular.element('#partNumberQuery').modal('hide');
        this.gridData=res;
    }
    partNumberFindFormGridClickOK(res){
        angular.element('#partNumberQuery').modal('hide');
        this.gridData[this.selectedRelationIndex].partNumber=res.partNumber;
        this.gridData[this.selectedRelationIndex].description=res.partDesc;
        this.gridData[this.selectedRelationIndex].designAuthority=res.designAuthority;
        this.gridData[this.selectedRelationIndex].partGroup=res.partGroup;
        this.gridData[this.selectedRelationIndex].partCriticalityCode=res.partCriticalityCode;
        this.gridData[this.selectedRelationIndex].buyer=res.partBuyer;
        this.gridData[this.selectedRelationIndex].planner=res.partPlanner;
        this.gridData[this.selectedRelationIndex].dateModified=this.dateToFrmtDate(this.todayDate);
        this.gridData[this.selectedRelationIndex].whoModified=this.userData.loginID;
        this.domain.relationDataEdited = true;
        this.domain.relationDataEdited1 = false;
        this.relationIsScreenReadOnly = false;
    }
    insertMultipleRelation() {
        // this.selectMultipleRelation = true;
        // angular.element('#causeCodeQuery').modal('show');
        // openCauseCodeFindForm(this, 'CA', this.selectMultipleRelation);
        this.selectMultipleRelation = false;
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this,this.selectMultipleRelation);
    }

    causeCodeFindFormGridMutipleClickOK(selectedRows) {
        if(selectedRows && selectedRows.length > 0) {
            let exist = selectedRows.some(item => this.gridData.some(item2 => item2.causeCode == item.causeCode));
            if(exist) {
                let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_CAUSE_CD_REL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let self = this;
                selectedRows.forEach(function(element){
                    if(element.causeCode) {
                        let params = {
                            caTypeCauseCdRelRecord: {
                                caType: self.domain.currentSelectedRecord.type,
                                causeCode: element.causeCode,
                                origBusinessUnit: element.businessUnit,
                                businessUnit: self.userData.businessUnit
                            },
                            isNew: true
                        }

                        self.dmAssociatedPartNumbersService.updateSaveCaTypeCauseCdRelRecord(params).then(data => {
                            if(data.message) {
                                let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                self.gridData.push(data.caTypeCauseCdRelRecord);
                            }
                        });
                    }
                });
            }
        }
    }

    causeCodeFindFormGridClickOK(selectedRow) {
        if(selectedRow && selectedRow.causeCode) {
            this.selectedRelation.causeCode = selectedRow.causeCode;
            this.selectedRelation.origBusinessUnit = selectedRow.businessUnit;
            this.selectedRelation.causeLongDesc = selectedRow.causeLongDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = false;
        this.domain.relationDataEdited1 = true;
        let newRelation = {
            dmsn: this.domain.dmData.dmRecord.dmsn, 
            partNumber: null,
            siteCode: null,
            whoModified: null,
            dateModified: null,
            dmsnBusinessUnit:this.userData.businessUnit,
            description:null,
            designAuthority:null,
            partCriticalityCode:null,
            partGroup:null,
            buyer:null,
            planner:null,
            comodityCode:null,
            gdmItemMasterRelPk:null,
            businessUnit: this.userData.businessUnit
            // caType: this.domain.currentSelectedRecord.type,
            // causeCode: null,
            // causeLongDesc: null,
            // origBusinessUnit: this.userData.businessUnit,
            // businessUnit: this.userData.businessUnit
        }
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        //this.openGridCauseCodeFindForm(this.selectedRelationIndex);
        //this.openPartNumberFindForm();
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
                partNumber:this.gridData[this.selectedRelationIndex].partNumber,
                businessUnit:this.userData.businessUnit,
                whoModified:this.userData.loginId,
                dateModified:this.dateToFrmtDate(this.todayDate),
                dmsnBusinessUnit:this.userData.businessUnit
            }
            dataToSave.push(params);
        }
        if(dataToSave.length>0){
            let params = {
                dmsn:this.domain.dmData.dmRecord.dmsn,
                dmItemMasterRelList:angular.copy(dataToSave)
            };
            if(params.dmsn>0){
                this.dmAssociatedPartNumbersService.updateSavedmAssocPartNumberRecord(params).then(data => {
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
            }else {
                //alert("Invalid Document Number");
                let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }else{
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
            partNumber: this.gridData[this.selectedRelationIndex].partNumber,
            dmsn: this.domain.dmData.dmRecord.dmsn,
            businessUnit: this.userData.businessUnit
        }

        this.dmAssociatedPartNumbersService.deleteAssociatePartNumRecord(params).then(data => {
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

export default DmAssociatedPartNumbersController;