// LINT_TAG 7735B2C67431CB657AC41EC30947FC48894BDF1AD270460A8A14D1DCA5AEA353
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import BaseComponentController from '../../../baseComponent.controller';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';;
import { AssetInventoryListService } from './assetInventoryList.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {AssetInventoryDomain, AssetInventoryEventType} from '../assetInventory.domain';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { AssetInventoryResponseDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryResponseDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../../components/common/enums-angular';
import { dateToFrmtDate, frmtDateDetailedToDate } from 'src/sm_client/app/utils/dateUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { GtMasterDeleteReactivetDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterDeleteReactiveDTO.model';
import { AssetInventoryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetInventoryUpdateRequestDTO.model';
import DataSource from 'devextreme/data/data_source';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'asset-inventory-list',
	templateUrl: './assetInventoryList.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,        GridComponent,        FormsModule
    ]
})

export class AssetInventoryList  extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    assetInventoryListService: AssetInventoryListService;
    domain: AssetInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    angularDataService: AngularDataService;
    vari: any[];
    firstLoad: boolean;
    gridListContainer: string;
	genericName: string;
    gridData: AssetInventoryResponseDTO[];
    gridConfig: TipGridConfig<AssetInventoryResponseDTO>;
    gridHelper: GridHelper;
    applyToolList: any[];    
    dateOfInventory: Date;
    dateofAuthorizing: Date;
    assetDocumentNumber: string;
    goingToStateWithoutSaving: string;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    
    constructor(assetInventoryListService: AssetInventoryListService, angularDataService: AngularDataService, assetInventoryDomain: AssetInventoryDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("assetInventoryList", angularDataService, navigationService, assetInventoryDomain, tipSharedService);
        this.assetInventoryListService = assetInventoryListService;
        this.domain = assetInventoryDomain;
        this.angularDataService = angularDataService;
        this.vari = this.angularDataService.languageObject;
        this.messageDialogBoxService = messageDialogBoxService;
        
        if (this.domain.userData.toolOptions === "E") {
            this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-E";
            this.genericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GENERIC_NAME + "-E";
        }
        if (this.domain.userData.toolOptions === "S") {
            this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-S";
            this.genericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GENERIC_NAME + "-S";
        }
        if (this.domain.userData.toolOptions === "N") {
            this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GRID_CONTAINER + "-N";
            this.genericName = GRID_CONTAINERS_GENERIC_NAMES.ASSET_INVENTORY_LIST_GENERIC_NAME + "-N";
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.domain.assetListGridData = [];
        if (this.domain.originalGridData) {
            this.domain.assetListGridData = [ ...this.domain.originalGridData ];
        }

        this.firstLoad = true;

        this.subscribeEvents();
        this.domain.mapSource = new DataSource({
            "store":    this.domain.assetListGridData,
            "paginate": false
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridListContainer, this.genericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getListGridConfig(this)
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    subscribeEvents() {
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
			this.updateGridRow();
		});

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
			this.removeCurrentRow();
		});

        this.subscribeToEventQueueService(this.domain, 'DEFAULT_UPDATE', () => {
			this.defaultAllUpdate();
		});

        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
			this.addToolRow(null);
		});

		this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
			this.removeNewRow();
		});

		this.subscribeToEventQueueService(this.domain, 'TOOL_ENTERED', () => {
			this.validateEnteredTool();
		});
	}

    getGridInstance() {
		return this.dataGrid.getGridInstance();
	}

    defaultAllUpdate() {
        let self = this;
        self.domain.assetListGridData.forEach(function(key) {
            key.updatedRecord = self.domain.defaultAll;
        });
    }

    updateGridRow() {
        let dataGrid = this.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex,
                this.domain.currentSelectedRecord);
            });
    }

    cancelChanges() {
        this.domain.newRecord = false;
        this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getCurrentState()]), {},
                     {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
    }

    removeNewRow() {
        this.domain.newRecord = false;
        this.domain.assetListGridData.pop();
        if (this.domain.currentGridResults.length > 0) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
            this.updateGridRow();
        }
    }

    toggleApply() {
        if (this.dateOfInventory != null) {
            this.applyToolList = [];
            this.addMissingTools();
        } else {
            let warningMessage = this.vari[0].ENTER_DATE_OF_INV_BEFORE_APPLYING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    addMissingTools() {
        let missingTools: any[] = [];
        var self = this;
        this.domain.assetListGridData.forEach(function(key) {
            if (key.updatedRecord == "F") {
                missingTools.push(key);
            }
        });
        if (missingTools.length > 0) {
            let warningMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_WERE_SET_TO_FALSE;
            warningMessage = warningMessage.replace("%1%", missingTools.length);
            warningMessage = warningMessage + "\n" + this.vari[0].PRESS_YES_UPDATE_GT_MASTER_PROPERTY_RECORDS + "\n" + this.vari[0].PRESS_NO_UPDATE_GT_MASTER_PROPERTY_RECORDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        missingTools.forEach(function(rec) {
                            self.applyToolList.push(rec);
                        });
                    }
                    self.addAccountedTools();
                });
        } else {
            this.addAccountedTools();
        }
    }

    addAccountedTools() {
        let accountedTools: any[] = [];
        var self = this;
        this.domain.assetListGridData.forEach(function(key) {
            if (key.updatedRecord == "T") {
                accountedTools.push(key);
            }
        });
        if (accountedTools.length > 0) {
            let warningMessage = this.vari[0].DO_YOU_WISH_TO_UPDATE_WERE_SET_TO_TRUE;
            warningMessage = warningMessage.replace("%1%", accountedTools.length);
            warningMessage = warningMessage + "\n" + this.vari[0].PRESS_YES_UPDATE_GT_MASTER_PROPERTY_RECORDS + "\n" + this.vari[0].PRESS_NO_UPDATE_GT_MASTER_PROPERTY_RECORDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        accountedTools.forEach(function(rec) {
                            self.applyToolList.push(rec);
                        });
                    }
                    self.applyChanges();
                });
        } else {
            this.applyChanges();
        }
    }

    applyChanges() {
        if (this.applyToolList.length > 0) {
            let invDate = frmtDateDetailedToDate(this.dateOfInventory, true);
            let invRefDocDate = dateToFrmtDate(this.dateofAuthorizing);
            this.applyToolList.forEach(rec => {
                rec.invDate = frmtDateDetailedToDate(rec.invDate, true);
                rec.invRefDocDate = dateToFrmtDate(rec.invRefDocDate);
            });
            let params : AssetInventoryUpdateRequestDTO = {
                "inventoryList": this.applyToolList,
                "invDate":       invDate,
                "invRefDoc":     this.assetDocumentNumber,
                "invRefDocDate": invRefDocDate,
                "businessUnit":  this.userData.businessUnit,
                "toolOptions":   this.domain.userData.toolOptions,
            };
            this.assetInventoryListService.saveUpdateAssetinventory( params )
                .subscribe( data => {
                    console.log( 'saveUpdateAssetinventory: ', data );
                    if ( data && data.message ) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let gtMasterList = data.gtMasterList;
                        for (var i = 0;i < this.domain.assetListGridData.length;i++) {
                            for (var x = 0;x < gtMasterList.length;x++) {
                                if (this.domain.assetListGridData[i].toolNum == gtMasterList[x].toolNum) {
                                    this.domain.assetListGridData[i].invDate = gtMasterList[x].invDate;
                                    this.domain.assetListGridData[i].invRefDoc = gtMasterList[x].invRefDoc;
                                    this.domain.assetListGridData[i].invRefDocDate = gtMasterList[x].invRefDocDate;
                                    this.domain.assetListGridData[i].invLastAccounted = gtMasterList[x].invLastAccounted;
                                }
                            }
                        }
                        this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                    }
                } );
        }
    }

    removeCurrentRow() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let toolNums = [ this.domain.currentSelectedRecord.toolNum ];
                    let params : GtMasterDeleteReactivetDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "toolNums":     toolNums,
                        "isDeleting":   true
                    };

                    this.assetInventoryListService.deleteReactiveGtMaster(params).subscribe(() => {
                        this.domain.assetListGridData.splice(this.domain.currentRecordIndex, 1);
                    });
                }
            });
    }

    addToolRow(data) {
        let row = {};
        if (data) {
            row = {
                "updatedRecord":    "T",
                "toolNum":          data.toolNum,
                "toolNumRev":       data.toolNumRev,
                "toolNumStatus":    data.gtStatusCode,
                "VNumber":          data.VNumber,
                "location":         data.location,
                "invDate":          data.invDate,
                "invRefDoc":        data.invRefDoc,
                "invRefDocDate":    data.invRefDocDate,
                "invPostDate":      data.invPostDate,
                "testStationNum":   data.testStationNum,
                "toolNumDesc":      data.toolNumDesc,
                "locationCode":     data.locationCode,
                "businessUnit":     data.businessUnit,
                "stockRoom":        data.stockRoom,
                "gtype":            data.gtype,
                "invLastAccounted": data.invLastAccounted,
            };
        } else {
            row = {
                "updatedRecord": "T",
                "toolNum":       ""
            };
        }
        this.domain.assetListGridData.push(row);
        this.domain.currentGridResults.push(row);
        this.domain.currentSelectedRecord = row;
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.updateGridRow();
    }

    validateEnteredTool() {
        let params : GtMasterRequestDTO = {
            "toolNum":      ( this.domain.toolNum ).toUpperCase(),
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        this.assetInventoryListService.getGTMasterRecord(params).subscribe(data => {
            if ( data && data.message ) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data) {
                    this.checkDuplicateTool(data);
                } else {
                    let warningMessage = this.vari[0].INVALID_ASSET_NUMBER;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        } );
    }

    checkDuplicateTool(data) {
        let self = this;
        let ok = true;
        this.domain.assetListGridData.forEach(function(key) {
            if ( key.toolNum == data.toolNum ) {
                ok = false;
                if (!self.domain.newRecord) {
                    key.updatedRecord == "T" ?  key.updatedRecord = "F" : key.updatedRecord = "T";
                }
            }
        });
        if (ok) {
            if (this.domain.newRecord) {
                this.updateNewRecord(data);
            } else {
                this.addToolRow(data);
            }
            this.domain.newRecord = false;
            this.domain.toolNum = "";
        } else if (self.domain.newRecord) {
            let warningMessage = this.vari[0].DUPLICATE_ASSET_NUMBER;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.domain.toolNum = "";
        }
    }

    updateNewRecord(data) {
        this.domain.currentSelectedRecord.toolNum = data.toolNum;
        this.domain.currentSelectedRecord.toolNumRev = data.toolNumRev;
        this.domain.currentSelectedRecord.toolNumStatus = data.gtStatusCode;
        this.domain.currentSelectedRecord.VNumber = data.VNumber;
        this.domain.currentSelectedRecord.location = data.location;
        this.domain.currentSelectedRecord.invDate = data.invDate;
        this.domain.currentSelectedRecord.invRefDoc = data.invRefDoc;
        this.domain.currentSelectedRecord.invRefDocDate = data.invRefDocDate;
        this.domain.currentSelectedRecord.invPostDate = data.invPostDate;
        this.domain.currentSelectedRecord.testStationNum = data.testStationNum;
        this.domain.currentSelectedRecord.toolNumDesc = data.toolNumDesc;
        this.domain.currentSelectedRecord.locationCode = data.locationCode;
        this.domain.currentSelectedRecord.businessUnit = data.businessUnit;
        this.domain.currentSelectedRecord.stockRoom = data.stockRoom;
        this.domain.currentSelectedRecord.gtype = data.gtype;
        this.domain.currentSelectedRecord.invLastAccounted = data.invLastAccounted;
        this.updateGridRow();
    }

    getListGridConfig (self) {
        let gridConfig = GridComponent.getGridDefaultConfig<AssetInventoryResponseDTO>(this.gridListContainer);
        gridConfig.columns = this.assetInventoryListService.getListGridColumns(this.vari[0], this.domain.userData.toolOptions);        
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.viewOnly
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            console.log( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.assetListGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                        e.component.selectRowsByIndexes([0]);
                        self.domain.currentRecordIndex = 0;
                    } else {
                        e.component.selectRowsByIndexes(self.domain.currentRecordIndex);
                    }
                }
                let filter = e.component.getCombinedFilter();
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load().then(items => {
                        self.domain.currentGridResults = items;
                        if (!self.firstLoad) {
                            let newCurrentRecordIndex = items.indexOf(this.domain.currentSelectedRecord);
                            if (newCurrentRecordIndex  === -1) {
                                self.domain.currentRecordIndex = 0;
                                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                                self.updateGridRow();
                            } else {
                                self.domain.currentRecordIndex =  newCurrentRecordIndex;
                            }
                        } else {
                            this.firstLoad = false;
                        }
                    });
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            console.log( 'onSelectionChanged', e );
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && !this.domain.newRecord) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            }
        };
        gridConfig.onRowClick = ( e ) => {
            console.log( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.domain.newRecord) {
                    self.updateGridRow();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            console.log( 'onEditingStart', e );
            if ( this.domain.newRecord ) {
                e.component.selectRowsByIndexes( [this.domain.currentRecordIndex] );
                if (e.data.toolNum != self.domain.currentSelectedRecord.toolNum) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onCellClick = ( e ) => {
            console.log( 'onCellClick', e );
            if ( !this.domain.newRecord ) {
                e.component.selectRowsByIndexes( [e.rowIndex] );
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns(columns);
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'updatedRecord' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' }
    ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onCellClick = ( e ) => {
            e.component.selectRowsByIndexes( [e.rowIndex] );
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        console.log("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (event) {
                    if (this.domain.newRecord) {
                        this.goingToStateWithoutSaving = transitionInfo.goingToState;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.domain.newRecord = false;
                                    this.router.navigate([this.navigationService.getRouteForState(this.goingToStateWithoutSaving)]);
                                }
                            });
                        return false;
                    }
                }
                super.cleanup();
            default: super.cleanup(eventType);    
        }
        return true;
    }
}
