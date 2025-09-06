'use strict';
import { EndUsePartModelCommonController } from '../endUsePartModelCommon.controller';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EndUsePartModelLoginIdRelationService } from './endUsePartModelLoginIdRelation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EndUsePartModelDomain } from '../endUsePartModel.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { GModelToLoginidRel } from 'src/sm_client/app/common/dataservice/domain/gModelToLoginidRel.model';
import {GRID_CONTAINERS_GENERIC_NAMES} from '../../../../components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { EndUsePartModelLoginRelationDTO } from 'src/sm_client/app/common/dataservice/dto/endUsePartModelLoginRelationDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils'
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
	selector: 'end-use-part-model-login-id-relation',
	templateUrl: './endUsePartModelLoginIdRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class EndUsePartModelLoginIdRelation extends EndUsePartModelCommonController implements OnInit, OnDestroy {
    endUsePartModelLoginIdRelationService: EndUsePartModelLoginIdRelationService;
    domain: EndUsePartModelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    endUsePartModelLoginRelationListGridContainer: string;
    endUsePartModelLoginIdRelationListGridGenericName: string;
    endUsePartModelLoginIdRelationListData: EndUsePartModelLoginRelationDTO[];
    originalLoginIdRelationData: EndUsePartModelLoginRelationDTO[];
    newRelation: boolean;
    selectedRelationKey: EndUsePartModelLoginRelationDTO;
    clickOkAction: any;
    gridCanEdit: boolean;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    endUsePartModelLoginIdRelationListGridConfig: TipGridConfig<EndUsePartModelLoginRelationDTO>;
    endUsePartModelLoginIdRelationGridHelper: GridHelper;
    loginIdKey: EndUsePartModelLoginRelationDTO;
    
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
	@ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(endUsePartModelLoginIdRelationService: EndUsePartModelLoginIdRelationService, angularDataService: AngularDataService, 
        endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("endUsePartModelLoginIdRelation", angularDataService, navigationService, endUsePartModelDomain, tipSharedService, messageDialogBoxService, router);
        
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
        this.gridCanEdit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber && !this.domain.screenReadOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.loadEndUsePartModelLoginIdRelationList();
        this.endUsePartModelLoginIdRelationGridHelper = new GridHelper(this.angularDataService, this.endUsePartModelLoginRelationListGridContainer, 
                this.endUsePartModelLoginIdRelationListGridGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    loadData () {
        this.gridCanEdit = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.modelNumber && !this.domain.screenReadOnly && this.domain.currentSelectedRecord.rstatus == 'A' && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
        this.endUsePartModelLoginIdRelationListGridConfig = this.getEndUsePartModelLoginIdRelationGridConfig();
        this.loadEndUsePartModelLoginIdRelationList();
    }

    getEndUsePartModelLoginIdRelationGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.endUsePartModelLoginRelationListGridContainer);
        gridConfig.columns = this.endUsePartModelLoginIdRelationService.getEndUsePartModelLoginIdRelationGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let selectedRows = e.component.getSelectedRowsData();
            if (this.newRelation) {
                e.component.selectRows([this.endUsePartModelLoginIdRelationListData[-1]], false);
            } else if (selectedRows && selectedRows.length > 0) {
                e.component.selectRows(selectedRows[0], false);
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };
        
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if ((this.domain.recordEdited && e.key != this.selectedRelationKey) 
                || (this.selectedRelationKey && this.selectedRelationKey.businessUnit != this.userData.businessUnit) 
                || (e.column.dataField == "loginId" && !this.newRelation)) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
			if (e.rowType !== "data" || this.domain.recordEdited) {
                return;
            }
            this.setCurrentSelectedRecord(e.row.data);
            e.component.selectRowsByIndexes([e.rowIndex]);
		};

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
            if (!this.domain.recordEdited && key) {
                this.setCurrentSelectedRecord(key);
            } else if (key && !lodash.isEqual(key, this.selectedRelationKey)) {
				e.component.deselectRows(key);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == "emailRecipient") {
                e.editorOptions.onValueChanged = (args) => {
                    if (!this.domain.recordEdited || lodash.isEqual(e.row.data, this.selectedRelationKey)) {
                        e.row.data.emailRecipient = args.value ? "T" : "F";
                        this.recordIsEdited();
                        if (!lodash.isEqual(e.row.data, this.selectedRelationKey)) {
                            this.setCurrentSelectedRecord(e.row.data);
                            e.component.selectRowsByIndexes([e.row.rowIndex]);
                        }
                    } else {
                        e.cancel;
                        // e.row.data.emailRecipient = args.previousValue ? "T" : "F";
                    }
                };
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
                        let dataGrid = this.dataGrid.getGridInstance();
                        dataGrid.selectRowsByIndexes([0]);
                    } else {
                        this.endUsePartModelLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = lodash.cloneDeep( this.endUsePartModelLoginIdRelationListData );
                }
            } );
        }
    }

    openLoginIdFindForm(rowIndex: number) {
        let dataGrid = this.dataGrid.getGridInstance();
        let loginIdKey = dataGrid.getKeyByRowIndex(rowIndex);
        if (!this.domain.recordEdited || loginIdKey == this.selectedRelationKey) {
            this.loginIdKey = loginIdKey;
            this.loginIdFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent) {
        if (selectedRow && selectedRow[0].loginId) {
            let grid = this.dataGrid.getGridInstance();
            let rows = grid.getVisibleRows();
            let loginIdDetails = selectedRow[0];
            let row = rows[grid.getRowIndexByKey(this.loginIdKey)];
            row.data.loginId = loginIdDetails.loginId;
            row.data.firstName = loginIdDetails.firstName;
            row.data.lastName = loginIdDetails.lastName;
            row.data.phoneNumber = loginIdDetails.phoneNumber;
            row.data.departmentNumber = loginIdDetails.departmentNumber;
            row.data.title = loginIdDetails.title;
        }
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
            // this.dataGrid.getGridInstance().selectRows([this.selectedRelationKey], false);
        }
    }

    triggerSaveRelation () {
        if ( this.domain.recordEdited ) {
            let dataGrid = this.dataGrid.getGridInstance();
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
            let dataGrid = this.dataGrid.getGridInstance();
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
                        this.clearDomainFlags();
                        this.newRelation = false;
                        this.dataGrid.getGridInstance().refresh();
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
        let dataGrid = this.dataGrid.getGridInstance();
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
        let dataGrid = this.dataGrid.getGridInstance();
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

    onLoginIdValueChanged(e: ValueChangedEvent) {
		this.selectedRelationKey.loginId = e.value.toLowerCase();
        this.recordIsEdited();
	}

    showFindFormEllipsis() {
        return !(this.domain.screenReadOnly || this.domain.currentSelectedRecord.rstatus == 'I' 
            || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit);
    }
}
