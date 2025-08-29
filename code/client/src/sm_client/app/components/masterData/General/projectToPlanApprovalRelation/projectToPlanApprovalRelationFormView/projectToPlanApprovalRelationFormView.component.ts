// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { ProjectToPlanApprovalRelationFormViewService } from './projectToPlanApprovalRelationFormView.service';
import { ProjectToPlanApprovalRelationDomain } from '../projectToPlanApprovalRelation.domain';
// TODO: Fix hlog import - import $log from "hlog";
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import BaseComponentController from "../../../../baseComponent.controller";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import {GenericCodeMaintenanceFormViewComponent} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GdProjectToLoginDTO } from 'src/sm_client/app/common/dataservice/dto/gdProjectToLoginDTO.model';
import { GdProjectToLoginListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gdProjectToLoginListRequestDTO.model';
import * as lodash from 'lodash';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DeleteGdProjectToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deleteGdProjectToLoginRequestDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { SaveUpdateGdProjectToLoginRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveUpdateGdProjectToLoginRequestDTO.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
    selector: 'project-to-plan-approval-relation-form-view',
    templateUrl: './projectToPlanApprovalRelationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        GenericCodeMaintenanceQueryButtonRowComponent,
        LoginIdFindFormComponent
    ]
})
export class ProjectToPlanApprovalRelationFormView extends BaseComponentController implements OnInit, OnDestroy {
    projectToPlanApprovalRelationFormViewService: ProjectToPlanApprovalRelationFormViewService;
    domain: ProjectToPlanApprovalRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newProjectToPlanApprovalRelationRecord: any;
    record: GdProjectToLoginDTO;
    vari: any[];
    readOnly: boolean;
    loginIdApprovalRelationGridHelper: GridHelper;
    loginIdApprovalRelationGridContainer: string;
    loginIdApprovalRelationGridGenericName: string;
    loginIdApprovalRelationGridConfig: TipGridConfig<GdProjectToLoginDTO>;
    loginIdApprovalGridData: (GdProjectToLoginDTO) [] = [];
    selectedRelation: GdProjectToLoginDTO;
    relationDataEdited: boolean = false;
    isCreatingNewRelation: boolean = false;
    selectMultipleRelation: boolean = false;
    disableDeleteButton: boolean = false;
    selectedRelationOriginalData: GdProjectToLoginDTO;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(projectToPlanApprovalRelationFormViewService: ProjectToPlanApprovalRelationFormViewService, angularDataService: AngularDataService,
        projectToPlanApprovalRelationDomain: ProjectToPlanApprovalRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("projectToPlanApprovalRelationFormView", angularDataService, navigationService, projectToPlanApprovalRelationDomain, tipSharedService);

        this.projectToPlanApprovalRelationFormViewService = projectToPlanApprovalRelationFormViewService;
        this.domain = projectToPlanApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        this.loginIdApprovalRelationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GRID_CONTAINER;
        this.loginIdApprovalRelationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGIN_ID_APPROVAL_GENERIC_NAME;        
        
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.refreshProjectToPlanApprovalRelGrid();
        });
    }

    ngAfterViewInit() {
        this.loginIdApprovalRelationGridHelper = new GridHelper(this.angularDataService, this.loginIdApprovalRelationGridContainer, 
                this.loginIdApprovalRelationGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refreshProjectToPlanApprovalRelGrid() {
        this.loadProjectToApprovalRelation();
        if (this.loginIdApprovalGridData && this.loginIdApprovalGridData.length > 0) {
            this.selectedRelation = this.loginIdApprovalGridData[0];
            this.dataGrid.getGridInstance().selectRows([this.selectedRelation], false);
        }
        this.relationDataEdited = false;
    }

    loadGridConfigAndData () {
        this.loginIdApprovalRelationGridConfig = this.getApprovalRelationGridConfigs();
        this.loadProjectToApprovalRelation();
    }

    loadProjectToApprovalRelation() {
        let notLoad = this.loginIdApprovalGridData && !this.objectIsEmpty(this.domain.currentSelectedRecord)
            && this.loginIdApprovalGridData.length > 0 && this.loginIdApprovalGridData[0].project == this.domain.currentSelectedRecord.project;
        if (!notLoad) {
            let params: GdProjectToLoginListRequestDTO = {
                "project":      this.domain.currentSelectedRecord.project,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.userData.usingChildren
            };
            this.projectToPlanApprovalRelationFormViewService.getGdProjectToLoginList(params).subscribe(result => {
                if (result.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loginIdApprovalGridData = lodash.get(result, 'gdProjectToLoginList', []);
                }
                this.selectedRelation = {};
                this.dataGrid.getGridInstance().clearSelection();
                this.isCreatingNewRelation = false;
                this.relationDataEdited = false;
                this.selectMultipleRelation = false;
            });
        }
    }

    getApprovalRelationGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdApprovalRelationGridContainer);
        gridConfig.columns = this.projectToPlanApprovalRelationFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
            if (this.loginIdApprovalGridData.length > 0) {
                let dataGrid = this.dataGrid.getGridInstance();
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.selectedRelation;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelation = e.component.getSelectedRowsData()[0];
                } else {
                    dataGrid.selectRows([this.selectedRelation], false);
                }
                if (this.domain.isViewOnly() || (this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                } else {
                    this.disableDeleteButton = false;
                }
            } else {
                this.disableDeleteButton = true;
                this.selectedRelation = null;
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit) || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (this.relationDataEdited == false && e.data) {
                this.selectedRelation = e.data;
            }
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRows([this.selectedRelation], false);
            if (this.domain.isViewOnly() || (this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("loginid", "allowEditing", true);
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRows([this.selectedRelation], false);
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
            if (this.relationDataEdited == true && this.selectedRelation != e.data) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    prepareParams(rows: LoginIdFindFormEvent) {
        let relationList = [];
        rows.forEach(element => {
            if (element.loginId) {
                let relationRecord: GdProjectToLoginDTO = {
                    "project":          this.domain.currentSelectedRecord.project,
                    "loginid":          element.loginId,
                    "origBusinessUnit": element.businessUnit,
                    "businessUnit":     this.userData.businessUnit
                };
                relationList.push(relationRecord);
            }
        });
        let params: SaveUpdateGdProjectToLoginRequestDTO = {
            "gdProjectToLoginList": relationList,
            "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":             this.domain.userData.usingChildren
        };

        return params;
    }

    loginIdFindFormOkClicked(selectedRows: LoginIdFindFormEvent) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.loginIdApprovalGridData.some(item2 => item2.loginid == item.loginId));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_APPROVAL_RELATION;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params = this.prepareParams(selectedRows);
                    this.saveRelations(params);
                }
            }
        } else {
            if (selectedRows && selectedRows[0].loginId) {
                this.selectedRelation.loginid = selectedRows[0].loginId;
                this.selectedRelation.firstname = selectedRows[0].firstName;
                this.selectedRelation.lastname = selectedRows[0].lastName;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.businessUnit = this.userData.businessUnit;
                this.relationDataEdited = true;
            }
        }
    }

    saveRelations(params: SaveUpdateGdProjectToLoginRequestDTO) {
        this.projectToPlanApprovalRelationFormViewService.saveUpdateGdProjectToLogin(params).subscribe(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loginIdApprovalGridData = [];
                this.relationDataEdited = false;
                this.loadProjectToApprovalRelation();
            }
        });
    }

    saveRelationChanges() {
        if (this.selectedRelation.loginid) {
            if (this.loginIdApprovalGridData.map(item => {
                return item.loginid;
            }).indexOf(this.selectedRelation.loginid) == this.loginIdApprovalGridData.map(item => {
                return item.loginid;
            }).lastIndexOf(this.selectedRelation.loginid)) {
                let params: SaveUpdateGdProjectToLoginRequestDTO = {
                    "gdProjectToLoginList": [ this.selectedRelation ],
                    "businessUnit":         this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                    "queryLbu":             this.domain.userData.usingChildren
                };
                this.saveRelations(params);
            } else {
                let warningMessage = this.vari[0].DUPLICATE_LOGIN_ID_APPROVAL_RELATION;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_LOGIN_ID;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.relationDataEdited = true;
        let newRelation = {
            "project":          this.domain.currentSelectedRecord.project,
            "loginid":          null,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": this.userData.businessUnit
        };
        this.loginIdApprovalGridData.push(newRelation);
        this.selectedRelation = newRelation;
        let index = this.loginIdApprovalGridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([index]);
    }

    deleteRelation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteloginIdRelation();
                }
            });
    }

    deleteloginIdRelation() {
        let params: DeleteGdProjectToLoginRequestDTO = {
            "gdProjectToLogin": this.selectedRelation,
            "businessUnit":     this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":         this.domain.userData.usingChildren
        };

        this.projectToPlanApprovalRelationFormViewService.deleteGdProjectToLogin(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.loginIdApprovalGridData && this.loginIdApprovalGridData.length > 0) {
            let index = this.loginIdApprovalGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.loginIdApprovalGridData.splice(index, 1);
                if (this.loginIdApprovalGridData.length > 0) {
                    this.selectedRelation = this.loginIdApprovalGridData[0];
                } else {
                    this.selectedRelation = {};
                }
            }
        }
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.loginIdApprovalGridData.splice(this.loginIdApprovalGridData.length - 1, 1);
            if (this.loginIdApprovalGridData.length > 0) {
                this.selectedRelation = this.loginIdApprovalGridData[0];
            }
        } else {
            let index = this.loginIdApprovalGridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.loginIdApprovalGridData[index] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.relationDataEdited = false;
        this.selectMultipleRelation = false;
    }

    openLoginIdFindForm() {
        this.selectMultipleRelation = true;
        this.loginIdFindFormComponent.showFindForm(undefined, this.selectMultipleRelation);
    }

    openGridLoginIdFindForm(index: number) {
        let dataGrid = this.dataGrid.getGridInstance();
        let record = dataGrid.getKeyByRowIndex(index);
        if (!(this.relationDataEdited && record != this.selectedRelation)) {
            this.selectMultipleRelation = false;
            if (!this.relationDataEdited || this.loginIdApprovalGridData[index] == this.selectedRelation) {
                this.loginIdFindFormComponent.showFindForm();
            }
        }
    }

    onloginIdValueChanged(e: ValueChangedEvent) {
		this.selectedRelation.loginid = e.value;
        this.relationDataEdited = true;
	}

    disabledCreateRelation() {
        return this.relationDataEdited == true || this.domain.isViewOnly() || this.objectIsEmpty(this.domain.currentSelectedRecord) || 
            (this.userData.masterBusinessUnit == this.userData.businessUnit && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }

    disabledDeleteRelation() {
        return (this.relationDataEdited == true  || this.domain.isViewOnly() || this.disableDeleteButton);
    }

    disableSaveRelation() {
        return this.relationDataEdited == false || this.domain.isViewOnly();
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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
