'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcLoginIdRelationService } from './ncLoginIdRelation.service';

// Module Specific common controler that extends BaseComponentController can be used
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ApprovalGroupCommonController } from '../../approvalGroupCommon.controller';
import { ApprovalGroupDomain } from '../../approvalGroup.domain';
import { ApprovalGroupService } from '../../approvalGroup.service';
import { GApprGroupsToLoginRel } from 'src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { ApprGroupsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model';
import { removeApprGroupRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/removeApprGroupRelRequestDTO.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { ApprGroupsRelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprGroupsRelUpdateRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { Router } from '@angular/router';
import { DevExtremeModule, DxTextBoxModule } from 'devextreme-angular';


@Component({
    selector: 'nc-login-id-relation',
    templateUrl: './ncLoginIdRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DevExtremeModule,
        DxTextBoxModule,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent
    ]
})
export class NcLoginIdRelationComponent extends ApprovalGroupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<GApprGroupsToLoginRel, ApprovalGroupDomain, NcLoginIdRelationService> {

    domain: ApprovalGroupDomain;
    relationService: NcLoginIdRelationService;
    selectedRelationIndex: number;
    selectedRelation: GApprGroupsToLoginRel;
    selectedRelationOriginalData: GApprGroupsToLoginRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: GApprGroupsToLoginRel[];
    gridDataCopyBeforeInserting: GApprGroupsToLoginRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    relationDataEdited: boolean;
    appliesToModule: string;
    multiSelectFindForm: boolean;
    gridKey: GApprGroupsToLoginRel;
    oldRecord: GApprGroupsToLoginRel;
    loginIdLookUp: FindFormLoginIdDTO;
    newRec: number;

    @ViewChild("ncLoginIdRelationGrid") dataGrid: GridComponent;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    screenViewOnly: boolean;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(relationService: NcLoginIdRelationService, ApprovalGroupDomain: ApprovalGroupDomain,
        approvalGroupDomain: ApprovalGroupDomain, tipSharedService: TipSharedService, approvalGroupService: ApprovalGroupService, router: Router) {
        super("ncLoginIdRelation", approvalGroupService, ApprovalGroupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = approvalGroupDomain;
        this.appliesToModule = "NC";
        this.screenViewOnly = true;
        if (this.userData.menuAccessMap.ACfrmGApprGroups330) {
            if (this.userData.menuAccessMap.ACfrmGApprGroups330.accessType == "E") {
                this.screenViewOnly = false;
            }
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            if (this.domain.currentSelectedRecord) {
                this.loadgridData();
            }
            this.domain.relationDataEdited = false;
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadgridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = 'gridListContainer';
        this.gridContainerGenericName = 'gridListGeneric';
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.getLoginIdInfoList();
        this.oldRecord = {};
        this.selectedRelation = {};
        this.gridKey = {};
        this.setAccess();
    }

    setAccess() {
       this.relationIsScreenReadOnly = lodash.isEqual(this.domain.currentSelectedRecord, {}) || this.screenViewOnly;
    }

    loadgridData() {

          if(lodash.isEqual(this.domain.currentSelectedRecord,{})) {
            return;
           }
            let params: ApprGroupsRequestDTO = {
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit,
                "approvalGroup": this.domain.currentSelectedRecord.approvalGroup,
                "queryLbu":      this.domain.usingChildren,
                "module":        this.appliesToModule
            };

            this.relationService.getRelationRecordList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('gridData: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.relations) {
                        this.gridData = this.getLoginIdRelationByModule(data.relations, this.appliesToModule);
                        this.multiSelectFindForm = false;
                    } else {
                        this.gridData = [];
                    }
                    this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.gridData);
                    this.dataGrid.getGridInstance().refresh();
                }
            });

            this.domain.relationDataEdited = false;
            this.isCreatingNewRelation = false;
    }

    relationModified(edited: boolean) {
        this.domain.relationDataEdited = edited;
    }

    getGridConfig() {
        let gridColumns = this.relationService.getListGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<GApprGroupsToLoginRel,
            ApprovalGroupDomain, NcLoginIdRelationService>(this, gridColumns, this.domain);
    
        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != this.userData.businessUnit || this.screenViewOnly) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
                e.component.columnOption("useAsPrimary", "allowEditing", false);
                e.component.columnOption("useAsEscalation", "allowEditing",false);
                e.component.columnOption("appliesToApprovals", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
                e.component.columnOption("useAsPrimary", "allowEditing", true);
                e.component.columnOption("useAsEscalation", "allowEditing",true);
                e.component.columnOption("appliesToApprovals", "allowEditing", true);
            }
           e.component.selectRowsByIndexes([e.rowIndex]);     
        };
        
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.gridData.indexOf(e.data);
            if (this.domain.relationDataEdited == true && index != this.selectedRelationIndex ||( e.data && e.data.businessUnit != this.userData.businessUnit) || this.screenViewOnly) {
                e.cancel = true;
            } else {
                if (index == this.selectedRelationIndex) {
                    this.oldRecord.gapprGroupsToLoginRelPk = e.data.gapprGroupsToLoginRelPk;
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            let field = e.dataField;
            if (e.parentType === "dataRow" && this.checkFieldOnEditorPreparation(field)) {
                e.editorOptions.onValueChanged = ( args ) => {
                    if(lodash.isEqual(e.row.data, this.selectedRelation) || !this.domain.relationDataEdited) {
                        // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                        e.row.data[field] = args.value == true ? 'T' : 'F';
                        this.relationModified(true);
                        this.selectedRelation = e.row.data;
                        e.component.selectRows([this.selectedRelation], false);
                        this.selectedRelationIndex = e.row.rowIndex; 
                    } else {
                        e.setValue(!args.value);
                        e.cancel = true;
                    }
                };
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    insertMultipleRelation() {
        this.multiSelectFindForm = true;
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm(null, true);
        })
    }

    initDefaultRow() {
        let params = {
            "approvalGroup":      this.domain.currentSelectedRecord.approvalGroup,
            "businessUnit":       this.userData.businessUnit,
            "loginid":            "",
            "firstName":          "",
            "lastName":           "",
            "appliesToModule":    this.appliesToModule,
            "useAsPrimary":       "F",
            "useAsEscalation":    "F",
            "appliesToApprovals": "F",
            "appliesToDashboard": "F",
        };
        return params;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = this.initDefaultRow();
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.relationModified(true);
        this.isCreatingNewRelation = true;
    }

    cancelRelationChanges() {
        this.loadgridData();
        this.isCreatingNewRelation = false;
        this.relationModified(false);
    }

    saveRelationChanges() {
            let param = lodash.cloneDeep(this.selectedRelation);
          
            if (!this.multiSelectFindForm) {
                this.saveNcLoginIdRel([param]);
            }
     }

        openLoginIdFindForm(index: number) {
        if ( index != this.selectedRelationIndex) {
            return;
        }
        let datagrid = this.dataGrid.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        this.oldRecord = this.gridKey;
        this.multiSelectFindForm = false;
      
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    onLoginIdValueChanged(e) {

        let loginId = e.value ? e.value.toLowerCase() : '';
        this.selectedRelation.loginid = loginId;
        let loginInfo = this.loginIdLookUp.find(item => {
            if (item.loginId === loginId) {
                return item;
            }
        });
        if (loginInfo) {
            this.selectedRelation.firstName = loginInfo.firstName;
            this.selectedRelation.lastName = loginInfo.lastName;
        } else {
            this.selectedRelation.firstName = '';
            this.selectedRelation.lastName = '';
        }
        this.relationModified(true);

    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if ( this.multiSelectFindForm ) {
            //For multiple
            if ( data && data.length > 0) {
                let newRows = [];
                for (let i = 0; i < data.length; i++) {
                    let params = this.initDefaultRow();
                    params.loginid = data[i].loginId;
                    params.firstName = data[i].firstName;
                    params.lastName = data[i].lastName;
                    newRows.push(params);
                }
                this.isCreatingNewRelation = true;
                this.saveNcLoginIdRel(newRows);
            }
        } else {
            if ( data && data[0] ) {
                this.gridKey.loginid = data[0].loginId;
                this.gridKey.firstName = data[0].firstName;
                this.gridKey.lastName = data[0].lastName;
                this.gridKey.businessUnit = this.userData.businessUnit;
                this.domain.relationDataEdited = true;
                this.isCreatingNewRelation = true;
            }
        }
    }

    drilldownLoginId(data: any) {
        let loginId = data.data.loginid;
        let index = data.rowIndex;
        if (this.domain.screenIsViewOnly || index != this.selectedRelationIndex) {
            return;
        }

        if ( !isNullOrEmpty( loginId )) {
            let userData = this.tipSharedService.angularDataService.getUser().getUserData();
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": loginId,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(this.vari[0].LOGIN_ID, params);
            })
        }
    }

    openDeleteRelationConfirmation() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: removeApprGroupRelRequestDTO = {
            "approvalGroup":   this.selectedRelation.approvalGroup,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule,
            "loginid":         this.selectedRelation.loginid
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridData.splice(this.selectedRelationIndex, 1);
                if (this.gridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.gridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.selectedRelation = this.gridData[this.selectedRelationIndex];
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                this.gridDataCopyBeforeInserting = lodash.cloneDeep(this.gridData);
               
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    saveNcLoginIdRel(data: GApprGroupsToLoginRel[]) {

        let params: ApprGroupsRelUpdateRequestDTO = {
            "relations":       [],
            "approvalGroup":   null,
            "businessUnit":    this.userData.businessUnit,
            "appliesToModule": this.appliesToModule
        };
        for (var i = 0; i < data.length; i++) {
            if (data[i].loginid) {
                var exists = false;
                for (var j = 0; j < this.gridDataCopyBeforeInserting.length; j++) {
                    exists = false;

                    if (this.gridDataCopyBeforeInserting[j].loginid && (this.gridDataCopyBeforeInserting[j].loginid == data[i].loginid) && this.isCreatingNewRelation) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    let ncLoginIdRel = lodash.cloneDeep(data[i]);
                    params.relations.push(ncLoginIdRel);
                } else {
                    let warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_REL_EXIST;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    if (data[i].gapprGroupsToLoginRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFindForm = false;
                    }
                    break;
                }
                params.approvalGroup = this.domain.currentSelectedRecord.approvalGroup;
            } else {
                let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                exists = true;
                this.setParamOnError();
                break;
            }
        }
        if (!exists) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message == "ENTER_VALID_LOGIN_ID") {
                        let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gapprGroupsToLoginRelPk != 0) {
                            this.loadgridData();
                        }
                    } else if (data.message == "LOGIN_ID_NOT_CONFIGURED") {
                        let warningMessage = this.vari[0].LOGIN_ID_NOT_CONFIGURED;
                        warningMessage = warningMessage.replace( "%1%", this.appliesToModule );
                        for (let k = 0; k < data.invalidLoginIds.length; k++) {
                             warningMessage = warningMessage.concat( "\n" + data.invalidLoginIds[k] );
                        }
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        if (this.oldRecord.gapprGroupsToLoginRelPk != 0) {
                            this.loadgridData();
                        }
                    } else {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    if (this.multiSelectFindForm) {
                        this.multiSelectFindForm = false;
                    }
                    this.domain.relationDataEdited = false;
                    this.isCreatingNewRelation = false;
                    this.loadgridData();
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.domain.relationDataEdited = true;
        this.isCreatingNewRelation = true;
    }

    getCurrentDate() {
        let currentDate = dateToFrmtDate(new Date());
        return currentDate;
    }

    getLoginIdInfoList() {
        let params: FindFormLoginIdRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.relationService.getLoginIdList(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loginIdLookUp = data.loginIdList;
            }
        });
    }

}
