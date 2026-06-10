'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SecGrpToRskTypeRelSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpToRskTypeRelSaveRequestDTO.model";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { firstValueFrom } from "../../../../../../utils/observableUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../../../../baseComponent.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AcSecurityGroupComponent } from "../acSecurityGroup.component";
import { AcSecurityGroupDomain } from "../acSecurityGroup.domain";
import { AcSecurityGroupRskTypeRelService } from "./acSecurityGroupRskTypeRel.service";

@Component({
    selector: 'ac-security-group-rsk-type-rel',
    templateUrl: './acSecurityGroupRskTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupRskTypeRelComponent  extends BaseComponentController implements OnInit, OnDestroy{
    acSecurityGroupRskTypeRelService: AcSecurityGroupRskTypeRelService;
    secGrpToRskTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    domain: AcSecurityGroupDomain;
    rskTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    continueModel: any[];
    newRec: number;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToRskTypeGridComponent') secGrpToRskTypeGridComponent:GridComponent;
    selectedRelationIndex: any;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupRskTypeRelService : AcSecurityGroupRskTypeRelService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupRskTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.acSecurityGroupRskTypeRelService = acSecurityGroupRskTypeRelService;
        this.secGrpToRskTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToRskTypeRelationGridData();
        }
        this.rskTypeList = [];
        this.getRskTypeList().then(data => {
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
                self.loadSecGrpToRskTypeRelationGridData();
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

    loadSecGrpToRskTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupRskTypeRelService.getSecGrpToRskTypeRelList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToRskTypeRelationGridData = data.securityGrpToRskTypeRelList ? data.securityGrpToRskTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToRskTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToRskTypeRelationGridData);
                this.secGrpToRskTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":   this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":    this.userData.businessUnit,
            "denyCreate":      "T",
            "denyViewEdit":    "F",
            "allowCreate":     "F",
            "allowEdit":       "F",
            "allowView":       "F",
            "allowClose":      "F",
            "gsecToRskTypePk": 0
        };
        this.secGrpToRskTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToRskTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToRskTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid =  this.secGrpToRskTypeGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteSecurityGroupRelation() {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params:SecGrpToRskTypeRelSaveRequestDTO = {
            "secGrpToRskTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToRskTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupRskTypeRelService.updateSecGrpToRskTypeRel(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToRskTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToRskTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToRskTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToRskTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToRskTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToRskTypeRelationGridData = data.securityGrpToRskTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToRskTypeRelationGridData);
                this.secGrpToRskTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        this.saveSecGrpToRskTypeRel(data);
    }

    rowCancelChanges() {
        this.loadSecGrpToRskTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = self.acSecurityGroupRskTypeRelService.getListGridColumns(this.vari[0]);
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
                self.selectedRelation = self.secGrpToRskTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToRskTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToRskTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToRskTypeGridComponent.getGridInstance().repaint();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("rskType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("rskType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToRskTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToRskTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToRskTypePk = e.data.gsecToRskTypePk;
            }

            if( this.domain.currentSelectedRecord.allowDenyRskType == 'D') {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                     e.cancel = true;
                } 
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "rskType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.rskType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if (e.dataField == "allowCreate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if (e.dataField == "allowEdit") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if (e.dataField == "allowView") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    e.row.data.allowClose = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'rskType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.rskTypeList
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
        let obj = this.rskTypeList.find(item => item.type == row.rskType);
        row.rskTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToRskTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params:SecGrpToRskTypeRelSaveRequestDTO = {
            "secGrpToRskTypeRelList": [],
            "securityGroup":          "",
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].rskType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.rskType && x.rskType == data[i].rskType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToRskTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToRskTypeRel.gsecToRskTypePk = this.oldRecord.gsecToRskTypePk ? this.oldRecord.gsecToRskTypePk : 0;
                    params.secGrpToRskTypeRelList.push(secGrpToRskTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_RSK_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToRskTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_RSK_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupRskTypeRelService.updateSecGrpToRskTypeRel(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_RSK_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToRskTypePk != 0) {
                            this.loadSecGrpToRskTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToRskTypeRelationGridData = data.securityGrpToRskTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToRskTypeRelationGridData);
                    this.secGrpToRskTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getRskTypeList() {
        let params = {
            "typeIdentifier": "RskType",
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.acSecurityGroupRskTypeRelService.getActiveTypeList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskTypeList = data.objectList;
                this.rskTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
            }
        });
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    changeAccessType() {
        if(this.domain.currentSelectedRecord.allowDenyRskType == 'D') {
            this.secGrpToRskTypeRelationGridData.forEach(row => {
                row.allowCreate = 'F';
                row.allowClose = 'F';
                row.allowView = 'F';   
                row.allowEdit = 'F'; 
            });
        
            let params:SecGrpToRskTypeRelSaveRequestDTO = {
                "secGrpToRskTypeRelList": this.secGrpToRskTypeRelationGridData,
                "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
                "businessUnit":           this.userData.businessUnit
            };

            this.acSecurityGroupRskTypeRelService.updateSecGrpToRskTypeRel(params).subscribe(data => {
                if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.secGrpToRskTypeRelationGridData = data.securityGrpToRskTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToRskTypeRelationGridData);
                    this.secGrpToRskTypeGridComponent.getGridInstance().refresh();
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

