// LINT_TAG 7FA36E8047A52FC11AC299712E1CCA74BA4FD6F0729C4C8D8FFB5319D03E9DF6
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class SpecificCalibrationCriteriaController extends SpecificCalibrationController {
    constructor(specificCalibrationCriteriaService, dataService, $state, specificcalibrationdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super('specificCalibrationCriteria', dataService, specificcalibrationdomain, specificCalibrationCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.$scope = $scope;
        this.$compile = $compile;
        this.parentScope = $scope.$parent.$parent.vm;
        this.specificCalibrationCriteriaService = specificCalibrationCriteriaService;
        this.domain = specificcalibrationdomain;
        this.queryButton = false;
        this.ipSpecificCalibrationCriteriaGridContainer = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.ipSpecificCalibrationCriteriaGenericName = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;
        this.ipSpecificCalibrationCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        //this.screenIsViewOnly = this.domain.accessType != 'E';
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedCommodityRecord.businessUnit);
        }

        this.gridCanEdit = !this.screenIsViewOnly;

        this.loadData();
        this.gridClean = true;
        let self1 = this;

        $scope.$on('tip:logout', () => {
            $log.info("specificCalibrationCriteria tip:logout");
            self1.removeOrAddListeners(false);
            var doLogout = self1.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self1.logout(true);
            } else {
                self1.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self1.vari = self1.dataService.returnLanguage();
        });
        $scope.$on('COMMODITY_RECORD_CHANGED', function (event, arg) {
            self1.loadIpCommodityCommonCriteriaList();
        });
    }

    loadData() {
        this.loadIpCommodityCommonCriteriaList();
        this.ipSpecificCalibrationCriteriaGridConfig = this.specificCalibrationCriteriaSetGridConfig(this);
    }

    loadIpCommodityCommonCriteriaList() {
        if (this.domain.currentSelectedCommodityRecord) {
            let params = {
                "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedCommodityRecord.businessUnit,
            };
            this.specificCalibrationCriteriaService.getIpSpecificCalibrationCriteriaList(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("specificCalibrationRelWarningModal").modal("show");
                } else {
                    if (data.ipSpecificCalibrationCriteriaList) {
                        this.ipSpecificCalibrationCriteriaGridData = data.ipSpecificCalibrationCriteriaList;
                    } else {
                        this.ipSpecificCalibrationCriteriaGridData = [];
                    }
                    this.originalIpSpecificCalibrationCriteriaGridData = angular.copy(this.ipSpecificCalibrationCriteriaGridData);
                }
            });
        }
    }

    specificCalibrationCriteriaSetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.specificCalibrationCriteriaService.getCriteriaGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editable = false;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.enableAppearanceFocusedRow = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.gridCanEdit,
            "allowDeleting": this.gridCanEdit,
            "allowAdding":   this.gridCanEdit,
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow') {
                // if (e.dataField == 'critCode') {
                //     e.editorElement.addClass("uppercase");
                //     e.editorOptions.maxLength = 20;
                // }
                if (e.dataField == 'critCodeOrder') {
                    e.editorOptions.maxLength = 10;
                }
                if (e.dataField == 'operationCode') {
                    e.editorElement.addClass("uppercase");
                    e.editorElement.maxLength = 15;
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data.originatingBusinessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
            // } else {
            //     e.component.columnOption( "statusCode", "allowEditing", false );
            // }
        };
        gridConfig.onRowInserted = (e) => {
            this.gridClean = false;
        };
        gridConfig.onRowDeleted = (e) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdating = (e) => {
            e.newData.critCode = e.newData.critCode ? e.newData.critCode.toUpperCase() : null;
            if (e.newData.operationCode) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
        };
        gridConfig.onRowUpdated = (e) => {
            let defer = $.Deferred();
            this.saveRow(e.key, defer, e);
            e.cancel = defer.promise();
            this.gridClean = false;
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("critCode", "allowEditing", true);
            e.component.columnOption("operationCode", "allowEditing", true);
            e.component.columnOption("displayOrder", "allowEditing", true);
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.command == "edit") {
                var $links = e.cellElement.find(".dx-link");
                if (e.row.data.originatingBusinessUnit != this.userData.businessUnit) {
                    $links.filter(".dx-link-edit").remove();
                    $links.filter(".dx-link-delete").remove();
                }
            }

            if (e.rowType != "data" || !e.row.isEditing) {
                return;
            }
            if (e.column.dataField === 'critCode' && !e.row.inserted) {
                // e.component.columnOption( "StatusCode", "cssClass", 'readonly' );
                // e.component.columnOption("criteriaCode", "allowEditing", false);
            }

            // }
        };
        gridConfig.onRowInserting = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.critCode) {
                e.data.critCode = e.data.critCode ? e.data.critCode.toUpperCase() : null;
            }
            if (e.data.operationCode) {
                e.data.operationCode = e.data.operationCode ? e.data.operationCode.toUpperCase() : null;
            }
            let defer = $.Deferred();
            this.insertRow(e.data, defer, e);
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = (e) => {
            e.component.columnOption("critCode", "allowEditing", false);
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
            if (e.data.originatingBusinessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow(e.data, defer, e);
                e.cancel = defer.promise();
            }
        };

        gridConfig.customizeColumns = (columns, index) => {
            $.each(columns, function (i, col) {
                if (col.dataField === 'critCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.critCode) {
                            container.append(`${options.data.critCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openCommonCriteriaForm(true)"></i>`)(self.$scope));
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.critCode,
                                "maxLength": 20,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        let template = "";
                        template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCriteriaForm(true)">`;
                        template += `</i>`;
                        cellElement.append(self.$compile(template)(self.scope));
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_CRITERIA_CODE
                        },
                    ];
                }
            });
        };
        return gridConfig;
    }

    saveRow(row, defer, e) {
        let params = {
            "ipCommToCritPk": row.ipCommToCritPk ? row.ipCommToCritPk : 0,
            "commRefNum":     this.domain.currentSelectedCommodityRecord.commRefNum,
            "operationCode":  row.operationCode,
            "critCode":       row.critCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId
        };
        this.specificCalibrationCriteriaService.saveOrUpdateIpCommToCommonCriteria(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                if (data.message == "RELATION_EXIST") {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    row.critCode = "";
                } else if (data.message == "INVALID_CRITERIA") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                    row.critCode = "";
                } else if (data.message == "INVALID_OPERATION") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    row.operationCode = "";
                } else {
                    this.warningMessage = data.message;
                }
                defer.reject(true);
                angular.element("#specificCalibrationRelWarningModal").modal("show");
            } else {
                defer.resolve(false);
                this.loadIpCommodityCommonCriteriaList();
                getGridInstance(this.ipSpecificCalibrationCriteriaGridContainer).refresh();
            }
        });
    }

    insertRow(row, defer, e) {
        if (row && row.critCode) {
            let params = {
                "commRefNum":    this.domain.currentSelectedCommodityRecord.commRefNum,
                "operationCode": row.operationCode ? row.operationCode.toUpperCase() : "",
                "critCode":      row.critCode ? row.critCode.toUpperCase() : "",
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };

            this.specificCalibrationCriteriaService.saveOrUpdateIpCommToCommonCriteria(params).then(data => {
                $log.info('inserting row: ', data);
                if (data.message) {
                    if (data.message == "RELATION_EXIST") {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.critCode = "";
                    } else if (data.message == "INVALID_CRITERIA") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.critCode = "";
                    } else if (data.message == "INVALID_OPERATION") {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        row.operationCode = "";
                    } else {
                        this.warningMessage = data.message;
                    }
                    defer.reject(this.warningMessage);
                    angular.element("#specificCalibrationRelWarningModal").modal("show");
                } else {
                    defer.resolve();
                    this.loadIpCommodityCommonCriteriaList();
                    getGridInstance(this.ipSpecificCalibrationCriteriaGridContainer).refresh();
                    //         this.specificCalibrationCriteriaService.getIpCommToCommonCriteria( params2 ).then( data2 =>{
                    //             $log.info( 'getting full row data' );
                    //             let element = this.specificCalibrationCriteriaGridData.find( function ( item ) {
                    //                 return item.critCode == data2.critCode;
                    //             } );

                    //             element.critCode = data2.critCode;
                    //             element.description = data2.description;
                    //             element.critCodeOrder = data2.critCodeOrder;
                    //             element.revisedBy = data2.revisedBy;
                    //             element.dateRevised = data2.dateRevised;
                    //             element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    //             element.businessUnit = data2.businessUnit;

                    //             getGridInstance( this.ipSpecificCalibrationCriteriaGridContainer ).refresh();
                    //         } );
                }
            });
        } else {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            angular.element("#specificCalibrationRelWarningModal").modal("show");
            defer.reject(this.warningMessage);
        }
    }

    deleteRow(row, defer, e) {
        if (row) {
            let params = {
                "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                "critCode":     row.critCode,
                "businessUnit": row.businessUnit,
                "loginId":      this.userData.loginId
            };
            this.specificCalibrationCriteriaService.deleteIpCommToCommonCriteria(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#specificCalibrationRelWarningModal").modal("show");
                    defer.reject(this.warningMessage);

                    e.cancel();
                } else {
                    defer.resolve();
                }
            });
        } else {
            defer.reject();
            e.cancel();
        }
    }

    saveCriteria() {
        this.loadIpCommodityCommonCriteriaList();
        this.gridClean = true;
    }

    cancelCriteria() {
        this.ipSpecificCalibrationCriteriaGridData = angular.copy(this.originalIpSpecificCalibrationCriteriaGridData);
        this.gridClean = true;
    }

    openCommonCriteriaForm(isSingleSelection) {
        angular.element('#commonCriteriaQuery').modal('show');
        if (isSingleSelection) {
            this.fromGrid = true;
            openCommonCriteriaFindForm(this, "IP", false);
        } else {
            openCommonCriteriaFindForm(this, "IP", true);
        }
    }

    commonCriteriaFindFormGridClickOK(data) {
        angular.element('#commonCriteriaQuery').modal('hide');
        if (data) {
            if (this.fromGrid) {
                this.fromGrid = false;
                let defer = $.Deferred();
                let row = {};
                row.critCode = data[0].critCode;
                this.insertRow(row, defer, null);
            } else {
                this.insertMutipleRecords(data);
            }
        }
    }

    insertMutipleRecords(data) {
        let params = {
            "ipCommToCritList": []
        };
        for (var i = 0; i < data.length; i++) {
            let exists = false;
            for (var j = 0; j < this.ipSpecificCalibrationCriteriaGridData.length; j++) {
                exists = false;
                if (this.ipSpecificCalibrationCriteriaGridData[j].critCode == data[i].critCode) {
                    exists = true;
                    break;
                }
            }
            if (!exists) {
                var opToCrit = {
                    "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                    "critCode":     data[i].critCode,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.ipCommToCritList.push(opToCrit);
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element("#specificCalibrationRelWarningModal").modal("show");
                return;
            }
        }
        this.specificCalibrationCriteriaService.saveMultipleIpCommToCommonCriteria(params).then(data2 => {
            if (data2.message) {
                if (data2.message == "RELATION_EXIST") {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                } else if (data2.message == "INVALID_CRITERIA") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                } else if (data2.message == "INVALID_OPERATION") {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                } else {
                    this.warningMessage = data2.message;
                }
                angular.element("#specificCalibrationRelWarningModal").modal("show");
            } else {
                this.loadIpCommodityCommonCriteriaList();
                getGridInstance(this.ipSpecificCalibrationCriteriaGridContainer).refresh();
            }
        });
    }
}

export default SpecificCalibrationCriteriaController;