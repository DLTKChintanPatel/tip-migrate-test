import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import $log from "hlog";
import {ItemMasterRelatedSegmentsService} from "./itemMasterRelatedSegments.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import lodash from 'lodash';
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridColumn, TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {DataSegmentFindFormComponent} from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import {MessageDialogBoxAngularService} from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import {SaveUpdateRelatedSegmentRequestDTO} from "../../../../common/dataservice/dto/saveUpdateRelatedSegmentRequestDTO.model";
import {GetRelatedSegmentListRequestDTO} from "../../../../common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {ItemMasterRelSegmentDTO} from "../../../../common/dataservice/dto/itemMasterRelSegmentDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {isObjectEmpty} from "ngx-bootstrap/chronos/utils/type-checks";
import {isNullOrEmpty, isObjectNullOrEmpty} from "../../../../utils/objectUtils";

@Component({
    selector: 'item-master-related-segments',
    templateUrl: './itemMasterRelatedSegments.html'
})
export class ItemMasterRelatedSegments extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    itemMasterRelatedSegmentsService: ItemMasterRelatedSegmentsService;

    relatedSegmentListGridContainer: string;
    relatedSegmentListGenericName: string;
    gridHelper: GridHelper;
    relatedSegmentListGridConfig: TipGridConfig<ItemMasterRelSegmentDTO>;
    allRelatedSegmentList: ItemMasterRelSegmentDTO[];
    relatedSegmentList: ItemMasterRelSegmentDTO[];
    itemMasterRecord: GetItemMasterQueryResponseObject;

    isScreenReadOnly: boolean;
    active: boolean;
    deleteReactivateEnabled: boolean;
    isDataModified: boolean;
    dataLoading: boolean;
    itemMasterRelatedSegmentsGridSetting: any;

    messageDialogBoxService: MessageDialogBoxAngularService;

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(e: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(e);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(itemMasterRelatedSegmentsService: ItemMasterRelatedSegmentsService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super("itemMasterRelatedSegments", itemMasterDomain, tipSharedService);
        this.itemMasterRelatedSegmentsService = itemMasterRelatedSegmentsService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();
        this.isScreenReadOnly = true;
        this.active = true;
        this.deleteReactivateEnabled = false;
        this.allRelatedSegmentList = [];
        this.relatedSegmentList = [];

        this.relatedSegmentListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RELATED_SEGMENTS_LIST_GRID_CONTAINER;
        this.relatedSegmentListGenericName = GRID_CONTAINERS_GENERIC_NAMES.RELATED_SEGMENTS_LIST_GENERIC_NAME;


        this.subscribeToEventQueueService(this.domain, "SAVE_RELATED_SEGMENTS", () => {
            this.saveRelatedSegments();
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
        this.gridHelper = new GridHelper(this.dataService, this.relatedSegmentListGridContainer, this.relatedSegmentListGenericName, this.dataGrid.getGridInstance());
        this.relatedSegmentListGridConfig = this.listGetGridConfig();
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.currentSelectedRecord);
        if (!isObjectNullOrEmpty(this.itemMasterRecord)) {
            this.loadRelatedSegmentsData();
        } else {
            this.allRelatedSegmentList = [];
            this.relatedSegmentList = [];
        }
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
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
                        let warningMessage = this.vari[0].INACTIVE_RELATED_SEGMENT_EXISTS;
                        warningMessage = warningMessage.replace("%1%", row.label);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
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
        this.messageDialogBoxService.show(this.getVariMessage('CONFIRM_DELETE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(false);
            }
        });
    }

    reactivateClick(): void {
        this.messageDialogBoxService.show(this.getVariMessage('CONFIRM_REACTIVATE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(true);
            }
        });
    }

    deleteRecord(reactivate): void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.getSelectedRowsData().forEach(row => {
            row.rstatus = reactivate ? 'A' : 'I';
        });
        this.dataChanged();
        this.applyRStatusFilter();
    }

    loadRelatedSegmentsData(): void {
        let params: GetRelatedSegmentListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber": this.itemMasterRecord.partNumber,
            "rStatus": null
        };
        this.itemMasterRelatedSegmentsService.getRelatedSegmentList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.relatedSegmentList = data.relatedSegmentList ? data.relatedSegmentList : [];
                this.allRelatedSegmentList.splice(0, this.allRelatedSegmentList.length, ...data.relatedSegmentList);
                this.applyRStatusFilter();
            }
        });
    }

    applyRStatusFilter(): void {
        this.relatedSegmentList.splice(0, this.relatedSegmentList.length);
        this.allRelatedSegmentList.forEach(row => {
            if ((this.active && row.rstatus == 'A') || (!this.active && row.rstatus == 'I')) {
                this.relatedSegmentList.push(row);
            }
        });
        this.dataGrid.getGridInstance().refresh();
    }

    listGetGridConfig(): TipGridConfig<ItemMasterRelSegmentDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.relatedSegmentListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getRelatedSegmentsListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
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

    lookUpElementType(lang, elementType) {
        let elementTypes = [
            {"id": 'checkbox', "name": lang.CHECK_BOX},
            {"id": 'date', "name": lang.DATE},
            {"id": 'datetimewithstamp', "name": lang.DATE_AND_TIME},
            {"id": 'input', "name": lang.TEXT_FIELD},
            {"id": 'number', "name": lang.NUMERIC_FIELD},
            {"id": 'textarea', "name": lang.TEXT_BOX},
            {"id": 'attachmentbarWithTextarea', "name": lang.TEXT_BOX_WITH_ATTACHMENT},
            {"id": 'dropdown', "name": lang.DROPDOWN_SELECT},
            {"id": 'timeControlled', "name": lang.TIME_CONTROLLED},
            {"id": 'sectionHeader', "name": lang.SECTION_HEADER},
            {"id": 'radiogroup', "name": lang.RADIO_SELECT},
            {"id": 'timeLapseEvent', "name": lang.TIME_LAPSE_EVENT},
            {"id": 'spcDataEntry', "name": lang.SPC_DATA_ENTRY},
            {"id": 'customDataCalculation', "name": lang.CUSTOM_DATA_CALCULATION},
            {"id": 'recordAsset', "name": lang.RECORD_ASSET_NUMBER_FAMILY},
            {"id": 'receiverInterface', "name": lang.RECEIVER_INTERFACE}
        ];
        let item = elementTypes.find(item => item.id == elementType);
        return item ? item.name : null;
    }

    lookUpFormData(lang, formData) {
        let elementTypes = [
            {"id": 'O', "name": lang.DATA_ONLY},
            {"id": 'H', "name": lang.MAINTAIN_MAXIMUM},
            {"id": 'L', "name": lang.MAINTAIN_MINIMUM}
        ];
        let item = elementTypes.find(item => item.id == formData);
        return item ? item.name : null;
    }

    getRelatedSegmentsListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'label',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['SEGMENT_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'elementType',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['SEGMENT_TYPE'],
                "customizeText": (e) => this.lookUpElementType(lang, e.value)
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleHours',
                "dataType": 'boolean',
                "allowEditing": false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleHours == 'T' || data.segmentStyleHours == true);
                },
                "caption": lang['INCREMENT_HOURS']
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleUse',
                "dataType": 'boolean',
                "allowEditing": false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleUse == 'T' || data.segmentStyleUse == true);
                },
                "caption": lang['INCREMENT_USE']
            },
            {
                "alignment": 'center',
                "dataField": 'segmentStyleFormData',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['FORM_DATA'],
                "customizeText": (e) => this.lookUpFormData(lang, e.value)
            },
            {
                "alignment": 'center',
                "dataField": 'intervalHours',
                "dataType": 'number',
                "caption": lang['INTERVAL_HOURS'],
                "cellTemplate": "intervalHoursViewTemplate",
                "editCellTemplate": "intervalHoursEditTemplate",
            // (container, options) => {
            //         if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
            //             container.addClass('readonly');
            //         }
            //         container.append(`${options.data.intervalHours}`);
            //     }
            },
            {
                "alignment": 'center',
                "dataField": 'intervalHoursWarn',
                "dataType": 'number',
                "caption": lang['INTERVAL_HOURS_WARN'],
                "cellTemplate": "intervalHoursWarnViewTemplate",
                "editCellTemplate": "intervalHoursWarnEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.intervalHoursWarn}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitHours',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_HOURS'],
                "cellTemplate": "lifeLimitHoursViewTemplate",
                "editCellTemplate": "lifeLimitHoursEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.lifeLimitHours}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeHoursWarn',
                "dataType": 'number',
                "caption": lang['LIFE_HOURS_WARN'],
                "cellTemplate": "lifeHoursWarnViewTemplate",
                "editCellTemplate": "lifeHoursWarnEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleHours != 'T' && options.data.segmentStyleHours != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.lifeHoursWarn}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'intervalUse',
                "dataType": 'number',
                "caption": lang['INTERVAL_USE'],
                "cellTemplate": "intervalUseViewTemplate",
                "editCellTemplate": "intervalUseEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.intervalUse}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'intervalUseWarn',
                "dataType": 'number',
                "caption": lang['INTERVAL_USE_WARN'],
                "cellTemplate": "intervalUseWarnViewTemplate",
                "editCellTemplate": "intervalUseWarnEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.intervalUseWarn}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitUse',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_USE'],
                "cellTemplate": "lifeLimitUseViewTemplate",
                "editCellTemplate": "lifeLimitUseEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.lifeLimitUse}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeUseWarn',
                "dataType": 'number',
                "caption": lang['LIFE_USE_WARN'],
                "cellTemplate": "lifeUseWarnViewTemplate",
                "editCellTemplate": "lifeUseWarnEditTemplate",
                // "cellTemplate": (container, options) => {
                //     if (!this.active || (options.data.segmentStyleUse != 'T' && options.data.segmentStyleUse != true)) {
                //         container.addClass('readonly');
                //     }
                //     container.append(`${options.data.lifeUseWarn}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType": 'datetime',
                "allowEditing": false,
                "caption": lang['DATE_REVISED'],
                "format": "MM/dd/yyyy hh:mm aa"
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "dataType": 'string',
                "allowEditing": false,
                "caption": lang['BUSINESS_UNIT']
            },
        ];
        return columns;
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
        //this.gridCanEdit = !this.isScreenReadOnly && this.active;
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

    saveRelatedSegments(): void {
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
        });
    }

    cleanup(eventType, transitionInfo?): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
