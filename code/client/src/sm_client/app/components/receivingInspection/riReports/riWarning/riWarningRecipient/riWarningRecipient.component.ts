import { RiWarningCommonController } from '../RiWarningCommon.controller';
import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiWarningDomain } from '../riWarning.domain';
import { TRIWarningOptions } from 'src/sm_client/app/common/dataservice/domain/tRIWarningOptions.model';
import { AgentInfoDTO } from 'src/sm_client/app/common/dataservice/dto/agentInfoDTO.model';
import { FindFormLoginIdDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import * as lodash from 'lodash';
import { RiWarningRecipientService } from './riWarningRecipient.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'ri-warning-recipient',
    templateUrl: './riwarningrecipient.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LoginIdFindFormComponent
    ]})
export class RiWarningRecipient extends RiWarningCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: RiWarningDomain;
    riWarningRecipientService: RiWarningRecipientService;
    messageDialogBoxService: MessageDialogBoxService;
    isCreatingNewRecipient: boolean;
    isDataModified: boolean;
    selectedRelationIndex: number;
    isScreenReadOnly: boolean;
    originalGridData: FindFormLoginIdDTO[];
    btnState: { [key: string]: any};
    tRIWarningOptions: TRIWarningOptions;
    queryData: AgentInfoDTO;
    selectedRelation: FindFormLoginIdDTO;
    selectedRecordIndex: number;
    selectedRelationOriginalData: FindFormLoginIdDTO;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    
    @ViewChild(GridComponent) dataGrid: GridComponent;
    gridContainer: string;
    gridGenericName: string;
    gridData: FindFormLoginIdDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<FindFormLoginIdDTO>;
    gridDataSource: TipGridDataSource<any>;

    constructor(riWarningRecipientService: RiWarningRecipientService, riWarningDomain: RiWarningDomain, 
            messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super('riwarningrecipient', navigationService, riWarningDomain, tipSharedService, router);
        this.domain = riWarningDomain;
        this.riWarningRecipientService = riWarningRecipientService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
    }

    ngAfterViewInit(): void {
        this.domain.dataGrid = this.dataGrid;
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentRiWarningRecipientGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
            );
        this.loadGridData();
    }

    initializeVariables() {
        this.isCreatingNewRecipient = false;
        this.isDataModified = false;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    true,
            "disableOk":     true,
            "disableCancel": true
        };

        this.queryData = {};
        this.tRIWarningOptions = {};
        this.selectedRelation = {};
        this.selectedRelationIndex = 0;

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RI_WARNING_RECIPIENT_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RI_WARNING_RECIPIENT_GENERIC_NAME;
        this.gridData = [];
        this.isScreenReadOnly = this.domain.accessType != 'E';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    dataChanged() {
        this.isDataModified = true;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    false,
            "disableOk":     false,
            "disableCancel": false
        };
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        this.btnState.disableDel = false;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "RIWARNING",
            "interfaceType": "REPORTS"
        };

        this.riWarningRecipientService.getAgentDetail(params).subscribe(data => {
            if (data.agentInfoList && data.agentInfoList.length > 0) {
                this.queryData = lodash.cloneDeep(data.agentInfoList[0]);
                this.tRIWarningOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.riWarningRecipientService.getLoginIdDetailList({ "loginids": this.tRIWarningOptions.EmailRecipient.split(';') })
                .subscribe(data => {
                    this.gridData = lodash.cloneDeep(data.loginIdList);
                    this.originalGridData = lodash.cloneDeep(data.loginIdList);
                    if (data.loginIdList.length > 0) {
                        this.btnState.disableDel = false;
                        this.selectedRelation = this.gridData[0];
                        this.selectedRelationIndex = 0;
                    }
                });
            } else {
                this.originalGridData = [];
                this.gridData = [];
                this.tRIWarningOptions = {};
            }
        });
    }

    getGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer); 
        let gridColumns = this.riWarningRecipientService.getGridColumns(this.vari[0]);
        gridConfig.columns = gridColumns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.isScreenReadOnly
        };

        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            if (this.gridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && !this.selectedRelationIndex) {
                    e.component.selectRowsByIndexes( [0] );
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.selectedRelationIndex = this.gridData.indexOf(e.selectedRowsData[0]);
            this.selectedRelation = this.gridData[this.selectedRelationIndex];
        };

        gridConfig.onCellClick = (e) => {
            if (this.isDataModified == false) {
                if (e.data) {
                    this.selectedRecordIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRecordIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            } else {
                // e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            var index = this.gridData.indexOf(e.data);
            if (this.isDataModified == true && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        return gridConfig;
    }

    onLoginCellValueChanged(options: ColumnEditCellTemplateData, e: ValueChangedEvent) {
        options.setValue(e.value ? e.value.toLowerCase() : '');
        this.isDataModified = true;
    }

    lookupAssignedTo() {
        this.loginIdFindFormComponent.showFindForm({}, false);
    }

    loginIdFindFormGridClickOK(rows) {
        if (rows && rows[0] && rows[0].loginId) {
            if (rows[0].email == null || !this.isEmailValid(rows[0].email)) {
                let warningMessage = this.getVariMessage("THIS_LOGIN_ID_IS_NOT_ASSOCIATED_WITH_A_VALID_EMAIL_ADDRESS_DO_YOU_WISH_TO_CONTINUE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.addEditRowInDataGrid(rows[0]);
                    } else {
                        this.isCreatingNewRecipient = false;
                    }
                });
            } else if (rows[0].receiveRiEmail == null || rows[0].receiveRiEmail == 'F') {
                let warningMessage = this.getVariMessage("THIS_LOGIN_ID_IS_NOT_CONFIGURED_TO_RECEIVE_EMAILS_FROM_RI_DO_YOU_WISH_TO_CONTINUE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        this.addEditRowInDataGrid(rows[0]);
                    } else {
                        this.isCreatingNewRecipient = false;
                    }
                });
            } else {
                this.addEditRowInDataGrid(rows[0]);
            }
        } else {
            this.isCreatingNewRecipient = false;
        }
    }

    addEditRowInDataGrid(row) {
        this.dataChanged();
        let newRelation = {
            "loginId":   row.loginId,
            "firstName": row.firstName,
            "lastName":  row.lastName
        };
        if (!this.isCreatingNewRecipient) {
            this.gridData[this.selectedRelationIndex] = newRelation;
        } else {
            this.gridData.push(newRelation);
            this.selectedRelationIndex = this.gridData.length - 1;
            this.selectedRelation = this.gridData[this.gridData.length - 1];
            let dataGrid = this.dataGrid.getGridInstance()
            dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        }
    }

    isEmailValid(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    addNewRecipient() {
        this.isCreatingNewRecipient = true;
        this.lookupAssignedTo();
    }

    cancelRecipientChanges() {
        this.gridData = lodash.cloneDeep(this.originalGridData);
        if (this.gridData.length > 0) {
            this.selectedRelationIndex = 0;
            this.selectedRelation = this.gridData[this.selectedRelationIndex];
            let dataGrid = this.dataGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        }
        this.isCreatingNewRecipient = false;
        this.isDataModified = false;
        this.btnState = {
            "disableNew":    false,
            "disableDel":    false,
            "disableOk":     true,
            "disableCancel": true
        };
    }

    saveRecipientChanges() {
        let recipientList = [];
        for (let i = 0; i < this.gridData.length; ++i) {
            recipientList.push(this.gridData[i].loginId);
        }
        let agentOptionsJson = {
            "TRIWarningOptions.Data": {
                "EmailRecipient":   recipientList.join(";"),
                "ScheduleInterval": this.tRIWarningOptions.ScheduleInterval,
                "ScheduleType":     this.tRIWarningOptions.ScheduleType,
                "LogFileSize":      this.tRIWarningOptions.LogFileSize,
                "AdminLoginId":     this.tRIWarningOptions.AdminLoginId,
                "ErrorLoggingName": this.tRIWarningOptions.ErrorLoggingName,
                "PageContent":      this.tRIWarningOptions.PageContent
            }
        };
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.riWarningRecipientService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.isCreatingNewRecipient = false;
                    this.isDataModified = false;
                    this.btnState = {
                        "disableNew":    false,
                        "disableDel":    false,
                        "disableOk":     true,
                        "disableCancel": true
                    };
                    this.originalGridData = lodash.cloneDeep(this.gridData);
                    this.tRIWarningOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TRIWarningOptions.Data']);
                }
            });
    }

    deleteRecipient() {
        this.dataChanged();
        this.removeFromRecipientGrid();
    }

    removeFromRecipientGrid() {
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
                    this.btnState.disableDel = true;
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }
}
