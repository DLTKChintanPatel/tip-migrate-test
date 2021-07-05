// LINT_TAG 58AC902FFDA6F15C90561F4F463C55AA82D702185A9CBB8566A27D6176587CAB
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

import { openCaTaskPlanTemplateFindForm } from '../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
class DmAssociatedCustomersController extends dmEvaluationController {
    constructor(dmAssociatedCustomersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService) {
        super(dmAssociatedCustomersService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window, notificationService);
        this.stateName = $state.current.name;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dmAssociatedCustomersService = dmAssociatedCustomersService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.gridData = [];
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.selectedRelationIndex = 0;
        this.selectedRelation = {};
        this.selectMultipleRelation = false;
        this.dataService = dataService;
        this.todayDate = new Date();
        this.userData = this.dataService.getUser().getUserData();
        this.gridContainer = "dmAssociatedCustomers";
        if (this.userData.menuAccessMap.DMtsEvaluation659 && this.userData.menuAccessMap.DMtsEvaluation659.accessType == 'E' &&
            this.domain.dmData && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus === "WE" &&
            this.domain.screenViewOnly == false && this.hasTypeEditAccess()) {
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
        if (this.domain.dmData.customers && this.domain.dmData.customers.length > 0) {
            this.gridData = this.domain.dmData.customers;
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

        gridConfig.onContentReady = (e) => {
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
                e.component.columnOption("templateName", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("templateName", "allowEditing", true);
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
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.templateName,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                }
                            });
                        if (!self.relationIsScreenReadOnly && options.data.businessUnit == self.userData.businessUnit) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridTaskPlanTemplateFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE
                        },
                    ];
                }
                if (col.dataField === 'customerNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.customerNumber) {
                            container.append(`${options.data.customerNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.isScreenReadOnlyGrid && options.data.businessUnit == self.userData.businessUnit && !self.userData.restrictCustomer) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openCustomerFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.customerNumber,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.relationDataEdited = true;
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                        let customerNumber = lodash.get(e, 'event.target.value');
                                        options.setValue(customerNumber ? customerNumber.toUpperCase() : null);
                                    }
                                }
                            });
                        if (!self.isScreenReadOnlyGrid && options.data.businessUnit == self.userData.businessUnit && !self.userData.restrictCustomer) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCustomerFindForm(${options.rowIndex})">`;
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
            if ( e.oldData.customerNumber != e.newData.customerNumber ) {
                let customerNumber = e.newData.customerNumber;
                let siteId = e.oldData.siteId;
                self.getCustomerAndSite(customerNumber, siteId).then(customer => {
                    self.setAssociateFieldsFromCustomer(e.key, customer, !siteId);
                    d.resolve();
                });
            } else {
                d.resolve();
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            e.editorOptions.onKeyDown = (args) => {
                if (e.dataField == "siteId") {
                    if (args.event.keyCode == 9) {
                        e.row.data.siteId = args.event.target.value;
                        let d = $.Deferred();
                        e.cancel = d.promise();
                        let customerNumber = e.row.data.customerNumber;
                        let siteId = e.row.data.siteId;
                        self.getCustomerAndSite(customerNumber, siteId).then(customer => {
                            self.setAssociateFieldsFromCustomer(e.row.data, customer, !siteId);
                            d.resolve();
                        });
                    }
                }
            };

            e.editorOptions.onValueChanged = function (args) {
                $log.info('onValueChanged', args);
                if (e.dataField == "siteId") {
                    e.row.data.siteId = args.value;
                    self.domain.relationDataEdited = true;
                    let d = $.Deferred();
                    e.cancel = d.promise();
                    let customerNumber = e.row.data.customerNumber;
                    let siteId = e.row.data.siteId;
                    self.getCustomerAndSite(customerNumber, siteId).then(customer => {
                        self.setAssociateFieldsFromCustomer(e.row.data, customer, !siteId);
                        d.resolve();
                    });
                }
            };

            // if (e.dataField == "templateName") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.templateName = args.value;
            //         self.domain.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    setAssociateFieldsFromCustomer(row, customer, ignoreAssociatedSiteFields) {
        if (customer) {
            row.customerName = customer.customerName;
            row.customerPk = customer.customerPk;
            if (!ignoreAssociatedSiteFields) {
                row.institution = customer.institution;
                row.state = customer.state;
                row.address1 = customer.address1;
                row.address2 = customer.address2;
                row.address3 = customer.address3;
                row.address4 = customer.address4;
            } else {
                row.institution = null;
                row.state = null;
                row.address1 = null;
                row.address2 = null;
                row.address3 = null;
                row.address4 = null;
            }
            row.dateModified = this.dateToFrmtDate(this.todayDate);
            row.whoModified = this.userData.loginID;
        } else {
            row.customerName = null;
            row.customerPk = null;
            row.institution = null;
            row.state = null;
            row.address1 = null;
            row.address2 = null;
            row.address3 = null;
            row.address4 = null;
            row.dateModified = this.dateToFrmtDate(this.todayDate);
            row.whoModified = this.userData.loginID;
        }
    }

    openCustomerFindForm(index) {
        this.domain.findFormLoaded.tipcustomerfindform = true;
        this.timeout(() => {
            this.selectMultipleRelation = false;
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }
    customerFindFormGridClickOK(res) {
        angular.element('#customerQuery').modal('hide');
        this.gridData[this.selectedRelationIndex].customerNumber = res[0].customer;
        this.gridData[this.selectedRelationIndex].customerName = res[0].customerName;
        this.gridData[this.selectedRelationIndex].customerPk = res[0].customerPk;
        this.gridData[this.selectedRelationIndex].siteId = res[0].siteId;
        this.gridData[this.selectedRelationIndex].institution = res[0].institution;
        this.gridData[this.selectedRelationIndex].state = res[0].state;
        this.gridData[this.selectedRelationIndex].address1 = res[0].address1;
        this.gridData[this.selectedRelationIndex].address2 = res[0].address2;
        this.gridData[this.selectedRelationIndex].address3 = res[0].address3;
        this.gridData[this.selectedRelationIndex].address4 = res[0].address4;
        this.gridData[this.selectedRelationIndex].dateModified = this.dateToFrmtDate(this.todayDate);
        this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginID;
        this.domain.relationDataEdited = true;
    }
    openGridTaskPlanTemplateFindForm(index) {
        this.domain.findFormLoaded.tipcataskplantemplatefindform = true;
        this.timeout(() => {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                openCaTaskPlanTemplateFindForm(this, this.selectMultipleRelation);
            }
        }, 0);
    }

    caTaskPlanTemplateFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.templateName) {
            this.selectedRelation.templateName = selectedRow.templateName;
            this.selectedRelation.templateDesc = selectedRow.templateDesc;
            this.domain.relationDataEdited = true;
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "dmDocumentPk":   null,
            "customerNumber": null,
            "customerPk":     null,
            "customerName":   null,
            "whoModified":    null,
            "dateModified":   null,
            "siteId":         null,
            "institution":    null,
            "state":          null,
            "address1":       null,
            "address2":       null,
            "address3":       null,
            "address4":       null,
            //GDmCustomerRelPk:null,
            "businessUnit":   this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        //this.openGridTaskPlanTemplateFindForm(this.selectedRelationIndex);
        //this.openCustomerFindForm();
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
        let dataGrid = getGridInstance( this.gridContainer );
        dataGrid.saveEditData().then(() => {
            let dataToSave = [];
            let list = {
                "dmDocumentPk": this.gridData[this.selectedRelationIndex].dmDocumentPk,
                "customerPk":   this.gridData[this.selectedRelationIndex].customerPk,
                "siteId":       this.gridData[this.selectedRelationIndex].siteId,
                "businessUnit": this.userData.businessUnit,
                "customer":     this.gridData[this.selectedRelationIndex].customerNumber,
            };
            dataToSave.push(list);
            if (dataToSave.length > 0) {
                let params = {
                    "dmDocumentPk":      this.domain.dmData.dmRecord.dmDocumentPk,
                    "dmCustomerRelList": angular.copy(dataToSave)
                };
                if (params.dmDocumentPk > 0) {
                    this.dataService.updateSaveAssoCustRecord(params).then(data => {
                        if (data.data.message) {
                            let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            // let index = this.gridData.indexOf(this.selectedRelation);
                            // if(index != -1) {
                            //     this.gridData[index] = data.data.caTypeTaskPlanTempRelRecord;
                            // }
                            this.gridData[this.selectedRelationIndex].whoModified = this.userData.loginId,
                            this.gridData[this.selectedRelationIndex].dateModified = this.dateToFrmtDate(this.todayDate),
                            this.isCreatingNewRelation = false;
                            this.domain.relationDataEdited = false;
                            this.domain.makeDmCopy();
                            this.domain.dmData.customers = angular.copy(this.gridData);
                        }
                    });
                } else {
                    let warningMessage = this.vari[0].ENTER_VALID_TASK_PLAN_TEMPLATE;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_DOCUMENT_NUMBER;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        // let warningMessage = this.vari[0].NO_RECORD_FOUND;
        //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        let self = this;
        let params = {
            "GDmCustomerRelPk": 0,
            "dmDocumentPk":     self.domain.dmData.dmRecord.dmDocumentPk,
            "gCustomerPk":      self.gridData[self.selectedRelationIndex].gcustomerPk,
            "siteId":           self.gridData[self.selectedRelationIndex].siteId,
            "businessUnit":     self.userData.businessUnit,
            "whoModified":      self.userData.loginId,
            "dateModified":     self.dateToFrmtDate(self.todayDate)
        };

        this.dataService.deleteAssoCustRecord(params).then(data => {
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
            }
        }
    }

    getGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "dataType":  'string',
                "caption":   lang.CUSTOMER,
            },
            {
                "alignment":    'center',
                "dataField":    'customerName',
                "dataType":     'string',
                "caption":      lang.CUSTOMER_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'siteId',
                "dataType":  'string',
                "caption":   lang.SITE_ID,
            },
            {
                "alignment":    'center',
                "dataField":    'institution',
                "dataType":     'string',
                "caption":      lang.INSTITUTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'state',
                "dataType":     'string',
                "caption":      lang.STATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'address1',
                "dataType":     'string',
                "caption":      lang.ADDRESS_LINE_1,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'address2',
                "dataType":     'string',
                "caption":      lang.ADDRESS_LINE_2,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'address3',
                "dataType":     'string',
                "caption":      lang.ADDRESS_LINE_3,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'address4',
                "dataType":     'string',
                "caption":      lang.ADDRESS_LINE_4,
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
            }
        ];
        return columns;
    }

    getCustomerAndSite(customerNumber, siteId) {
        if (!customerNumber) {
            return Promise.resolve();
        }

        let params = {
            "customer":           customerNumber,
            "siteId":             siteId,
            "businessUnit":       this.userData.businessUnit,
            "siteIdSpecificSite": true
        };
        return this.dataService.getCustomerList(params)
            .then(result => result.data)
            .then(data => {
                return (data.customerList && data.customerList.length > 0) ? data.customerList[0] : null;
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

export default DmAssociatedCustomersController;