'use strict';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import { AcSecurityGroupSprTypeRelService } from './acSecurityGroupSprTypeRel.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { map } from "rxjs/operators";
import { SecGrpToSprTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToSprTypeRelSaveRequestDTO.model';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';

@Component({
    selector: 'ac-security-group-spr-type-rel',
    templateUrl: './acSecurityGroupSprTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupSprTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy{
    domain: AcSecurityGroupDomain;
    acSecurityGroupSprTypeRelService: AcSecurityGroupSprTypeRelService;
    angularDataService: AngularDataService;
    secGrpToSprTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    sprTypeList: any[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    messageDialogBoxService: MessageDialogBoxService;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    @ViewChild('secGrpToSprTypeGridComponent') secGrpToSprTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;
    selectedRow: any;

    constructor(acSecurityGroupSprTypeRelService : AcSecurityGroupSprTypeRelService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupSprTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupSprTypeRelService = acSecurityGroupSprTypeRelService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToSprTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        this.acSecurityGroupComponent = acSecurityGroupComponent;

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToSprTypeRelationGridData();
        }
        this.sprTypeList = [];
        this.getSprTypeList();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToSprTypeRelationGridData();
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

    loadSecGrpToSprTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToSprTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToSprTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToSprTypeRelList) {
                        this.secGrpToSprTypeRelationGridData = data.securityGrpToSprTypeRelList;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToSprTypeRelationGridData);
                    this.secGrpToSprTypeGridComponent.getGridInstance().refresh();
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
            "gsecToSprTypePk": 0
        };
        this.secGrpToSprTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToSprTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToSprTypeGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    deleteSecurityGroupRelation() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.modelClickYes();
                }
            });
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params : SecGrpToSprTypeRelSaveRequestDTO = {
            "secGrpToSprTypeRelList": [],
            "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":           this.userData.businessUnit,
            "isDeleting":             true
        };
        params.secGrpToSprTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToSprTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToSprTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToSprTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToSprTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.secGrpToSprTypeRelationGridData = data.securityGrpToSprTypeRelList;
                this.secGrpToSprTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToSprTypeRel(data);
        }
    }

    rowCancelChanges() {
        if (this.selectedRelation.gsecToSprTypePk == 0) {
            this.secGrpToSprTypeRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.secGrpToSprTypeRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = this.secGrpToSprTypeGridComponent.getGridInstance();
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.secGrpToSprTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupSprTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToSprTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToSprTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToSprTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("sprType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("sprType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToSprTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            }
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToSprTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToSprTypePk = e.data.gsecToSprTypePk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToSprTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }
            self.selectedRelationIndex = e.row.rowIndex;
            self.selectedRow = self.secGrpToSprTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "sprType" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.sprType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if ( e.dataField == "allowCreate" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowEdit" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowView" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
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
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'sprType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.sprTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'typeCode',
                        "displayExpr": 'typeCode'
                    };
                }
            } );
        };

        return gridConfig;
    }

    dataModified(edited, newRecord) {
        this.relationDataEdited = edited;
        this.relationNewRecord = newRecord;
    }

    updateDesc(row) {
        for (var i = 0; i < this.sprTypeList.length ; i++) {
            if (row.sprType == this.sprTypeList[i].typeCode) {
                row.sprTypeDesc = this.sprTypeList[i].typeDesc;
                break;
            } else {
                row.sprTypeDesc = "";
            }
        }
    }

    saveSecGrpToSprTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params:SecGrpToSprTypeRelSaveRequestDTO = {
            "secGrpToSprTypeRelList": [],
            "securityGroup":          "",
            "businessUnit":           this.userData.businessUnit
        };
        var exists = true;
        for (var i = 0; i < data.length; i++) {
            if (data[i].sprType) {
                 exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].sprType && (this.gridDataCopyBeforeInserting[j].sprType == data[i].sprType) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToSprTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToSprTypeRel.gsecToSprTypePk = this.oldRecord.gsecToSprTypePk ? this.oldRecord.gsecToSprTypePk : 0;
                    secGrpToSprTypeRel.whoModified = this.userData.loginId;
                    secGrpToSprTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToSprTypeRelList.push(secGrpToSprTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_SPR_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToSprTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_SPR_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToSprTypeRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_SPR_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_SPR_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToSprTypePk != 0) {
                            this.loadSecGrpToSprTypeRelationGridData();
                        }
                    } else {
                        let warningMessage = result.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.multiSelectFindForm = false;
                    }
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.secGrpToSprTypeRelationGridData = result.securityGrpToSprTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToSprTypeRelationGridData);
                    this.secGrpToSprTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getSprTypeList() {
        let params = {
            "typeIdentifier": "SprType",   //Must be same as class name in java domain
            "businessUnit":   this.userData.businessUnit
        };
        this.angularDataService.getActiveTypeList(params).pipe(map(response => response.body ))
        .subscribe(result => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', result );
                if ( result.message ) {
                    let warningMessage = result.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.sprTypeList = result.objectList;
                    this.sprTypeList.sort((a, b) => (a.typeCode > b.typeCode) ? 1 : -1);
                }
            } );
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    getCurrentDate() {
        let currentDate:any = new Date();
        currentDate = dateToFrmtDate(currentDate);
        return currentDate;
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
