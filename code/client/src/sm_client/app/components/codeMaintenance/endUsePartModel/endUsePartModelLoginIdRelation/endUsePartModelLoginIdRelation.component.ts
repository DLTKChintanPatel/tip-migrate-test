'use strict';
import $log from 'hlog';
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { EndUsePartModelLoginIdRelationService } from './endUsePartModelLoginIdRelation.service';
import DataService from '../../../../common/dataservice/dataService';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import { EndUsePartModelService } from '../endUsePartModel.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import lodash from "lodash";
import { GModelToLoginidRel } from '../../../../common/dataservice/domain/gModelToLoginidRel.model';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { EndUsePartModelLoginRelationDTO } from 'src/sm_client/app/common/dataservice/dto/endUsePartModelLoginRelationDTO.model';
import { isNullOrEmpty } from '../../../../utils/objectUtils'

@Component({
	selector: 'end-use-part-model-login-id-relation',
	templateUrl: './endUsePartModelLoginIdRelation.html'
})
export class EndUsePartModelLoginIdRelation extends EndUsePartModelCommonController implements OnInit, OnDestroy {
    endUsePartModelLoginIdRelationService: EndUsePartModelLoginIdRelationService;
    domain: EndUsePartModelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    endUsePartModelService: EndUsePartModelService;
    endUsePartModelLoginRelationListGridContainer: string;
    endUsePartModelLoginIdRelationListGridGenericName: string;
    endUsePartModelLoginIdRelationListData: EndUsePartModelLoginRelationDTO[];
    originalLoginIdRelationData: EndUsePartModelLoginRelationDTO[];
    newRelation: boolean;
    selectedRelationKey: EndUsePartModelLoginRelationDTO;
    clickOkAction: any;
    gridcanedit: boolean;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    endUsePartModelLoginIdRelationListGridConfig: TipGridConfig<any>;
    endUsePartModelLoginIdRelationGridHelper: GridHelper;
    endUsePartModelLoginIdRelationGridDataSource: any;

    constructor(endUsePartModelLoginIdRelationService: EndUsePartModelLoginIdRelationService, dataService: DataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("endUsePartModelLoginIdRelation", dataService, uiRouter, endUsePartModelDomain, rootScope, messageDialogBoxService);
        
        this.endUsePartModelLoginIdRelationService = endUsePartModelLoginIdRelationService;
        this.domain = endUsePartModelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.warningMessage = "";
        this.endUsePartModelLoginRelationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
        this.endUsePartModelLoginIdRelationListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
        this.endUsePartModelLoginIdRelationListData = [];
        this.originalLoginIdRelationData = [];
        this.domain.saveDataDisable = true;
        this.domain.recordEdited = false;
        this.newRelation = false;
        this.selectedRelationKey = null;
        this.clickOkAction = null;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "END_USE_PART_MODEL_RECORD_CHANGED", () => {
            this.loadEndUsePartModelLoginIdRelationList();
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_END_USE_PART_MODEL_CHANGES", () => {
            this.cancelData();
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_END_USE_PART_MODEL_CHANGES", () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit() {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber && !this.domain.screenReadOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadEndUsePartModelLoginIdRelationList();
        this.endUsePartModelLoginIdRelationGridHelper = new GridHelper(this.dataService, this.endUsePartModelLoginRelationListGridContainer, 
                this.endUsePartModelLoginIdRelationListGridGenericName, this.dataGrid.getGridInstance());
        this.endUsePartModelLoginIdRelationGridDataSource = new TipGridDataSource(
            this.getEndUsePartModelLoginIdRelationListData.bind(this),
            this.getEndUsePartModelLoginIdRelationListData.bind(this),
            this.getCurrentSelectedRecord.bind(this),
            null,
            this.setEndUsePartModelLoginIdRelationListData.bind(this),
            this.setCurrentSelectedRecord.bind(this),
            null
        );
        this.loadData();
    }

    loadData () {
        this.gridcanedit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber && !this.domain.screenReadOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.endUsePartModelLoginIdRelationListGridConfig = this.getEndUsePartModelLoginIdRelationGridConfig();
        this.loadEndUsePartModelLoginIdRelationList();
    }

    getEndUsePartModelLoginIdRelationGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.endUsePartModelLoginRelationListGridContainer);
        gridConfig.columns = this.endUsePartModelLoginIdRelationService.getEndUsePartModelLoginIdRelationGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig.editing = {
        //     "mode": 'cell'
        // };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let selectedRows = e.component.getSelectedRowsData();
            if (selectedRows && selectedRows.length > 0) {
                e.component.selectRows(selectedRows[0], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };
        // let superCustomizeColumns = gridConfig.customizeColumns;
        
        // gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
        //     superCustomizeColumns( columns );
        //     if ( refreshColumnOnly ) {
        //         return;
        //     }
        //     $.each( columns, ( index, col ) => {
        //         if (col.dataField === 'loginId') {
        //             col.cellTemplate = (container, options) => {
        //                 if (options.data.loginId) {
        //                     container.append(`${options.data.loginId} `);
        //                 } else {
        //                     container.append(` `);
        //                 }
        //                 let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
        //                 if (!(this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex))) {
        //                     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="this.openLoginIdFindForm(${options.rowIndex})"></i>`)(self.$scope));
        //                 }
        //             };
        //             col.editCellTemplate = (cellElement, options) => {
        //                 $('<div>')
        //                     .appendTo(cellElement)
        //                     .dxTextBox({
        //                         "value":     options.data.loginid,
        //                         "inputAttr": {
        //                             'style': "text-transform: lowercase"
        //                         },
        //                         "onValueChanged": (e) => {
        //                             options.setValue(e.value ? e.value.toLowerCase() : '');
        //                         }
        //                     });
        //                 let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
        //                 if (!(this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex) || !this.newRelation)) {
        //                     let template = "";
        //                     template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
        //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="this.openLoginIdFindForm(${options.rowIndex})">`;
        //                     template += `</i>`;
        //                     cellElement.append(self.$compile(template)(self.$scope));
        //                 }
        //             };
        //         }
        //     } );
        // };
        // gridConfig.onEditingStart = (e) => {
        //     $log.info('onEditingStart', e);
        //     if ((self.domain.recordEdited && e.key != self.selectedRelationKey) || (self.selectedRelationKey && self.selectedRelationKey.businessUnit != self.userData.businessUnit)) {
        //         e.cancel = true;
        //     }
        // };

        // gridConfig.onRowUpdating = (e) => {
        //     self.selectedRelationKey = e.key;
        //     self.recordIsEdited();
        // };

        gridConfig.onCellClick = (e) => {
            if (e.data && (e.data.businessUnit != this.userData.businessUnit || this.domain.screenReadOnly || !this.newRelation)) {
                e.component.columnOption("loginId", "allowEditing", false);
            } else {
                e.component.columnOption("loginId", "allowEditing", true);
            }
            $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);
            GridHelper.scrollToSelectedListRowStandard(e.component);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!this.domain.recordEdited) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.setCurrentSelectedRecord(key)
            }
        };
        gridConfig.stateStoring = this.endUsePartModelLoginIdRelationGridHelper.initGridStateStoring(this.domain.getEndUsePartModelGridState());
        gridConfig.toolbar = this.endUsePartModelLoginIdRelationGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    loadEndUsePartModelLoginIdRelationList () {
        if ( !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.rstatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmGModelNumber953.accessType == "V" ) {
            this.domain.saveDataDisable = true;
        }
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber ) {
            let params = {
                "modelNumber":  this.domain.currentSelectedRecord.modelNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.endUsePartModelLoginIdRelationService.getEndUsePartModelLoginIdRelationList(params).subscribe( data =>{
                if ( data.message ) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.relationList ) {
                        this.endUsePartModelLoginIdRelationListData = data.relationList;
                        let dataGrid = this.domain.dataGrid.getGridInstance();
                        dataGrid.selectRowsByIndexes([0]);
                    } else {
                        this.endUsePartModelLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = lodash.cloneDeep( this.endUsePartModelLoginIdRelationListData );
                }
            } );
        }
    }

    openLoginIdFindForm(rowIndex) {
        // TODO: After login id findform is migrated
        // let dataGrid = this.domain.dataGrid.getGridInstance();
        // let loginIdKey = dataGrid.getKeyByRowIndex(rowIndex);
        // if (!this.domain.recordEdited || loginIdKey == this.selectedRelationKey) {
        //     this.loginIdKey = loginIdKey;
        //     angular.element("#loginIdQuery").modal("show");
        //     openLoginIdFindForm(this);
        // }
    }

    loginIdFindFormGridClickOK(selectedRow) {
        // TODO: After login id findform is migrated
        // angular.element('#loginIdQuery').modal('hide');
        // if (selectedRow && selectedRow[0].loginId) {
        //     let grid = getGridInstance(this.endUsePartModelLoginRelationListGridContainer);
        //     let rows = grid.getVisibleRows();
        //     let loginIdDetails = selectedRow[0];
        //     let row = rows[grid.getRowIndexByKey(this.loginIdKey)];
        //     row.data.loginId = loginIdDetails.loginId;
        //     row.data.firstName = loginIdDetails.firstName;
        //     row.data.lastName = loginIdDetails.lastName;
        //     row.data.phoneNumber = loginIdDetails.phoneNumber;
        //     row.data.departmentNumber = loginIdDetails.departmentNumber;
        //     row.data.title = loginIdDetails.title;
        // }
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber) {
            let entry = {
                "modelNumber":  this.domain.currentSelectedRecord.modelNumber,
                "loginId":      '',
                "businessUnit": this.userData.businessUnit
            };
            this.endUsePartModelLoginIdRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.recordIsEdited();
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = this.domain.dataGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let loginIdRecords = this.endUsePartModelLoginIdRelationListData.filter(record => record.loginId == keyData.loginId);
                if (loginIdRecords && loginIdRecords.length > 1) {
                    this.showWarningMessage("DUPLICATE_LOGIN_ID_RELATION", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                        dataGrid.editCell(rowIndex, "loginId");
                    });
                } else {
                    let params = {
                        "loginId":      keyData.loginId,
                        "businessUnit": this.userData.businessUnit
                    };
                    this.endUsePartModelLoginIdRelationService.getLoginIdList(params).subscribe(data => {
                        if (data.message) {
                            this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let logInIdCheck = data.loginIdList.find(record => record.loginId == keyData.loginId);
                            if (!isNullOrEmpty(logInIdCheck)) {
                                this.saveData();
                            } else {
                                this.showWarningMessage("INVALID_LOGINID", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                    dataGrid.editCell(rowIndex, "loginId");
                                });
                            }
                        }
                    });
                }
            });
        }
    }

    saveData () {
        if ( this.domain.recordEdited ) {
            let dataGrid = this.domain.dataGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params = {
                    "newRelation":          this.newRelation,
                    "updateRelation":       !this.newRelation,
                    "deleteRelation":       false,
                    "modelNumber":          this.domain.currentSelectedRecord.modelNumber,
                    "GModelToLoginidRelPk": keyData.gmodelToLoginidRelPk,
                    "loginId":              keyData.loginId,
                    "emailRecipient":       keyData.emailRecipient != null ? keyData.emailRecipient : "F",
                    "businessUnit":         this.userData.businessUnit
                };
                this.endUsePartModelLoginIdRelationService.saveEndUsePartModelLoginIdRelation(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        for (let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalLoginIdRelationData = lodash.cloneDeep(this.endUsePartModelLoginIdRelationListData);
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                        this.selectedRelationKey = null;
                        this.newRelation = false;
                    }
                });
            });
        }
    }

    triggerDelete() {
        this.showWarningMessage("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.triggerDeleteRelation();
                }
            });
    }

    triggerDeleteRelation () {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber ) {
            let index = this.endUsePartModelLoginIdRelationListData.findIndex(record => record.loginId == selectedRows[0].loginId);
            this.domain.recordEdited = false;
            this.domain.saveDataDisable = true;
            this.selectedRelationKey = null;
            let removed = this.endUsePartModelLoginIdRelationListData.splice(index, 1);
            this.deleteRelation(selectedRows[0]);
        }
    }

    deleteRelation (record) {
        if (!this.domain.recordEdited) {
            let params = {
                "newRelation":    false,
                "updateRelation": false,
                "deleteRelation": true,
                "modelNumber":    this.domain.currentSelectedRecord.modelNumber,
                "loginId":        record.loginId,
                "emailRecipient": record.emailRecipient != null ? record.emailRecipient : "F",
                "businessUnit":   this.userData.businessUnit
            };
            this.endUsePartModelLoginIdRelationService.saveEndUsePartModelLoginIdRelation(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadEndUsePartModelLoginIdRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.endUsePartModelLoginIdRelationListData = lodash.cloneDeep(this.originalLoginIdRelationData);
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
        this.selectedRelationKey = null;
        this.newRelation = false;
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.refresh();
    }

    warningModalOkClick() {
        let action = this.clickOkAction;
        this.clickOkAction = null;
        if (action) {
            action();
        }
    }

    getEndUsePartModelLoginIdRelationListData() {
        return this.endUsePartModelLoginIdRelationListData;
    }

    setEndUsePartModelLoginIdRelationListData(endUsePartModelLoginIdRelationListData:  GModelToLoginidRel[]) {
        this.endUsePartModelLoginIdRelationListData = endUsePartModelLoginIdRelationListData;
    }

    getCurrentSelectedRecord() {
        return this.selectedRelationKey;
    }

    setCurrentSelectedRecord(selectedRelationKey: GModelToLoginidRel) {
        this.selectedRelationKey = selectedRelationKey;
    }

    disabledCreateRelation() {
        return this.domain.recordEdited || this.disableEditSave();
    }

    disabledDeleteRelation() {
        return this.disabledCreateRelation() || (this.selectedRelationKey && this.selectedRelationKey.businessUnit != this.userData.businessUnit);
    }

    disableSaveRelation() {
        return this.domain.saveDataDisable || this.disableEditSave();
    }

    disableEditSave() {
        return !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.modelNumber 
        || this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' 
        || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }
}
