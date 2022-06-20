// LINT_TAG 4C6916DAB4AFFA025820FF5E6A66A79B3E7EB412B98E6FF93FDC1FC8FBDC8B49
'use strict';
import $log from 'hlog';
import ImSetupController from '../imSetup.controller';
import { openNotificationTemplateFindForm } from '../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';

class ValidationController extends ImSetupController {
    constructor(dataService, $state, imSetupDomain, $stateParams, $q, $scope, $location, $timeout, imSetupService, messageDialogBoxService, $compile) {
        super("validation", imSetupService, dataService, $state, imSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.imSetupService = imSetupService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.stockRoomLocationValidate =
        this.domain.currentSelectedRecord.stockRoomLocationValidate = this.domain.currentSelectedRecord.stockRoomLocationValidate || "O";
        this.olnvOptions = [ 'O', 'L', 'N', 'V' ];
        this.$compile = $compile;
        this.updatingIndex = -1;
        this.gridContainer = 'imSetupExcludedLocationGridContainer';
        this.genericName = 'imSetupExcludedLocationGenericName';
        this.gridConfig = this.getGridConfig();
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.matlOverConsNotifTemplate = template.description;
        }
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'TCM');
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.imSetupService.excludedLocationGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": self.isFieldReadOnly() ? "none" : 'multiple'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onCellClick = (e) => {
            if (self.isFieldReadOnly()) {
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                e.component.columnOption("locateCode", "allowEditing", true);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'locateCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.locateCode) {
                            container.append(`${options.data.locateCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (!self.isFieldReadOnly()) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.locateCode,
                                "maxLength": 60,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.data.locateCode = e.value ? e.value.toUpperCase() : "";
                                }
                            });
                        if (!self.isFieldReadOnly()) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 25px" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    deleteLocationCode() {
        let dataGrid = getGridInstance(this.gridContainer);
        let allSelectedLocation = dataGrid.getSelectedRowsData();

        allSelectedLocation.forEach(row => {
            let index = this.domain.excludedLocationGridData.findIndex(item => item === row);
            this.domain.excludedLocationGridData.splice(index, 1);
        });

        if (this.domain.excludedLocationGridData.length > 0) {
            this.selectRow(0);
        }
    }

    addLocationCode() {
        let newLocation = {
            "locateCode": null
        };
        this.domain.excludedLocationGridData.push(newLocation);
        this.selectRow(this.domain.excludedLocationGridData.length - 1);
    }

    insertMultipleLocationCode() {
        angular.element('#locationQuery').modal('show');
        this.selectMultipleLocation = true;
        let findFormParams = {};
        openLocationFindForm(this, findFormParams, this.selectMultipleLocation);
    }

    openLocationCodeFindForm(index) {
        this.selectRow(index);
        angular.element('#locationQuery').modal('show');
        this.selectMultipleLocation = false;
        this.updatingIndex = index;
        let findFormParams = {};
        openLocationFindForm(this, findFormParams, this.selectMultipleLocation);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal('hide');
        if (this.selectMultipleLocation == false) {
            this.domain.excludedLocationGridData[this.updatingIndex] = selectedRows[0];
        } else {
            selectedRows.forEach(row => {
                this.domain.excludedLocationGridData.push(row);
            });
        }
    }

    selectRow(index) {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRowsByIndexes(index);
        this.scrollToSelectedListRow(dataGrid, index);
    }
}

export default ValidationController;
