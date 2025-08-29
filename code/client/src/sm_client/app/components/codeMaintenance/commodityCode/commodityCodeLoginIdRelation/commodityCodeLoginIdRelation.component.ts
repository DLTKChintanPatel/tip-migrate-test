// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component,  OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CommodityCodeLoginIdRelationService } from './commodityCodeLoginIdRelation.service';
import { CommodityCodeDomain } from '../commodityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { CommCodeLoginIdRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeLoginIdRelationListRequestDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { CommCodeLoginIdRelationDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeLoginIdRelationDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { CommCodeLoginIdRelationUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeLoginIdRelationUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'commodity-code-login-id-relation',
    templateUrl: './commodityCodeLoginIdRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LoginIdFindFormComponent
    ]
})
export class CommodityCodeLoginIdRelation extends BaseComponentController implements OnInit, OnDestroy {
    commodityCodeLoginIdRelationService: CommodityCodeLoginIdRelationService;
    angularDataService: AngularDataService;
    domain: CommodityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: CommCodeLoginIdRelationDTO;
    vari: any[];
    screenIsViewOnly: boolean;
    commodityCodeLoginIdRelationListData: CommCodeLoginIdRelationDTO[];
    originalLoginIdRelationData: CommCodeLoginIdRelationDTO[];
    newRelation: boolean;
    selectedRelationKey: CommCodeLoginIdRelationDTO;
    loginIdKey: CommCodeLoginIdRelationDTO;
    relationDataEdit: boolean;

    gridListContainer: string;
    gridListGenericName: string;
    gridListHelper: GridHelper;
    gridListConfig: TipGridConfig<CommCodeLoginIdRelationDTO>;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(commodityCodeLoginIdRelationService: CommodityCodeLoginIdRelationService, angularDataService: AngularDataService,
        commodityCodeDomain: CommodityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("commodityCodeLoginIdRelation", angularDataService, navigationService, commodityCodeDomain, tipSharedService);

        this.commodityCodeLoginIdRelationService = commodityCodeLoginIdRelationService;
        this.domain = commodityCodeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

         // Add your grid container and generic name.
         this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER;
         this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME;
 
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadCommodityCodeLoginIdRelationList();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.cancelData();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridListHelper = new GridHelper(this.angularDataService, this.gridListContainer, 
            this.gridListGenericName, this.dataGrid.getGridInstance());
       this.loadCommodityCodeLoginIdRelationList();
       this.gridListConfig = this.commodityCodeLoginIdRelationSetGridConfig();
    }

    setScreenViewOnly() {
       this.screenIsViewOnly = this.domain.viewOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.RStatus == "I" || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || this.userData.menuAccessMap.MDfrmCommodity953.accessType == "V"   
    }

    isSaveDeleteButtonDisable() {
       return  this.relationDataEdit || !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.commRefNum || this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit || (this.selectedRelationKey && this.selectedRelationKey.businessUnit != this.userData.businessUnit)
    }

    commodityCodeLoginIdRelationSetGridConfig ( ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.commodityCodeLoginIdRelationService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.dataGrid.getGridInstance();
            let selectedRows = e.component.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( [0] );
            }
        };
       
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.commodityCodeLoginIdRelationListData.indexOf(e.data);
            console.log(`relationDataEdit: ${JSON.stringify(this.relationDataEdit)} e.key: ${JSON.stringify(e.key)} selectedRelationKey: ${JSON.stringify(this.selectedRelationKey)} e.key != selectedRelationKey: ${JSON.stringify(e.key != this.selectedRelationKey)}`);
            if ((this.relationDataEdit && e.key != this.selectedRelationKey) || (this.selectedRelationKey.businessUnit != this.userData.businessUnit)) {
                e.cancel = true;
            }
        };

        gridConfig.onRowUpdating = (e) => {
            if (!this.relationDataEdit) {
                this.selectedRelationKey = e.key;
                this.setRelationDataEdit(true);
            }
        };

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            e.component.selectRowsByIndexes([e.rowIndex]);

            if (this.screenIsViewOnly) {
            e.component.columnOption("loginId", "allowEditing", false);
        } else {
            e.component.columnOption("loginId", "allowEditing", true);
        }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (!this.relationDataEdit) {
                let key = e.selectedRowKeys.length > 0 ? e.selectedRowKeys[0] : null;
                this.selectedRelationKey = key;
            }
        };
       
        return gridConfig;
    }

    loadCommodityCodeLoginIdRelationList () {

        this.setScreenViewOnly();
        if ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum ) {
            let params : CommCodeLoginIdRelationListRequestDTO = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.commodityCodeLoginIdRelationService.listCommodityCodeLoginIdRelations( params ).subscribe( data =>{
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if ( data.relationList ) {
                        this.commodityCodeLoginIdRelationListData = data.relationList;
                    } else {
                        this.commodityCodeLoginIdRelationListData = [];
                    }
                    this.originalLoginIdRelationData = lodash.cloneDeep( this.commodityCodeLoginIdRelationListData );
                }
            } );
        }
    }

    showOkWarning(message: string) {
        return this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
    }

    triggerSaveRelation () {
        if ( this.relationDataEdit ) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params : FindFormLoginIdRequestDTO = {
                    "businessUnit": this.userData.businessUnit
                };
                this.commodityCodeLoginIdRelationService.getLoginIdList(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.showOkWarning(warningMessage);
                    } else {
                        let found = false;
                        for (let loginIdEntry of data.loginIdList) {
                            if (loginIdEntry.loginId === keyData.loginId) {
                                let count = 0;
                                for (let relation of this.commodityCodeLoginIdRelationListData) {
                                    if (relation.loginId === keyData.loginId) {
                                        count++;
                                    }
                                }
                                if (count === 1) {
                                    this.saveData();
                                } else if (count > 1) {
                                    let warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_RELATION;
                                    this.showOkWarning(warningMessage).then(() => {
                                        let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                        dataGrid.editCell(rowIndex, "loginId");
                                    });
                                }
                                found = true;
                                break;
                            }
                        }
                        if (!found) {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            this.showOkWarning(this.warningMessage).then(() => {
                                let rowIndex = dataGrid.getRowIndexByKey(this.selectedRelationKey);
                                dataGrid.editCell(rowIndex, "loginId");
                            });
                        }
                    }
                });
               
            });
        }
    }

    saveData () {
        if ( this.relationDataEdit ) {
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.byKey(this.selectedRelationKey).then(keyData => {
                let params: CommCodeLoginIdRelationUpdateRequestDTO = {
                    "isNew":                 this.newRelation,
                    "isUpdate":              !this.newRelation,
                    "isDelete":              false,
                    "commRefNum":            this.domain.currentSelectedRecord.commRefNum,
                    "gcommCodeToLoginRelPk": keyData.gcommCodeToLoginRelPk,
                    "loginId":               keyData.loginId,
                    "businessUnit":          this.userData.businessUnit
                };
                this.commodityCodeLoginIdRelationService.saveUpdateCommodityCodeLoginIdRelation(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.showOkWarning(warningMessage);
                    } else {
                        for (let field of Object.getOwnPropertyNames(data.relation)) {
                            keyData[field] = data.relation[field];
                        }
                        this.originalLoginIdRelationData = lodash.cloneDeep(this.commodityCodeLoginIdRelationListData);
                        this.setRelationDataEdit(false);
                        this.selectedRelationKey = {};
                        this.newRelation = false;
                    }
                });
            });
        }
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if(response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        })
    }

    deleteRelation () {
        if (!this.relationDataEdit) {
            let params = {
                "isNew":        false,
                "isUpdate":     false,
                "isDelete":     true,
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "loginId":      this.selectedRelationKey.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.commodityCodeLoginIdRelationService.saveUpdateCommodityCodeLoginIdRelation(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.showOkWarning(warningMessage);
                } else {
                    this.setRelationDataEdit(false);
                    this.selectedRelationKey = {};
                    this.loadCommodityCodeLoginIdRelationList();
                }
            });
        }
    }

    cancelData() {
        this.cancelRelationData();
    }

    cancelRelationData () {
        this.commodityCodeLoginIdRelationListData = lodash.cloneDeep(this.originalLoginIdRelationData);
        this.setRelationDataEdit(false);
        this.domain.newRecord = false;
        this.selectedRelationKey = {};
        this.newRelation = false;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
    }

    openLoginIdFindForm(rowIndex: number) {
        let grid = this.dataGrid.getGridInstance();
        let loginIdKey = grid.getKeyByRowIndex(rowIndex);
        if (!this.relationDataEdit || loginIdKey == this.selectedRelationKey) {
            this.loginIdKey = loginIdKey;
            this.loginIdFindFormComponent.showFindForm();
        }
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent) {
        if (selectedRow && selectedRow[0].loginId) {
            let grid = this.dataGrid.getGridInstance();
            let rows = grid.getVisibleRows();
            let index = grid.getRowIndexByKey(this.loginIdKey);
            rows[index].data.loginId = selectedRow[0].loginId;
            rows[index].data.firstName = selectedRow[0].firstName;
            rows[index].data.lastName = selectedRow[0].lastName;
            this.setRelationDataEdit(true);
        }
    }

    onLoginIdValueChanged(e: ValueChangedEvent, options) {
		options.data.loginId = e.value;
        this.setRelationDataEdit(true);
    }

    createNewRelation () {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.commRefNum) {
            let entry = {
                "commRefNum":   this.domain.currentSelectedRecord.commRefNum,
                "loginId":      '',
                "businessUnit": this.userData.businessUnit
            };
            this.commodityCodeLoginIdRelationListData.push(entry);
            this.selectedRelationKey = entry;
            this.newRelation = true;
            this.setRelationDataEdit(true);
            this.dataGrid.getGridInstance().refresh();
        }
    }

    setRelationDataEdit(flag: boolean) {
        this.relationDataEdit = flag;
        this.domain.recordEdited = flag;
    }

    isLoginFieldEditable(options) {
        let selectedRelationIndex = options.component.getRowIndexByKey(this.selectedRelationKey);
        return !(this.domain.viewOnly || this.domain.currentSelectedRecord.RStatus == 'I' || this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit || (this.domain.recordEdited && options.rowIndex != selectedRelationIndex))
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdit && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}
