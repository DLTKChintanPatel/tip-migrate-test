// LINT_TAG D3DCC723BB9504D977114AEFECF0614FBEB925E2234EA497A68CAEF2933BEA77
'use strict';
import $log from 'hlog';
import programToNotificationRelationController from '../programToNotificationRelation.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class programToNotificationRelationFormViewController extends programToNotificationRelationController {
    constructor(programToNotificationRelationFormViewService, dataService, $state, programtonotificationrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('programToNotificationRelationFormView', dataService, programtonotificationrelationdomain, programToNotificationRelationFormViewService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = programtonotificationrelationdomain;
        this.programToNotificationRelationFormViewService = programToNotificationRelationFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.programToNotificationRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.programCodeNcrApprovalData && this.domain.programCodeNcrApprovalData.length > 0) {
            this.programToNotificationRelationGridData = this.domain.programCodeNcrApprovalData;
        } else if (this.domain.selectedProgram) {
            // this.loadProgramToNcrApprovalData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLoginIdFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.programToNotificationRelationGridData = self.domain.programCodeNcrApprovalData;
            if (self.programToNotificationRelationGridData && self.programToNotificationRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.programToNotificationRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#programToNotificationRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("programToNotificationRelationFormView tip:logout");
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

    loadProgramToNcrApprovalData() {
        let params = {
            "programCode":  this.domain.selectedProgram.programCode,
            "businessUnit": this.domain.selectedProgram.businessUnit
        };
        return this.dataService.getProgramToNotificationList(params).then(data =>{
        //return this.dataService.getCommonRelationList(param).then(data => {
            $log.info("getCommonCriteria:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#programToNotificationRelWarningModal').modal('show');
            } else {
                //this.programToNotificationRelationGridData = angular.copy(this.domain.selectedProgram.gDepartmentToAprovalsList);loginIdList
                //this.programToNotificationRelationGridData = data.data.gtProgramToLoginList;
                this.domain.selectedProgram.programCode = this.domain.selectedProgram.programCode;
                this.domain.selectedProgram.programDesc = this.domain.selectedProgram.programDesc;
                this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
                let param = {
                    "businessUnit": this.domain.selectedProgram.businessUnit
                };
                return this.dataService.getLoginIdList(param).then(res=>{
                    if (!data.data.message) {
                        for (var i = 0;i < data.data.gtProgramToLoginList.length;i++) {
                            for (var j = 0;j < res.data.loginIdList.length;j++) {
                                if (data.data.gtProgramToLoginList[i].loginid == res.data.loginIdList[j].loginId) {
                                    //this.programToNotificationRelationGridData.push(res.data.loginIdList);
                                    var alist = angular.merge(data.data.gtProgramToLoginList[i], res.data.loginIdList[j]);
                                    this.programToNotificationRelationGridData.push(alist);
                                    //data.data.gtProgramToLoginList[i]=data.data.gtProgramToLoginList[i].concat(res.data.loginIdList[j]);
                                    //this.programToNotificationRelationGridData = data.data.gtProgramToLoginList[i].concat(res.data.loginIdList[j]);
                                }
                            }
                        }
                    }
                });
            }
        });
        //this.programToNotificationRelationGridData = angular.copy(this.domain.selectedProgram.gDepartmentToAprovalsList);
        // this.domain.selectedProgram.programCode = this.domain.selectedProgram.programCode;
        // this.domain.selectedProgram.departcode = this.domain.selectedProgram.deptCode;
        // this.domain.selectedProgram.businessUnit = this.domain.selectedProgram.businessUnit;
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.domain.selectedProgram.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "programCode":      this.domain.selectedProgram.programCode,
            "isNew":            true,
            "loginid":          ""
        };
        this.programToNotificationRelationGridData.push(params);
        this.selectedRelationIndex = this.programToNotificationRelationGridData.length - 1;
        this.selectedRelation = this.programToNotificationRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLoginIdRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoNcrApprovalRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = angular.copy(this.selectedRelation);
        this.dataService.deleteGtProgramToLoginRel(params).then(data => {
            if (!data.data.success && data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#programToNotificationRelWarningModal').modal('show');
            } else {
                this.programToNotificationRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.programToNotificationRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.programToNotificationRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.programToNotificationRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                // this.domain.programCodeList
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLoginIdRelation() {
        if (this.isNullOrEmptyString(this.selectedRelation.loginid)) {
            this.warningMessage = this.vari[0].INVALID_LOGINID;
            angular.element('#programToNotificationRelWarningModal').modal('show');
            return;
        }

        if (this.programToNotificationRelationGridData.map(item => {
            return item.loginid;
        }).indexOf(this.selectedRelation.loginid) != this.programToNotificationRelationGridData.map(item => {
            return item.loginid;
        }).lastIndexOf(this.selectedRelation.loginid)) {
            this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST;
            angular.element('#programToNotificationRelWarningModal').modal('show');
            return;
        }

        getGridInstance(this.gridListContainer).saveEditData();
        this.saveProgramToNcrApprovalRel(this.programToNotificationRelationGridData);
    }

    saveProgramToNcrApprovalRel(resp) {
        this.newRec = this.selectedRelationIndex;
        //let param = angular.copy(this.domain.selectedProgram);
        // param.deptNumber = this.programToNotificationRelationGridData;
        //param.gDepartmentToAprovalsList = this.programToNotificationRelationGridData;
        let param = {
            "programCode":             this.domain.selectedProgram.programCode,
            "gtProgramToLoginRequest": angular.copy(resp),
            "businessUnit":            this.userData.businessUnit
        };

        return this.dataService.saveUpdateProgramToLoginRelList(param).then(data => {
            $log.info("saveDmCategoryData:", data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#programToNotificationRelWarningModal').modal('show');
            } else {
                this.relationDataEdited = false;
                this.relationNewRecord = false;
                this.programToNotificationRelationGridData = data.data.gtProgramToLoginList;
                // let params = {
                //     "programCode":  this.domain.selectedProgram.programCode,
                //     "businessUnit": this.domain.selectedProgram.businessUnit
                // };
                // return this.dataService.getProgramToNotificationList(params).then(data1=>{
                //     if (data1.data.message) {
                //         this.warningMessage = this.getVariMessage(data1.data.message);
                //         this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                //     } else {
                //         let param1 = {
                //             "businessUnit": this.domain.selectedProgram.businessUnit
                //         };
                //         return this.dataService.getLoginIdList(param1).then(res=>{
                //             if (!res.data.message) {
                //                 for (var i = 0;i < data1.data.gtProgramToLoginList.length;i++) {
                //                     for (var j = 0;j < res.data.loginIdList.length;j++) {
                //                         if (data1.data.gtProgramToLoginList[i].loginid == res.data.loginIdList[j].loginId) {
                //                             //this.programToNotificationRelationGridData.push(res.data.loginIdList);
                //                             var alist = angular.merge(data1.data.gtProgramToLoginList[i], res.data.loginIdList[j]);
                //                             this.programToNotificationRelationGridData.push(alist);
                //                             //data.data.gtProgramToLoginList[i]=data.data.gtProgramToLoginList[i].concat(res.data.loginIdList[j]);
                //                             //this.programToNotificationRelationGridData = data.data.gtProgramToLoginList[i].concat(res.data.loginIdList[j]);
                //                         }
                //                     }
                //                 }
                //             }
                //         });
                //     }
                // });
                // DDD 1/25/19: Lint says unreachble code hence commented
                // this.domain.programCodeList[this.selectedProgramIndex].gDepartmentToAprovalsList = this.programToNotificationRelationGridData;
            }
        });
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.programToNotificationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToNotificationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToNotificationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.programToNotificationRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToNotificationRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.programToNotificationRelationFormViewService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.screenIsViewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.programToNotificationRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.programToNotificationRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.programToNotificationRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.programToNotificationRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.programToNotificationRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.programToNotificationRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'loginid') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.loginid) {
                            container.append(`${options.data.loginid} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly ) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" style="padding:5px 5px; cursor: pointer " ng-click="vm.openGridloginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "inputAttr": {
                                    'style': "text-transform: lowercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toLowerCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOGIN_ID
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "loginid") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.loginid = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.selectedRelationIndex = index;
        this.gridDataCopyBeforeInserting = angular.copy(this.programToNotificationRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLoginIdFindForm = false;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');

        this.multiSelectLoginIdFindForm = true;
        openLoginIdFindForm(this, true, true);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.multiSelectLoginIdFindForm) {
            this.saveProgramToDmApprovalRelMul(data);
        } else {
            let exist = false;
            for (let j = 0; j < this.programToNotificationRelationGridData.length; j++) {
                if (data[0].loginId === this.programToNotificationRelationGridData[j].loginid) {
                    exist = true;
                    break;
                } else {
                    exist = false;
                }
            }
            if (!exist) {
                this.programToNotificationRelationGridData[this.selectedRelationIndex].loginid = data[0].loginId;
                this.programToNotificationRelationGridData[this.selectedRelationIndex].businessUnit = this.userData.businessUnit;
                this.programToNotificationRelationGridData[this.selectedRelationIndex].programCode = this.domain.selectedProgram.programCode;
                this.programToNotificationRelationGridData[this.selectedRelationIndex].origBusinessUnit =  data[0].businessUnit;
                this.programToNotificationRelationGridData[this.selectedRelationIndex].firstname =  data[0].firstName;
                this.programToNotificationRelationGridData[this.selectedRelationIndex].lastname =  data[0].lastName;
                this.relationDataEdited = true;
                this.relationNewRecord = true;
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST;
                angular.element('#programToNotificationRelWarningModal').modal('show');
            }
        }
    }
    //Find Form End
    saveProgramToDmApprovalRelMul(data) {
        if (data.length == 0) {
            return;
        }

        let exist = data.some(item => this.programToNotificationRelationGridData.some(item2 => item2.loginid == item.loginId));
        if (exist) {
            this.warningMessage = this.vari[0].DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST;
            angular.element('#programToNotificationRelWarningModal').modal('show');
            return;
        }

        let relationList = [];
        data.forEach(function(element) {
            let relationRecord = {
                "loginid":          element.loginId,
                "lastname":         element.lastName,
                "firstname":        element.firstName,
                "programCode":      this.domain.selectedProgram.programCode,
                "businessUnit":     this.userData.businessUnit,
                "origBusinessUnit": element.businessUnit,
                "isNew":            true
            };
            relationList.push(relationRecord);
        });
        this.saveProgramToNcrApprovalRel(relationList);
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
}

export default programToNotificationRelationFormViewController;