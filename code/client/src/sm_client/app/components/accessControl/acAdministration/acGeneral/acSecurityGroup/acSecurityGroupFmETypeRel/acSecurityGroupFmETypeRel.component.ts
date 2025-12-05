'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SecGrpToFmeTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToFmeTypeRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupFmeTypeRelService } from './acSecurityGroupFmETypeRel.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-fme-type-rel',
    templateUrl: './acSecurityGroupFmETypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupFmeTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy{
    acSecurityGroupFmETypeRelService: AcSecurityGroupFmeTypeRelService;
    secGrpToFmeTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    domain: AcSecurityGroupDomain;
    fmeTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    continueModel: any[];
    newRec: number;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToFmeTypeGridComponent') secGrpToFmeTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupFmETypeRelService : AcSecurityGroupFmeTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupFmeTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupFmETypeRelService = acSecurityGroupFmETypeRelService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToFmeTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToFmeTypeRelationGridData();
        }
        this.fmeTypeList = [];
        this.getFmeTypeList().then(data => {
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
                self.loadSecGrpToFmeTypeRelationGridData();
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

    loadSecGrpToFmeTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.acSecurityGroupFmETypeRelService.getSecGrpToFmeTypeRelList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToFmeTypeRelationGridData = data.securityGrpToFmeTypeRelList ? data.securityGrpToFmeTypeRelList : [];
                this.disableDeleteButton = (this.secGrpToFmeTypeRelationGridData.length == 0);
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToFmeTypeRelationGridData);
                this.secGrpToFmeTypeGridComponent.getGridInstance().refresh();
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
            "gsecToFmeTypePk": 0
        };
        this.secGrpToFmeTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToFmeTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToFmeTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToFmeTypeGridComponent.getGridInstance();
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
        let params:SecGrpToFmeTypeRelSaveRequestDTO = {
            "secGrpToFmeTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToFmeTypeRelList.push(this.selectedRelation);
        this.acSecurityGroupFmETypeRelService.updateSecGrpToFmeTypeRel(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToFmeTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToFmeTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToFmeTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToFmeTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToFmeTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToFmeTypeRelationGridData = data.securityGrpToFmeTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToFmeTypeRelationGridData);
                this.secGrpToFmeTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        this.saveSecGrpToFmeTypeRel(data);
    }

    rowCancelChanges() {
        this.loadSecGrpToFmeTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = self.acSecurityGroupFmETypeRelService.getListGridColumns(this.vari[0]);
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
                self.selectedRelation = self.secGrpToFmeTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToFmeTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToFmeTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToFmeTypeGridComponent.getGridInstance().repaint();
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("fmeType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("fmeType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToFmeTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            let index = self.secGrpToFmeTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToFmeTypePk = e.data.gsecToFmeTypePk;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "fmeType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.fmeType = args.value;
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
                if (col.dataField === 'fmeType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.fmeTypeList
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
        let obj = this.fmeTypeList.find(item => item.type == row.fmeType);
        row.fmeTypeDesc = obj ? obj.typeDesc : "";
    }

    saveSecGrpToFmeTypeRel(data) {
        this.newRec = this.selectedRelationIndex;
        let params: SecGrpToFmeTypeRelSaveRequestDTO = {
            "secGrpToFmeTypeRelList": [],
            "securityGroup":          "",
            "businessUnit":           this.userData.businessUnit
        };
        let exists = false;
        for (let i = 0; i < data.length; i++) {
            if (data[i].fmeType) {
                exists = this.gridDataCopyBeforeInserting.some(x => x.fmeType && x.fmeType == data[i].fmeType && this.relationNewRecord);
                if (!exists) {
                    let secGrpToFmeTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToFmeTypeRel.gsecToFmeTypePk = this.oldRecord.gsecToFmeTypePk ? this.oldRecord.gsecToFmeTypePk : 0;
                    params.secGrpToFmeTypeRelList.push(secGrpToFmeTypeRel);
                    params.isDeleting = false;
                } else {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_FME_TYPE_REL_EXIST"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToFmeTypePk == 0) {
                        this.setParamOnError();
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_FME_TYPE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.acSecurityGroupFmETypeRelService.updateSecGrpToFmeTypeRel(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_FME_TYPE") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToFmeTypePk != 0) {
                            this.loadSecGrpToFmeTypeRelationGridData();
                        }
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.disableDeleteButton = false;
                    this.secGrpToFmeTypeRelationGridData = data.securityGrpToFmeTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToFmeTypeRelationGridData);
                    this.secGrpToFmeTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getFmeTypeList() {
        let params = {
            "typeIdentifier": "FmeType",
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.acSecurityGroupFmETypeRelService.getActiveTypeList(params)).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeTypeList = data.objectList;
                this.fmeTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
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

