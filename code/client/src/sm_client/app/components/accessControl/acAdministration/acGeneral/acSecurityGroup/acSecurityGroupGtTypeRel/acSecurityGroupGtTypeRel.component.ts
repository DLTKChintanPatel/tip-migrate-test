'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AcSecurityGroupGtTypeRelService } from './acSecurityGroupGtTypeRel.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../../baseComponent.controller';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { SecGrpToGtTypeRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/secGrpToGtTypeRelSaveRequestDTO.model';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { CellClickEvent } from 'devextreme/ui/data_grid';
import { GtType } from 'src/sm_client/app/common/dataservice/domain/gtType.model';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ac-security-group-gt-type-rel',
    templateUrl: './acSecurityGroupGtTypeRel.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class AcSecurityGroupGtTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    domain: AcSecurityGroupDomain;
    acSecurityGroupGtTypeRelService: AcSecurityGroupGtTypeRelService;
    angularDataService: AngularDataService;
    secGrpToGtTypeRelationGridData: AcGtAccess[];
    gridDataCopyBeforeInserting: AcGtAccess[];
    gridListContainer: string;
    oldRecord: AcGtAccess;
    gridListConfig: TipGridConfig<AcGtAccess>;
    gtypeList: GtType[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    selectedRelationIndex: number;
    selectedRelation: AcGtAccess;
    @ViewChild('secGrpToGtTypeGridComponent') secGrpToGtTypeGridComponent: GridComponent;
    selectedRelationCopy: AcGtAccess;
    stockRoomList: GtStockRoomResponseDTO[];

    constructor(acSecurityGroupGtTypeRelService : AcSecurityGroupGtTypeRelService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent, router: Router){
        super("acSecurityGroupGtTypeRel", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService, router);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupGtTypeRelService = acSecurityGroupGtTypeRelService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToGtTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gtypeList = [];
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFindForm = false;

        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        var self = this;
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToGtTypeRelationGridData();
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

    ngAfterViewInit(): void {
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToGtTypeRelationGridData();
        }
        let promise1 = this.getGtTypeList();
        let promise2 = this.getStockRoomList();
        Promise.all( [ promise1, promise2 ] ).then( () => {
            this.gridListConfig = this.getListGridConfigs();
            this.secGrpToGtTypeGridComponent.getGridInstance().refresh();
        } );
    }

    loadSecGrpToGtTypeRelationGridData() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroup":     this.domain.currentSelectedRecord.securityGroup,
            "securityGroupList": [ this.domain.currentSelectedRecord.securityGroup ]
        };
        this.angularDataService.getSecGrpToGtTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('secGrpToGtTypeRelationGridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.securityGrpToGtTypeRelList) {
                        this.secGrpToGtTypeRelationGridData = data.securityGrpToGtTypeRelList;
                    } else {
                        this.secGrpToGtTypeRelationGridData = [];
                    }
                    this.disableDeleteButton = !(this.secGrpToGtTypeRelationGridData.length > 0) ;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToGtTypeRelationGridData);
                    this.secGrpToGtTypeGridComponent.getGridInstance().refresh();
                }
            });
    }

    addSecurityGroupRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params:AcGtAccess = {
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
            "businessUnit":  this.userData.businessUnit,
            "acGtAccessPk":  0,
            "acGtsn":        0
        };
        this.secGrpToGtTypeRelationGridData.push(params);
        this.selectedRelationIndex = this.secGrpToGtTypeRelationGridData.length - 1;
        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
        let dataGrid = this.secGrpToGtTypeGridComponent.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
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
        let params:SecGrpToGtTypeRelSaveRequestDTO = {
            "secGrpToGtTypeRelList": [],
            "securityGroup":         this.domain.currentSelectedRecord.securityGroup,
            "securityGroupList":     [ this.domain.currentSelectedRecord.securityGroup ],
            "businessUnit":          this.userData.businessUnit,
            "isDeleting":            true
        };
        params.secGrpToGtTypeRelList.push(this.selectedRelation);
        this.angularDataService.updateSecGrpToGtTypeRel(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.secGrpToGtTypeRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.secGrpToGtTypeRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToGtTypeGridComponent.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                } else {
                    this.disableDeleteButton = true;
                }
                this.secGrpToGtTypeRelationGridData = data.securityGrpToGtTypeRelList;
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToGtTypeRelationGridData);
                this.secGrpToGtTypeGridComponent.getGridInstance().refresh();
            }
        });
    }

    saveSecurityGroupRelation() {
        let data:any[] = [];
        let param = lodash.cloneDeep(this.selectedRelation);
        data.push(param);
        if (!this.multiSelectFindForm) {
            this.saveSecGrpToGtTypeRel(data);
        }
    }

    rowCancelChanges() {
        // if (this.selectedRelation.acGtAccessPk == 0) {
        //     this.secGrpToGtTypeRelationGridData.splice(this.selectedRelationIndex, 1);
        //     if (this.secGrpToGtTypeRelationGridData.length > 0) {
        //         if (this.selectedRelationIndex == 0) {
        //             this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
        //         } else {
        //             this.selectedRelationIndex--;
        //             this.newRec = this.selectedRelationIndex;
        //             this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
        //         }
        //         let dataGrid = getGridInstance(this.gridListContainer);
        //         dataGrid.selectRows(this.selectedRelation, false);
        //     }
        // } else {
        //     this.selectedRelation = this.selectedRelationCopy;
        //     this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        // }
        this.loadSecGrpToGtTypeRelationGridData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupGtTypeRelService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnly,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            if (lodash.size(self.secGrpToGtTypeRelationGridData)) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (!self.selectedRelationIndex || self.selectedRelationIndex < 0)) {
                    e.component.selectRowsByIndexes([0]);
                    self.selectedRelationIndex = 0;
                    self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
                } else {
                    self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
                    e.component.selectRows([self.selectedRelation], false);
                }
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToGtTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRows([self.selectedRelation], false);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e: CellClickEvent<AcGtAccess, AcGtAccess>) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("gtype", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("gtype", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                e.component.selectRows([e.data], false);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = self.secGrpToGtTypeRelationGridData.indexOf(e.data);
            if (index != self.selectedRelationIndex) {
                if (e.column.dataField == 'allowCreate' || e.column.dataField == 'allowEdit' || e.column.dataField == 'allowView' || e.column.dataField == 'allowClose') {
                    e.cancel = true;
                }
                if (self.relationDataEdited == true) {
                    e.cancel = true;
                }
            } else if (index == self.selectedRelationIndex) {
                self.oldRecord.acGtAccessPk = e.data.acGtAccessPk;
                self.oldRecord.acGtsn = e.data.acGtsn;
            }
            // self.gridDataCopyBeforeInserting = angular.copy(self.secGrpToGtTypeRelationGridData);
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }

            if ( e.dataField == "gtype" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.gtype = args.value;
                    self.dataModified(true, true);
                    self.updateInfo(e.row.data);
                };
            }
            if ( e.dataField == "stockRoom" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.stockRoom = args.value;
                    self.dataModified(true, true);
                    // self.updateDesc(e.row.data);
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
                if (col.dataField === 'gtype') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.gtypeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'gtype',
                        "displayExpr": 'gtype'
                    };
                }
                if (col.dataField === 'stockRoom') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.stockRoomList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'stockRoom',
                        "displayExpr": 'stockRoom'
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

    updateInfo(row) {
        let obj = this.gtypeList.find(item => item.gtype == row.gtype);
        row.origBusinessUnit = obj ? obj.businessUnit : "";
    }

    saveSecGrpToGtTypeRel(data) {
        let params: SecGrpToGtTypeRelSaveRequestDTO = {
            "secGrpToGtTypeRelList": [],
            "securityGroup":         "",
            "businessUnit":          this.userData.businessUnit,
            "securityGroupList":     [ this.domain.currentSelectedRecord.securityGroup ]
        };
        var exists;
        for (var i = 0; i < data.length; i++) {
            if (data[i].gtype && data[i].stockRoom) {
                 exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].gtype && (this.gridDataCopyBeforeInserting[j].gtype == data[i].gtype) && this.gridDataCopyBeforeInserting[j].stockRoom && (this.gridDataCopyBeforeInserting[j].stockRoom == data[i].stockRoom) && this.relationNewRecord) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let secGrpToGtTypeRel = lodash.cloneDeep(data[i]);
                    secGrpToGtTypeRel.acGtAccessPk = this.oldRecord.acGtAccessPk ? this.oldRecord.acGtAccessPk : 0;
                    secGrpToGtTypeRel.acGtsn = this.oldRecord.acGtsn ? this.oldRecord.acGtsn : null;
                    secGrpToGtTypeRel.whoModified = this.userData.loginId;
                    secGrpToGtTypeRel.dateModified = this.getCurrentDate();
                    params.secGrpToGtTypeRelList.push(secGrpToGtTypeRel);
                    params.isDeleting = false;
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_TOOL_TYPE_STOCK_ROOM_REL_EXIST;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].acGtAccessPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                }
                params.securityGroup = this.domain.currentSelectedRecord.securityGroup;
            } else {
                let warningMessage;
                if (isNullOrEmptyString(data[i].gtype)) {
                    warningMessage = this.vari[0].WARN_ENTER_VALID_GT_TYPE;
                } else {
                    warningMessage = this.vari[0].WARN_ENTER_VALID_STOCK_ROOM;
                }
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.angularDataService.updateSecGrpToGtTypeRel(params).pipe(map(response => response.body ))
            .subscribe(result => {
                if (result.message) {
                    if (result.message == "WARN_ENTER_VALID_GT_TYPE" || result.message == "WARN_ENTER_VALID_STOCK_ROOM") {
                        let warningMessage = this.vari[0][result.message];
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.acGtAccessPk != 0) {
                            this.loadSecGrpToGtTypeRelationGridData();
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
                    this.secGrpToGtTypeRelationGridData = result.securityGrpToGtTypeRelList;
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.secGrpToGtTypeRelationGridData);
                    this.secGrpToGtTypeGridComponent.getGridInstance().refresh();
                }
            });
        }
    }

    getGtTypeList() {
        let params: GtTypeRequestDTO= {
            "businessUnit": this.userData.businessUnit
        };
         return firstValueFrom(this.angularDataService.getGTTypeList(params))
        .then( result => {
            // TODO: Fix hlog usage - $log.info( 'Received: ', result );
            if ( result.message ) {
                let warningMessage = result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gtypeList = result.gtTypeList;
            }
        } );
    }

    getStockRoomList() {
        let params:GtStockRoomRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.listStockRoom(params))
        .then( result => {
            // TODO: Fix hlog usage - $log.info( 'Received: ', result );
            if ( result.message ) {
                let warningMessage = result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.stockRoomList = result.gtStockRoomList;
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

