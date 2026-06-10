'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SecGrpToCmTypeRelDTO } from "src/sm_client/app/common/dataservice/dto/secGrpToCmTypeRelDTO.model";
import { SecGrpToCmTypeRelSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpToCmTypeRelSaveRequestDTO.model";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { firstValueFrom } from "../../../../../../utils/observableUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../../../../baseComponent.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AcSecurityGroupComponent } from "../acSecurityGroup.component";
import { AcSecurityGroupDomain } from "../acSecurityGroup.domain";
import { AcSecurityGroupCmTypeRelService } from "./acSecurityGroupCmTypeRel.service";
import { SecGrpRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpRelListRequestDTO.model";
import { GetActiveTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getActiveTypeListRequestDTO.model";

@Component({
    selector: 'ac-security-group-cm-type-rel',
    templateUrl: './acSecurityGroupCmTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupCmTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    acSecurityGroupCmTypeRelService: AcSecurityGroupCmTypeRelService;
    secGrpToCmTypeRelationGridData: SecGrpToCmTypeRelDTO[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    domain: AcSecurityGroupDomain;
    cmTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    continueModel: any[];
    newRec: number;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToCmTypeGridComponent') secGrpToCmTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupCmTypeRelService : AcSecurityGroupCmTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupCmTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupCmTypeRelService = acSecurityGroupCmTypeRelService;
        this.secGrpToCmTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.gridListContainer = 'gridListContainer';
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToCmTypeRelationGridData();
        }
        this.cmTypeList = [];
        this.getCmTypeList().then(data => {
            this.gridListConfig = this.getListGridConfigs();
        });
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.continueModel = [];
        this.newRec = 0;
        var self = this;

        super.activate();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToCmTypeRelationGridData();
            }
            self.relationDataEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
                this.changeAccessType();
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    loadSecGrpToCmTypeRelationGridData() {
        let params: SecGrpRelListRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupCmTypeRelService.getSecGrpToCmTypeRelList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList ? data.securityGrpToCmTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToCmTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCmTypeRelationGridData);
                this.secGrpToCmTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params: SecGrpToCmTypeRelDTO = {
            "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":    this.userData.businessUnit,
            "denyCreate":      "T",
            "denyViewEdit":    "F",
            "allowCreate":     "F",
            "allowEdit":       "F",
            "allowView":       "F",
            "allowClose":      "F",
            "gsecToCmTypePk": 0
        };
        this.secGrpToCmTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToCmTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToCmTypeGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteSecurityGroupRelation() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: SecGrpToCmTypeRelSaveRequestDTO = {
            "secGrpToCmTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToCmTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupCmTypeRelService.updateSecGrpToCmTypeRel(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToCmTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToCmTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToCmTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCmTypeRelationGridData);
                this.secGrpToCmTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.secGrpToCmTypeRelationGridData[this.selectedRelationIndex]);
        data.push(param);
        this.saveSecGrpToCmTypeRel(data);
    }

    rowCancelChanges() {
        this.newRec = 0;
        this.loadSecGrpToCmTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = self.acSecurityGroupCmTypeRelService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToCmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToCmTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToCmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToCmTypeGridComponent.getGridInstance().repaint();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("cmType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("cmType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToCmTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToCmTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToCmTypePk = e.data.gsecToCmTypePk;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "cmType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.cmType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if (e.dataField == "allowCreate") {
                if(self.domain.currentSelectedRecord.allowDenyCmType && self.domain.currentSelectedRecord.allowDenyCmType=='D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                        self.dataModified(true, false);
                    };
                }
            }
            if (e.dataField == "allowEdit") {
                if(self.domain.currentSelectedRecord.allowDenyCmType && self.domain.currentSelectedRecord.allowDenyCmType=='D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                        self.dataModified(true, false);
                    };
                }
            }
            if (e.dataField == "allowView") {
                if(self.domain.currentSelectedRecord.allowDenyCmType && self.domain.currentSelectedRecord.allowDenyCmType=='D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        e.row.data.allowView = args.value == true ? 'T' : 'F';
                        self.dataModified(true, false);
                    };
                }
            }
            if ( e.dataField == "allowClose" ) {
                if(self.domain.currentSelectedRecord.allowDenyCmType && self.domain.currentSelectedRecord.allowDenyCmType=='D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function ( args ) {
                        e.row.data.allowClose = args.value == true ? 'T' : 'F';
                        self.dataModified(true, false);
                    };
                }
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'cmType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.cmTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'type',
                        "displayExpr": 'type'
                    };
                }
            });
        };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    updateDesc(row) {
        let obj = this.cmTypeList.find(item => item.type == row.cmType);
        row.cmTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToCmTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params: SecGrpToCmTypeRelSaveRequestDTO = {
            "secGrpToCmTypeRelList": [],
            "securityGroup":          "",
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].cmType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.cmType && x.cmType == data[i].cmType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToCmTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToCmTypeRel.gsecToCmTypePk = this.oldRecord.gsecToCmTypePk ? this.oldRecord.gsecToCmTypePk : 0;
                    params.secGrpToCmTypeRelList.push(secGrpToCmTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CM_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToCmTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_CM_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupCmTypeRelService.updateSecGrpToCmTypeRel(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_CM_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToCmTypePk != 0) {
                            this.loadSecGrpToCmTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCmTypeRelationGridData);
                    this.secGrpToCmTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getCmTypeList() {
        let params: GetActiveTypeListRequestDTO = {
            "typeIdentifier": "CmType",
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.acSecurityGroupCmTypeRelService.getActiveTypeList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmTypeList = data.objectList;
                this.cmTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
            }
        });
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    changeAccessType() {
        if(this.domain.currentSelectedRecord.allowDenyCmType == 'D') {
            this.secGrpToCmTypeRelationGridData.forEach(row => {
                row.allowCreate = 'F';
                row.allowClose = 'F';
                row.allowView = 'F';   
                row.allowEdit = 'F'; 
            });
        
            let params:SecGrpToCmTypeRelSaveRequestDTO = {
                "secGrpToCmTypeRelList": this.secGrpToCmTypeRelationGridData,
                "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
                "businessUnit":           this.userData.businessUnit
            };

            this.acSecurityGroupCmTypeRelService.updateSecGrpToCmTypeRel(params).subscribe(data => {
                if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.secGrpToCmTypeRelationGridData = data.securityGrpToCmTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCmTypeRelationGridData);
                    this.secGrpToCmTypeGridComponent.getGridInstance().refresh();
                }
            });
        } 
    } 

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType == "stateChange" && this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        }
        return true;
    }  
}
