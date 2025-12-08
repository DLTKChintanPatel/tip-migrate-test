import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridColumn, TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {EventsDomain} from "../events.domain";
import {EventsCommonController} from "../eventsCommon.controller";
import {EventsSegmentRelationService} from "./eventsSegmentRelation.service";
import {SnEvent} from "src/sm_client/app/common/dataservice/domain/snEvent.model";
import {
    GetEventSegmentRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventSegmentRelListRequestDTO.model";
import { Router } from '@angular/router';
import {EventSegmentRelDTO} from "src/sm_client/app/common/dataservice/dto/eventSegmentRelDTO.model";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {
    GetEventSegmentRelPartsRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventSegmentRelPartsRequestDTO.model";
import {showModal} from "../../../../utils/htmlComponentUtils";
import {GItemMaster} from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";

@Component({
    selector: 'events-segment-relation',
    templateUrl: './eventsSegmentRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class EventsSegmentRelationComponent extends EventsCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: EventsDomain;
    eventsSegmentRelationService: EventsSegmentRelationService;

    eventSegmentRelListGridContainer: string;
    eventSegmentRelListGenericName: string;
    segRelationGridHelper: GridHelper;
    eventSegmentRelListGridConfig: TipGridConfig<EventSegmentRelDTO>;
    eventSegmentRelList: EventSegmentRelDTO[];
    segmentRelationGridSetting: any;

    eventSegmentRelPartsListGridContainer: string;
    eventSegmentRelPartsListGenericName: string;
    partRelationGridHelper: GridHelper;
    eventSegmentRelPartsListGridConfig: TipGridConfig<GItemMaster>;
    eventSegmentRelPartsList: GItemMaster[];
    partRelationGridSetting: any;

    eventRecord: SnEvent;

    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;

    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild('segmentRelationGrid') segmentRelationDataGrid: GridComponent;
    @ViewChild('partsRelationModalGrid') partRelationDataGrid: GridComponent;
    @ViewChild('relParts', {static: false}) relPartsModal: ElementRef;

    constructor(eventsSegmentRelationService: EventsSegmentRelationService, eventsDomain: EventsDomain, tipSharedService: TipSharedService, router: Router) {
        super("eventsSegmentRelation", eventsDomain, tipSharedService, router);
        this.eventsSegmentRelationService = eventsSegmentRelationService;
        this.domain = eventsDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.eventSegmentRelListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GRID_CONTAINER;
        this.eventSegmentRelListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GENERIC_NAME;
        this.eventSegmentRelList = [];

        this.eventSegmentRelPartsListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GRID_CONTAINER;
        this.eventSegmentRelPartsListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GENERIC_NAME;
        this.eventSegmentRelPartsList = [];

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.saveEventSegmentRel();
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
        this.segRelationGridHelper = new GridHelper(this.angularDataService, this.eventSegmentRelListGridContainer, this.eventSegmentRelListGenericName, this.segmentRelationDataGrid.getGridInstance());
        this.partRelationGridHelper = new GridHelper(this.angularDataService, this.eventSegmentRelPartsListGridContainer, this.eventSegmentRelPartsListGenericName, this.partRelationDataGrid.getGridInstance());
        this.eventSegmentRelListGridConfig = this.listGetGridConfig();
        this.eventSegmentRelPartsListGridConfig = this.relPartsListGetGridConfig();
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.eventRecord = this.domain.currentSelectedRecord;
        if (this.eventRecord) {
            this.loadEventSegmentRelData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    loadEventSegmentRelData(): void {
        let params : GetEventSegmentRelListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "eventType":    this.eventRecord.eventType,
            "rStatus":      'A'
        };
        this.eventsSegmentRelationService.getEventSegmentRelList(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                data.eventSegmentRelList = data.eventSegmentRelList ? data.eventSegmentRelList : [];
                this.eventSegmentRelList.splice(0, this.eventSegmentRelList.length, ...data.eventSegmentRelList);
            }
        });
    }

    listGetGridConfig(): TipGridConfig<EventSegmentRelDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.eventSegmentRelListGridContainer);
        gridConfig.columns = this.getEventSegmentRelListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": !this.isFieldReadOnly()
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == 'dataRow' && e.dataField == "appliesToEvent") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.appliesToEvent = args.value == true ? 'T' : 'F';
                    this.dataChanged();
                };
            }
        };
        gridConfig.stateStoring = this.segRelationGridHelper.initGridStateStoring(this.getSegmentRelationGridSetting());
        gridConfig.toolbar = this.segRelationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getSegmentRelationGridSetting() {
        return this.segmentRelationGridSetting;
    }

    getPartRelationGridSetting() {
        return this.partRelationGridSetting;
    }

    relPartsListGetGridConfig () : TipGridConfig<GItemMaster> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.eventSegmentRelPartsListGridContainer)
        gridConfig.columns = this.getEventSegmentRelPartsListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.stateStoring = this.partRelationGridHelper.initGridStateStoring(this.getPartRelationGridSetting());
        gridConfig.toolbar = this.partRelationGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    lookUpElementType (lang, elementType) : string {
        let elementTypes = [
            { "id": 'checkbox', "name": lang.CHECK_BOX },
            { "id": 'date', "name": lang.DATE },
            { "id": 'datetimewithstamp', "name": lang.DATE_AND_TIME },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'textarea', "name": lang.TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": lang.TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT },
            { "id": 'timeControlled', "name": lang.TIME_CONTROLLED },
            { "id": 'sectionHeader', "name": lang.SECTION_HEADER },
            { "id": 'radiogroup', "name": lang.RADIO_SELECT },
            { "id": 'timeLapseEvent', "name": lang.TIME_LAPSE_EVENT },
            { "id": 'spcDataEntry', "name": lang.SPC_DATA_ENTRY },
            { "id": 'customDataCalculation', "name": lang.CUSTOM_DATA_CALCULATION },
            { "id": 'recordAsset', "name": lang.RECORD_ASSET_NUMBER_FAMILY },
            { "id": 'receiverInterface', "name": lang.RECEIVER_INTERFACE }
        ];
        let item = elementTypes.find(item => item.id == elementType);
        return item ? item.name : null;
    }

    lookUpFormData (lang, formData) : string {
        let elementTypes = [
            { "id": 'O', "name": lang.DATA_ONLY },
            { "id": 'H', "name": lang.MAINTAIN_MAXIMUM },
            { "id": 'L', "name": lang.MAINTAIN_MINIMUM }
        ];
        let item = elementTypes.find(item => item.id == formData);
        return item ? item.name : null;
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.isDataModified;
        this.domain.recordEdited = !this.domain.saveDataDisable;
        if ( this.domain.accessType != "E" || (this.eventRecord && (this.eventRecord.businessUnit != this.userData.businessUnit || this.eventRecord.RStatus != "A"))) {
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

    saveEventSegmentRel () : void {
        this.saveData(this.domain.currentSelectedRecord).then(success => {
            if (success) {
                this.eventRecord = this.domain.currentSelectedRecord;
                let params = {
                    "eventType":           this.eventRecord.eventType,
                    "businessUnit":        this.eventRecord.businessUnit,
                    "eventSegmentRelList": this.eventSegmentRelList
                };
                this.eventsSegmentRelationService.saveUpdateEventSegmentRel(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        data.eventSegmentRelList = data.eventSegmentRelList ? data.eventSegmentRelList : [];
                        this.eventSegmentRelList.splice(0, this.eventSegmentRelList.length, ...data.eventSegmentRelList);
                        this.isDataModified = false;
                        this.domain.recordEdited = false;
                        this.domain.saveDataDisable = true;
                    }
                });
            }
        });
    }

    openEventSegmentRelPartsModal (rowIndex) : void {
        let dataGrid = this.segmentRelationDataGrid.getGridInstance();
        if (dataGrid) {
            let row = dataGrid.getVisibleRows()[rowIndex];
            if (row) {
                let params : GetEventSegmentRelPartsRequestDTO = {
                    "elementId":    row.data.elementId,
                    "businessUnit": row.data.origBusinessUnit
                };
                this.eventsSegmentRelationService.getEventSegmentRelParts(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.eventSegmentRelPartsList.splice(0, this.eventSegmentRelPartsList.length, ...data.itemMasterList);
                        showModal(this.relPartsModal.nativeElement);
                    }
                });
            }
        }
    }

    getEventSegmentRelListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'label',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION']
            },
            {
                "alignment":     'center',
                "dataField":     'elementType',
                "dataType":      'string',
                "allowEditing":  false,
                "caption":       lang['SEGMENT_TYPE'],
                "customizeText": (e) => this.lookUpElementType(lang, e.value)
            },
            {
                "alignment":          'center',
                "dataField":          'segmentStyleHours',
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleHours == 'T' || data.segmentStyleHours == true);
                },
                "caption": lang['INCREMENT_HOURS']
            },
            {
                "alignment":          'center',
                "dataField":          'segmentStyleUse',
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return (data.segmentStyleUse == 'T' || data.segmentStyleUse == true);
                },
                "caption": lang['INCREMENT_USE']
            },
            {
                "alignment":     'center',
                "dataField":     'segmentStyleFormData',
                "dataType":      'string',
                "allowEditing":  false,
                "caption":       lang['FORM_DATA'],
                "customizeText": (e) => this.lookUpFormData(lang, e.value)
            },
            {
                "alignment":    'center',
                "dataField":    'snEventSegmentRelPk',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang['RELATED_PN'],
                "cellTemplate": 'relatedPNViewTemplate'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToEvent',
                "dataType":           'boolean',
                "allowEditing":       true,
                "calculateCellValue": (data) => {
                    return (data.appliesToEvent == 'T' || data.appliesToEvent == true) ? true : false;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
                "caption": lang['APPLIES_TO_EVENT']
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang['REVISED_BY']
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang['DATE_REVISED']
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang['BUSINESS_UNIT']
            }
    ];
        return columns;
    }

    getEventSegmentRelPartsListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang['DESCRIPTION']
            }
    ];
        return columns;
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
