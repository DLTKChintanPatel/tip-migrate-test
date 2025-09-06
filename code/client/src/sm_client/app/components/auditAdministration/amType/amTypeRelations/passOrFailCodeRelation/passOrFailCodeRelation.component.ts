'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AmTypeRelations } from "../amTypeRelations.component";
import { AmTypeCommonController } from "../../amTypeCommon.controller";
import { PassOrFailCodeRelationService } from "./passOrFailCodeRelation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmTypeService } from "../../amType.service";
import { AmTypeDomain } from "../../amType.domain";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { AmType } from "src/sm_client/app/common/dataservice/domain/amType.model";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AmPassFailCodesRequestDTO } from "src/sm_client/app/common/dataservice/dto/amPassFailCodesRequestDTO.model";
import { AmPfCodes } from "src/sm_client/app/common/dataservice/domain/amPfCodes.model";
import { AmTypeToPfCodeRelListRequestDTO } from "src/sm_client/app/common/dataservice/dto/amTypeToPfCodeRelListRequestDTO.model";
import { AmTypeToPfCodeRelDTO } from "src/sm_client/app/common/dataservice/dto/amTypeToPfCodeRelDTO.model";
import { GenericRelationTabUtils } from "src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils";
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SaveAmTypeToPfCodeRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveAmTypeToPfCodeRelRequestDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
    selector: 'pass-or-fail-code-relation',
    templateUrl: './passOrFailCodeRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})

export class PassOrFailCodeRelationComponent extends AmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
        RelationTabInterface<AmTypeToPfCodeRelDTO, AmTypeDomain, PassOrFailCodeRelationService>  {
    relationService: PassOrFailCodeRelationService;
    selectedRelationIndex: number;
    selectedRelation: any;
    selectedRelationOriginalData: any;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: AmTypeToPfCodeRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<any>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("passOrFailCodeRelationGrid") dataGrid: GridComponent;
    passOrFailCodeList: AmPfCodes[];

    constructor(relationService: PassOrFailCodeRelationService, private doamin: AmTypeDomain, AmTypeService: AmTypeService, tipSharedService: TipSharedService, navigationService: NavigationService, router: Router) {
        super("passOrFailCodeRelation", doamin, tipSharedService, AmTypeService, navigationService, router);
        this.relationService = relationService;
    }

    ngOnInit() {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_TO_PASS_OR_FAIL_CODE_REL_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_TYPE_TO_PASS_OR_FAIL_CODE_REL_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "AM_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy() {
		super.onDestroy();
    }

    setEditingAccess() {
        if (this.domain.currentSelectedRecord) {
            this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit);
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        this.loadAmPassFailCodeList().then(() => {
            this.getAmTypeToPfCodeRelList();
        });
    }

    getAmTypeToPfCodeRelList() {
        let params: AmTypeToPfCodeRelListRequestDTO = {
            "amType":       this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.relationService.getAmTypeToPfCodeRelList(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridData = data.amTypeToPfCodeRelList != null ? data.amTypeToPfCodeRelList : [];
            }
        });
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<AmTypeToPfCodeRelDTO,
            AmTypeDomain, PassOrFailCodeRelationService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("pfCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("pfCode", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'pfCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.pfCode = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);

        return gridConfig;
    }

    loadAmPassFailCodeList() {
        let params: AmPassFailCodesRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.relationService.getAmPassFailCodes(params)).then(data => {
            if (data.amPfCodes) {
                this.passOrFailCodeList = data.amPfCodes;
            }
        });
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "amTypeToPfCodeRelPk": 0,
            "amType":            this.domain.currentSelectedRecord.auditTypeCode,
            "pfCode":            '',
            "description":       '',
            "businessUnit":      this.userData.businessUnit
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
        let params: SaveAmTypeToPfCodeRelRequestDTO = {
            "amTypeToPfCodeRelDTO":       this.selectedRelation,
            "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit,
            "deleting":   false
        };
        return this.relationService.saveAmTypeToPfCodeRel(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.gridData = data.amTypeToPfCodeRelList;
                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
            }
        });
    }

    openDeleteRelationConfirmation() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: SaveAmTypeToPfCodeRelRequestDTO = {
            "amTypeToPfCodeRelDTO":       this.selectedRelation,
            "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit,
            "deleting":   true
        };
        this.relationService.saveAmTypeToPfCodeRel(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ( this.domain.relationDataEdited ) {
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                super.cleanup(eventType); 
                // TODO: Fix hlog usage - $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
} // Missing CommonModule export
