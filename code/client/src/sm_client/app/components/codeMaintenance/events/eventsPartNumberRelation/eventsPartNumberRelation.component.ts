import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { Router } from '@angular/router';
import {EventsCommonController} from "../eventsCommon.controller";
import {EventsPartNumberRelationService} from "./eventsPartNumberRelation.service";
import {EventsDomain} from "../events.domain";
import {
    PartNumberFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {SnEvent} from "src/sm_client/app/common/dataservice/domain/snEvent.model";
import {EventPartNumberRelDTO} from "src/sm_client/app/common/dataservice/dto/eventPartNumberRelDTO.model";
import {
    SaveUpdateEventPartNumberRelRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateEventPartNumberRelRequestDTO.model";
import {GetIntervalControlRequestDTO} from "src/sm_client/app/common/dataservice/dto/getIntervalControlRequestDTO.model";
import {
    GetEventPartNumberRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventPartNumberRelListRequestDTO.model";
import {firstValueFrom} from "../../../../utils/observableUtils";
import {TipTrueFalseValueDirective} from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";

@Component({
    selector: 'events-part-number-relation',
    templateUrl: './eventsPartNumberRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        PartNumberFindFormComponent,
        TipTrueFalseValueDirective
    ],})
export class EventsPartNumberRelationComponent extends EventsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: EventsDomain;
    eventsPartNumberRelationService: EventsPartNumberRelationService;

    eventPartNumberRelListGridContainer: string;
    eventPartNumberRelListGenericName: string;
    gridHelper: GridHelper;
    eventPartNumberRelListGridConfig: TipGridConfig<EventPartNumberRelDTO>;
    allEventPartNumberRelList: EventPartNumberRelDTO[];
    eventPartNumberRelList: EventPartNumberRelDTO[];
    eventRecord: SnEvent;

    isScreenReadOnly: boolean;
    active: boolean;
    deleteReactivateEnabled: boolean;
    isDataModified: boolean;
    dataLoading: boolean;
    eventsPartNumberRelationGridSetting: any;

    messageDialogBoxService: MessageDialogBoxService;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(eventsPartNumberRelationService: EventsPartNumberRelationService, eventsDomain: EventsDomain, tipSharedService: TipSharedService, router: Router) {
        super("eventsPartNumberRelation", eventsDomain, tipSharedService, router);
        this.eventsPartNumberRelationService = eventsPartNumberRelationService;
        this.domain = eventsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.isScreenReadOnly = true;
        this.active = true;
        this.deleteReactivateEnabled = false;
        this.domain.recordEdited = false;
        this.allEventPartNumberRelList = [];
        this.eventPartNumberRelList = [];

        this.eventPartNumberRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.EVENT_PART_NUMBER_REL_LIST_GRID_CONTAINER;
        this.eventPartNumberRelListGenericName = GRID_CONTAINERS_GENERIC_NAMES.EVENT_PART_NUMBER_REL_LIST_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.saveEventPartNumberRel();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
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
        this.gridHelper = new GridHelper(this.angularDataService, this.eventPartNumberRelListGridContainer, this.eventPartNumberRelListGenericName, this.dataGrid.getGridInstance());
        this.eventPartNumberRelListGridConfig = this.listGetGridConfig();
    }

    loadDataOnScreen () : void {
        let self = this;
        this.dataLoading = true;
        this.eventRecord = this.domain.currentSelectedRecord;
        if (this.eventRecord) {
            this.loadEventPartNumberRelList();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    activeUpdated () : void {
        this.applyRStatusFilter();
        this.manageScreenAccess();
    }

    addClick () : void {
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(component => {
                let params = {
                    "forceTraceBySerialNumber":    'T',
                    "forceIntervalControlledItem": 'T'
                };
                component.showFindForm(true, params);
            });
        }, 0);
    }

    partNumberFindFormGridClickOK (rows) : void {
        if (rows && rows.length > 0) {
            rows = rows.filter(row => this.allEventPartNumberRelList.findIndex(row1 => row1.partNumber == row.partNumber && row1.origBusinessUnit == row.businessUnit) == -1);
            let promises = rows.map(row => {
                let params : GetIntervalControlRequestDTO = {
                    "businessUnit": row.businessUnit,
                    "partNumber":   row.partNumber
                };
                return firstValueFrom(this.eventsPartNumberRelationService.getIntervalControl(params)).then(data => {
                    let eventPartNumberRel = {
                        "eventType":        this.eventRecord.eventType,
                        "businessUnit":     this.userData.businessUnit,
                        "rstatus":          'A',
                        "partNumber":       row.partNumber,
                        "origBusinessUnit": row.businessUnit,
                        "partDesc":         row.partDesc,
                        "whoModified":      null,
                        "dateModified":     null,
                        "controlTypeHours": 'F',
                        "controlTypeUse":   'F',
                        "lifeLimitHours":   'F',
                        "lifeLimitUse":     'F'
                    };
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        data.intervalControlList.forEach(item => {
                            switch (item.controlType) {
                                case "Hours":
                                    eventPartNumberRel.controlTypeHours = 'T';
                                    eventPartNumberRel.lifeLimitHours = item.lifeLimited;
                                    break;
                                case "Use":
                                    eventPartNumberRel.controlTypeUse = 'T';
                                    eventPartNumberRel.lifeLimitUse = item.lifeLimited;
                                    break;
                                default:
                                    break;
                            }
                        });
                    }
                    return eventPartNumberRel;
                });
            });
            Promise.all(promises).then(rows => {
                this.allEventPartNumberRelList.splice(this.allEventPartNumberRelList.length, 0, ...rows);
                this.applyRStatusFilter();
                this.dataChanged();
            });
        }
    }

    deleteClick () : void {
        this.messageDialogBoxService.show(this.getVariMessage('CONFIRM_DELETE_RELATION_RECORD'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRecord(false);
            }
        });
    }

    reactivateClick () : void {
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

    loadEventPartNumberRelList(): void {
        let params : GetEventPartNumberRelListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "eventType":    this.eventRecord.eventType,
            "rStatus":      null
        };
        this.eventsPartNumberRelationService.getEventPartNumberRelList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                data.eventPartNumberRelList = data.eventPartNumberRelList ? data.eventPartNumberRelList : [];
                this.allEventPartNumberRelList.splice(0, this.allEventPartNumberRelList.length, ...data.eventPartNumberRelList);
                this.applyRStatusFilter();
            }
        });
    }

    applyRStatusFilter(): void {
        this.eventPartNumberRelList.splice(0, this.eventPartNumberRelList.length);
        this.allEventPartNumberRelList.forEach(row => {
            if ((this.active && row.rstatus == 'A') || (!this.active && row.rstatus == 'I')) {
                this.eventPartNumberRelList.push(row);
            }
        });
        this.dataGrid.getGridInstance().refresh();
    }

    listGetGridConfig(): TipGridConfig<EventPartNumberRelDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.eventPartNumberRelListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.eventsPartNumberRelationService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'cell',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.deleteReactivateEnabled = e.selectedRowsData && e.selectedRowsData.length > 0;
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getEventsPartNumberRelationGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getEventsPartNumberRelationGridSetting() {
        return this.eventsPartNumberRelationGridSetting;
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.isDataModified;
        this.domain.recordEdited = !this.domain.saveDataDisable;
        if ( this.isFieldReadOnly() ) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        }
    }

    dataChanged(): void {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
        }
    }

    saveEventPartNumberRel () : void {
        this.saveData(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.eventRecord = this.domain.currentSelectedRecord;
                let params : SaveUpdateEventPartNumberRelRequestDTO = {
                    "eventType":              this.eventRecord.eventType,
                    "businessUnit":           this.eventRecord.businessUnit,
                    "eventPartNumberRelList": this.allEventPartNumberRelList
                };
                this.eventsPartNumberRelationService.saveUpdateEventPartNumberRel(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        data.eventPartNumberRelList = data.eventPartNumberRelList ? data.eventPartNumberRelList : [];
                        this.allEventPartNumberRelList.splice(0, this.allEventPartNumberRelList.length, ...data.eventPartNumberRelList);
                        this.applyRStatusFilter();
                        this.isDataModified = false;
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                        this.loadDataOnScreen();
                    }
                });
            }
        });
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isDataModified && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
