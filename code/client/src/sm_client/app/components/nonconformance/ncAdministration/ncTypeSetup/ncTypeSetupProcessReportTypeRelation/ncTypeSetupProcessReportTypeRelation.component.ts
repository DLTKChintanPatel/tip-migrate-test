// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupProcessReportTypeRelationService } from './ncTypeSetupProcessReportTypeRelation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from 'src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { GetNcTypeToNcProcessReportTypeDTO } from 'src/sm_client/app/common/dataservice/dto/getNcTypeToNcProcessReportTypeDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'nc-type-setup-process-report-type-relation',
    templateUrl: './ncTypeSetupProcessReportTypeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class NcTypeSetupProcessReportTypeRelation extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<GetNcTypeToNcProcessReportTypeDTO, NcTypeSetupDomain, NcTypeSetupProcessReportTypeRelationService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupProcessReportTypeRelationService;
    selectedRelationIndex: number;
    selectedRelation: GetNcTypeToNcProcessReportTypeDTO;
    selectedRelationOriginalData: GetNcTypeToNcProcessReportTypeDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: GetNcTypeToNcProcessReportTypeDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<GetNcTypeToNcProcessReportTypeDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("ncTypeSetupProcessReportTypeRelationGrid") dataGrid: GridComponent;

    constructor(relationService: NcTypeSetupProcessReportTypeRelationService, ncTypeSetupDomain: NcTypeSetupDomain,
        public ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, protected router: Router) {
        super("ncTypeSetupProcessReportTypeRelation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = ncTypeSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.isNcTypeModuleViewOnly()) {
            this.relationIsScreenReadOnly = true;
        } else {
            if (this.domain.getCurrentSelectedRecord()) {
                this.relationIsScreenReadOnly = false;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        }
    }

    loadGridData() {
        // Ensure process report list is loaded before loading grid data
        if (!this.domain.processReportList || this.domain.processReportList.length === 0) {
            this.loadProcessReportListFirst().then(() => {
                this.loadGridDataInternal();
            });
        } else {
            this.loadGridDataInternal();
        }
    }

    private loadProcessReportListFirst(): Promise<void> {
        return new Promise((resolve) => {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            if (this.showChildBUCheckBox()) {
                params["queryLbu"] = true;
            }
            this.ncTypeSetupService.getNcProcessReportTypeRecordsList(params).subscribe(data => {
                if (!data.message) {
                    this.domain.processReportList = data.processReportList ? data.processReportList : [];
                }
                resolve();
            });
        });
    }

    private loadGridDataInternal() {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().typeCode) {
            let params = {
                "typeCode": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.getCurrentSelectedRecord().businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.ncTypeToNcProcessReportList != null) {
                        this.gridData = data.ncTypeToNcProcessReportList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<GetNcTypeToNcProcessReportTypeDTO,
            NcTypeSetupDomain, NcTypeSetupProcessReportTypeRelationService>(this, gridColumns, this.domain);

        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'ncRptType') {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.ncRptType = args.value;
                    e.editorOptions.maxLength = 20;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        // populate with necesary fields
        let newRelation = {
            "ncTypeRptTypeRelPk": 0,
            "ncType":             this.domain.ncType.typeCode,
            "ncRptType":          "",
            "businessUnit":       this.domain.ncType.businessUnit,
            "allowReportNew":     "F",
            "allowReportSpr":     "F",
            "allowReportWca":     "F",
            "allowReportWcl":     "F",
            "allowReportWd":      "F",
            "allowReportWpd":     "F",
            "allowReportWa":      "F",
            "allowReportCls":     "F",
            "allowReportVd":      "F",
            "isNew":              "T",
            "isEdited":           "F",
            "isDelete":           "F"
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        // Use appropriate params
        let params = {
            "ncTypeToNcProcessTypeList": this.gridData,
            "businessUnit":              this.domain.ncType.businessUnit,
            "typeCode":                  this.domain.ncType.typeCode
        };
        // Remove validation if not necessary
        if (!this.isSaveInvalid()) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = "";
                    if ( data.message == "RELATION_EXIST" ) {
                        warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_PROCESS_TYPE_EXIST;
                    } else if ( data.message == "INVALID_PROCESS_REPORT_TYPE" ) {
                        warningMessage = this.vari[0].INVALID_PROCESS_REPORT_TYPE;
                    } else {
                        warningMessage = data.message;
                    }
                    this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadGridData();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        }
    }

    isSaveInvalid() {
        let error = false;
        for (let i = 0;i < this.gridData.length;i++) {
            if (!this.gridData[i].ncRptType) {
                let warningMessage = this.getVariMessage("PLEASE_ENTER_REPORT_SETUP_TYPE");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.gridData.length && !error;i++) {
                for (let j = 0; i!= j && j < this.gridData.length && this.gridData[i].isEdited == "T" && !error;j++) {
                    if ( this.gridData[j].ncRptType == this.gridData[i].ncRptType) {
                        this.warningMessage = this.vari[0].DUPLICATE_NC_TYPE_TO_PROCESS_TYPE_EXIST;
                        let warningMessage = this.getVariMessage("PLEASE_ENTER_REPORT_SETUP_TYPE");
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        error = true;
                        break;
                    }
                }
            }
        }

        return error;
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        this.selectedRelation.isDelete = "T";
        let params = {
            "ncTypeToNcProcessTypeList": [this.selectedRelation],
            "businessUnit":              this.domain.ncType.businessUnit,
            "typeCode":                  this.domain.ncType.typeCode
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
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

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
