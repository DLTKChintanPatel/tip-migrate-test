import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmProcessToCommonCritService } from './amProcessToCommonCrit.service';
import { AmProcessToCommonRelationDomain } from '../amProcessToCommonRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX} from "src/sm_client/app/components/common/enums-angular";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {AmProcessToCrit} from "src/sm_client/app/common/dataservice/domain/amProcessToCrit.model";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {CommonCriteriaFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commonCriteriaFindForm/commonCriteriaFindForm.component";
import * as lodash from 'lodash';
import {AmProcessToCritSaveOrUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/amProcessToCritSaveOrUpdateRequestDTO.model";
import {ValueChangedEvent} from "devextreme/ui/text_box";
import {GetAmProcessCodesToCommonCritListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAmProcessCodesToCommonCritListRequestDTO.model";
import { ColumnEditCellTemplateData, RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import BaseComponentController from "../../../baseComponent.controller";
import { isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'process-to-common-relation-common-crit',
    templateUrl: './amProcessToCommonCrit.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipAttributeDirectivesModule,
        CommonCriteriaFindFormComponent,
        DxTextBoxModule,
    ]
})
export class amProcessToCommonCritComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    amProcessToCommonCritService: AmProcessToCommonCritService;
    angularDataService: AngularDataService;
    domain: AmProcessToCommonRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newProcessToCommonRelationRecord: any;
    record: any;
    readOnly: boolean;

    multiSelectCommonCritFindForm: boolean;
    relationDataEdited: boolean;
    relationNewRecord: boolean;
    disableDeleteButton: boolean;
    queryInactiveCriterias = false;

    amProcessToCommonCritListGridContainer: string;
    amProcessToCommonCritListGridGenericName: string;
    amProcessToCommonCritGridConfig: TipGridConfig<AmProcessToCrit>;
    amProcessToCommonCritGridHelper: GridHelper;
    selectedRelation: AmProcessToCrit;
    selectedRelationCopy: AmProcessToCrit;
    amProcessToCommonCritListGridData: AmProcessToCrit[];
    originalAmProcessToCommonCritListGridData: AmProcessToCrit[];
    oldRecord: AmProcessToCrit;
    commonCritGridkey: AmProcessToCrit;
    private loadRequestId: number = 0;

    @ViewChild(CommonCriteriaFindFormComponent) commonCriteriaFindFormComponent : CommonCriteriaFindFormComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(amProcessToCommonCritService: AmProcessToCommonCritService, angularDataService: AngularDataService,
                processToCommonRelationDomain: AmProcessToCommonRelationDomain, messageDialogBoxService: MessageDialogBoxService,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("processToCommonRelationCommonCrit", angularDataService, navigationService, processToCommonRelationDomain, tipSharedService, router);

        this.amProcessToCommonCritService = amProcessToCommonCritService;
        this.domain = processToCommonRelationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadGridConfigAndData();
        });

        this.selectedRelation = null;
        this.commonCritGridkey = null;
        this.relationNewRecord = false;
        this.relationDataEdited = false;
        this.disableDeleteButton = false;
        this.multiSelectCommonCritFindForm = false;

        this.amProcessToCommonCritListGridData = [];
        this.originalAmProcessToCommonCritListGridData = [];
        this.oldRecord = {};

        this.amProcessToCommonCritListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_PROCESS_TO_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.amProcessToCommonCritListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_PROCESS_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME;
    }

    ngAfterViewInit() {
        this.amProcessToCommonCritGridHelper = new GridHelper(this.angularDataService, this.amProcessToCommonCritListGridContainer,
            this.amProcessToCommonCritListGridGenericName, this.dataGrid.getGridInstance());
        this.loadGridConfigAndData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadGridConfigAndData () {
        this.amProcessToCommonCritGridConfig = this.getProcessToCommonCritGridConfig();
        this.selectedRelation = null;
        this.loadProcessToCommonCritData();
    }

    onReorderTask(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.amProcessToCommonCritListGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.amProcessToCommonCritListGridData.indexOf(e.itemData);
        const draggingRowKey = this.amProcessToCommonCritListGridData[draggingIndex];
        const targetRowKey = this.amProcessToCommonCritListGridData[targetIndex];
        let draggingSequence = null;
        let targetSequence = null;
        draggingSequence = draggingRowKey.critCodeOrder;
        targetSequence = targetRowKey.critCodeOrder;
        let  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
        let moveTo = lodash.cloneDeep(this.amProcessToCommonCritListGridData[targetIndex]);
        const changedCriterias = [];
        for (let dataIndex = 0; dataIndex < this.amProcessToCommonCritListGridData.length; dataIndex++) {
            if ((this.amProcessToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (this.amProcessToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                this.amProcessToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                changedCriterias.push(this.amProcessToCommonCritListGridData[dataIndex]);
            }
        }
        this.amProcessToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
        this.amProcessToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
        changedCriterias.push(this.amProcessToCommonCritListGridData[targetIndex]);
        changedCriterias.push(this.amProcessToCommonCritListGridData[draggingIndex]);
        this.dataGrid.getGridInstance().refresh();
        this.dataGrid.getGridInstance().repaint();
        this.saveProcessToCommonCritList(changedCriterias);
    }

    getProcessToCommonCritGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.amProcessToCommonCritListGridContainer);
        gridConfig.columns = this.amProcessToCommonCritService.getProcessToCommonCritListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.rowDragging = {
            allowReordering: !this.domain.isViewOnly(),
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false

        }
        gridConfig['paging'] = {
            "enabled": true,
            "pageSize": 10
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = this.selectedRelation;
            if (!this.amProcessToCommonCritListGridData || this.amProcessToCommonCritListGridData.length == 0) {
                this.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes([0]);
                this.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows([this.selectedRelation], false);
            }
            if ((this.selectedRelation && this.selectedRelation.businessUnit != this.userData.businessUnit)
                || this.domain.isViewOnly() || !this.selectedRelation) {
                this.disableDeleteButton = true;
                e.component.columnOption("critCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("critCode", "allowEditing", true);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.relationDataEdited == false) {
                    this.selectedRelation = e.data;
                }
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (row) => {
            if (this.selectedRelation != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.selectedRelation = row.data;
                this.oldRecord = lodash.cloneDeep(this.selectedRelation);
                this.changeSelectedRow();
                row.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    this.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    loadProcessToCommonCritData() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        this.amProcessToCommonCritListGridData = [];
        this.dataGrid?.getGridInstance()?.option('dataSource', this.amProcessToCommonCritListGridData);
        let currentProcessCode = this.domain.getCurrentSelectedRecord();
        if (currentProcessCode) {
            const requestId = ++this.loadRequestId;
            let params : GetAmProcessCodesToCommonCritListRequestDTO = {
                "processCode":            currentProcessCode.processCode,
                "businessUnit":           this.userData.businessUnit,
                "parentBusinessUnit":     this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "activatedCriterias":     !this.queryInactiveCriterias,
                "getAllRecords":          true,
                "queryLbu":               this.domain.queryData.usingChildren,
            };
            this.amProcessToCommonCritService.getAmProcessToCommonCriteriaList(params)
                .subscribe(data => {
                    if (requestId !== this.loadRequestId) return;
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        const newData = data.processCodesToCommonCritList || [];
                        this.amProcessToCommonCritListGridData.length = 0;
                        newData.forEach(item => this.amProcessToCommonCritListGridData.push(item));
                        this.originalAmProcessToCommonCritListGridData = lodash.cloneDeep(this.amProcessToCommonCritListGridData);
                        this.relationDataEdited = false;
                        this.dataGrid.getGridInstance().refresh();
                        if (this.amProcessToCommonCritListGridData.length) {
                            this.selectedRelation = this.amProcessToCommonCritListGridData[0];
                            this.changeSelectedRow();
                        } else {
                            this.selectedRelation = null;
                        }
                    }
                });
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
    }

    addProcessToCommonCrit() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params : AmProcessToCrit = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "processCode":      this.domain.getCurrentSelectedRecord().processCode,
            "rStatus":          "A"
        };
        this.amProcessToCommonCritListGridData.push(params);
        this.selectedRelation = params;
        this.dataGrid.getGridInstance().refresh();
        this.changeSelectedRow();
    }

    saveProcessToCommonCritData() {
        this.saveProcessToCommonCritList([ this.selectedRelation ]);
    }

    saveProcessToCommonCritList(criteriaList) {
        let params : AmProcessToCritSaveOrUpdateRequestDTO = {
            "auditProcessCodeToCommonCritList": criteriaList,
            "processCode":                      this.domain.getCurrentSelectedRecord().processCode,
            "businessUnit":                     this.userData.businessUnit,
            "parentBusinessUnit":               this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":           this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                          this.userData.loginId,
            "activateCriterias":                true
        };
        this.amProcessToCommonCritService.saveProcessToCommonCritData(params)
            .subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                if (this.multiSelectCommonCritFindForm) {
                    this.loadProcessToCommonCritData();
                }
            } else {
                this.loadProcessToCommonCritData();
            }
        });
    }

    openDeleteConfirmationModal() {
        this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let selectedCriteriaRelationToBeDeactivated = this.dataGrid.getGridInstance().getSelectedRowsData();
        let params: AmProcessToCritSaveOrUpdateRequestDTO = {
            "auditProcessCodeToCommonCritList": selectedCriteriaRelationToBeDeactivated,
            "processCode":                      this.domain.currentSelectedRecord.processCode,
            "businessUnit":                     this.userData.businessUnit,
            "parentBusinessUnit":               this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":           this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                          this.userData.loginId,
            "activateCriterias":                false
        };
        this.amProcessToCommonCritService.saveProcessToCommonCritData(params)
            .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.loadProcessToCommonCritData();
            }
        });
    }

    rowCancelChanges() {
        this.amProcessToCommonCritListGridData = lodash.cloneDeep(this.originalAmProcessToCommonCritListGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.dataGrid.getGridInstance().refresh();

        if (this.amProcessToCommonCritListGridData.length) {
            this.selectedRelation = this.amProcessToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    commonCriteriaFindFormGridClickOk(selectedCriterias) {
        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amProcessToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.lang().DUPLICATE_CRITERIA_EXISTS;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            } else if (!this.multiSelectCommonCritFindForm) {
                this.commonCritGridkey.critCode = selectedCriterias[0].critCode;
                this.commonCritGridkey.critDesc = selectedCriterias[0].critDesc;
                this.commonCritGridkey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.commonCritGridkey.businessUnit = this.userData.businessUnit;
                this.commonCritGridkey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.commonCritGridkey.rStatus = 'A';
                this.commonCritGridkey.processCode = this.domain.getCurrentSelectedRecord().processCode;
                this.relationDataEdited = true;
            } else {
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "processCode":      this.domain.getCurrentSelectedRecord().processCode,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveProcessToCommonCritList(newCriterias);
            }
        }
    }

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || !this.canEditRelationRecordBasedOnBu(this.domain.currentSelectedRecord.businessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() || this.amProcessToCommonCritListGridData.length == 0
            || this.disableDeleteButton || (this.selectedRelation && this.userData.businessUnit != this.selectedRelation.businessUnit);
    }

    disableSaveCancelRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    openCommonCritFindForm() {
        this.multiSelectCommonCritFindForm = true;
        this.commonCriteriaFindFormComponent.showFindForm("AM", true);
    }

    openCommonCritGridFindForm(index) {
        this.commonCritGridkey = this.dataGrid.getGridInstance().getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.selectedRelation != this.commonCritGridkey) {
            return;
        }
        this.oldRecord = this.commonCritGridkey;

        this.multiSelectCommonCritFindForm = false;
        this.commonCriteriaFindFormComponent.showFindForm("AM", false);
    }

    onCritCodeValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let value = lodash.toUpper(e.value);
        let currentCritCodes = this.amProcessToCommonCritListGridData ? this.amProcessToCommonCritListGridData.map(crit => crit.critCode) : "";
        if (currentCritCodes.includes(value) && !isNullOrEmptyZeroAsNotNull(value)) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CRITERIA_EXISTS"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            options.data.critCode = value;
            this.relationDataEdited = true;
        }
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
