'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SecGrpToAmTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToAmTypeRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupAmTypeRelService } from './acSecurityGroupAmTypeRel.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ac-security-group-am-type-rel',
    templateUrl: './acSecurityGroupAmTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ],    
})
export class AcSecurityGroupAmTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy{
    domain: AcSecurityGroupDomain;
    acSecurityGroupAmTypeRelService: AcSecurityGroupAmTypeRelService;
    angularDataService: AngularDataService;
    secGrpToAmTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    activeAuditTypeList: any[];
    activeInactiveAuditTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToAmTypeGridComponent') secGrpToAmTypeGridComponent:GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupAmTypeRelService : AcSecurityGroupAmTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupAmTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupAmTypeRelService = acSecurityGroupAmTypeRelService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.userData = this.angularDataService.getUser().getUserData();

        this.secGrpToAmTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToAmTypeRelationGridData();
        }
        this.activeAuditTypeList = [];
        this.activeInactiveAuditTypeList = [];
        this.getAmTypeList().then(data =>{
            this.gridListConfig = this.getListGridConfigs();
        });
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
                self.loadSecGrpToAmTypeRelationGridData();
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

    loadSecGrpToAmTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToAmTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToAmTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToAmTypeRelList) {
                        this.secGrpToAmTypeRelationGridData = data.securityGrpToAmTypeRelList;
                        this.updateActiveInactiveAuditTypeList();
                    } else {
                        this.secGrpToAmTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToAmTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToAmTypeRelationGridData);
                    this.secGrpToAmTypeGridComponent.getGridInstance().refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "securityGroup":  this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":   this.userData.businessUnit,
            "denyCreate":     "T",
            "denyViewEdit":   "F",
            "allowCreate":    "F",
            "allowEdit":      "F",
            "allowView":      "F",
            "gsecToAmTypePk": 0,
            "auditTypeCode":  ""
        };
        this.secGrpToAmTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToAmTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToAmTypeGridComponent.getGridInstance();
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
        let params: SecGrpToAmTypeRelSaveRequestDTO = {
            "secGrpToAmTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToAmTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToAmTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToAmTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToAmTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToAmTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToAmTypeRelationGridData = data.securityGrpToAmTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToAmTypeRelationGridData);
                this.secGrpToAmTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToAmTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.gsecToAmTypePk == 0) {
        //     this.secGrpToAmTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToAmTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToAmTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToAmTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupAmTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToAmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToAmTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToAmTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToAmTypeGridComponent.getGridInstance().repaint();
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("auditTypeCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("auditTypeCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToAmTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToAmTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToAmTypePk = e.data.gsecToAmTypePk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToAmTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            // if (!e.row) {
            //     return;
            // }
            // self.selectedRelationIndex = e.row.rowIndex;
            // self.selectedRow = self.secGrpToAmTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "auditTypeCode" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.auditTypeCode = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };

                if (e.value != null) {
                    if (e.value == "" || this.activeAuditTypeList.map(item => item.auditTypeCode).indexOf(e.value) != -1) {
                        e.editorOptions.dataSource = this.activeAuditTypeList;
                    } else {
                        let auditTypeListWithCurrentAuditType = lodash.cloneDeep(this.activeAuditTypeList);
                        let currentAuditType = this.activeInactiveAuditTypeList.filter(item => item.auditTypeCode == e.value)[0];
                        auditTypeListWithCurrentAuditType.push(currentAuditType);
                        e.editorOptions.dataSource = auditTypeListWithCurrentAuditType;
                    }
                }
            }
            if ( e.dataField == "allowCreate" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowCreate = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowCreate = e.row.data.allowCreate;
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                        self.selectedRelation.allowEdit = 'T';
                    }
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowEdit" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowEdit = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowEdit = e.row.data.allowEdit;
                    if (self.selectedRelation.allowCreate == 'T') {
                        e.row.data.allowEdit = 'T';
                        self.selectedRelation.allowEdit = 'T';
                    }
                    self.dataModified(true, false);
                };
            }
            if ( e.dataField == "allowView" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowView = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowView = e.row.data.allowView;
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
                if (col.dataField === 'auditTypeCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.activeInactiveAuditTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'auditTypeCode',
                        "displayExpr": 'auditTypeCode'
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
        for (var i = 0; i < this.activeAuditTypeList.length ; i++) {
            if (row.auditTypeCode == this.activeAuditTypeList[i].auditTypeCode) {
                row.amTypeDesc = this.activeAuditTypeList[i].typeDesc;
                break;
            } else {
                row.amTypeDesc = "";
            }
        }
    }

    saveSecGrpToAmTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params: SecGrpToAmTypeRelSaveRequestDTO = {
            "secGrpToAmTypeRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].auditTypeCode) {
                exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].auditTypeCode && (this.gridDataCopyBeforeInserting[j].auditTypeCode == data[i].auditTypeCode) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToAmTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToAmTypeRel.gsecToAmTypePk = this.oldRecord.gsecToAmTypePk ? this.oldRecord.gsecToAmTypePk : 0;
                    secGrpToAmTypeRel.whoModified = this.userData.loginId;
                    secGrpToAmTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToAmTypeRelList.push(secGrpToAmTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_AM_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToAmTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_AM_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToAmTypeRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_AM_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_AM_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToAmTypePk != 0) {
                            this.loadSecGrpToAmTypeRelationGridData();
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
                    this.disableDeleteButton = false;
                    this.secGrpToAmTypeRelationGridData = result.securityGrpToAmTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToAmTypeRelationGridData);
                    this.secGrpToAmTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getAmTypeList() {
        let params = {
            "typeIdentifier": "AmType",   //Must be same as class name in java domain
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getActiveTypeList(params).pipe(map(response => response.body )))
            .then( result => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', result );
                if ( result.message ) {
                    let warningMessage = result.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.activeAuditTypeList = result.objectList.map(item => {
                        return { "auditTypeCode": item.auditTypeCode, "typeDesc": item.typeDesc };
                    });
                    this.activeAuditTypeList.sort((a, b) => (a.auditTypeCode > b.auditTypeCode) ? 1 : -1);
                    this.updateActiveInactiveAuditTypeList();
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

    updateActiveInactiveAuditTypeList() {
        let list = this.activeAuditTypeList.map(item => {
            return { "auditTypeCode": item.auditTypeCode, "typeDesc": item.typeDesc };
        });
        list = list.concat(this.secGrpToAmTypeRelationGridData.map(item => {
            return { "auditTypeCode": item.auditTypeCode, "typeDesc": item.amTypeDesc };
        }));
        this.activeInactiveAuditTypeList = list.filter((item, index) => {
            return list.map(item => item.auditTypeCode).indexOf(item.auditTypeCode) == index;
        });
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
