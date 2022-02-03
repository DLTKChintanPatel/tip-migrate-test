// LINT_TAG C160C1BF800B7501C3A21EE1604B3F494B47E892DA44E590EE7754419CC416C0
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
import GridController from './../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../grid/grid.controller';

// import { openCauseCodeFindForm } from '../../../../common/causeCodeFindForm/causeCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
class DmAssociatedPartNumbersController extends dmEvaluationController {
    constructor(dmAssociatedPartNumbersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService) {
        super(dmAssociatedPartNumbersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.dmAssociatedPartNumbersService = dmAssociatedPartNumbersService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.dataService = dataService;
        this.todayDate = new Date();
        //this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedPartNumbers";
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' && this.domain.dmData &&
            this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus === "WE" && this.domain.screenViewOnly == false &&  this.hasTypeEditAccess()) {
            this.relationIsScreenReadOnly = false;
        } else {
            this.relationIsScreenReadOnly = true;
        }
        $scope.$on('SELECTED_ROW_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });
        this.loadGridData();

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
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.dmData.items && this.domain.dmData.items.length > 0) {
            this.gridData = angular.copy(this.domain.dmData.items);
        }
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGridColumns(this.vari[0]);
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
                e.component.columnOption("partNumber", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("partNumber", "allowEditing", true);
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
                if (col.dataField === 'partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.partNumber) {
                            container.append(`${options.data.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.isScreenReadOnlyGrid && options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openPartNumberFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.partNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.gridData[self.selectedRelationIndex].modified = true;
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                        let partNumber = lodash.get(e, 'event.target.value');
                                        options.setValue(partNumber ? partNumber.toUpperCase() : null);
                                    }
                                }
                            });
                        if (!self.isScreenReadOnlyGrid && options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPartNumberFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            let d = $.Deferred();
            e.cancel = d.promise();
            if ( ( e.oldData.partNumber != e.newData.partNumber ) && e.newData.partNumber ) {
                self.getPartNumber(e.newData.partNumber).then(data => {
                    if (data) {
                        e.key.partDesc = data.partDesc;
                        e.key.designAuthority = data.designAuthority;
                        e.key.partGroup = data.partGroup;
                        e.key.commRefNum = data.commRefNum;
                        e.key.partCriticalityCode = data.partCriticalityCode;
                        e.key.partBuyer = data.partBuyer;
                        e.key.partPlanner = data.partPlanner;
                        e.key.whoModified = this.userData.loginId;
                        e.key.dateModified = this.dateToFrmtDate(this.todayDate);
                    } else {
                        e.key.partDesc = null;
                        e.key.designAuthority = null;
                        e.key.partGroup = null;
                        e.key.commRefNum = null;
                        e.key.partCriticalityCode = null;
                        e.key.partBuyer = null;
                        e.key.partPlanner = null;
                        e.key.whoModified = this.userData.loginId;
                        e.key.dateModified = this.dateToFrmtDate(this.todayDate);
                    }
                    d.resolve();
                });
            } else {
                d.resolve();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "partNumber") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.partNumber = args.value;
            //         self.gridData[self.selectedRelationIndex].modified = true;
            //     };
            // }
        };

        return gridConfig;
    }

    openPartNumberFindForm() {
        this.domain.findFormLoaded.tippartnumberfindform = true;
        this.mutiplePartFF = false;
        this.timeout(() => {
            angular.element('#partNumberQuery').modal('show');
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(res) {
        angular.element('#partNumberQuery').modal('hide');
        this.domain.relationDataEdited = true;
        if (!this.mutiplePartFF) {
            this.gridData[this.selectedRelationIndex].partNumber = res[0].partNumber;
            this.gridData[this.selectedRelationIndex].partDesc = res[0].partDesc;
            this.gridData[this.selectedRelationIndex].designAuthority = res[0].designAuthority;
            this.gridData[this.selectedRelationIndex].partGroup = res[0].partGroup;
            this.gridData[this.selectedRelationIndex].commRefNum = res[0].commRefNum;
            this.gridData[this.selectedRelationIndex].partCriticalityCode = res[0].partCriticalityCode;
            this.gridData[this.selectedRelationIndex].partBuyer = res[0].partBuyer;
            this.gridData[this.selectedRelationIndex].partPlanner = res[0].partPlanner;
            this.gridData[this.selectedRelationIndex].dmsn = this.domain.dmData.dmRecord.dmsn;
            this.gridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
            this.gridData[this.selectedRelationIndex].modified = true;
            this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginId;
            this.gridData[this.selectedRelationIndex].dateModified = this.dateToFrmtDate(this.todayDate);
        } else {
            for (var i = 0;i < res.length;i++) {
                let rec = {
                    "partNumber":          res[i].partNumber,
                    "partDesc":            res[i].partDesc,
                    "commRefNum":          res[i].commRefNum,
                    "designAuthority":     res[i].designAuthority,
                    "partGroup":           res[i].partGroup,
                    "partCriticalityCode": res[i].partCriticalityCode,
                    "partBuyer":           res[i].partBuyer,
                    "partPlanner":         res[i].partPlanner,
                    "dmsn":                this.domain.dmData.dmRecord.dmsn,
                    "businessUnit":        this.userData.businessUnit,
                    "whoModified":         this.userData.loginId,
                    "dateModified":        this.dateToFrmtDate(this.todayDate),
                    "modified":            true,
                };
                this.gridData.push(rec);
            }

            this.selectedRelationIndex = this.gridData.length - 1;
            this.selectedRelation = this.gridData[this.selectedRelationIndex];
            let dataGrid = getGridInstance(this.gridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        }
    }

    insertMultipleRelation() {
        this.domain.findFormLoaded.tippartnumberfindform = true;
        this.mutiplePartFF = true;
        this.timeout(() => {
            angular.element('#partNumberQuery').modal('show');
            openPartNumberFindForm(this, false);
        }, 0);
    }

    partNumberFindFormClickCancel() {
        this.mutiplePartFF = false;
    }

    addRelation() {
        this.domain.relationDataEdited = true;
        let newRelation = {
            "dmsn":                this.domain.dmData.dmRecord.dmsn,
            "partNumber":          null,
            "siteCode":            null,
            "whoModified":         null,
            "dateModified":        null,
            "partDesc":            null,
            "designAuthority":     null,
            "partCriticalityCode": null,
            "partGroup":           null,
            "partBuyer":           null,
            "partPlanner":         null,
            "commRefNum":          null,
            "gdmItemMasterRelPk":  null,
            "businessUnit":        this.userData.businessUnit,
            "modified":            true,
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    cancelRelationChanges() {
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        //due to insert multiple refresh the gridData on cancel
        if (this.domain.dmData.items && this.domain.dmData.items.length > 0) {
            this.gridData = angular.copy(this.domain.dmData.items);
        } else {
            this.gridData = [];
        }
        this.gridConfig = this.getGridConfig();
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges(warningsAccepted = false) {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.saveEditData().then(() => {
            let records = [];
            let nullOrEmptyPNFound = false;
            for (var i = 0; i < this.gridData.length;i++) {
                if (this.gridData[i].modified == true) {
                    let rec = {
                        "GDmItemMasterRelPk": this.gridData[i].GDmItemMasterRelPk ? this.gridData[i].GDmItemMasterRelPk : 0,
                        "dmsn":               this.gridData[i].dmsn,
                        "partNumber":         this.gridData[i].partNumber,
                        "businessUnit":       this.gridData[i].businessUnit,
                        //whoModified: this.gridData[i].whoModified,
                        //dateModified: this.gridData[i].dateModified,
                    };
                    if (this.isNullOrEmptyString(this.gridData[i].partNumber)) {
                        nullOrEmptyPNFound = true;
                        break;
                    }
                    records.push(rec);
                }
            }
            if (nullOrEmptyPNFound) {
                this.messageDialogBoxService.show(this.getVariMessage("PART_CERTIFICATION_BLANK_WARN"), this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            let params = {
                "dmsn":                this.domain.dmData.dmRecord.dmsn,
                "businessUnit":        this.userData.businessUnit,
                "dmItemMasterRelList": records,
                "warningsAccepted":    warningsAccepted
            };
            this.dataService.updateSavedmAssocPartNumberRecord(params).then(data => {
                if (data.data.message) {
                    if (data.data.message === "INVALID_PART_NUM" && this.domain.dmData && this.domain.dmData.dmType && this.domain.dmData.dmType.pnValidate === 'L') {
                        this.messageDialogBoxService.show(this.getVariMessage("YES_NO_TC_PN"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveRelationChanges(true);
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.domain.relationDataEdited = false;
                    for (var i = 0; i < this.gridData.length;i++) {
                        this.gridData[i].modified = false;
                    }
                    this.domain.dmData.items = angular.copy(this.gridData);
                    this.domain.makeDmCopy();
                }
            });
        });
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
            "partNumber":   this.gridData[this.selectedRelationIndex].partNumber,
            "dmsn":         this.domain.dmData.dmRecord.dmsn,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.deleteAssociatePartNumRecord(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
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
                this.domain.dmData.items = angular.copy(this.gridData);
                this.domain.makeDmCopy();
            }
        }
    }

    getGridColumns(lang) {
        let self = this;
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "dataType":     'string',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'designAuthority',
                "dataType":     'string',
                "caption":      lang.DESIGN_AUTHORITY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partGroup',
                "dataType":     'string',
                "caption":      lang.PART_GROUP,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticalityCode',
                "dataType":     'string',
                "caption":      lang.PART_CRITICALITY_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "dataType":     'string',
                "caption":      lang.COMMODITY_CODE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partBuyer',
                "dataType":     'string',
                "caption":      lang.BUYER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang.PLANNER,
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

    getPartNumber(partNumber) {
        let params = {
            "partNumber":   partNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getItemMaster(params)
            .then(result => result.data)
            .then(data => {
                return data.itemMaster;
            });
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
}

export default DmAssociatedPartNumbersController;