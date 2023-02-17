import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import $log from "hlog";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {ItemMasterPartNumberService} from "./itemMasterPartNumber.service";
import {DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import lodash, {isEqual} from 'lodash';
import {hideModal, showModal} from "../../../../utils/htmlComponentUtils";
import {ItemMasterRequestDTO} from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {CustomerMasterSavePartNumberRelRequestDTO} from "../../../../common/dataservice/dto/customerMasterSavePartNumberRelRequestDTO.model";
import {CustomerMasterDeletePartNumberRelRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeletePartNumberRelRequestDTO.model";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridColumn, TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import {GridComponent} from "../../../tipBasicComponents/grid/grid.component";
import {SerialNumberRangeRequestDTO} from "../../../../common/dataservice/dto/serialNumberRangeRequestDTO.model";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {PartNumberFindFormComponent} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {PartFamilyFindFormComponent} from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import {CustomerPartNumberRelDTO} from "../../../../common/dataservice/dto/customerPartNumberRelDTO.model";
import {isObjectNullOrEmpty} from "../../../../utils/objectUtils";
import {gridDoubleClick} from "../../../grid/grid.controller";
import {ItemMasterDTO} from "../../../../common/dataservice/dto/itemMasterDTO.model";
import {MessageDialogBoxAngularService} from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import {TipUiSortableOptions} from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";

@Component({
    selector: 'item-master-part-number',
    templateUrl: './itemMasterPartNumber.html'
})
export class ItemMasterPartNumber extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxAngularService;
    itemMasterPartNumberService: ItemMasterPartNumberService;

    isFromUIConfig: boolean;
    accessType: string;
    curPart: ItemMasterDTO;
    curFamily: ItemMasterDTO;
    selectedPartNumberIndex: number;
    selectedPartNumber: CustomerPartNumberRelDTO;
    partNumberDataObj: CustomerPartNumberRelDTO[];
    currentScreenViewOnly: boolean;
    cancelling: boolean;
    relationNewRecord: boolean;

    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsRevisionView: TipUiSortableOptions;
    sortableOptionsDurationView: TipUiSortableOptions;
    sortableOptionsTraceView: TipUiSortableOptions;
    sortableOptionsExtraView: TipUiSortableOptions;
    sortableOptionsTemperatureControlView: TipUiSortableOptions;
    sortableOptionsRiPlanningView: TipUiSortableOptions;
    sortableOptionsSoftwareTypeView: TipUiSortableOptions;
    sortableOptionsItemTypeView: TipUiSortableOptions;
    sortableOptionsExportView: TipUiSortableOptions;
    sortableOptionsSnControlView: TipUiSortableOptions;
    sortableOptionsPrvntWoCloseView: TipUiSortableOptions;
    /// need to show
    durationView: any;
    temperatureControlView: any;
    revisionView: any;
    traceView: any;
    extraView: any;
    softwareTypeView: any;
    riPlanningView: any;
    prvntWoCloseView: any;
    itemTypeView: any;
    exportView: any;
    snControlView: any;
    generalView: any;
    adminDrawerView: any;
    controlTypeList: any;

    /// end

    isFromUIConfiguration: boolean;

    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<CustomerPartNumberRelDTO>;
    
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }
    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }
    @ViewChild(GridComponent) dataGrid: GridComponent;

    @ViewChild('custPartSerialForm', { static: false }) custPartInfoElement: ElementRef;
    constructor(itemMasterPartNumberService: ItemMasterPartNumberService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super("itemMasterPartNumber", itemMasterDomain, tipSharedService);
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    ngOnInit(): void {
        super.onInit();


        this.accessType = this.userData.menuAccessMap.MDtsGCustPartRel964.accessType;
        this.subscribeToEventQueueService(this.domain, "SET_CURRENT_SCREEN", () => {

        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        //this.setupGrid();
    }

    getIntervalControlListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType":  'string',
                "caption":   lang['CONTROL_TYPE'],
                "lookup":    {
                    "dataSource":  this.controlTypeList,
                    "valueExpr":   "value",
                    "displayExpr": "label"
                }
            },
            {
                "alignment": 'center',
                "dataField": 'interval',
                "dataType":  'number',
                "caption":   lang['INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'warnAt',
                "dataType":  'number',
                "caption":   lang['WARN_AT']
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimited',
                "dataType":  'boolean',
                "caption":   lang['LIFE_LIMITED']
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimit',
                "dataType":     'number',
                "caption":      lang['LIFE_LIMIT'],
                "cellTemplate": (container, options) => {
                    if (!options.data.lifeLimited) {
                        container.css('readonly');
                    }
                    container.append(`${options.data.lifeLimit || options.data.lifeLimit == 0 ? options.data.lifeLimit : ''}`);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimitWarnAt',
                "dataType":     'number',
                "caption":      lang['LIFE_LIMIT_WARN_AT'],
                "cellTemplate": (container, options) => {
                    if (!options.data.lifeLimited) {
                        container.css('readonly');
                    }
                    container.append(`${options.data.lifeLimitWarnAt || options.data.lifeLimitWarnAt == 0 ? options.data.lifeLimitWarnAt : ''}`);
                }
            },
        ];
        return columns;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ( transitionInfo.goingToState != transitionInfo.leavingState) {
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
