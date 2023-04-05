// LINT_TAG 2DE7D402E38527046F2B2576416EE3D437816A65C6FE66D15067C6D899A9F0B2
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AcSecurityGroupGtTypeRelService } from './acSecurityGroupGtTypeRel.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { UIRouter } from '@uirouter/core';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import BaseComponentController from '../../../../../baseComponent.controller';
import { TipGridConfig } from '../../../../../tipBasicComponents/grid/grid.types';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import lodash from 'lodash';
import { GridComponent } from '../../../../../tipBasicComponents/grid/grid.component';
import { SecGrpToGtTypeRelSaveRequestDTO } from '../../../../../../common/dataservice/dto/secGrpToGtTypeRelSaveRequestDTO.model';
import { isNullOrEmptyString } from '../../../../../../utils/objectUtils';
import { GtTypeRequestDTO } from '../../../../../../common/dataservice/dto/gtTypeRequestDTO.model';
import { GtStockRoomRequestDTO } from '../../../../../../common/dataservice/dto/gtStockRoomRequestDTO.model';
import { dateToFrmtDate } from '../../../../../../utils/dateUtils';
import { AcGtAccess } from '../../../../../../common/dataservice/domain/acGtAccess.model';

@Component({
    selector: 'ac-security-group-gt-type-rel',
    templateUrl: './acSecurityGroupGtTypeRel.html',
})
export class AcSecurityGroupGtTypeRelComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupGtTypeRelService: AcSecurityGroupGtTypeRelService;
    angularDataService: AngularDataService;
    secGrpToGtTypeRelationGridData: AcGtAccess[];
    gridDataCopyBeforeInserting: any[];
    gridListContainer: string;
    oldRecord: any;
    gridListConfig: TipGridConfig<any>;
    gtypeList: any[];
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    multiSelectFindForm: boolean;
    newRec: number;
    continueModel: any[];
    acSecurityGroupComponent: AcSecurityGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    selectedRelationIndex: number;
    selectedRelation: any;
    @ViewChild('secGrpToGtTypeGridComponent') secGrpToGtTypeGridComponent: GridComponent;
    selectedRelationCopy: any;
    selectedRow: any;
    stockRoomList: any;

    constructor(acSecurityGroupGtTypeRelService : AcSecurityGroupGtTypeRelService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, acSecurityGroupComponent: AcSecurityGroupComponent){
        super("acSecurityGroupGtTypeRel", angularDataService, uiRouter, acSecurityGroupDomain,  tipSharedService);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupGtTypeRelService = acSecurityGroupGtTypeRelService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.secGrpToGtTypeRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();
        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToGtTypeRelationGridData();
        }
        this.gtypeList = [];
        let promise1 = this.getGtTypeList();
        let promise2 = this.getStockRoomList();
        Promise.all( [ promise1, promise2 ] ).then( () => {
            this.gridListConfig = this.getListGridConfigs();
            this.secGrpToGtTypeGridComponent.getGridInstance().refresh();
        } );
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
       
        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if (self.relationDataEdited) {
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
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


    loadSecGrpToGtTypeRelationGridData() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroup":     this.domain.currentSelectedRecord.securityGroup,
            "securityGroupList": [ this.domain.currentSelectedRecord.securityGroup ]
        };
        this.angularDataService.getSecGrpToGtTypeRelList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('secGrpToGtTypeRelationGridData: ', data);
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
        this.newRec = this.selectedRelationIndex;
        let dataGrid = this.secGrpToGtTypeGridComponent.getGridInstance();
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
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.secGrpToGtTypeRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.secGrpToGtTypeGridComponent.getGridInstance();
                    dataGrid.selectRows(this.selectedRelation, false);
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
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.secGrpToGtTypeRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([self.selectedRelationIndex]);
            }
            if (!e.selectedRowsData || e.selectedRowsData.length == 0 || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit))) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("gtype", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("gtype", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.secGrpToGtTypeRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
            } 
            self.selectedRelationCopy = lodash.cloneDeep(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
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
            $log.info( 'onEditorPreparing', e );
            if (!e.row) {
                return;
            }
            self.selectedRelationIndex = e.row.rowIndex;
            self.selectedRow = self.secGrpToGtTypeRelationGridData[self.selectedRelationIndex];
            // e.component.selectRowsByIndexes( this.selectedRelationIndex );

            if ( e.dataField == "gtype" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.gtype = args.value;
                    self.dataModified(true, true);
                    self.updateInfo(e.row.data);
                };
            }
            if ( e.dataField == "stockRoom" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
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
        this.newRec = this.selectedRelationIndex;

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
        return this.angularDataService.getGTTypeList(params)
            .subscribe( result => {
                $log.info( 'Received: ', result );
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
        return this.angularDataService.listStockRoom(params)
            .subscribe( result => {
                $log.info( 'Received: ', result );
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
}


