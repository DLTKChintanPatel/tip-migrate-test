// LINT_TAG 8A2D1C60422DBBDEDC8D80A70173FBAFD69D04D9781F33402B0652E638460CAD
'use strict';
import $log from 'hlog';
import factoryToDispositionRelationController from '../factoryToDispositionRelation.controller';
import { openStandardDispositionFindForm } from '../../../../../common/standardDispositionFindForm/standardDispositionFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class factoryToDispositionRelationResultController extends factoryToDispositionRelationController {
    constructor(factoryToDispositionRelationResultService, dataService, $state, factorytodispositionrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('factoryToDispositionRelationResult', dataService, factorytodispositionrelationdomain, factoryToDispositionRelationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = factorytodispositionrelationdomain;
        this.factoryToDispositionRelationResultService = factoryToDispositionRelationResultService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryToDispositionRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        this.disableDeleteButton = false;

        if (this.domain.factoryDispositionData) {
            this.factoryToDispositionRelationGridData = this.domain.factoryDispositionData;
            if (this.domain.factoryDispositionData.length == 0) {
                this.disableDeleteButton = true;
            }
        } else if (this.domain.selectedFactory) {
            this.loadFactoryToDispositionData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectDispCommentFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.factoryToDispositionRelationGridData = self.domain.factoryDispositionData;
            if (self.factoryToDispositionRelationGridData && self.factoryToDispositionRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.factoryToDispositionRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.getDispNotesData(self.selectedRelation);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#factoryToDispCommentRelWarningModal').modal('show');
            }
        });

        //let isAttachmentViewOnly = this.domain.screenIsViewOnly || this.disableDeleteButton;
        this.dispCommentAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.dispCommentAttachSettings);

        $scope.$on('tip:logout', () => {
            $log.info("factoryToDispositionRelationResult tip:logout");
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

    loadFactoryToDispositionData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "factoryCode":  this.domain.selectedFactory.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryDispCommentsData(params)
            .then(data => {
                $log.info('factoryDispositionData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#factoryToDispCommentRelWarningModal').modal('show');
                } else {
                    if (data.data.factoryDispositionData && data.data.factoryDispositionData.length > 0) {
                        this.domain.factoryDispositionData = data.data.factoryDispositionData;
                        this.disableDeleteButton = false;
                    } else {
                        this.domain.factoryDispositionData = [];
                        this.disableDeleteButton = true;
                    }
                    this.factoryToDispositionRelationGridData = this.domain.factoryDispositionData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addDispCommentRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "ncStdDspToFctPk":  0
        };
        this.factoryToDispositionRelationGridData.push(params);
        this.selectedRelationIndex = this.factoryToDispositionRelationGridData.length - 1;
        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteDispCommentRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoDIspCommentRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "ncStdDspToFctPk": this.selectedRelation.ncStdDspToFctPk,
            "factoryCode":     this.domain.selectedFactory.factoryCode,
            "queryLbu":        this.domain.usingChildren,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,

        };
        this.dataService.deleteFactoryToDispositionComment(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#factoryToDispCommentRelWarningModal').modal('show');
            } else {
                this.factoryToDispositionRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.factoryToDispositionRelationGridData.length > 0) {
                    this.disableDeleteButton = false;
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.factoryToDispositionRelationGridData = data.data.factoryDispositionData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDispCommentRelation() {
        let data = [];
        let param = {
            "ncStdDspToFctPk": 0,
            "uniquesn":        this.selectedRelation.uniquesn ? this.selectedRelation.uniquesn : 0,
            "shortDesc":       this.selectedRelation.shortDesc,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDispCommentFindForm) {
            this.saveFactoryToDispositionRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.factoryToDispositionRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToDispositionRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.factoryToDispositionRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToDispositionRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
            this.getDispNotesData(this.selectedRelation);
        }
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.factoryToDispositionRelationResultService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": 'vm.gridcanedit',
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.factoryToDispositionRelationGridData && self.factoryToDispositionRelationGridData.length > 0) {
                if (keys.length == 0 && !self.newRec) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.factoryToDispositionRelationGridData[self.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes(self.newRec);
                }
            } else {
                self.selectedRelation = null;
                self.disableDeleteButton = true;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.factoryToDispositionRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.factoryToDispositionRelationGridData[self.selectedRelationIndex];
                self.getDispNotesData(self.selectedRelation);
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (e.selectedRowsData.length > 0) {
                if (e.selectedRowsData[0].businessUnit != self.userData.businessUnit) {
                    self.disableDeleteButton = true;
                    e.component.columnOption("shortDesc", "allowEditing", false);
                } else {
                    self.disableDeleteButton = false;
                    e.component.columnOption("shortDesc", "allowEditing", false);
                }
            } else {
                this.disableDeleteButton = true;
                e.component.columnOption("shortDesc", "allowEditing", false);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((self.domain.screenIsViewOnly) || (e.data && e.data.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("shortDesc", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("shortDesc", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.factoryToDispositionRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.factoryToDispositionRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncStdDspToFctPk = e.data.ncStdDspToFctPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.factoryToDispositionRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'shortDesc') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.shortDesc) {
                            container.append(`${options.data.shortDesc} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridStandardDispositionFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.shortDesc,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridStandardDispositionFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_DISP_COMMENT
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "shortDesc") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.shortDesc = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridStandardDispositionFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.OperationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.factoryToDispositionRelationGridData);
        this.oldRecord = this.OperationGridkey;

        this.multiSelectDispCommentFindForm = false;
        angular.element('#dispositionDataQuery').modal('show');
        openStandardDispositionFindForm(this, false);
    }

    openStandardDispositionFindForm() {
        angular.element('#dispositionDataQuery').modal('show');

        this.multiSelectDispCommentFindForm = true;
        openStandardDispositionFindForm(this, true);
    }

    standardDispositionFindFormGridClickOK(data) {
        angular.element('#dispositionDataQuery').modal('hide');
        if (this.multiSelectDispCommentFindForm) {
            this.saveFactoryToDispositionRel(data);
        } else {
            this.OperationGridkey.shortDesc = data[0].shortDesc;
            this.OperationGridkey.whoModified = this.userData.loginId;
            this.OperationGridkey.dateModified = this.getCurrentDate();
            this.OperationGridkey.businessUnit = this.userData.businessUnit;
            this.OperationGridkey.origBusinessUnit = data[0].businessUnit;
            this.dispCommentNotes = data.memoText;
            this.dispCommentAttachSettings.attachmentGrp = data[0].attachmentGrp;
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveFactoryToDispositionRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gFactoryDispositionRel": [],
            "factoryCode":            null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].shortDesc) {
                exists = false;
                for (var j = 0; j < this.factoryToDispositionRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectDispCommentFindForm && this.gridDataCopyBeforeInserting[j].shortDesc && (this.gridDataCopyBeforeInserting[j].shortDesc == data[i].shortDesc)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectDispCommentFindForm && this.factoryToDispositionRelationGridData[j].shortDesc == data[i].shortDesc) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var FactoryDispRel = {
                        "ncStdDspToFctPk":  0,
                        "factoryCode":      this.domain.selectedFactory.factoryCode,
                        "uniquesn":         data[i].uniquesn,
                        "shortDesc":        data[i].shortDesc,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                        // "attachmentGrp": this.selectedRelation.attachmentGrp,
                        // "memoText": this.dispCommentNotes,
                        // "textEdited": this.selectedRelation.textEdited
                    };
                    params.gFactoryDispositionRel.push(FactoryDispRel);
                    params.oldRecordKey = this.oldRecord.ncStdDspToFctPk ? this.oldRecord.ncStdDspToFctPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_DISP_COMMENT_REL_EXIST;
                    angular.element('#factoryToDispCommentRelWarningModal').modal('show');
                    if (data[i].ncStdDspToFctPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDispCommentFindForm = false;
                    }
                }
                params.factoryCode = this.domain.selectedFactory.factoryCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DISP_COMMENT;
                angular.element('#factoryToDispCommentRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveFactoryToDispComment(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_DISP_COMMENT") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DISP_COMMENT;
                        angular.element('#factoryToDispCommentRelWarningModal').modal('show');
                        if (this.oldRecord.ncStdDspToFctPk != 0) {
                            this.loadFactoryToDispositionData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#factoryToDispCommentRelWarningModal').modal('show');
                    }
                } else {
                    if (this.multiSelectDispCommentFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDispCommentFindForm = false;
                    }
                    // this.selectedRelation.textEdited = false;
                    this.factoryToDispositionRelationGridData = result.data.factoryDispositionData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

    getDispNotesData(data) {
        if (data) {
            this.dispCommentAttachSettings.attachmentGrp = data.attachmentGrp;
            this.dispCommentAttachSettings.businessUnit = data.origBusinessUnit;
            this.dispCommentNotes = data.memoText;
        } else {
            this.dispCommentAttachSettings.attachmentGrp = 0;
            this.dispCommentNotes = '';
        }
    }

    /*Since it is read only

    // updateText() {
    //     if (this.relationDataEdited == false) {
    //         this.selectedRelationCopy = angular.copy(this.selectedTaskCode);
    //     }
    //     this.selectedRelation.memoText = this.dispCommentNotes;
    //     this.selectedRelation.textEdited = true;
    //     this.relationDataEdited = true;
    // }

    // saveAttachments(grp) {
    //     if (this.relationDataEdited == false) {
    //         this.selectedRelationCopy = angular.copy(this.selectedTaskCode);
    //     }
    //     this.selectedRelation.attachmentGrp = grp;
    //     this.relationDataEdited = true;
    // }

    */
}

export default factoryToDispositionRelationResultController;