// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { UIRouter } from '@uirouter/angular';
import { ProgramToNcrApprovalRelationResultService } from './programToNcrApprovalRelationResult.service';
import { ProgramToNcrApprovalRelationDomain } from '../programToNcrApprovalRelation.domain';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';


@Component({
    selector: 'program-to-ncr-approval-relation-form-view',
    templateUrl: './programToNcrApprovalRelationResult.html'
})
export class ProgramToNcrApprovalRelationResult extends BaseComponentController implements OnInit, OnDestroy {
    programToNcrApprovalRelationResultService: ProgramToNcrApprovalRelationResultService;
    dataService: DataService;
    domain: ProgramToNcrApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    newProgramToNcrApprovalRelationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;
    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    programToNcrApprovalRelationGridData: any;
    selectedRelationIndex: number;
    selectedRelation: any;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectLoginIdFindForm: boolean;
    newRec: number;
    continueModel: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: {};
    selectedRelationCopy: any;
    LocationGridkey: any;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(programToNcrApprovalRelationResultService: ProgramToNcrApprovalRelationResultService,
            programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("programToNcrApprovalRelationResult", tipSharedService.dataService, tipSharedService.uiRouter, programToNcrApprovalRelationDomain, tipSharedService);

        this.programToNcrApprovalRelationResultService = programToNcrApprovalRelationResultService;
        this.domain = programToNcrApprovalRelationDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        var self = this;
        $scope.$on('PROGRAM_CODE_CHANGED', function (event, arg) {
            self.programToNcrApprovalRelationGridData = self.domain.programCodeNcrApprovalData;
            if (self.programToNcrApprovalRelationGridData && self.programToNcrApprovalRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        if ( this.domain.selectedProgram ) {
            this.loadProgramToNcrApprovalData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLoginIdFindForm = false;
        this.newRec = 0;
        this.continueModel = [];
        this.programToNcrApprovalRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
    }
    gridListContainer(gridListContainer: any) {
        throw new Error('Method not implemented.');
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(): boolean {
        // Add your validations here
        return false;
    }

    loadProgramToNcrApprovalData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "programCode":  this.domain.selectedProgram.programCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProgramNcrApprovalData(params)
            .then(data => {
                $log.info('programNcrApprovalData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#programToNcrApprovalRelWarningModal').modal('show');
                } else {
                    if (data.data.programNcrApprovalData) {
                        this.domain.programCodeNcrApprovalData = data.data.programNcrApprovalData;
                    } else {
                        this.domain.programCodeNcrApprovalData = [];
                    }
                    this.programToNcrApprovalRelationGridData = this.domain.programCodeNcrApprovalData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addLoginIdlRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":   this.userData.businessUnit,
            "businessUnit":       this.userData.businessUnit,
            "ncProgramToLoginPk": 0
        };
        this.programToNcrApprovalRelationGridData.push(params);
        this.selectedRelationIndex = this.programToNcrApprovalRelationGridData.length - 1;
        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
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
        let params = {
            "ncProgramToLoginPk": this.selectedRelation.ncProgramToLoginPk,
            "programCode":        this.domain.selectedProgram.programCode,
            "queryLbu":           this.domain.usingChildren,
            "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProgram.businessUnit : this.userData.businessUnit,

        };
        this.dataService.deleteProgramToNcrApprovalCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#programToNcrApprovalRelWarningModal').modal('show');
            } else {
                this.programToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.programToNcrApprovalRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.programToNcrApprovalRelationGridData = data.data.programNcrApprovalData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLoginIdRelation() {
        let data = [];
        let param = {
            "ncProgramToLoginPk": this.selectedRelation.ncProgramToLoginPk,
            "loginid":            this.selectedRelation.loginid ? this.selectedRelation.loginid : null,
            "businessUnit":       this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLoginIdFindForm) {
            this.saveProgramToNcrApprovalRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.programToNcrApprovalRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.programToNcrApprovalRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.programToNcrApprovalRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.programToNcrApprovalRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.programToNcrApprovalRelationResultService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.programToNcrApprovalRelationGridData && self.programToNcrApprovalRelationGridData.length > 0) {
                if (keys.length == 0 && !self.newRec) {
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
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
                self.selectedRelationIndex = self.programToNcrApprovalRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.programToNcrApprovalRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!(e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.programToNcrApprovalRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            if (!self.relationDataEdited) {
                self.selectedRelationCopy = angular.copy(self.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.programToNcrApprovalRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.ncProgramToLoginPk = e.data.ncProgramToLoginPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.programToNcrApprovalRelationGridData);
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
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridloginIdFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.loginid,
                                "maxLength": 8,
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
    $compile(arg0: string) {
        throw new Error('Method not implemented.');
    }
    scope(scope: any): any {
        throw new Error('Method not implemented.');
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.programToNcrApprovalRelationGridData);
        this.oldRecord = this.LocationGridkey;

        this.multiSelectLoginIdFindForm = false;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');

        this.multiSelectLoginIdFindForm = true;
        openLoginIdFindForm(this, true);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.multiSelectLoginIdFindForm) {
            this.saveProgramToNcrApprovalRel(data);
        } else {
            this.LocationGridkey.loginid = data[0].loginId;
            this.LocationGridkey.firstname = data[0].firstName;
            this.LocationGridkey.lastname = data[0].lastName;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateRevised = this.getCurrentDate();
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }
    //Find Form End

    saveProgramToNcrApprovalRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params = {
            "ncProgramToLoginRel": [],
            "programCode":         null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].loginId ? data[i].loginId : data[i].loginid) {
                exists = false;
                let loginId = data[i].loginId ? data[i].loginId : data[i].loginid;
                for (var j = 0; j < this.programToNcrApprovalRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLoginIdFindForm && this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == loginId)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLoginIdFindForm && this.programToNcrApprovalRelationGridData[j].loginid == loginId) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ProgramNcrApprovalRel = {
                        "ncProgramToLoginPk": data[i].ncProgramToLoginPk ? data[i].ncProgramToLoginPk : 0,
                        "programCode":        this.domain.selectedProgram.programCode,
                        "loginid":            loginId,
                        "whoModified":        this.userData.loginId,
                        "dateModified":       this.getCurrentDate(),
                        "businessUnit":       this.userData.businessUnit,
                        "origBusinessUnit":   this.userData.businessUnit,
                    };
                    params.ncProgramToLoginRel.push(ProgramNcrApprovalRel);
                    params.oldRecordKey = this.oldRecord.ncProgramToLoginPk ? this.oldRecord.ncProgramToLoginPk : 0;
                } else {
                    let warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_TO_LOGIN_ID_REL_EXIST");
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                        });
                    if (data[i].ncProgramToLoginPk != 0) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    break;
                }
                params.programCode = this.domain.selectedProgram.programCode;
            } else {
                exists = true;
                let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(() => {
                        this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                    });
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProgram.businessUnit : this.userData.businessUnit;
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveProgramToNcrApprovalCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_LOGIN_ID") {
                        let warningMessage = this.getVariMessage("ENTER_VALID_LOGIN_ID");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                            });
                    } else {
                        let warningMessage = this.getVariMessage(result.data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => {
                                this.setFocusOnAParticularCellOfGrid(this.selectedRelationIndex, this.gridListContainer, "loginid", this.timeout);
                            });
                    }
                } else {
                    if (this.multiSelectLoginIdFindForm) {
                        this.multiSelectLoginIdFindForm = false;
                    }
                    this.programToNcrApprovalRelationGridData = result.data.programNcrApprovalData;
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }
    timeout(selectedRelationIndex: any, gridListContainer: any, arg2: string, timeout: any) {
        throw new Error('Method not implemented.');
    }

    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
    dateToFrmtDate(currentDate: Date): Date {
        throw new Error('Method not implemented.');
    }


    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }
}
