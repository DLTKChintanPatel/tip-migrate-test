import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterRelatedSegmentsService} from "./itemMasterRelatedSegments.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    DataSegmentFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {
    SaveUpdateRelatedSegmentRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateRelatedSegmentRequestDTO.model";
import {
    GetRelatedSegmentListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {ItemMasterRelSegmentDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRelSegmentDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import { isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import { AppEvent } from 'src/sm_client/app/appEvent/event.class';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'item-master-related-segments',
    templateUrl: './itemMasterRelatedSegments.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        GridComponent,
        DataSegmentFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterRelatedSegments extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    itemMasterRelatedSegmentsService: ItemMasterRelatedSegmentsService;

    relatedSegmentListGridContainer: string;
    relatedSegmentListGenericName: string;
    gridHelper: GridHelper;

    // Signal properties
    relatedSegmentListGridConfig = signal<TipGridConfig<ItemMasterRelSegmentDTO> | null>(null);
    allRelatedSegmentList: ItemMasterRelSegmentDTO[];
    relatedSegmentList = signal<ItemMasterRelSegmentDTO[]>([]);

    itemMasterRecord: GetItemMasterQueryResponseObject;
    isSavingRelatedSegments: boolean;
    isScreenReadOnly: boolean;
    active: boolean;
    deleteReactivateEnabled: boolean;
    isDataModified: boolean;
    dataLoading: boolean;
    itemMasterRelatedSegmentsGridSetting: any;

    messageDialogBoxService: MessageDialogBoxService;

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    gridCanEdit: boolean;
    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    dataGrid = viewChild.required<GridComponent>(GridComponent);


    constructor(itemMasterRelatedSegmentsService: ItemMasterRelatedSegmentsService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterRelatedSegments", itemMasterDomain, tipSharedService, router);
        this.itemMasterRelatedSegmentsService = itemMasterRelatedSegmentsService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Reactively initialize lazy loaded component when it appears in DOM
        effect(() => {
            const dataSegmentForm = this.dataSegmentFindFormRef();
            if (dataSegmentForm) {
                this.dataSegmentFindForm.componentSetter(dataSegmentForm);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.isScreenReadOnly = true;
        this.active = true;
        this.deleteReactivateEnabled = false;
        this.allRelatedSegmentList = [];
        this.relatedSegmentList.set([]);

        this.relatedSegmentListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RELATED_SEGMENTS_LIST_GRID_CONTAINER;
        this.relatedSegmentListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RELATED_SEGMENTS_LIST_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "SAVE_RELATED_SEGMENTS", (event: AppEvent<string, number>) => {
            this.isSavingRelatedSegments = true;
            this.saveRelatedSegments(event.payload);
        });
        this.subscribeToEventQueueService(this.domain, "UPDATE_DOMAIN_OBJ", () => {
            this.updateDomainItemMasterObjectOnTabChange();
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.loadDataOnScreen();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.setupGrid();
    }

    setupGrid(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.relatedSegmentListGridContainer, this.relatedSegmentListGenericName, this.dataGrid().getGridInstance());
        this.relatedSegmentListGridConfig.set(this.listGetGridConfig());
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        if (!isObjectNullOrEmpty(this.itemMasterRecord) &&  !this.isSavingRelatedSegments) {
            this.loadRelatedSegmentsData();
        } else {
            this.allRelatedSegmentList = [];
            this.relatedSegmentList.set([]);
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    isRelSegmentActiveDisabled() : boolean {
        return this.isDataModified || isObjectNullOrEmpty(this.domain.headerData);
    }

    activeUpdated(): void {
        setTimeout(() => {
            this.applyRStatusFilter();
            this.manageScreenAccess();
        }, 0);
    }

    addClick(): void {
        setTimeout(() => {
            let params = {
                "appliesTo": 'fleetManagement'
            };
            this.dataSegmentFindForm.loadComponent().then(component => {
                component.showFindForm(params);
            });
        }, 0);
    }

    dataSegmentFindFormGridClickOK(rows): void {
        if (rows && rows.length > 0) {
            rows.forEach(row => {
                let found = this.allRelatedSegmentList.find(row1 => row1.elementId == row.elementId && row1.origBusinessUnit == row.businessUnit);
                if (found) {
                    if (found.rstatus == "I") {
                        let warningMessage = this.lang().INACTIVE_RELATED_SEGMENT_EXISTS;
                        warningMessage = warningMessage.replace("%1%", row.label);
                        this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                found.rstatus = "A";
                                this.applyRStatusFilter();
                            }
                        });
                    }
                } else {
                    this.allRelatedSegmentList.push({
                        "partNumber": this.itemMasterRecord.partNumber,
                        "businessUnit": this.userData.businessUnit,
                        "rstatus": 'A',
                        "elementId": row.elementId,
                        "origBusinessUnit": row.businessUnit,
                        "label": row.label,
                        "elementType": row.elementType,
                        "segmentStyleFormData": row.segmentStyleFormData,
                        "segmentStyleHours": row.segmentStyleHours,
                        "segmentStyleUse": row.segmentStyleUse,
                        "intervalHours": 0,
                        "intervalHoursWarn": 0,
                        "lifeLimitHours": 0,
                        "lifeHoursWarn": 0,
                        "intervalUse": 0,
                        "intervalUseWarn": 0,
                        "lifeLimitUse": 0,
                        "lifeUseWarn": 0,
                        "lifeUse": 0,
                        "whoModified": this.userData.loginId,
                        "dateModified": null
                    });
                }
            });
            this.applyRStatusFilter();
            this.dataChanged();
        }
    }

    deleteClick(): void {
        this.showMessageBox(this.getVariMessage('CONFIRM_DELETE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(false);
            }
        });
    }

    reactivateClick(): void {
        this.showMessageBox(this.getVariMessage('CONFIRM_REACTIVATE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(true);
            }
        });
    }

    deleteRecord(reactivate): void {
        let dataGrid = this.dataGrid().getGridInstance();
        dataGrid.getSelectedRowsData().forEach(row => {
            row.rstatus = reactivate ? 'A' : 'I';
        });
        this.dataChanged();
        this.applyRStatusFilter();
    }

    loadRelatedSegmentsData(): void {
        let params: GetRelatedSegmentListRequestDTO = {
            "businessUnit": this.itemMasterRecord.businessUnit,
            "partNumber": this.itemMasterRecord.partNumber,
            "rStatus": null
        };
        this.itemMasterRelatedSegmentsService.getRelatedSegmentList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.relatedSegmentList = data.relatedSegmentList ? data.relatedSegmentList : [];
                this.allRelatedSegmentList.splice(0, this.allRelatedSegmentList.length, ...data.relatedSegmentList);
                this.applyRStatusFilter();
            }
        });
    }

    applyRStatusFilter(): void {
        const filtered = this.allRelatedSegmentList.filter(row => {
            return (this.active && row.rstatus == 'A') || (!this.active && row.rstatus == 'I');
        });
        this.relatedSegmentList.set(filtered);
        this.dataGrid().getGridInstance().refresh();
    }

    listGetGridConfig(): TipGridConfig<ItemMasterRelSegmentDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.relatedSegmentListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.itemMasterRelatedSegmentsService.getRelatedSegmentsListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.dataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
            if (!this.active) {
                e.cancel = true;
            }
            let hoursFields = ['intervalHours', 'intervalHoursWarn', 'lifeLimitHours', 'lifeHoursWarn'];
            if (hoursFields.includes(e.column.dataField) && e.data.segmentStyleHours != 'T' && e.data.segmentStyleHours != true) {
                e.cancel = true;
            }
            let useFields = ['intervalUse', 'intervalUseWarn', 'lifeLimitUse', 'lifeUseWarn', 'lifeUse'];
            if (useFields.includes(e.column.dataField) && e.data.segmentStyleUse != 'T' && e.data.segmentStyleUse != true) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data[e.dataField] = args.value;
                    this.dataChanged();
                };
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.deleteReactivateEnabled = e.selectedRowsData && e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getItemMasterRelatedSegmentsGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getItemMasterRelatedSegmentsGridSetting() {
        return this.itemMasterRelatedSegmentsGridSetting;
    }

    updateDomainItemMasterObjectOnTabChange(): void {
        if (this.itemMasterRecord) {
            if (this.isDataModified && !this.isScreenReadOnly) {
                this.domain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.domain.modifiedItemMasterRecord = this.domain.modifiedItemMasterRecord ? this.domain.modifiedItemMasterRecord : null;
            }
        }
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !(!this.isDataModified && this.domain.modifiedItemMasterRecord);
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
        this.gridCanEdit = !this.isScreenReadOnly && this.active;
    }

    dataChanged(): void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.domain.recordChanged();
        }
    }

    updateSegmentGridData(data): void {
        data.relatedSegmentList = data.relatedSegmentList ? data.relatedSegmentList : [];
        this.allRelatedSegmentList.splice(0, this.allRelatedSegmentList.length, ...data.relatedSegmentList);
        this.applyRStatusFilter();
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
    }

    saveRelatedSegments(itemMasterRevision: number): void {
        this.allRelatedSegmentList.forEach(segment => segment.itemMasterRevision = itemMasterRevision);
        let params: SaveUpdateRelatedSegmentRequestDTO = {
            "partNumber": this.itemMasterRecord.partNumber,
            "businessUnit": this.itemMasterRecord.businessUnit,
            "relatedSegmentList": this.allRelatedSegmentList
        };
        this.itemMasterRelatedSegmentsService.saveUpdateRelatedSegment(params).subscribe(data => {
            if (data.message) {
                if (data.message.includes("INACTIVE_RELATED_SEGMENT_EXISTS")) {
                    this.showWarningMessage(data.message).then(() => {
                        this.updateSegmentGridData(data);
                    });
                } else {
                    this.showWarningMessage(data.message);
                }
            } else {
                this.updateSegmentGridData(data);
            }
            this.isSavingRelatedSegments = false;
        });
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    onValueChanged(e , options) {
        options.setValue(e.value );
        this.dataChanged();
    }
}
