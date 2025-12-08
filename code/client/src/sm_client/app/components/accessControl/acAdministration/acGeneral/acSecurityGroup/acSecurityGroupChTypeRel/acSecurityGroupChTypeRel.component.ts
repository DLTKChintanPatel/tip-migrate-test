'use strict';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AcSecurityGroupChTypeRelService } from './acSecurityGroupChTypeRel.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SecGrpToChTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToChTypeRelSaveRequestDTO.model';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-ch-type-rel',
    templateUrl: './acSecurityGroupChTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupChTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupChTypeRelService: AcSecurityGroupChTypeRelService;
    angularDataService: AngularDataService;
    secGrpToChTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    activeChTypeList: any[];
    activeInactiveChTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationNewRecord: boolean;
    relationDataEdited: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToChTypeGridComponent') secGrpToChTypeGridComponent:GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupChTypeRelService : AcSecurityGroupChTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupChTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupChTypeRelService = acSecurityGroupChTypeRelService;
        this.angularDataService = angularDataService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();

        this.secGrpToChTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToChTypeRelationGridData();
        }
        this.activeChTypeList = [];
        this.activeInactiveChTypeList = [];
        this.getChTypeList().then(data =>{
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
                self.loadSecGrpToChTypeRelationGridData();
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

    loadSecGrpToChTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToChTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToChTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToChTypeRelList) {
                        this.secGrpToChTypeRelationGridData = data.securityGrpToChTypeRelList;
                        this.updateActiveInactiveChTypeList();
                    } else {
                        this.secGrpToChTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToChTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToChTypeRelationGridData);
                    this.secGrpToChTypeGridComponent.getGridInstance().refresh();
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
            "gsecToChTypePk": 0,
            "chType":         ""
        };
        this.secGrpToChTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToChTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToChTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToChTypeGridComponent.getGridInstance();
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
        let params: SecGrpToChTypeRelSaveRequestDTO = {
            "secGrpToChTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToChTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToChTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToChTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToChTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToChTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToChTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToChTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToChTypeRelationGridData = data.securityGrpToChTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToChTypeRelationGridData);
                this.secGrpToChTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data: any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToChTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.gsecToChTypePk == 0) {
        //     this.secGrpToChTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToChTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToChTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToChTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToChTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToChTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupChTypeRelService.getListGridColumns(this.vari[0], this.userData);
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
                self.selectedRelation = self.secGrpToChTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToChTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToChTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToChTypeGridComponent.getGridInstance().repaint();
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("chType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("chType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToChTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            }
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToChTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToChTypePk = e.data.gsecToChTypePk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToChTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            // if (!e.row) {
            //     return;
            // }
            // self.selectedRelationIndex = e.row.rowIndex;
            // self.selectedRow = self.secGrpToChTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "chType" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.chType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };

                if (e.value != null) {
                    if (e.value == "" || this.activeChTypeList.map(item => item.chType).indexOf(e.value) != -1) {
                        e.editorOptions.dataSource = this.activeChTypeList;
                    } else {
                        let chTypeListWithCurrentChType = lodash.cloneDeep(this.activeChTypeList);
                        let currentChType = this.activeInactiveChTypeList.filter(item => item.chType == e.value)[0];
                        chTypeListWithCurrentChType.push(currentChType);
                        e.editorOptions.dataSource = chTypeListWithCurrentChType;
                    }
                }
            }
            if ( e.parentType == 'dataRow' && e.dataField == "allowCreate" ) {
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
            if ( e.parentType == 'dataRow' && e.dataField == "allowEdit" ) {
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
            if ( e.dataField == "allowClose" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.allowClose = args.value == true ? 'T' : 'F';
                    self.selectedRelation.allowClose = e.row.data.allowClose;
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
                if (col.dataField === 'chType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.activeInactiveChTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'chType',
                        "displayExpr": 'chType'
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
        for (var i = 0; i < this.activeChTypeList.length ; i++) {
            if (row.chType == this.activeChTypeList[i].chType) {
                row.chTypeDesc = this.activeChTypeList[i].typeDesc;
                break;
            } else {
                row.chTypeDesc = "";
            }
        }
    }

    saveSecGrpToChTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params: SecGrpToChTypeRelSaveRequestDTO = {
            "secGrpToChTypeRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].chType) {
                exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].chType && (this.gridDataCopyBeforeInserting[j].chType == data[i].chType) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToChTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToChTypeRel.gsecToChTypePk = this.oldRecord.gsecToChTypePk ? this.oldRecord.gsecToChTypePk : 0;
                    secGrpToChTypeRel.whoModified = this.userData.loginId;
                    secGrpToChTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToChTypeRelList.push(secGrpToChTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_CH_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToChTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_CH_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToChTypeRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_CH_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_CH_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToChTypePk != 0) {
                            this.loadSecGrpToChTypeRelationGridData();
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
                    this.secGrpToChTypeRelationGridData = result.securityGrpToChTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToChTypeRelationGridData);
                    this.secGrpToChTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getChTypeList() {
        let params = {
            "typeIdentifier": "ChType",   //Must be same as class name in java domain
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getActiveTypeList(params).pipe(map(response => response.body )))
            .then( result => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', result );
                if ( result.message ) {
                    let warningMessage = result.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.activeChTypeList = result.objectList.map(item => {
                        return { "chType": item.chType, "typeDesc": item.typeDesc };
                    });
                    this.activeChTypeList.sort((a, b) => (a.chType > b.chType) ? 1 : -1);
                    this.updateActiveInactiveChTypeList();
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

    updateActiveInactiveChTypeList() {
        let list = this.activeChTypeList.map(item => {
            return { "chType": item.chType, "typeDesc": item.typeDesc };
        });
        list = list.concat(this.secGrpToChTypeRelationGridData.map(item => {
            return { "chType": item.chType, "typeDesc": item.chTypeDesc };
        }));
        this.activeInactiveChTypeList = list.filter((item, index) => {
            return list.map(item => item.chType).indexOf(item.chType) == index;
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
