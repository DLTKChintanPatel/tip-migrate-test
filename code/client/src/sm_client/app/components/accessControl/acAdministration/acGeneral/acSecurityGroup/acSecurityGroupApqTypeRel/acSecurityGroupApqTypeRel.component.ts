'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetActiveTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getActiveTypeListRequestDTO.model";
import { SecGrpRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpRelListRequestDTO.model";
import { SecGrpToApqTypeRelSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/secGrpToApqTypeRelSaveRequestDTO.model";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { firstValueFrom } from "../../../../../../utils/observableUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../../../../baseComponent.controller";
import MessageDialogBoxService from "../../../../../messageDialogBox/messageDialogBox.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AcSecurityGroupComponent } from "../acSecurityGroup.component";
import { AcSecurityGroupDomain } from "../acSecurityGroup.domain";
import { AcSecurityGroupApqTypeRelService } from "./acSecurityGroupApqTypeRel.service";

@Component({
    selector: 'ac-security-group-apq-type-rel',
    templateUrl: './acSecurityGroupApqTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ],    
})
export class AcSecurityGroupApqTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    acSecurityGroupApqTypeRelService: AcSecurityGroupApqTypeRelService;
    secGrpToApqTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    domain: AcSecurityGroupDomain;
    apqTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToApqTypeGridComponent') secGrpToApqTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupApqTypeRelService : AcSecurityGroupApqTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupApqTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.acSecurityGroupApqTypeRelService = acSecurityGroupApqTypeRelService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.domain = acSecurityGroupDomain;
        this.secGrpToApqTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToApqTypeRelationGridData();
        }
        this.apqTypeList = [];
        this.getApqTypeList().then(data => {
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
                self.loadSecGrpToApqTypeRelationGridData();
            }
            self.relationDataEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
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

    loadSecGrpToApqTypeRelationGridData() {
        let params: SecGrpRelListRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupApqTypeRelService.getSecGrpToApqTypeRelList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList ? data.securityGrpToApqTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToApqTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToApqTypeRelationGridData);
                this.secGrpToApqTypeGridComponent.getGridInstance().refresh();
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
            "gsecToApqTypePk": 0
        };
        this.secGrpToApqTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToApqTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToApqTypeGridComponent.getGridInstance();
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
        let params: SecGrpToApqTypeRelSaveRequestDTO = {
            "secGrpToApqTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToApqTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupApqTypeRelService.updateSecGrpToApqTypeRel(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToApqTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToApqTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToApqTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToApqTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToApqTypeRelationGridData);
                this.secGrpToApqTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        this.saveSecGrpToApqTypeRel(data);
    }

    rowCancelChanges() {
        this.loadSecGrpToApqTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = self.acSecurityGroupApqTypeRelService.getListGridColumns(this.vari[0]);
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
                self.selectedRelation = self.secGrpToApqTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToApqTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToApqTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToApqTypeGridComponent.getGridInstance().repaint();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("apqType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("apqType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToApqTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToApqTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToApqTypePk = e.data.gsecToApqTypePk;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "apqType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.apqType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if (e.dataField == "allowCreate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                    }
                    self.dataModified(true, false);
                };
            }
            if (e.dataField == "allowEdit") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                    }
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
                if (col.dataField === 'apqType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.apqTypeList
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
        let obj = this.apqTypeList.find(item => item.type == row.apqType);
        row.apqTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToApqTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params: SecGrpToApqTypeRelSaveRequestDTO = {
            "secGrpToApqTypeRelList": [],
            "securityGroup":          "",
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].apqType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.apqType && x.apqType == data[i].apqType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToApqTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToApqTypeRel.gsecToApqTypePk = this.oldRecord.gsecToApqTypePk ? this.oldRecord.gsecToApqTypePk : 0;
                    params.secGrpToApqTypeRelList.push(secGrpToApqTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_APQ_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToApqTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_APQ_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupApqTypeRelService.updateSecGrpToApqTypeRel(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_APQ_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToApqTypePk != 0) {
                            this.loadSecGrpToApqTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToApqTypeRelationGridData = data.securityGrpToApqTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToApqTypeRelationGridData);
                    this.secGrpToApqTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getApqTypeList() {
        let params: GetActiveTypeListRequestDTO = {
            "typeIdentifier": "ApqType",
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.acSecurityGroupApqTypeRelService.getActiveTypeList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqTypeList = data.objectList;
                this.apqTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
            }
        });
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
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

