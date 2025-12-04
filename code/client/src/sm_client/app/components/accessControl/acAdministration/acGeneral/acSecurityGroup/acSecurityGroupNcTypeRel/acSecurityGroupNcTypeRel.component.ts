'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SecGrpToNcTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToNcTypeRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupNcTypeRelService } from './acSecurityGroupNcTypeRel.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-nc-type-rel',
    templateUrl: './acSecurityGroupNcTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupNcTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupNcTypeRelService: AcSecurityGroupNcTypeRelService;
    angularDataService: AngularDataService;
    secGrpToNcTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    ncTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToNcTypeGridComponent') secGrpToNcTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;
    
    constructor(acSecurityGroupNcTypeRelService : AcSecurityGroupNcTypeRelService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupNcTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupNcTypeRelService = acSecurityGroupNcTypeRelService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToNcTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToNcTypeRelationGridData();
        }
        this.ncTypeList = [];
        this.getNcTypeList().then(data =>{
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
                self.loadSecGrpToNcTypeRelationGridData();
            }
            self.relationDataEdited = false;
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup) {
                if(!this.checkDuplicateNcType()) {
                    self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
                    this.changeAccessType();
                }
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

    loadSecGrpToNcTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToNcTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToNcTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToNcTypeRelList) {
                        this.secGrpToNcTypeRelationGridData = data.securityGrpToNcTypeRelList;
                    } else {
                        this.secGrpToNcTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToNcTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToNcTypeRelationGridData);
                    this.secGrpToNcTypeGridComponent.getGridInstance().refresh();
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
            "allowClose":     "F",
            "gsecToNcTypePk": 0
        };
        this.secGrpToNcTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToNcTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToNcTypeGridComponent.getGridInstance();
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
        let params:SecGrpToNcTypeRelSaveRequestDTO = {
            "secGrpToNcTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToNcTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToNcTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToNcTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToNcTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToNcTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToNcTypeRelationGridData = data.securityGrpToNcTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToNcTypeRelationGridData);
                this.secGrpToNcTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToNcTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.gsecToNcTypePk == 0) {
        //     this.secGrpToNcTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToNcTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToNcTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToNcTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupNcTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToNcTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToNcTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToNcTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToNcTypeGridComponent.getGridInstance().repaint();
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("ncType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("ncType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToNcTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToNcTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToNcTypePk = e.data.gsecToNcTypePk;
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {

            if ( e.dataField == "ncType" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.ncType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }
            if ( e.parentType == 'dataRow' && e.dataField == "allowCreate" ) {
                if(lodash.get(self, 'domain.currentSelectedRecord.allowDenyNcType') === 'D'){
                    e.editorOptions.readOnly = true;
                } else {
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
            }
            if ( e.parentType == 'dataRow' && e.dataField == "allowEdit" ) {
                if(lodash.get(self, 'domain.currentSelectedRecord.allowDenyNcType') === 'D'){
                    e.editorOptions.readOnly = true;
                } else {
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
            }
            if ( e.dataField == "allowView" ) {
                if(lodash.get(self, 'domain.currentSelectedRecord.allowDenyNcType') === 'D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function ( args ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.allowView = args.value == true ? 'T' : 'F';
                        self.selectedRelation.allowView = e.row.data.allowView;
                        self.dataModified(true, false);
                    };
                }
            }
            if ( e.dataField == "allowClose" ) {
                if(lodash.get(self, 'domain.currentSelectedRecord.allowDenyNcType') === 'D'){
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function ( args ) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data.allowClose = args.value == true ? 'T' : 'F';
                        self.selectedRelation.allowClose = e.row.data.allowClose;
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
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'ncType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.ncTypeList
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
        for (var i = 0; i < this.ncTypeList.length ; i++) {
            if (row.ncType == this.ncTypeList[i].typeCode) {
                row.ncTypeDesc = this.ncTypeList[i].typeDesc;
                break;
            } else {
                row.ncTypeDesc = "";
            }
        }
    }

    saveSecGrpToNcTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params: SecGrpToNcTypeRelSaveRequestDTO = {
            "secGrpToNcTypeRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].ncType) {
                 exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].ncType && (this.gridDataCopyBeforeInserting[j].ncType == data[i].ncType) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToNcTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToNcTypeRel.gsecToNcTypePk = this.oldRecord.gsecToNcTypePk ? this.oldRecord.gsecToNcTypePk : 0;
                    secGrpToNcTypeRel.whoModified = this.userData.loginId;
                    secGrpToNcTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToNcTypeRelList.push(secGrpToNcTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_NC_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToNcTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToNcTypeRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_NC_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_NC_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToNcTypePk != 0) {
                            this.loadSecGrpToNcTypeRelationGridData();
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
                    this.secGrpToNcTypeRelationGridData = result.securityGrpToNcTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToNcTypeRelationGridData);
                    this.secGrpToNcTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getNcTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getNcTypeListForCodeMaintenance(params).pipe(map(response => response.body ))).
            then( result => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', result );
                if ( result.message ) {
                    let warningMessage = result.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncTypeList = result.ncTypeList;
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

    changeAccessType() {
        if(this.domain.currentSelectedRecord.allowDenyNcType == 'D') {
            this.secGrpToNcTypeRelationGridData.forEach(row => {
                row.allowCreate = 'F';
                row.allowClose = 'F';
                row.allowView = 'F';   
                row.allowEdit = 'F'; 
            });
        
            let params:SecGrpToNcTypeRelSaveRequestDTO = {
                "secGrpToNcTypeRelList": this.secGrpToNcTypeRelationGridData,
                "securityGroup":          this.domain.currentSelectedRecord.securityGroup,
                "businessUnit":           this.userData.businessUnit
            };

            this.angularDataService.updateSecGrpToNcTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.secGrpToNcTypeRelationGridData = data.securityGrpToNcTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToNcTypeRelationGridData);
                    this.secGrpToNcTypeGridComponent.getGridInstance().refresh();
                }
            });
        } 
    } 

    checkDuplicateNcType(): boolean {
        const data = lodash.cloneDeep(this.selectedRelation);
        if (!data?.ncType) return false;
        const isDuplicate = this.gridDataCopyBeforeInserting.some(
            item => item.ncType === data.ncType && this.relationNewRecord
        );

        if (isDuplicate) {
            const warningMessage = this.getVariMessage("DUPLICATE_NC_TYPE_REL_EXIST");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
    
        return false;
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

