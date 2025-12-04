'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import $log from 'hlog';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SecGrpToCaTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToCaTypeRelSaveRequestDTO.model';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { firstValueFrom } from '../../../../../../utils/observableUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupCaTypeRelService } from './acSecurityGroupCaTypeRel.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-ca-type-rel',
    templateUrl: './acSecurityGroupCaTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ],
})
export class AcSecurityGroupCaTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupCaTypeRelService: AcSecurityGroupCaTypeRelService;
    angularDataService: AngularDataService;
    secGrpToCaTypeRelationGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    caTypeList: any[];
    gridListConfig: TipGridConfig<any>;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('secGrpToCaTypeGridComponent') secGrpToCaTypeGridComponent: GridComponent;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationCopy: any;

    constructor(acSecurityGroupCaTypeRelService : AcSecurityGroupCaTypeRelService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupCaTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupCaTypeRelService = acSecurityGroupCaTypeRelService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.userData = this.angularDataService.getUser().getUserData();

        this.secGrpToCaTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToCaTypeRelationGridData();
        }
        this.caTypeList = [];
        this.getCaTypeList().then(data =>{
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
                self.loadSecGrpToCaTypeRelationGridData();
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


    loadSecGrpToCaTypeRelationGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToCaTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('secGrpToCaTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToCaTypeRelList) {
                        this.secGrpToCaTypeRelationGridData = data.securityGrpToCaTypeRelList;
                    } else {
                        this.secGrpToCaTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToCaTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCaTypeRelationGridData);
                    this.secGrpToCaTypeGridComponent.getGridInstance().refresh();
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
            "gsecToCaTypePk": 0
        };
        this.secGrpToCaTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToCaTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToCaTypeGridComponent.getGridInstance();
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
        let params: SecGrpToCaTypeRelSaveRequestDTO = {
            "secGrpToCaTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToCaTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToCaTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToCaTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToCaTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToCaTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
                }  else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToCaTypeRelationGridData = data.securityGrpToCaTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCaTypeRelationGridData);
                this.secGrpToCaTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data: any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToCaTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.gsecToCaTypePk == 0) {
        //     this.secGrpToCaTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToCaTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToCaTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToCaTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupCaTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToCaTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToCaTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToCaTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
            this.secGrpToCaTypeGridComponent.getGridInstance().repaint();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.viewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToCaTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            }
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.secGrpToCaTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.gsecToCaTypePk = e.data.gsecToCaTypePk;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToCaTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if (!e.row) {
            //     return;
            // }
            // self.selectedRelationIndex = e.row.rowIndex;
            // self.selectedRow = self.secGrpToCaTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "caType" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.caType = args.value;
                    self.dataModified(true, true);
                    self.updateDesc(e.row.data);
                };
            }

            if (e.parentType == 'dataRow' && e.dataField == "allowCreate") {
                if (lodash.get(self, 'domain.currentSelectedRecord.allowDenyCaType') === 'D') {
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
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

            if (e.dataField == "allowEdit") {
                if (lodash.get(self, 'domain.currentSelectedRecord.allowDenyCaType') === 'D') {
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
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
            if (e.dataField == "allowView") {
                if (lodash.get(self, 'domain.currentSelectedRecord.allowDenyCaType') === 'D') {
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        e.row.data.allowView = args.value == true ? 'T' : 'F';
                        self.selectedRelation.allowView = e.row.data.allowView;
                        self.dataModified(true, false);
                    };
                }
            }
            if (e.dataField == "allowClose") {
                if (lodash.get(self, 'domain.currentSelectedRecord.allowDenyCaType') === 'D') {
                    e.editorOptions.readOnly = true;
                } else {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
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
                if (col.dataField === 'caType') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.caTypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'type',
                        "displayExpr": 'type'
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
        for (var i = 0; i < this.caTypeList.length ; i++) {
            if (row.caType == this.caTypeList[i].type) {
                row.caTypeDesc = this.caTypeList[i].typeDesc;
                break;
            } else {
                row.caTypeDesc = "";
            }
        }
    }

    saveSecGrpToCaTypeRel(data) {
        this.newRec = this.selectedRelationIndex;

        let params: SecGrpToCaTypeRelSaveRequestDTO = {
            "secGrpToCaTypeRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].caType) {
                 exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].caType && (this.gridDataCopyBeforeInserting[j].caType == data[i].caType) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToCaTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToCaTypeRel.gsecToCaTypePk = this.oldRecord.gsecToCaTypePk ? this.oldRecord.gsecToCaTypePk : 0;
                    secGrpToCaTypeRel.whoModified = this.userData.loginId;
                    secGrpToCaTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToCaTypeRelList.push(secGrpToCaTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gsecToCaTypePk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_CA_TYPE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToCaTypeRel(params).pipe(map(response => response.body )).subscribe(result => {
                if (result.message) {
                    if (result.message == "ENTER_VALID_CA_TYPE") {
                        let warningMessage = this.vari[0].ENTER_VALID_CA_TYPE;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gsecToCaTypePk != 0) {
                            this.loadSecGrpToCaTypeRelationGridData();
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
                    this.secGrpToCaTypeRelationGridData = result.securityGrpToCaTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCaTypeRelationGridData);
                    this.secGrpToCaTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getCaTypeList() {
        let params = {
            "typeIdentifier": "CaType",   //Must be same as class name in java domain
            "businessUnit":   this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getActiveTypeList(params).pipe(map(response => response.body )))
            .then( result => {
                $log.info( 'Received: ', result );
                if ( result.message ) {
                    let warningMessage = result.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTypeList = result.objectList;
                    this.caTypeList.sort((a, b) => (a.type > b.type) ? 1 : -1);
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
        if (this.domain.currentSelectedRecord.allowDenyCaType == 'D') {
            this.secGrpToCaTypeRelationGridData.forEach(row => {
                row.allowCreate = 'F';
                row.allowClose = 'F';
                row.allowView = 'F';
                row.allowEdit = 'F';
            });

            let params: SecGrpToCaTypeRelSaveRequestDTO = {
                "secGrpToCaTypeRelList": this.secGrpToCaTypeRelationGridData,
                "securityGroup": this.domain.currentSelectedRecord.securityGroup,
                "businessUnit": this.userData.businessUnit
            };

            this.angularDataService.updateSecGrpToCaTypeRel(params).pipe(map(response => response.body)).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.secGrpToCaTypeRelationGridData = data.securityGrpToCaTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToCaTypeRelationGridData);
                    this.secGrpToCaTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType == "stateChange" && this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        }
        return true;
    }
}

