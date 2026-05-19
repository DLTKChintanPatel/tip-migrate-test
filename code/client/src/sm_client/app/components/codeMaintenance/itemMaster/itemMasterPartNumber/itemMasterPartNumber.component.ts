import {AfterViewInit, Component, OnDestroy, OnInit, viewChild, effect, signal} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterPartNumberService} from "./itemMasterPartNumber.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridConfig} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {CustomerPartNumberRelDTO} from "src/sm_client/app/common/dataservice/dto/customerPartNumberRelDTO.model";
import {isNullOrEmpty, isNullOrEmptyString, isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {TipUiSortableComponent, TipUiSortableOptions} from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {
    TipQaDropDownSelectOptions,
    TipQaUiElement,
    TipQaUiEvent
} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {StateInfoService} from "src/sm_client/app/common/stateInfoService/stateInfoService.service";
import {TipAdminUiDrawerComponent} from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import {uiLayoutUtils} from "../../../../utils/uiLayoutUtils";
import {SaveLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import {CustomElementGetRequestDTO} from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import {firstValueFrom} from "../../../../utils/observableUtils";
import {dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate} from "../../../../utils/dateUtils";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import {CustomDataSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/customDataSaveRequestDTO.model";
import {CustomElementDataDTO} from "src/sm_client/app/common/dataservice/dto/customElementDataDTO.model";
import {
    EnableCustomDataCaptureRequestDTO
} from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import {ElementSpecificDataDTO} from "src/sm_client/app/common/dataservice/dto/elementSpecificDataDTO.model";
import {GetIntervalControlRequestDTO} from "src/sm_client/app/common/dataservice/dto/getIntervalControlRequestDTO.model";
import {CustomDataGetRequestDTO} from "src/sm_client/app/common/dataservice/dto/customDataGetRequestDTO.model";
import {ImCustomData} from "src/sm_client/app/common/dataservice/domain/imCustomData.model";
import {
    SaveUpdateIntervalControlRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateIntervalControlRequestDTO.model";
import {
    ProductGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import {
    ProductSubGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import {
    RouteCodeFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import {
    PartGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {FactoryFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {
    CommodityFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {
    PartCriticalityFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import {
    DataSegmentFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import {TipInfoDrilldownComponent} from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import {TipAttachmentBarComponent, TipAttachmentSettings} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {CustomElementDTO} from "src/sm_client/app/common/dataservice/dto/customElementDTO.model";
import {GetCommodityCodesRequestDTO} from "src/sm_client/app/common/dataservice/dto/getCommodityCodesRequestDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {TipZoomMemoFormComponent} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {ValidatePartNumberRequestDTO} from "src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {LoadLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import {GItemMasterIntControl} from "src/sm_client/app/common/dataservice/domain/gItemMasterIntControl.model";
import { ItemMasterUiConfigDomain } from '../../../accessControl/acAdministration/acGeneral/acSecurityGroup/itemMasterUiConfig/itemMasterUiConfig.domain';
import { AcSecurityGroupDomain } from '../../../accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ItemMasterDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterDTO.model';
import { AppEvent } from 'src/sm_client/app/appEvent/event.class';
import { TipQaUiSignalComponent } from '../../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

type keyValueType = {
    displayValue: string,
    displayKey: string
}

@Component({
    selector: 'item-master-part-number',
    templateUrl: './itemMasterPartNumber.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipZoomMemoFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        RouteCodeFindFormComponent,
        PartGroupFindFormComponent,
        FactoryFindFormComponent,
        CommodityFindFormComponent,
        PartCriticalityFindFormComponent,
        DataSegmentFindFormComponent
    ]
    // Bug 2677959: OnPush was introduced by the 10.20 signal migration (commit 2c7bfb08b84)
    // and broke change-detection propagation for sibling tip-qa-ui flag mutations — most
    // visibly: Interval Control fieldset/checkboxes stop refreshing on the Trace by Serial
    // Number toggle cycle (uncheck disables fine, re-check leaves it stuck disabled).
    // The 10.19.11 reference branch (production/1019111-Release) ran this component with
    // Default change detection. Reverting to Default here restores that working behavior
    // while keeping the rest of the signal migration (signal<>() views, viewChild(), etc.).
})
export class ItemMasterPartNumber extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: ItemMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    itemMasterPartNumberService: ItemMasterPartNumberService;

    accessType: string;
    selectedPartNumber: CustomerPartNumberRelDTO;
    cancelling: boolean;
    relationNewRecord: boolean;
    stateInfoService: StateInfoService;
    mslLevelArray: TipQaDropDownSelectOptions[] = this.getMslLevelObjectArray();
    partTypeArray: TipQaDropDownSelectOptions[] = this.getPartTypeObjectArray();

    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    sortableOptionsRevisionView: TipUiSortableOptions;
    sortableOptionsDurationView: TipUiSortableOptions;
    sortableOptionsTraceView: TipUiSortableOptions;
    sortableOptionsExtraView: TipUiSortableOptions;
    sortableOptionsTemperatureControlView: TipUiSortableOptions;
    sortableOptionsFleetManagementView: TipUiSortableOptions;
    durationView = signal<TipQaUiElement[]>([]);
    temperatureControlView = signal<TipQaUiElement[]>([]);
    revisionView = signal<TipQaUiElement[]>([]);
    traceView = signal<TipQaUiElement[]>([]);
    extraView = signal<TipQaUiElement[]>([]);
    softwareTypeView = signal<TipQaUiElement[]>([]);
    riPlanningView = signal<TipQaUiElement[]>([]);
    prvntWoCloseView = signal<TipQaUiElement[]>([]);
    itemTypeView = signal<TipQaUiElement[]>([]);
    exportView = signal<TipQaUiElement[]>([]);
    snControlView = signal<TipQaUiElement[]>([]);
    generalView = signal<TipQaUiElement[]>([]);
    adminDrawerView = signal<TipQaUiElement[]>([]);
    fleetManagementView = signal<TipQaUiElement[]>([]);

    // Bug 2677959: Tick bumped at the end of every updateIntervalControlEnabled run.
    // Bound to the Interval Control tip-qa-ui's [refreshDataSource] input — because that input
    // is a primitive that changes value every time, OnPush sees an @Input change and fires
    // ngOnChanges, which calls cdr.markForCheck() inside tip-qa-ui (tip-qa-ui.component.ts:120).
    // Without this, mutating intervalControl flags on the existing element reference doesn't
    // mark the (OnPush) tip-qa-ui dirty when the trigger lives in a sibling component (Trace
    // by Serial Number / Heat Code / etc.), so the fieldset's [disabled] binding stays stale.
    intervalControlRefreshTick = signal<number>(0);

    isFromUIConfiguration: boolean;
    isDataModified: boolean;
    itemMasterRecord: GetItemMasterQueryResponseObject;
    itemMasterRecordOrig: GetItemMasterQueryResponseObject;
    customElementData: any;
    isCustomElementUpdated: boolean;
    hasCustomElement: boolean;
    isScreenReadOnly: boolean;
    syncFieldEnabled: boolean;
    dateModified: Date;
    dataLoading: boolean;

    intervalControlListGridResults: GItemMasterIntControl[];
    intervalControlListGridConfig: TipGridConfig<GItemMasterIntControl>;
    gridDataSource: TipGridDataSource<GItemMasterIntControl>

    cureTypeArray: keyValueType[];
    itemTypeArray: keyValueType[];
    softwareTypeArray: keyValueType[];
    shelfLifeCalcDateTypeArray: keyValueType[];
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<CustomerPartNumberRelDTO>;
    attachmentSetting: TipAttachmentSettings;
    zoomElement: TipQaUiElement;

    focusId: string;
    validData: boolean;
    intervalControlGridSetting: any;

    itemmasteruiconfigdomain: ItemMasterUiConfigDomain; /// this need to update after migrate AC > Security Group
    acsecuritygroupdomain: AcSecurityGroupDomain; /// this need to update after migrate AC > Security Group

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormRef = viewChild<ProductGroupFindFormComponent>(ProductGroupFindFormComponent);

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormRef = viewChild<ProductSubGroupFindFormComponent>(ProductSubGroupFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormRef = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    partGroupFindFormRef = viewChild<PartGroupFindFormComponent>(PartGroupFindFormComponent);

    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    factoryFindFormRef = viewChild<FactoryFindFormComponent>(FactoryFindFormComponent);

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    commodityFindFormRef = viewChild<CommodityFindFormComponent>(CommodityFindFormComponent);

    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    partCriticalityFindFormRef = viewChild<PartCriticalityFindFormComponent>(PartCriticalityFindFormComponent);

    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();
    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);

    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    constructor(itemMasterPartNumberService: ItemMasterPartNumberService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, itemmasteruiconfigdomain: ItemMasterUiConfigDomain, acsecuritygroupdomain: AcSecurityGroupDomain, angularDataService: AngularDataService, router: Router) {
        super("itemMasterPartNumber", itemMasterDomain, tipSharedService, router);
        this.itemMasterPartNumberService = itemMasterPartNumberService;
        this.domain = itemMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
        this.acsecuritygroupdomain = acsecuritygroupdomain;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const infoDrillDown = this.infoDrillDownRef();
        if (infoDrillDown) {
            this.infoDrillDown.componentSetter(infoDrillDown);
        }

        const productGroupForm = this.productGroupFindFormRef();
        if (productGroupForm) {
            this.productGroupFindForm.componentSetter(productGroupForm);
        }

        const productSubGroupForm = this.productSubGroupFindFormRef();
        if (productSubGroupForm) {
            this.productSubGroupFindForm.componentSetter(productSubGroupForm);
        }

        const routeCodeForm = this.routeCodeFindFormRef();
        if (routeCodeForm) {
            this.routeCodeFindForm.componentSetter(routeCodeForm);
        }

        const partGroupForm = this.partGroupFindFormRef();
        if (partGroupForm) {
            this.partGroupFindForm.componentSetter(partGroupForm);
        }

        const factoryForm = this.factoryFindFormRef();
        if (factoryForm) {
            this.factoryFindForm.componentSetter(factoryForm);
        }

        const commodityForm = this.commodityFindFormRef();
        if (commodityForm) {
            this.commodityFindForm.componentSetter(commodityForm);
        }

        const partCriticalityForm = this.partCriticalityFindFormRef();
        if (partCriticalityForm) {
            this.partCriticalityFindForm.componentSetter(partCriticalityForm);
        }

        const dataSegmentForm = this.dataSegmentFindFormRef();
        if (dataSegmentForm) {
            this.dataSegmentFindForm.componentSetter(dataSegmentForm);
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.domain.intervalControlListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GRID_CONTAINER;
        this.domain.intervalControlListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ALTERNATE_PARTS_LIST_GENERIC_NAME;
        this.domain.intervalControlListGridData = [];
        this.intervalControlListGridResults = [];

        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "UPDATE_UI_CONFIG", () => {
            this.updateUiConfigFromUiConfig();
        });
        this.subscribeToEventQueueService(this.domain, "UPDATE_DOMAIN_OBJ", () => {
            this.updateDomainItemMasterObjectOnTabChange();
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_NEW_RECORD", () => {
            this.createNewRecord();
            setTimeout(function () {
                this.doFocus("partNumber");
            }, 300);
        });
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_INTERVAL_CONTROL", (event: AppEvent<string, number>) => {
            this.saveIntervalControl(event.payload);
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_CUSTOM_ELEMENT_DATA", (arg) => {
            this.saveCustomElementsData(arg.payload);
        });
        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.cureTypeArray = this.getCureTypeArray();
        this.itemTypeArray = this.getItemTypeArray();
        this.softwareTypeArray = this.getSoftwareTypeArray();
        this.shelfLifeCalcDateTypeArray = this.getShelfLifeCalcDateTypeArray();

        if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.domain.accessType = 'E';
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.isDataModified = false;
        if (!this.isFromUIConfig) {
            this.uiConfigPromise.then(() => this.loadDataOnScreen());
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromUIConfig) {
            this.domain.clear();
            /// this need to update after migrate AC > Security Group

            this.updateUiConfigFromUiConfig();
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer().handleAdminUIPaneOpenClose("ItemMasterPartNumberParentId", false);
        }
        this.initUISortingOptions();
        this.getSnSetUp();
    }

    setupGrid(): void {
        let intervalControlElement = this.lookUpUIElementById.get("intervalControl");
        this.domain.intervalControlDataGrid = intervalControlElement.dataGrid;
        this.gridHelper = new GridHelper(this.angularDataService, this.domain.intervalControlListGridContainer, this.domain.intervalControlListGridGenericName, this.domain.intervalControlDataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getIntervalControlListGridData.bind(this.domain),
            this.getIntervalControlListGridResults.bind(this.domain),
            this.domain.getIntervalControlRecord.bind(this.domain),
            this.domain.getIntervalControlRecordIndex.bind(this.domain),
            this.setIntervalControlListGridResults.bind(this.domain),
            this.domain.setIntervalControlRecord.bind(this.domain),
            this.domain.setIntervalControlRecordIndex.bind(this.domain),
        );
        this.loadGridData();
       // this.fleetManagementView[0].dataGrid = this.intervalControlListGridConfig;
       intervalControlElement.gridConfig = this.intervalControlListGridConfig
    }

    loadGridData() : void {
        if (this.domain.intervalControlListGridData && this.domain.intervalControlListGridData.length == 0) {
            this.domain.intervalControlListGridData = [];
        }
        this.intervalControlListGridConfig = this.getIntervalControlListGridConfig();
    }

    setLanguageFromUiConfiguration() : void {
        const lang = lodash.get(this, "acsecuritygroupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    getIntervalControlListGridConfig() : TipGridConfig<GItemMasterIntControl>{
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.domain.intervalControlListGridContainer);
        gridConfig.columns = this.itemMasterPartNumberService.getIntervalControlListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": !this.isScreenReadOnly};
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.domain.intervalControlListGridData.length > 0) {
                this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this)})
                this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this)});
            }
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.setIntervalControlGridSetting.bind(this.domain));
        };
        gridConfig.onSelectionChanged = (e) => {
            self.updateIntervalControlEnabled();
        };
        gridConfig.onEditingStart = (e) => {
            e.component.selectRows(e.data, false);
            if (e.column.dataField == 'controlType' && self.domain.intervalControlListGridData.length > 1) {
                e.cancel = true;
            }
            if ((!e.data.lifeLimited || e.data.lifeLimited == 'F') && (e.column.dataField == 'lifeLimit' || e.column.dataField == 'lifeLimitWarnAt')) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = function (args) {
                    if (e.dataField == 'lifeLimited' && (args.value == 'F' || args.value == false)) {
                        e.row.data.lifeLimit = null;
                        e.row.data.lifeLimitWarnAt = null;
                    }
                    e.row.data[e.dataField] = args.value;
                    self.dataChanged();
                };
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.getIntervalControlGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getIntervalControlGridSetting() {
        return this.intervalControlGridSetting;
    }

    setIntervalControlGridSetting(gridSetting) {
        this.intervalControlGridSetting = gridSetting;
    }

    changeSelectedRow(): void {
        let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.intervalControlRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.intervalControlRecordIndex, this.domain.intervalControlRecord);
    }

    updateUiConfigFromUiConfig() : void {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadDataOnScreen();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration(): void {
        if (!this.itemmasteruiconfigdomain.securityGroup) {
            return;
        }

        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.updateRecordsToElementsRelation();
        let uiConfigRev = this.uiConfig.uiConfigRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
        let revisionView = uiLayoutUtils.getViewWithoutDataSources(this.revisionView(), true);
        let durationView = uiLayoutUtils.getViewWithoutDataSources(this.durationView(), true);
        let traceView = uiLayoutUtils.getViewWithoutDataSources(this.traceView(), true);
        let extraView = uiLayoutUtils.getViewWithoutDataSources(this.extraView(), true);
        let temperatureControlView = uiLayoutUtils.getViewWithoutDataSources(this.temperatureControlView(), true);
        let fleetManagementView = uiLayoutUtils.getViewWithoutDataSources(this.fleetManagementView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout = {
            "generalView": generalView,
            "revisionView": revisionView,
            "durationView": durationView,
            "traceView": traceView,
            "extraView": extraView,
            "temperatureControlView": temperatureControlView,
            "fleetManagementView": fleetManagementView,
            "adminDrawerView": adminDrawerView};
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId": this.userData.loginId,
            "screenName": `${this.name}:${this.itemmasteruiconfigdomain.securityGroup}`,
            "typeCode": "IM",
            "typeRev": uiConfigRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.showWarningMessage(this.warningMessage);
            }
        });
    }

    loadDataOnScreen() : void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        if (this.domain.recordCreationInProcess) {
            this.createNewRecord();
        }
        if (!isObjectNullOrEmpty(this.itemMasterRecord)) {
            this.dateModified = this.itemMasterRecord.dateModified ? frmtDateToDate(this.itemMasterRecord.dateModified) : null;
            this.updateHeaderInfo(this.itemMasterRecord);
        } else {
            this.itemMasterRecord = {};
        }
        this.loadPnUILayout();
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess() : void {
        this.isScreenReadOnly = false;
        if (this.isFromUIConfig) {
            this.isScreenReadOnly = true;
            if (!this.itemmasteruiconfigdomain || !this.itemmasteruiconfigdomain.securityGroupRecord
                || this.itemmasteruiconfigdomain.securityGroupRecord.rstatus != "A") {
                this.generalView.update(view => { this.disableValidationIcons(view); return view; });
                this.revisionView.update(view => { this.disableValidationIcons(view); return view; });
                this.durationView.update(view => { this.disableValidationIcons(view); return view; });
                this.traceView.update(view => { this.disableValidationIcons(view); return view; });
                this.extraView.update(view => { this.disableValidationIcons(view); return view; });
                this.temperatureControlView.update(view => { this.disableValidationIcons(view); return view; });
                this.fleetManagementView.update(view => { this.disableValidationIcons(view); return view; });
                this.adminDrawerView.update(view => { this.disableValidationIcons(view); return view; });
            }
        }
        this.domain.saveDataDisable = !(this.domain.modifiedItemMasterRecord || this.domain.recordCreationInProcess);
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
        if (!this.isFromUIConfig) {
            this.handleBUSynchronizationParam();
        }
    }

    convertStringToBoolean(property) : boolean {
        return property == "T";
    }

    handleBUSynchronizationParam() : void {
        this.syncFieldEnabled = false;
        if (this.itemMasterRecord) {
            if (this.userData.businessUnit != this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A"
                && this.userData.businessUnitObj.buIsMasterBu == "T" && lodash.get(this.domain, 'parentBuObject.allowMassUpdateItemMaster') == "T"
                && this.domain.accessType == "E") {
                this.syncFieldEnabled = true;
            } else if (this.userData.businessUnit == this.itemMasterRecord.businessUnit && this.itemMasterRecord.RStatus == "A" && this.domain.accessType == "E") {
                this.syncFieldEnabled = true;
            }
        }
    }

    updateDomainItemMasterObjectOnTabChange() : void {
        if (this.itemMasterRecord) {
            if (this.isDataModified && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
                this.domain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.domain.modifiedItemMasterRecord = this.domain.modifiedItemMasterRecord ? this.domain.modifiedItemMasterRecord : null;
            }
        }
    }

    traceByRecordChanged() : void {
        this.domain.isTraceByRecordChanged = true;
        this.updateIntervalControlEnabled();
        this.dataChanged();
    }

    dataChanged() : void {
        if (!this.dataLoading && (!this.isScreenReadOnly || this.syncFieldEnabled)) {
            this.isDataModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            if (this.lookUpUIElementById) {
                this.enableDisableFields();
            }
        }
    }

    createNewRecord() : void {
        this.dataLoading = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.itemMasterRecord = {};
        this.itemMasterRecord.RStatus = "A";
        this.itemMasterRecord.partNumber = "";
        this.itemMasterRecord.partRevision = "";
        this.itemMasterRecord.partDesc = "";
        this.itemMasterRecord.partCriticalityCode = "";
        this.itemMasterRecord.unitOfMeasure = "";
        this.itemMasterRecord.commRefNum = "";
        this.itemMasterRecord.receivingOpportunityCount = 1;
        this.itemMasterRecord.partStdCost = null;
        this.itemMasterRecord.classCode = "";
        this.itemMasterRecord.invCode = "";
        this.itemMasterRecord.partGroup = "";
        this.itemMasterRecord.factoryCode = "";
        this.itemMasterRecord.routeCodeSn = "";
        this.itemMasterRecord.routeNumber = null;
        this.itemMasterRecord.nationalStockNumber = "";
        this.itemMasterRecord.partBuyer = "";
        this.itemMasterRecord.partPlanner = "";
        this.itemMasterRecord.prodGroup = "";
        this.itemMasterRecord.productSubgroup = "";
        this.itemMasterRecord.drawingNumber = "";
        this.itemMasterRecord.mslLevel = '1';
        this.itemMasterRecord.timeControlledItem = "F";
        this.itemMasterRecord.lifeCycleDuration = null;
        this.itemMasterRecord.traceBySerialNumber = "F";
        this.itemMasterRecord.traceByLotCode = "F";
        this.itemMasterRecord.traceByDateCode = "F";
        this.itemMasterRecord.traceByReceiverNumber = "F";
        this.itemMasterRecord.traceByShelfLife = "F";
        this.itemMasterRecord.traceByHeatCode = "F";
        this.itemMasterRecord.traceByWorkOrder = "F";
        this.itemMasterRecord.traceByTraceCode = "F";
        this.itemMasterRecord.traceByUid = "F";
        this.itemMasterRecord.traceByInventoryItemNumber = "F";
        this.itemMasterRecord.shelfLife = 0;
        this.itemMasterRecord.itemType = "E";
        this.itemMasterRecord.appliesToFracas = "F";
        this.itemMasterRecord.hazmatControlled = "F";
        this.itemMasterRecord.softwareRequired = "F";
        this.itemMasterRecord.configurationRequired = "F";
        this.itemMasterRecord.msdsNumber = "";
        this.itemMasterRecord.softwareType = "N";
        this.itemMasterRecord.lineReplaceableUnit = "F";
        this.itemMasterRecord.cotsItem = "F";
        this.itemMasterRecord.customerReportable = "F";
        this.itemMasterRecord.autoGenSerialNumber = "O";
        this.itemMasterRecord.serialNumberUniqueness = "P";// Based on SNSETUP
        this.itemMasterRecord.startingSerialNumber = "";
        this.itemMasterRecord.lastSerialNumberUsed = "";
        this.itemMasterRecord.endingSerialNumber = "";
        this.itemMasterRecord.patternNumber = "";
        this.itemMasterRecord.promptCustSnInfo = "F";
        this.itemMasterRecord.allowQtyGreaterThanOne = "F";
        this.itemMasterRecord.externallyManaged = "F";
        this.itemMasterRecord.manageByAssetNumber = "F";
        this.itemMasterRecord.allowSnSpecialChars = "F";
        this.itemMasterRecord.allowDupLlForAQty = "F";
        this.itemMasterRecord.allowDupLlForQty = null;
        this.itemMasterRecord.proprietary = "F";
        this.itemMasterRecord.countryCode = "";
        this.itemMasterRecord.tariffCode = "";
        this.itemMasterRecord.designAuthority = "";
        this.itemMasterRecord.prvntWoCloseOpenIp = this.userData.businessUnitObj.prvntWoCloseOpenIp;
        this.itemMasterRecord.prvntWoCloseOpenNc = this.userData.businessUnitObj.prvntWoCloseOpenNc;
        this.itemMasterRecord.prvntWoCloseMissingConfig = this.userData.businessUnitObj.prvntWoCloseMissingConfig;
        this.itemMasterRecord.prvntWoCloseIncompConfig = this.userData.businessUnitObj.prvntWoCloseIncompConfig;
        this.itemMasterRecord.prvntWoCloseDeviceConfig = this.userData.businessUnitObj.prvntWoCloseDeviceConfig;
        this.itemMasterRecord.prvntWoCloseRoutedQty = this.userData.businessUnitObj.prvntWoCloseRoutedQty;
        this.itemMasterRecord.classKDefectLimit = 0;
        this.itemMasterRecord.excessiveReworkLimit = 0;
        this.itemMasterRecord.excessiveDeliddingLimit = 0;
        this.itemMasterRecord.itemMake = "T";
        this.itemMasterRecord.itemBuy = "F";
        this.itemMasterRecord.itemCfeGfe = "F";
        this.itemMasterRecord.riPlanningRequired = "F";
        this.itemMasterRecord.inspRequired = "T";
        this.itemMasterRecord.partIsOnHold = "F";
        this.itemMasterRecord.released = "F";
        this.itemMasterRecord.dateModified = null;
        this.itemMasterRecord.whoModified = this.userData.loginId;
        this.itemMasterRecord.businessUnit = this.userData.businessUnit;
        this.itemMasterRecord.gitemMasterPk = 0;
        this.itemMasterRecord.cureType = 'N/A';
        this.itemMasterRecord.shelfLifeCalcDateType = 'I';
        this.itemMasterRecord.requalificationLimit = 0;
        this.itemMasterRecord.tcmOverConsumptionVld = "N";
        this.itemMasterRecord.sendBuyerMatOverConsNotif = "F";
        this.itemMasterRecord.requireManufactureDate = "F";
        this.itemMasterRecord.warnDaysPastManufacture = 0;
        this.itemMasterRecord.suppressMatAllocToHost = "F";
        this.itemMasterRecord.lifeLimitDays = 0;
        this.itemMasterRecord.temperatureControlledItem = "F";
        this.itemMasterRecord.treatInventoryAsSingleItem = "F";
        this.itemMasterRecord.storageLifeDays = 0;
        this.itemMasterRecord.partType = "";
        this.setSerialNumberUniquess();
        this.updateHeaderInfo(this.itemMasterRecord);
        this.dataChanged();
        this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length);
        this.resetIntervalControlListGridData();
        this.updateIntervalControlEnabled();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() : void {
        
        this.sortableOptionsAdminDrawer = {
            "receive": () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateUiConfig();
            },
            "update": () => {
                if (this.receiving) {
                    let self = this;
                    this.adminDrawerView().map(function (i) {
                        if (i.isLocked) {
                            i.isLocked = false;
                            self.updateUiConfig();
                        }
                    });
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsGeneralView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsRevisionView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsDurationView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsTraceView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsExtraView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsTemperatureControlView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsFleetManagementView = this.getCommonSortableOptionsProperties();

        if (!this.userData.isWebAdmin || !this.isFromUIConfig ||
            !this.itemmasteruiconfigdomain || !this.itemmasteruiconfigdomain.securityGroupRecord
            || this.itemmasteruiconfigdomain.securityGroupRecord.rstatus != "A") {
            this.sortableOptionsAdminDrawer = {
                "disabled": true};
            this.sortableOptionsGeneralView = {
                "disabled": true};
            this.sortableOptionsRevisionView = {
                "disabled": true};
            this.sortableOptionsDurationView = {
                "disabled": true};
            this.sortableOptionsTraceView = {
                "disabled": true};
            this.sortableOptionsExtraView = {
                "disabled": true
            };
            this.sortableOptionsTemperatureControlView = {
                "disabled": true
            };
            this.sortableOptionsFleetManagementView = {
                "disabled": true
            };
        }
    }

    getCommonSortableOptionsProperties() {
        return {
            "receive": () => {
                this.receiving = true;
            },
            "stop": () => {
                this.updateUiConfig();
            },
            "update": () => {
                if (this.receiving) {
                    this.receiving = false;
                }
            }
        };
    }

    updateViews() : void {
        this.itemMasterRecordOrig = lodash.cloneDeep(this.itemMasterRecord);
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.fleetManagementView(), this.adminDrawerView()];
        combinedArrayOfAllSection.forEach(view => uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view));
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) : void {
        this.generalView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.revisionView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.durationView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.traceView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.extraView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.temperatureControlView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.fleetManagementView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.adminDrawerView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
    }

    isElementValid(element) : void {
        if (element.isRequired &&
            ((element.isCustomElement && isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && isNullOrEmpty(this.itemMasterRecord[element.id])) ||
                (!element.isCustomElement && element.elementType == 'number' &&
                    (((element.minimum == null) && (this.itemMasterRecord[element.bindValue] == undefined ||
                        this.itemMasterRecord[element.bindValue] <= 0)) || (typeof element.minimum === 'number' && (this.itemMasterRecord[element.bindValue] == undefined ||
                        this.itemMasterRecord[element.bindValue] < element.minimum)))))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID]);
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadPnUILayout(): void {
        this.defaultUiFields();
        let securityGroup;
        if (this.isFromUIConfig) {
            securityGroup = this.itemmasteruiconfigdomain.securityGroup;
        } else {
            securityGroup = this.userData.primarySecurityGroup;
        }
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([loadCustomElementPromise]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId": this.userData.loginId,
                "screenName": `${this.name}:${securityGroup}`,
                "typeCode": 'IM',
                "typeRev": this.uiConfig ? this.uiConfig.uiConfigRev : 1,
                "businessUnit": !isNullOrEmpty(this.itemMasterRecord.businessUnit) ? this.itemMasterRecord.businessUnit : this.userData.businessUnit 
            };

            //* grid component is initialized at this point.
            //* creating a clone of the grid component so that we do not lose it after merging the layouts below.
            //! clonedeep causes the screen to become slow, and often results in call stack error.
            //* since the actual grid component is not modified below, using clone is enough.
            let intervalControlElementGrid = lodash.clone(this.fleetManagementView()[0].dataGrid);

            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.revisionView, uiLayoutObj.durationView, uiLayoutObj.traceView, uiLayoutObj.extraView, uiLayoutObj.temperatureControlView, uiLayoutObj.fleetManagementView, uiLayoutObj.adminDrawerView]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.fleetManagementView(), this.adminDrawerView()]);
                        if (uiLayoutObj.generalView) {
                            this.generalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.revisionView) {
                            this.revisionView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.durationView) {
                            this.durationView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.durationView, this.durationView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.traceView) {
                            this.traceView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.traceView, this.traceView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.extraView) {
                            this.extraView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.extraView, this.extraView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.temperatureControlView) {
                            this.temperatureControlView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.temperatureControlView, this.temperatureControlView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.fleetManagementView) {
                            this.fleetManagementView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.fleetManagementView, this.fleetManagementView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                        }
                    }
                }
                // Apply empty data source and default values with proper signal updates
                this.generalView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.revisionView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.durationView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.traceView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.extraView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.temperatureControlView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.fleetManagementView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.adminDrawerView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.fleetManagementView(), this.adminDrawerView()];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                //* assigning the previously cloned grid component back to the element
                this.lookUpUIElementById.get("intervalControl").dataGrid = intervalControlElementGrid;
                this.manageScreenAccess();
                this.enableDisableFields();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup();
                }
                this.loadCustomElementsData();
                this.setupGrid();
                if (!this.isFromUIConfig) {
                    this.loadIntervalControl();
                }
                this.updateViews();
                this.domain.allAttachmentBarComponents = this.getAllAttachmentBarComponents();
            });
        });
    }

    getAllAttachmentBarComponents(): TipAttachmentBarComponent[] {
        let attachmentBarComponentArray: TipAttachmentBarComponent[] = [];
        this.generalView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.revisionView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.durationView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.traceView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.extraView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.temperatureControlView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        this.fleetManagementView().forEach(element => attachmentBarComponentArray.push(element.attachmentBarComponent));
        return attachmentBarComponentArray.filter(settings => settings);
    }

    // Look at code starting from here on Friday
    /** Set element state based on NC type */
    setElementState(element, readOnlyValue, validateValue, forceRequired) : void {
        if (readOnlyValue == 'T' || this.isScreenReadOnly || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = false;
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView().length; i++) {
                let hiddenElement = this.adminDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView.set(this.generalView().filter(function (el) {
                    return el.id != element;
                }));
                this.revisionView.set(this.revisionView().filter(function (el) {
                    return el.id != element;
                }));
                this.durationView.set(this.durationView().filter(function (el) {
                    return el.id != element;
                }));
                this.traceView.set(this.traceView().filter(function (el) {
                    return el.id != element;
                }));
                this.extraView.set(this.extraView().filter(function (el) {
                    return el.id != element;
                }));
                this.temperatureControlView.set(this.temperatureControlView().filter(function (el) {
                    return el.id != element;
                }));
                this.fleetManagementView.set(this.fleetManagementView().filter(function (el) {
                    return el.id != element;
                }));
                this.adminDrawerView.update(arr => [...arr, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    /** Set element state based on NC type */
    setElementStateSyncField(element, readOnlyValue, validateValue, forceRequired) : void {
        if (readOnlyValue == 'T' || (this.isScreenReadOnly && !this.syncFieldEnabled) || !this.itemMasterRecord || Object.keys(this.itemMasterRecord).length == 0
            || (this.itemMasterRecord && this.itemMasterRecord.businessUnit && this.itemMasterRecord.businessUnit != this.userData.businessUnit)) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = false;
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T';
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T';
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T'));
        this.lookUpUIElementById.get(element).isVisible = validateValue != 'D';
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.accessType != 'E';

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView().length; i++) {
                let hiddenElement = this.adminDrawerView()[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById.get(element).isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = lodash.cloneDeep(this.lookUpUIElementById.get(element));
                this.lookUpUIElementById.delete(element);
                elmentToMove.isVisible = true;
                this.generalView.set(this.generalView().filter(function (el) {
                    return el.id != element;
                }));
                this.revisionView.set(this.revisionView().filter(function (el) {
                    return el.id != element;
                }));
                this.durationView.set(this.durationView().filter(function (el) {
                    return el.id != element;
                }));
                this.traceView.set(this.traceView().filter(function (el) {
                    return el.id != element;
                }));
                this.extraView.set(this.extraView().filter(function (el) {
                    return el.id != element;
                }));
                this.temperatureControlView.set(this.temperatureControlView().filter(function (el) {
                    return el.id != element;
                }));
                this.fleetManagementView.set(this.fleetManagementView().filter(function (el) {
                    return el.id != element;
                }));
                this.adminDrawerView.update(arr => [...arr, elmentToMove]);
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields() : void {
        this.setElementState("partNumber", !this.itemMasterRecord ? "T" : (this.itemMasterRecord.gitemMasterPk > 0 ? "T" : this.uiConfig.lockPartNumber), "O", "F");
        this.setElementState("partRevision", this.uiConfig.lockPartRevision, "O", "F");
        this.setElementState("partIsOnHold", "T", "O", "F");
        this.setElementState("partBuyer", this.uiConfig.lockPartBuyer, "O", "F");
        this.setElementState("partPlanner", this.uiConfig.lockPartPlanner, "O", "F");
        this.setElementState("partDesc", this.uiConfig.lockPartDesc, "O", "F");
        this.setElementState("prodGroup", this.uiConfig.lockProdGroup, "O", "F");
        this.setElementState("productSubgroup", this.uiConfig.lockProductSubgroup, "O", "F");
        this.setElementStateSyncField("drawingNumber", this.uiConfig.lockDrawingNumber, "O", "F");
        this.setElementState("mslLevel", this.uiConfig.lockMslLevel, "O", "F");
        this.setElementState("partCriticalityCode", this.uiConfig.lockPartCriticalityCode, "O", "F");
        this.setElementState("unitOfMeasure", this.uiConfig.lockUnitOfMeasure, "O", "F");
        this.setElementState("commRefNum", this.uiConfig.lockCommRefNum, "O", "F");
        this.setElementState("receivingOpportunityCount", this.uiConfig.lockRecevingOpportunityCount, "O", "F");
        this.setElementState("partStdCost", this.uiConfig.lockPartStdCost, "O", "F");
        this.setElementState("modelNumber", this.uiConfig.lockModelNumber, "O", "F");
        this.setElementState("classCode", this.uiConfig.lockClassCode, "O", "F");
        this.setElementStateSyncField("invCode", this.uiConfig.lockInvCode, "O", "F");
        this.setElementStateSyncField("partGroup", this.uiConfig.lockPartGroup, "O", "F");
        this.setElementState("factoryCode", this.uiConfig.lockFactoryCode, "O", "F");
        this.setElementState("routeCodeSn", this.uiConfig.lockRouteCodeSn, "O", "F");
        this.setElementState("routeNumber", this.uiConfig.lockRouteNumber, "O", "F");
        this.setElementState("nationalStockNumber", this.uiConfig.lockNationalStockNumber, "O", "F");
        this.setElementState("manufacturingPlanRequired", this.uiConfig.lockManufacturingPlanRequired, "O", "F");
        this.setElementState("planningApprovalType", this.domain.headerData.manufacturingPlanRequired == 'no' ? "T" : this.uiConfig.lockPlanningApprovalType, "O", "F");
        this.setElementState("timeControlledItem", this.uiConfig.lockTimeControlledItem, "O", "F");
        this.setElementState("lifeCycleDuration", this.uiConfig.lockLifeCycleDuration, "O", "F");
        this.setElementState("shelfLife", this.uiConfig.lockShelfLife, "O", "F");
        this.setElementState("shelfLifeWarningDays", this.uiConfig.lockShelfLifeWarningDays, "O", "F");
        this.setElementState("shelfLifeDaysWip", this.uiConfig.lockShelfLifeDaysWip, "O", "F");
        this.setElementState("lifeLimitDays", this.uiConfig.lockLifeLimitDays, "O", "F");
        this.setElementState("requireManufactureDate", this.uiConfig.lockRequireManufactureDate, "O", "F");
        this.setElementState("warnDaysPastManufacture", this.uiConfig.lockWarnDaysPastManufacture, "O", "F");
        this.setElementState("temperatureControlledItem", this.uiConfig.lockTemperatureControlledItem, "O", "F");
        this.setElementState("roomLifeMinutes", this.uiConfig.lockRoomLifeMinutes, "O", "F");
        this.setElementState("roomLifeWarningMinutes", this.uiConfig.lockRoomLifeWarningMinutes, "O", "F");
        this.setElementState("coolerLifeMinutes", this.uiConfig.lockCoolerLifeMinutes, "O", "F");
        this.setElementState("coolerLifeWarningMinutes", "F", "O", "F");
        this.setElementState("minimumWarmupMinutes", this.uiConfig.lockMinimumWarmupMinutes, "O", "F");
        this.setElementState("requalificationLimit", this.uiConfig.lockRequalificationLimit, "O", "F");
        this.setElementState("suppressMatAllocToHost", this.uiConfig.lockSuppressMatAllocToHost, "O", "F");
        this.setElementState("cureType", this.uiConfig.lockCureType, "O", "F");
        this.setElementState("traceBySerialNumber", this.uiConfig.lockTraceBySerialNumber, "O", "F");
        this.setElementState("traceByHeatCode", this.uiConfig.lockTraceByHeatCode, "O", "F");
        this.setElementState("traceByLotCode", this.uiConfig.lockTraceByLotCode, "O", "F");
        this.setElementState("traceByTraceCode", this.uiConfig.lockTraceByTraceCode, "O", "F");
        this.setElementState("traceByDateCode", this.uiConfig.lockTraceByDateCode, "O", "F");
        this.setElementState("traceByWorkOrder", this.uiConfig.lockTraceByWorkOrder, "O", "F");
        this.setElementState("traceByReceiverNumber", this.uiConfig.lockTraceByReceiverNumber, "O", "F");
        this.setElementState("traceByUid", this.uiConfig.lockTraceByUid, "O", "F");
        this.setElementState("traceByShelfLife", this.uiConfig.lockTraceByShelfLife, "O", "F");
        this.setElementState("traceByInventoryItemNumber", this.uiConfig.lockTraceByInventoryItemNumber, "O", "F");
        this.setElementState("itemType", this.uiConfig.lockItemType, "O", "F");
        this.setElementState("appliesToFracas", this.uiConfig.lockAppliesToFracas, "O", "F");
        this.setElementState("configurationRequired", this.uiConfig.lockConfigurationRequired, "O", "F");
        this.setElementState("lineReplaceableUnit", this.uiConfig.lockLineReplaceableUnit, "O", "F");
        this.setElementState("hazmatControlled", this.uiConfig.lockHazmatControlled, "O", "F");
        this.setElementState("msdsNumber", this.uiConfig.lockMsdsNumber, "O", "F");
        this.setElementState("cotsItem", this.uiConfig.lockCotsItem, "O", "F");
        this.setElementState("customerReportable", this.uiConfig.lockCustomerReportable, "O", "F");
        this.setElementState("softwareRequired", this.uiConfig.lockSoftwareRequired, "O", "F");
        this.setElementState("softwareType", this.uiConfig.lockSoftwareType, "O", "F");
        this.setElementState("partType", this.uiConfig.lockPartType, "O", "F");

        this.setElementState("durationOnlyLabel", "F", "O", "F");
        this.setElementState("traceByLabel", "F", "O", "F");
        this.setElementState("treatInventoryAsSingleItem", this.itemMasterRecord.temperatureControlledItem == "T" ? "F" : "T", "O", "F");
        this.setElementState("matHandlingLifeMinutes", "T", "O", "F");
        this.setElementState("matHandlingLifeWarnMinutes", "F", "O", "F");
        this.setElementState("shelfLifeCalcDateType", "F", "O", "F");
        this.setElementState("storageLifeDays", "F", "O", "F");
        this.setElementState("handlingLifeMinutes", "F", "O", "F");
        this.setElementState("handlingLifeWarningMinutes", "F", "O", "F");

        this.updateIntervalControlEnabled();
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() : void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateUiConfig() : void {
        this.isCustomElementUpdated = true;

        this.uiConfig.lockPartNumber = this.lookUpUIElementById.get("partNumber").isLocked ? "T" : "F";
        this.uiConfig.lockPartRevision = this.lookUpUIElementById.get("partRevision").isLocked ? "T" : "F";
        this.uiConfig.lockPartIsOnHold = this.lookUpUIElementById.get("partIsOnHold").isLocked ? "T" : "F";
        this.uiConfig.lockPartBuyer = this.lookUpUIElementById.get("partBuyer").isLocked ? "T" : "F";
        this.uiConfig.lockPartPlanner = this.lookUpUIElementById.get("partPlanner").isLocked ? "T" : "F";
        this.uiConfig.lockPartDesc = this.lookUpUIElementById.get("partDesc").isLocked ? "T" : "F";
        this.uiConfig.lockProdGroup = this.lookUpUIElementById.get("prodGroup").isLocked ? "T" : "F";
        this.uiConfig.lockProductSubgroup = this.lookUpUIElementById.get("productSubgroup").isLocked ? "T" : "F";
        this.uiConfig.lockDrawingNumber = this.lookUpUIElementById.get("drawingNumber").isLocked ? "T" : "F";
        this.uiConfig.lockMslLevel = this.lookUpUIElementById.get("mslLevel").isLocked ? "T" : "F";
        this.uiConfig.lockPartCriticalityCode = this.lookUpUIElementById.get("partCriticalityCode").isLocked ? "T" : "F";
        this.uiConfig.lockUnitOfMeasure = this.lookUpUIElementById.get("unitOfMeasure").isLocked ? "T" : "F";
        this.uiConfig.lockCommRefNum = this.lookUpUIElementById.get("commRefNum").isLocked ? "T" : "F";
        this.uiConfig.lockRecevingOpportunityCount = this.lookUpUIElementById.get("receivingOpportunityCount").isLocked ? "T" : "F";
        this.uiConfig.lockPartStdCost = this.lookUpUIElementById.get("partStdCost").isLocked ? "T" : "F";
        this.uiConfig.lockModelNumber = this.lookUpUIElementById.get("modelNumber").isLocked ? "T" : "F";
        this.uiConfig.lockClassCode = this.lookUpUIElementById.get("classCode").isLocked ? "T" : "F";
        this.uiConfig.lockInvCode = this.lookUpUIElementById.get("invCode").isLocked ? "T" : "F";
        this.uiConfig.lockPartGroup = this.lookUpUIElementById.get("partGroup").isLocked ? "T" : "F";
        this.uiConfig.lockFactoryCode = this.lookUpUIElementById.get("factoryCode").isLocked ? "T" : "F";
        this.uiConfig.lockRouteCodeSn = this.lookUpUIElementById.get("routeCodeSn").isLocked ? "T" : "F";
        this.uiConfig.lockRouteNumber = this.lookUpUIElementById.get("routeNumber").isLocked ? "T" : "F";
        this.uiConfig.lockNationalStockNumber = this.lookUpUIElementById.get("nationalStockNumber").isLocked ? "T" : "F";
        this.uiConfig.lockManufacturingPlanRequired = this.lookUpUIElementById.get("manufacturingPlanRequired").isLocked ? "T" : "F";
        this.uiConfig.lockPlanningApprovalType = this.lookUpUIElementById.get("planningApprovalType").isLocked ? "T" : "F";
        this.uiConfig.lockTimeControlledItem = this.lookUpUIElementById.get("timeControlledItem").isLocked ? "T" : "F";
        this.uiConfig.lockLifeCycleDuration = this.lookUpUIElementById.get("lifeCycleDuration").isLocked ? "T" : "F";
        this.uiConfig.lockShelfLife = this.lookUpUIElementById.get("shelfLife").isLocked ? "T" : "F";
        this.uiConfig.lockShelfLifeWarningDays = this.lookUpUIElementById.get("shelfLifeWarningDays").isLocked ? "T" : "F";
        this.uiConfig.lockShelfLifeDaysWip = this.lookUpUIElementById.get("shelfLifeDaysWip").isLocked ? "T" : "F";
        this.uiConfig.lockLifeLimitDays = this.lookUpUIElementById.get("lifeLimitDays").isLocked ? "T" : "F";
        this.uiConfig.lockRequireManufactureDate = this.lookUpUIElementById.get("requireManufactureDate").isLocked ? "T" : "F";
        this.uiConfig.lockWarnDaysPastManufacture = this.lookUpUIElementById.get("warnDaysPastManufacture").isLocked ? "T" : "F";
        this.uiConfig.lockTemperatureControlledItem = this.lookUpUIElementById.get("temperatureControlledItem").isLocked ? "T" : "F";
        this.uiConfig.lockRoomLifeMinutes = this.lookUpUIElementById.get("roomLifeMinutes").isLocked ? "T" : "F";
        this.uiConfig.lockRoomLifeWarningMinutes = this.lookUpUIElementById.get("roomLifeWarningMinutes").isLocked ? "T" : "F";
        this.uiConfig.lockCoolerLifeMinutes = this.lookUpUIElementById.get("coolerLifeMinutes").isLocked ? "T" : "F";
        this.uiConfig.lockMinimumWarmupMinutes = this.lookUpUIElementById.get("minimumWarmupMinutes").isLocked ? "T" : "F";
        this.uiConfig.lockRequalificationLimit = this.lookUpUIElementById.get("requalificationLimit").isLocked ? "T" : "F";
        this.uiConfig.lockSuppressMatAllocToHost = this.lookUpUIElementById.get("suppressMatAllocToHost").isLocked ? "T" : "F";
        this.uiConfig.lockCureType = this.lookUpUIElementById.get("cureType").isLocked ? "T" : "F";
        this.uiConfig.lockTraceBySerialNumber = this.lookUpUIElementById.get("traceBySerialNumber").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByHeatCode = this.lookUpUIElementById.get("traceByHeatCode").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByLotCode = this.lookUpUIElementById.get("traceByLotCode").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByTraceCode = this.lookUpUIElementById.get("traceByTraceCode").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByDateCode = this.lookUpUIElementById.get("traceByDateCode").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByWorkOrder = this.lookUpUIElementById.get("traceByWorkOrder").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByReceiverNumber = this.lookUpUIElementById.get("traceByReceiverNumber").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByUid = this.lookUpUIElementById.get("traceByUid").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByShelfLife = this.lookUpUIElementById.get("traceByShelfLife").isLocked ? "T" : "F";
        this.uiConfig.lockTraceByInventoryItemNumber = this.lookUpUIElementById.get("traceByInventoryItemNumber").isLocked ? "T" : "F";
        this.uiConfig.lockItemType = this.lookUpUIElementById.get("itemType").isLocked ? "T" : "F";
        this.uiConfig.lockAppliesToFracas = this.lookUpUIElementById.get("appliesToFracas").isLocked ? "T" : "F";
        this.uiConfig.lockConfigurationRequired = this.lookUpUIElementById.get("configurationRequired").isLocked ? "T" : "F";
        this.uiConfig.lockLineReplaceableUnit = this.lookUpUIElementById.get("lineReplaceableUnit").isLocked ? "T" : "F";
        this.uiConfig.lockHazmatControlled = this.lookUpUIElementById.get("hazmatControlled").isLocked ? "T" : "F";
        this.uiConfig.lockMsdsNumber = this.lookUpUIElementById.get("msdsNumber").isLocked ? "T" : "F";
        this.uiConfig.lockCotsItem = this.lookUpUIElementById.get("cotsItem").isLocked ? "T" : "F";
        this.uiConfig.lockCustomerReportable = this.lookUpUIElementById.get("customerReportable").isLocked ? "T" : "F";
        this.uiConfig.lockSoftwareRequired = this.lookUpUIElementById.get("softwareRequired").isLocked ? "T" : "F";
        this.uiConfig.lockSoftwareType = this.lookUpUIElementById.get("softwareType").isLocked ? "T" : "F";
        this.uiConfig.lockPartType = this.lookUpUIElementById.get("partType").isLocked ? "T" : "F";
        this.itemmasteruiconfigdomain.dispatchEvent('ITEM_MASTER_UI_CONFIG_EDITED');
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() : void {
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.fleetManagementView(), this.adminDrawerView()];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() : void {
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.fleetManagementView(), this.adminDrawerView()];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig.bind(this));
    }

    defaultUiFields() : void {
        this.adminDrawerView.set([]);
        this.generalView.set([{
            "id": "partNumber",
            "elementType": "input",
            "displayLabelID": "PART_NUMBER",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSource": this.itemMasterRecord,
            "bindValue": "partNumber",
            "ngChangeEvent": this.dataChanged.bind(this),
            "ngBlurEvent": this.validatePnWhenCreation.bind(this),
            "maxlength": 50,
            //"helpName":                "Part_Number",
            "isLockIconVisible": true,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false,
            "helpdoc_key": "PART_NUMBER"
        },
            {
                "id": "partRevision",
                "elementType": "input",
                "displayLabelID": "PART_REVISION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partRevision",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 20,
                //"helpName":                "Part_Revision",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_REVISION"
            },
            {
                "id": "partIsOnHold",
                "elementType": "checkbox",
                "displayLabelID": "ON_HOLD",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partIsOnHold",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "On_Hold_chkbx",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ON_HOLD_CHKBX"
            },
            {
                "id": "partBuyer",
                "elementType": "input",
                "displayLabelID": "BUYER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partBuyer",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isDrilldown": true,
                "drilldownClickEvent": this.drilldownPartBuyer.bind(this),
                "maxlength": 12,
                //"helpName":                "Buyer",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "BUYER"
            },
            {
                "id": "partPlanner",
                "elementType": "input",
                "displayLabelID": "PLANNER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partPlanner",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isDrilldown": true,
                "drilldownClickEvent": this.drilldownPartPlanner.bind(this),
                "maxlength": 12,
                //"helpName":                "Planner",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PLANNER"
            },
            {
                "id": "partDesc",
                "elementType": "textareaForTextSummary",
                "displayLabelID": "DESCRIPTION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partDesc",
                "ngChangeEvent": this.dataChanged.bind(this),
                "zoomMemoEvent": this.openZoomMemoForm.bind(this),
                "maxlength": 240,
                //"helpName":                "Description",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isSummaryElement": true,
                "helpdoc_key": "DESCIPTION"
            },
            {
                "id": "prodGroup",
                "elementType": "searchableinput",
                "displayLabelID": "PRODUCT_GROUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "prodGroup",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openProdGroupFindForm.bind(this),
                "maxlength": 16,
                //"helpName":                "Product_Group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PRODUCT_GROUP"
            },
            {
                "id": "productSubgroup",
                "elementType": "searchableinput",
                "displayLabelID": "PRODUCT_SUB_GROUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "productSubgroup",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openProductSubGroupFindForm.bind(this),
                "maxlength": 16,
                //"helpName":                "Product_Sub_Group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PRODUCT_SUB_GROUP"
            },
            {
                "id": "drawingNumber",
                "elementType": "input",
                "displayLabelID": "DRAWING_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "drawingNumber",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 30,
                //"helpName":                "Drawing_Number",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DRAWING_NUMBER"
            },
            {
                "id": "mslLevel",
                "elementType": "dropdown",
                "displayLabelID": "MOISTURE_SENSITIVITY_LEVEL",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "mslLevel",
                "ngChangeEvent": this.dataChanged.bind(this),
                "dropdownselection": this.mslLevelArray,
                //"helpName":                "Moisture_Sensitivity_Lvl",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MOISTURE_SENSITIVITY_LVL"
            },
            {
                "id": "partCriticalityCode",
                "elementType": "searchableinput",
                "displayLabelID": "PART_CRITICALITY_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partCriticalityCode",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openPartCriticalityForm.bind(this),
                "maxlength": 15,
                //"helpName":                "Part_Criticality",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_CRITICALITY"
            },
            {
                "id": "unitOfMeasure",
                "elementType": "mixedcaseinput",
                "displayLabelID": "UNIT_OF_MEASURE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "unitOfMeasure",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 4,
                //"helpName":                "Unit_of_Measure",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "UNIT_OF_MEASURE"
            },
            {
                "id": "commRefNum",
                "elementType": "searchableinput",
                "displayLabelID": "COMMODITY_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "commRefNum",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openCommodityCodeFindForm.bind(this),
                "ngBlurEvent": this.getCommodityCode.bind(this),
                "maxlength": 81,
                //"helpName":                "Commodity_Code",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COMMODITY_CODE"
            },
            {
                "id": "receivingOpportunityCount",
                "elementType": "number",
                "displayLabelID": "RECEIVING_OPPORUNITY_COUNT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "receivingOpportunityCount",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Receiving_Opportunity_Count",
                "numMinValue": 0,
                "numMaxValue": 9999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RECEIVING_OPPORTUNITY_COUNT"
            },
            {
                "id": "partStdCost",
                "elementType": "number",
                "displayLabelID": "PART_STANDARD_COST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partStdCost",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Part_Standard_Cost",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_STANDARD_COST"
            },
            {
                "id": "modelNumber",
                "elementType": "input",
                "displayLabelID": "END_USE_PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "modelNumber",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 50,
                //"helpName":                "End_Use_Part_Model_Number",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id": "classCode",
                "elementType": "input",
                "displayLabelID": "ITEM_CLASS_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "classCode",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 6,
                //"helpName":                "Item_Class_Code",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ITEM_CLASS_CODE"
            },
            {
                "id": "invCode",
                "elementType": "input",
                "displayLabelID": "INVENTORY_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "invCode",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 6,
                //"helpName":                "Inventory_Code",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "INVENTORY_CODE"
            },
            {
                "id": "partGroup",
                "elementType": "searchableinput",
                "displayLabelID": "PART_GROUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partGroup",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openPartGroupForm.bind(this),
                "maxlength": 20,
                //"helpName":                "Part_Group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_GROUP"
            },
            {
                "id": "factoryCode",
                "elementType": "searchableinput",
                "displayLabelID": "FACTORY_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "factoryCode",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openFactoryForm.bind(this),
                "maxlength": 10,
                //"helpName":                "Factory_Code",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "FACTORY_CODE"
            },
            {
                "id": "routeCodeSn",
                "elementType": "searchableinput",
                "displayLabelID": "ROUTE_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "routeCodeSn",
                "ngChangeEvent": this.dataChanged.bind(this),
                "ngClickEvent": this.openRouteFindForm.bind(this),
                "maxlength": 50,
                //"helpName":                "Route_Code",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ROUTE_CODE"
            },
            {
                "id": "routeNumber",
                "elementType": "number",
                "displayLabelID": "ROUTING_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "routeNumber",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Routing_Number",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ROUTING_NUMBER"
            },
            {
                "id": "nationalStockNumber",
                "elementType": "input",
                "displayLabelID": "NATIONAL_STOCK_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "nationalStockNumber",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 15,
                //"helpName":                "N_Stock_Number",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "N_STOCK_NUMBER"
            },
            {
                "id": "manufacturingPlanRequired",
                "elementType": "checkbox",
                "displayLabelID": "MANUFACTURING_PLAN_REQUIRED_FIELD",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.headerData,
                "bindValue": "manufacturingPlanRequired",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MANUFACTURING_PLAN_REQUIRED_FIELD"
            },
            {
                "id": "planningApprovalType",
                "elementType": "dropdown",
                "displayLabelID": "PLANNING_APPROVAL_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.headerData,
                "bindValue": "planningApprovalType",
                "ngChangeEvent": this.dataChanged.bind(this),
                "dropdownselection": "planningApprovalTypeList",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PLANNING_APPROVAL_TYPE"
            },
            {
                "id": "suppressMatAllocToHost",
                "elementType": "checkbox",
                "displayLabelID": "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "suppressMatAllocToHost",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST"
            },
            {
                "id": "partType",
                "elementType": "dropdown",
                "displayLabelID": "AS9102_PART_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "partType",
                "ngChangeEvent": this.dataChanged.bind(this),
                "dropdownselection": this.partTypeArray,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "AS9102_PART_TYPE"
            }
    ]);
        this.durationView.set([{
            "id": "durationOnlyLabel",
            "elementType": "label",
            "displayLabelID": "SHELF_LIFE_SETUP",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "timeControlledItem",
                "elementType": "checkbox",
                "displayLabelID": "TIME_CONTROLLED_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "timeControlledItem",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TIME_CONTROLLED_ITEM"
            },
            {
                "id": "lifeCycleDuration",
                "elementType": "number",
                "displayLabelID": "LIFE_CYCLE_DURATION",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "lifeCycleDuration",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Life_Cycle_Duration",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LIFE_CYCLE_DURATION"
            },
            {
                "id": "shelfLife",
                "elementType": "number",
                "displayLabelID": "SHELF_LIFE_DAYS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "shelfLife",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Shelf_Life_Days",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_DAYS"
            },
            {
                "id": "shelfLifeWarningDays",
                "elementType": "number",
                "displayLabelID": "SHELF_LIFE_WARNING_DAYS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "shelfLifeWarningDays",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                //"helpName":                "Shelf_Life_Days",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_WARNING_DAYS"
            },
            {
                "id": "shelfLifeDaysWip",
                "elementType": "number",
                "displayLabelID": "SHELF_LIFE_DAYS_WIP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "shelfLifeDaysWip",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                //"helpName":                "Shelf_Life_Days",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_DAYS_WIP"
            },
            {
                "id": "lifeLimitDays",
                "elementType": "number",
                "displayLabelID": "LIFE_LIMIT_DAYS_NOTE_NO_LIMIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "lifeLimitDays",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 9999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LIFE_LIMIT_DAYS"
            }
    ]);
        this.temperatureControlView.set([
            {
                "id": "temperatureControlLabel",
                "elementType": "label",
                "displayLabelID": "TEMPERATURE_CONTROL_SETUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "requireManufactureDate",
                "elementType": "checkbox",
                "displayLabelID": "REQUIRE_MANUFACTURE_DATE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "requireManufactureDate",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REQUIRE_MANUFACTURE_DATE"
            },
            {
                "id": "shelfLifeCalcDateType",
                "elementType": "radiogroup",
                "displayLabelID": "SHELF_LIFE_CALC_DATE_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "shelfLifeCalcDateType",
                "ngChangeEvent": this.dataChanged.bind(this),
                "radioGroupOptions": this.shelfLifeCalcDateTypeArray,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_CALC_DATE_TYPE"
            },
            {
                "id": "warnDaysPastManufacture",
                "elementType": "number",
                "displayLabelID": "DAYS_PAST_MANUFACTURE_TO_WARN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "warnDaysPastManufacture",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DAYS_PAST_MANUFACTURE_TO_WARN"
            },
            {
                "id": "temperatureControlledItem",
                "elementType": "checkbox",
                "displayLabelID": "TEMPERATURE_CONTROLLED_ITEM",
                "isVisible": true,
                "isDrilldown": true,
                "drilldownClickEvent": this.drilldownInfoPop.bind(this),
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "temperatureControlledItem",
                "ngChangeEvent": this.temperatureControlledItemDataChange.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TEMPERATURE_CONTROLLED_ITEM"
            },
            {
                "id": "roomLifeMinutes",
                "elementType": "number",
                "displayLabelID": "MECHANICAL_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": this.itemMasterRecord.temperatureControlledItem == "T",
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "roomLifeMinutes",
                "ngChangeEvent": this.calculateStagingLifeMinutes.bind(this),
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MECHANICAL_LIFE_MINUTES"
            },
            {
                "id": "roomLifeWarningMinutes",
                "elementType": "number",
                "displayLabelID": "MECHANICAL_LIFE_WARNING_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "roomLifeWarningMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MECHANICAL_LIFE_WARNING_MINUTES"
            },
            {
                "id": "coolerLifeMinutes",
                "elementType": "number",
                "displayLabelID": "COOLER_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "coolerLifeMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COOLER_LIFE_MINUTES"
            },
            {
                "id": "coolerLifeWarningMinutes",
                "elementType": "number",
                "displayLabelID": "COOLER_LIFE_WARNING_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "coolerLifeWarningMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COOLER_LIFE_WARNING_MINUTES"
            },
            {
                "id": "handlingLifeMinutes",
                "elementType": "number",
                "displayLabelID": "HANDLING_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": this.itemMasterRecord.temperatureControlledItem == "T",
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "handlingLifeMinutes",
                "ngChangeEvent": this.calculateStagingLifeMinutes.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "HANDLING_LIFE_MINUTES"
            },
            {
                "id": "handlingLifeWarningMinutes",
                "elementType": "number",
                "displayLabelID": "HANDLING_LIFE_WARNING_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "handlingLifeWarningMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "HANDLING_LIFE_WARNING_MINUTES"
            },
            {
                "id": "matHandlingLifeMinutes",
                "elementType": "number",
                "displayLabelID": "STAGING_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSource": this.itemMasterRecord,
                "bindValue": "matHandlingLifeMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": -9999999999,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "STAGING_LIFE_MINUTES"
            },
            {
                "id": "matHandlingLifeWarnMinutes",
                "elementType": "number",
                "displayLabelID": "STAGING_LIFE_WARNING_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "matHandlingLifeWarnMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "STAGING_LIFE_WARNING_MINUTES"
            },
            {
                "id": "minimumWarmupMinutes",
                "elementType": "number",
                "displayLabelID": "MINIMUM_WARMUP_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "minimumWarmupMinutes",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MINIMUM_WARMUP_MINUTES"
            },
            {
                "id": "requalificationLimit",
                "elementType": "number",
                "displayLabelID": "REQUALIFICATION_LIMIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "requalificationLimit",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REQUALIFICATION_LIMIT"
            },
            {
                "id": "storageLifeDays",
                "elementType": "number",
                "displayLabelID": "STORAGE_LIFE_DAYS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "storageLifeDays",
                "ngChangeEvent": this.dataChanged.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "STORAGE_LIFE_DAYS"
            },
            {
                "id": "cureType",
                "elementType": "radiogroup",
                "displayLabelID": "CURE_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "cureType",
                "ngChangeEvent": this.dataChanged.bind(this),
                "radioGroupOptions": this.cureTypeArray,
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "CURE_TYPE"
            },
            {
                "id": "treatInventoryAsSingleItem",
                "elementType": "checkbox",
                "displayLabelID": "TREAT_INVENTORY_ITEM_NUMBER_AS_SINGLE_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": this.itemMasterRecord.temperatureControlledItem == "F",
                "dataSource": this.itemMasterRecord,
                "bindValue": "treatInventoryAsSingleItem",
                "ngChangeEvent": this.dataChanged.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            }
    ]);
        this.revisionView.set([{
            "id": "revisionLabel",
            "elementType": "label",
            "displayLabelID": "REVISION",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false,
            "helpdoc_key": "REVISION"
        },
            {
                "id": "whoModified",
                "elementType": "input",
                "displayLabelID": "REVISED_BY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSource": this.itemMasterRecord,
                "bindValue": "whoModified",
                "maxlength": 8,
                //"helpName":                "Revised_By_or_Reviewed_By",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "revision",
                "elementType":    "input",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSource":     this.itemMasterRecord,
                "bindValue":      "revision",
                "helpdoc_key":    "REVISION"
            },
            {
                "id": "dateModified",
                "elementType": "date",
                "displayLabelID": "DATE_REVISED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSource": this.itemMasterRecord,
                "bindValue": "dateModified",
                //"helpName":                "Date_Revised_or_Date_Reviewed",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id": "businessUnit",
                "elementType": "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "dataSource": this.itemMasterRecord,
                "bindValue": "businessUnit",
                "maxlength": 3,
                //"helpName":                "Business_Unit",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "BUSINESS_UNIT"
            }
    ]);
        this.traceView.set([{
            "id": "traceByLabel",
            "elementType": "label",
            "displayLabelID": "TRACE_BY",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "traceBySerialNumber",
                "elementType": "checkbox",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceBySerialNumber",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByHeatCode",
                "elementType": "checkbox",
                "displayLabelID": "HEAT_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByHeatCode",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByLotCode",
                "elementType": "checkbox",
                "displayLabelID": "LOT_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByLotCode",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByTraceCode",
                "elementType": "checkbox",
                "displayLabelID": "TRACE_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByTraceCode",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByDateCode",
                "elementType": "checkbox",
                "displayLabelID": "DATE_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByDateCode",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByWorkOrder",
                "elementType": "checkbox",
                "displayLabelID": "WORK_ORDER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByWorkOrder",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByReceiverNumber",
                "elementType": "checkbox",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByReceiverNumber",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByUid",
                "elementType": "checkbox",
                "displayLabelID": "UID",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByUid",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Trace_By_group",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByShelfLife",
                "elementType": "checkbox",
                "displayLabelID": "SHELF_LIFE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByShelfLife",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                //"helpName":                "Shelf_Life_Time_Sensitive",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "traceByInventoryItemNumber",
                "elementType": "checkbox",
                "displayLabelID": "INVENTORY_ITEM_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "traceByInventoryItemNumber",
                "ngChangeEvent": this.traceByRecordChanged.bind(this),
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "INVENTORY_ITEM_NUMBER"
            }
    ]);
        this.extraView.set([{
            "id": "itemType",
            "elementType": "radiogroup",
            "displayLabelID": "ITEM_TYPE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": false,
            "dataSource": this.itemMasterRecord,
            "bindValue": "itemType",
            "ngChangeEvent": this.dataChanged.bind(this),
            //"helpName":                "Item_Type_GB",
            "radioGroupOptions": this.itemTypeArray,
            "isLockIconVisible": true,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "appliesToFracas",
                "elementType": "checkbox",
                "displayLabelID": "APPLIES_TO_FRACAS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "appliesToFracas",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Applies_to_FRACAS",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "APPLIES_TO_FRACAS"
            },
            {
                "id": "configurationRequired",
                "elementType": "checkbox",
                "displayLabelID": "CONFIGURATION_RECORD_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "configurationRequired",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Configuration_Record",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "CONFIGURATION_RECORD"
            },
            {
                "id": "lineReplaceableUnit",
                "elementType": "checkbox",
                "displayLabelID": "LINE_REPLACEABLE_UNIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "lineReplaceableUnit",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Line_Replaceable_Unit",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LINE_REPLACEABLE_UNIT"
            },
            {
                "id": "hazmatControlled",
                "elementType": "checkbox",
                "displayLabelID": "HAZMAT_CONTROLLED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "hazmatControlled",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Hazmat_Controlled",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "HAZMAT_CONTROLLED"
            },
            {
                "id": "msdsNumber",
                "elementType": "input",
                "displayLabelID": "MSDS_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "msdsNumber",
                "ngChangeEvent": this.dataChanged.bind(this),
                "maxlength": 10,
                //"helpName":                "MSDS_Number",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MSDS_NUMBER"
            },
            {
                "id": "cotsItem",
                "elementType": "checkbox",
                "displayLabelID": "COTS_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "cotsItem",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "COTS_Item",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COTS_ITEM"
            },
            {
                "id": "customerReportable",
                "elementType": "checkbox",
                "displayLabelID": "CUSTOMER_REPORTABLE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "customerReportable",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Customer_Reportable",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": 'CUSTOMER_REPORTABLE'
            },
            {
                "id": "softwareRequired",
                "elementType": "checkbox",
                "displayLabelID": "SOFTWARE_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "softwareRequired",
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Software_Required",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_REQUIRED"
            },
            {
                "id": "softwareType",
                "elementType": "radiogroup",
                "displayLabelID": "SOFTWARE_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.itemMasterRecord,
                "bindValue": "softwareType",
                "radioGroupOptions": this.softwareTypeArray,
                "ngChangeEvent": this.dataChanged.bind(this),
                //"helpName":                "Software_Type",
                "isLockIconVisible": true,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_TYPE"
            }
    ]);
        this.fleetManagementView.set([{
            "id": "intervalControl",
            "elementType": "intervalControl",
            "displayLabelID": "INTERVAL_CONTROL",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "dataSource": this.itemMasterRecord,
            "bindValue": "intervalControlledItem",
            "bindValue2": "availableForMtbfReporting",
            "ngClickEvent": this.intervalControlUpdated.bind(this),
            "addClickEvent": this.addIntervalControl.bind(this),
            "deleteClickEvent": this.deleteIntervalControl.bind(this),
            "isDisabled": true,
            "isGridCanEdit": false,
            "isAvailableForMtbfReportingEnabled": false,
            "isAddEnabled": false,
            "isDeleteEnabled": false,
            "gridContainer": this.domain.intervalControlListGridContainer,
            "gridConfig": this.intervalControlListGridConfig,
            "results": this.domain.intervalControlListGridData,
            "genericName": this.domain.intervalControlListGridGenericName,
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        }
    ]);

        if (this.isFromUIConfig && this.acsecuritygroupdomain) {
            [...this.generalView(),
                ...this.durationView(),
                ...this.temperatureControlView(),
                ...this.revisionView(),
                ...this.traceView(),
                ...this.extraView(),
                ...this.fleetManagementView()
            ]
                .forEach(element => {
                    if (element) {/// this is need to check after migrate of AC > Security Group TWJ-8949
                        element.localizationService = this.acsecuritygroupdomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    validatePnWhenCreation(): void {
        if (this.itemMasterRecord.partNumber && this.itemMasterRecord.gitemMasterPk == 0) {
            let params: ValidatePartNumberRequestDTO = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber": this.itemMasterRecord.partNumber
            };
            this.itemMasterPartNumberService.validatePartNum(params).subscribe(data => {
                if (data.isValidPartNumber) {
                    this.warningMessage = this.lang().DUPLICATE_PART_NUMBER_EXIST;
                    this.showWarningMessage(this.warningMessage);
                }
            });
        }
    }

    setSerialNumberUniquess(): void {
        if (this.domain.snSetupObj) {
            let snSetupObj = this.domain.snSetupObj;
            if (snSetupObj.snUniqueOrSnPn == "P") {
                this.itemMasterRecord.serialNumberUniqueness = "P";
            } else if (snSetupObj.snUniqueOrSnPn == "S") {
                this.itemMasterRecord.serialNumberUniqueness = "S";
            }
        }
    }

    openProdGroupFindForm(): void {
        setTimeout(() => {
            this.productGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].productGroup) {
            this.itemMasterRecord.prodGroup = selectedRow[0].productGroup;
            this.dataChanged();
        }
    }

    openProductSubGroupFindForm(): void {
        setTimeout(() => {
            this.productSubGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.itemMasterRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataChanged();
        }
    }

    openRouteFindForm(): void {
        setTimeout(() => {
            this.routeCodeFindForm.loadComponent().then(component => {
                component.showFindForm(false, false); // currentBusinessUnitOnly = false, multiSelect = false
            });
        }, 0);
    }

    routeCodeFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0] && selectedRow[0].routeCode) {
            this.itemMasterRecord.routeCodeSn = selectedRow[0].routeCode;
            this.itemMasterRecord.routeNumber = selectedRow[0].routeNumber;
            this.dataChanged();
        }
    }

    openPartGroupForm(): void {
        setTimeout(() => {
            this.partGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].partGroup) {
            this.itemMasterRecord.partGroup = selectedRow[0].partGroup;
            this.dataChanged();
        }
    }

    openFactoryForm(): void {
        setTimeout(() => {
            this.factoryFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].factoryCode) {
            this.itemMasterRecord.factoryCode = selectedRow[0].factoryCode;
            this.dataChanged();
        }
    }

    openCommodityCodeFindForm(): void {
        setTimeout(() => {
            this.commodityFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].commRefNum) {
            this.itemMasterRecord.commRefNum = selectedRow[0].commRefNum;
            this.itemMasterRecord.receivingOpportunityCount = selectedRow[0].opportunityCount;
            this.dataChanged();
        }
    }

    openPartCriticalityForm(): void {
        setTimeout(() => {
            this.partCriticalityFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    partCriticalityFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].partCriticalityCode) {
            this.itemMasterRecord.partCriticalityCode = selectedRow[0].partCriticalityCode;
            this.dataChanged();
        }
    }

    showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.itemMasterRecord.businessUnit,
                "drilldownType": type
            };
            this.infoDrillDown.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            });
        }
    }

    drilldownPartBuyer(): void {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partBuyer, this.lang().BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPartPlanner(): void {
        this.showInfoDrilldownFrom(this.itemMasterRecord.partPlanner, this.lang().PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element);
    }

    temperatureControlledItemDataChange(): void {
        if (this.itemMasterRecord.temperatureControlledItem == "F") {
            this.itemMasterRecord.treatInventoryAsSingleItem = "F";
            this.lookUpUIElementById.get("roomLifeMinutes").drawRedBorder = false;
            this.lookUpUIElementById.get("handlingLifeMinutes").drawRedBorder = false;
        } else {
            this.lookUpUIElementById.get("roomLifeMinutes").drawRedBorder = true;
            this.lookUpUIElementById.get("handlingLifeMinutes").drawRedBorder = true;
        }
        this.dataChanged();
    }

    getCommodityCode(): void {
        if (!isNullOrEmptyString(this.itemMasterRecord.commRefNum)) {
            let self = this;
            let params: GetCommodityCodesRequestDTO = {
                "commodityCode": this.itemMasterRecord.commRefNum.toUpperCase(),
                "businessUnit": this.userData.businessUnit};
            this.itemMasterPartNumberService.getCommodityCode(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.commodityCodeList && data.commodityCodeList.length > 0) {
                        this.itemMasterRecord.receivingOpportunityCount = data.commodityCodeList[0].opportunityCount;
                    } else {
                        this.itemMasterRecord.receivingOpportunityCount = null;
                    }
                }
            });
        }
    }

    addDataSegment(): void {
        setTimeout(() => {
            let findFormParams = {
                "appliesTo": "IM",
                "disableAppliesToOperation": true
            };
            this.dataSegmentFindForm.loadComponent().then(component => {
                component.showFindForm(findFormParams, false, false, false, true);
            });
        }, 0);
    }

    dataSegmentFindFormGridClickOK(selectedRow): void {
        let selectedElements = selectedRow.length > 0 ? selectedRow : null;
        if (selectedElements) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.lookUpUIElementById.get(selectedElements[i].elementId);
                if (duplicateElement) {
                    this.showMessageBox(this.getVariMessage("DUPLICATE_DATA_SEGMENT_IN_TAB"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let newElementToAdd: TipQaUiElement = {};
                    newElementToAdd = this.prepareElementToDisplay(selectedElements[i], true);
                    this.adminDrawerView.update(arr => [...arr, newElementToAdd]);
                    this.lookUpUIElementById.set(newElementToAdd.id, newElementToAdd);
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = true;
                    this.itemmasteruiconfigdomain.dispatchEvent('ITEM_MASTER_UI_CONFIG_EDITED');
                }
            }
        }
    }

    loadCustomElements(): Promise<void> {
        let params: CustomElementGetRequestDTO = {
            "moduleFk": this.uiConfig.acItemMasterUiConfigPk,
            "moduleRev": this.uiConfig.uiConfigRev,
            "moduleSn": !this.objectIsEmpty(this.itemMasterRecord) ? this.itemMasterRecord.gitemMasterPk as number : 0,
            "businessUnit": !this.objectIsEmpty(this.itemMasterRecord) ? this.itemMasterRecord.businessUnit : "",
            "moduleName": "IM",
            "screenName": this.name
        };
        this.customElementData = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.itemMasterPartNumberService.getAllCustomElements(params)).then(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.elements && data.elements.length > 0) {
                    this.hasCustomElement = true;
                    this.isCustomElementUpdated = false;
                    for (let i = 0; i < data.elements.length; i++) {
                        let newElementToAdd: TipQaUiElement = {};
                        newElementToAdd = this.prepareElementToDisplay(data.elements[i]);
                        if (this.adminDrawerView()) {
                            this.adminDrawerView.update(arr => [...arr, newElementToAdd]);
                        }
                    }
                }
            });
        }
    }

    prepareElementToDisplay(element: CustomElementDTO, isFieldReadOnly = false): TipQaUiElement {
        let elementToView: TipQaUiElement = element as unknown as TipQaUiElement;
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T";
        elementToView.mruCapable = elementToView.mruCapable === "T";
        elementToView.isReadOnly = this.isScreenReadOnly || isFieldReadOnly || this.isFromUIConfig;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;

        elementToView.canFlowOver = elementToView.canFlowOver === "T";
        //copy original value forcanFlowOver
        elementToView.orignalCanFlowOver = lodash.cloneDeep(elementToView.canFlowOver);

        if (this.isFromUIConfig) {
            elementToView.typeCodeSetup = true;
            elementToView.typeCodeChangeEvent = () => {
                this.updateUiConfig();
            };
            elementToView.isFlowOverIconVisible = true;
            elementToView.isFlowOverIconDisabled = !this.userData.isWebAdmin || this.itemmasteruiconfigdomain.viewOnly;
        }

        //Convert String to JSON object
        if (elementToView.attributes) {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                if (key == 'dropdownselection') {
                    elementToView[key] = lData[key].map(element => {
                        return element.trim().length > 0 ? element.trim() : element;
                    });
                } else {
                    elementToView[key] = lData[key];
                }
            }
        }
        elementToView.dataSourceName = 'customElementData';
        elementToView.dataSource = this.customElementData;
        elementToView.ngChangeEvent = this.dataChanged.bind(this);
        elementToView.zoomMemoEvent = this.openZoomMemoForm.bind(this);
        elementToView.bindValue = elementToView.elementId;
        if (elementToView.defaultSelectedOption) {
            this.customElementData[elementToView.bindValue] = elementToView.defaultSelectedOption;
        } else {
            this.customElementData[elementToView.bindValue] = null;
        }
        if (elementToView.maxLimitTc) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = this.attachmentModifiedCustomElement.bind(this, elementToView);
        }

        if (elementToView.elementType == 'datetime') {
            elementToView.elementType = 'datetimewithstamp';
            elementToView.startStampClickEventName = 'startStampClickEvent';
        }
        return elementToView;
    }

    attachmentModifiedCustomElement(elementToView, attachmentGrp): void {
        elementToView.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    getAttachmentSettings(): TipAttachmentSettings {
        let attachmentSetting: TipAttachmentSettings = {
            "isViewOnly": this.isScreenReadOnly,
            "moduleType": "G",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    tipUiDataModifiedAttachment(attachmentGrp: number, element: TipQaUiElement) {
        element.attachmentSettings.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    loadCustomElementsData(): Promise<void> {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let value of this.lookUpUIElementById.values()) {
                if (value && value.isCustomElement) {
                    elementIdList.push(value.elementId);
                }
            }
        }

        if (this.itemMasterRecord && this.itemMasterRecord.gitemMasterPk && elementIdList.length > 0) {
            let params: CustomDataGetRequestDTO = {
                "elementIdList": elementIdList,
                "moduleSn": this.itemMasterRecord.gitemMasterPk,
                "screenName": this.name,
                "businessUnit": this.itemMasterRecord.businessUnit
            };
            return firstValueFrom(this.itemMasterPartNumberService.getSavedCustomElementDataForIm(params)).then(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.customElementsData) {
                    this.assignCustomDataToElement(data.customElementsData);
                }
            });
        }
    }

    assignCustomDataToElement(dataFromDb: ImCustomData[]): void {
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let value of this.lookUpUIElementById.values()) {
                    if (value && dataFromDb[i].elementId == value.elementId) {
                        switch (value.elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            case 'textarea':
                            case 'attachmentbarWithTextarea':
                                if (dataFromDb[i].textMtsn) {
                                    let params: MemoRequestDTO = {
                                        "businessUnit": !isNullOrEmpty(this.itemMasterRecord.businessUnit) ? this.itemMasterRecord.businessUnit : this.userData.businessUnit,
                                        "moduleType": "G",
                                        "rStatus": 'A',
                                        "mtsn": dataFromDb[i].textMtsn
                                    };
                                    this.itemMasterPartNumberService.getMemoText(params).subscribe(data => {
                                        this.customElementData[dataFromDb[i].elementId] = data.text;
                                        value.memoTextOriginal = lodash.cloneDeep(this.customElementData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    value.attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            case 'number':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp':
                                this.customElementData[dataFromDb[i].elementId] = frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            case 'timeControlled':
                                this.customElementData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementData[dataFromDb[i].elementId + 'ev2'] = frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementData[dataFromDb[i].elementId + 'ev3'] = frmtDateToDate(dataFromDb[i].endTime, true);
                                break;
                            default:
                                break;
                        }
                        break;
                    }
                }
            }
        }
    }

    saveCustomElementsData(itemMasterRecord: ItemMasterDTO): void {
        let dataToSave: CustomElementDataDTO [] = this.createCustomElemenetDataDto(itemMasterRecord.revision);
        if (itemMasterRecord && itemMasterRecord.gitemMasterPk) {
            let params: CustomDataSaveRequestDTO = {
                "customElementsData": dataToSave,
                "loginId": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "moduleSn": itemMasterRecord.gitemMasterPk,
                "screenName": this.name};
            this.itemMasterPartNumberService.saveImCustomElementData(params).subscribe(data => {
                let message = this.getVariMessage(data.message);
                if (message) {
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    createCustomElemenetDataDto(docRevision: number): CustomElementDataDTO [] {
        let customElementDataDTO: CustomElementDataDTO[] = [];
        if (this.customElementData) {
            for (let key in this.customElementData) {
                if (key.includes('ev2') && !this.customElementData[key.replace('ev2', '')]) {
                    let newKey = key.replace('ev2', '');
                    this.customElementData[newKey] = "";
                }
                if (key.includes('ev3') && !this.customElementData[key.replace('ev3', '')]) {
                    let newKey = key.replace('ev3', '');
                    this.customElementData[newKey] = "";
                }
            }
            for (let key in this.customElementData) {
                if (!key.includes('ev2') && !key.includes('ev3')) {
                    let data: CustomElementDataDTO = {};
                    data.elementId = parseInt(key);
                    data.guiElementsFk = this.lookUpUIElementById.get(data.elementId).guiElementsPk;
                    switch (this.lookUpUIElementById.get(data.elementId).elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup':
                            data.textValue = this.customElementData[data.elementId];
                            break;
                        case 'textarea':
                        case 'attachmentbarWithTextarea':
                            data.memoText = this.customElementData[key];
                            if (data.memoText != this.lookUpUIElementById.get(data.elementId).memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (this.lookUpUIElementById.get(data.elementId).attachmentSettings && this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = this.lookUpUIElementById.get(data.elementId).attachmentSettings.attachmentGrp;
                            }
                            break;
                        case 'number':
                            data.numberValue = Number(this.customElementData[data.elementId]);
                            break;
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                            data.dateValue = this.customElementData[data.elementId] ? dateToFrmtDateDetailedWithoutAmPm(this.customElementData[data.elementId], true) : null;
                            break;
                        default:
                            break;
                    }
                    data.docRevision = docRevision;
                    customElementDataDTO.push(data);
                }
            }
        }
        return customElementDataDTO;
    }

    updateRecordsToElementsRelation(): void {
        let elementSpecData: ElementSpecificDataDTO [] = [];
        for (let value of this.lookUpUIElementById.values()) {
            if (value.isCustomElement) {
                let spec: ElementSpecificDataDTO = {};
                spec.elementId = value.elementId as number;
                spec.isRequired = value.isRequired ? "T" : "F";
                spec.canFlowOver = value.canFlowOver ? "T" : "F";
                elementSpecData.push(spec);
            }
        }
        if (this.hasCustomElement && this.isCustomElementUpdated) {
            let params: EnableCustomDataCaptureRequestDTO = {
                "enableDataCapture": true,
                "moduleFk": this.uiConfig.acItemMasterUiConfigPk,
                "moduleRev": this.uiConfig.uiConfigRev,
                "moduleName": "IM",
                "loginId": this.userData.loginId,
                "elementSpecData": elementSpecData,
                "screenName": this.name,
                "businessUnit": this.userData.businessUnit
            };
            this.itemMasterPartNumberService.updateRecordsToElementsRelation(params).subscribe(data => {
                let message = this.getVariMessage(data.message);
                if (message) {
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.isCustomElementUpdated = false;
                }
            });
        }
    }

    startStampClickEvent(element): void {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.itemMasterPartNumberService.getCurrentDBTime().subscribe(result => {
                    element.dataSource[element.bindValue] = frmtDateToDate(result.currentDate, true);
                    this.dataChanged();
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
                this.dataChanged();
            }
        }
    }

    loadIntervalControl(): void {
        if (this.itemMasterRecord && this.itemMasterRecord.partNumber && this.itemMasterRecord.businessUnit) {
            let params: GetIntervalControlRequestDTO = {
                "businessUnit": this.itemMasterRecord.businessUnit,
                "partNumber": this.itemMasterRecord.partNumber
            };
            this.itemMasterPartNumberService.getIntervalControl(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length, ...data.intervalControlList);
                    this.domain.intervalControlDataGrid.getGridInstance().refresh();
                }
                this.updateIntervalControlEnabled();
                this.resetIntervalControlListGridData();
            });
        } else {
            this.domain.intervalControlListGridData.splice(0, this.domain.intervalControlListGridData.length);
            this.domain.intervalControlDataGrid.getGridInstance().refresh();
            this.updateIntervalControlEnabled();
            this.resetIntervalControlListGridData();
        }
    }

    resetIntervalControlListGridData() : void {
        if (isObjectNullOrEmpty(this.domain.intervalControlDataGrid)) {
            return;
        }
        if (this.lookUpUIElementById && this.lookUpUIElementById.get("intervalControl")) {
            this.lookUpUIElementById.get("intervalControl").results = this.domain.intervalControlListGridData;
        }
        let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    saveIntervalControl(itemMasterRevision: number) : void {
        let intervalControlList = lodash.cloneDeep(this.domain.intervalControlListGridData);
        intervalControlList.forEach(intervalControl => {
            intervalControl.lifeLimited = intervalControl.lifeLimited ? 'T' : 'F';
            intervalControl.itemMasterRevision = itemMasterRevision;
        });
        let params: SaveUpdateIntervalControlRequestDTO = {
            "partNumber": this.itemMasterRecord.partNumber,
            "businessUnit": this.itemMasterRecord.businessUnit,
            "intervalControlList": intervalControlList
        };
        this.itemMasterPartNumberService.saveUpdateIntervalControl(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateIntervalControlEnabled() : void {
        setTimeout(() => {
            if (this.lookUpUIElementById && this.lookUpUIElementById.get("intervalControl")) {
                let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
                this.lookUpUIElementById.get("intervalControl").isReadOnly = this.itemMasterRecord.traceBySerialNumber != 'T';
                this.lookUpUIElementById.get("intervalControl").isDisabled = this.lookUpUIElementById.get("intervalControl").isReadOnly || this.itemMasterRecord.intervalControlledItem != 'T';
                this.lookUpUIElementById.get("intervalControl").isGridCanEdit = !this.lookUpUIElementById.get("intervalControl").isDisabled;
                this.lookUpUIElementById.get("intervalControl").isAvailableForMtbfReportingEnabled = this.itemMasterRecord.intervalControlledItem == 'T';
                this.lookUpUIElementById.get("intervalControl").isAddEnabled = this.itemMasterRecord.intervalControlledItem == 'T' && this.domain.intervalControlListGridData.length < 2;
                if (dataGrid) {
                    let data = dataGrid.getSelectedRowsData();
                    this.lookUpUIElementById.get("intervalControl").isDeleteEnabled = this.itemMasterRecord.intervalControlledItem == 'T' && data && data.length > 0;
                }
                // Bug 2677959: bump the tick AFTER mutations so the Interval Control tip-qa-ui
                // (OnPush) sees its [refreshDataSource] @Input change and re-runs ngOnChanges →
                // cdr.markForCheck(), re-evaluating [disabled]="element.isReadOnly". Required for
                // sibling-triggered toggles (Trace by Serial Number) where the event source is a
                // different tip-qa-ui and CD would otherwise skip the Interval Control view.
                this.intervalControlRefreshTick.update(v => v + 1);
            }
        }, 0);
    }

    intervalControlUpdated() : void {
        setTimeout(() => {
            if (this.itemMasterRecord.intervalControlledItem == 'F') {
                this.itemMasterRecord.availableForMtbfReporting = 'F';
            }
            this.updateIntervalControlEnabled();
        }, 0);
        this.dataChanged();
    }

    addIntervalControl() : void {
        if (this.domain.intervalControlListGridData.length < 2) {
            let item: GItemMasterIntControl = {
                "controlType": 'Hours',
                "interval": null,
                "warnAt": null,
                "lifeLimited": "F",
                "lifeLimit": null,
                "lifeLimitWarnAt": null
            };
            let index = this.domain.intervalControlListGridData.findIndex(item => {
                return item.controlType == 'Hours';
            });
            if (index != -1) {
                item.controlType = 'Use';
            }
            this.domain.intervalControlListGridData.push(item);
            this.updateIntervalControlEnabled();
            setTimeout(() => {
                let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
                dataGrid.selectRows([item], false);
            }, 0);
        }
    }

    deleteIntervalControl() : void {
        let dataGrid = this.domain.intervalControlDataGrid.getGridInstance();
        let data = dataGrid.getSelectedRowsData();
        if (data && data.length > 0) {
            let index = this.domain.intervalControlListGridData.indexOf(data[0]);
            this.domain.intervalControlListGridData.splice(index, 1);
            dataGrid.selectRowsByIndexes([0]);
            this.dataChanged();
            this.updateIntervalControlEnabled();
        }
    }

    getIntervalControlListGridResults(): GItemMasterIntControl[] {
        return this.intervalControlListGridResults;
    }

    setIntervalControlListGridResults(value: GItemMasterIntControl[]) {
        this.intervalControlListGridResults = value;
    }

    getCureTypeArray(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey": 'N/A'
            },
            {
                "displayValue": this.getVariMessage('SINGLE_CURE'),
                "displayKey": 'Single Cure'
            },
            {
                "displayValue": this.getVariMessage('MULTIPLE_CURE'),
                "displayKey": 'Multiple Cure'
            }
    ];
    }

    getItemTypeArray(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('ENGINEERING'),
                "displayKey": 'E'
            },
            {
                "displayValue": this.getVariMessage('MANUFACTURING'),
                "displayKey": 'M'
            },
            {
                "displayValue": this.getVariMessage('PHANTOM'),
                "displayKey": 'P'
            },
            {
                "displayValue": this.getVariMessage('REPAIR'),
                "displayKey": 'R'
            }
    ];
    }

    getSoftwareTypeArray(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('N_A'),
                "displayKey": 'N'
            },
            {
                "displayValue": this.getVariMessage('CSC'),
                "displayKey": 'C'
            },
            {
                "displayValue": this.getVariMessage('CSCI'),
                "displayKey": 'I'
            }
        ];
    }

    getShelfLifeCalcDateTypeArray(): keyValueType[] {
        return [
            {
                "displayValue": this.getVariMessage('DATE_OF_INVENTORY'),
                "displayKey": 'I'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_MANUFACTURE'),
                "displayKey": 'M'
            },
            {
                "displayValue": this.getVariMessage('DATE_OF_RECEIPT'),
                "displayKey": 'R'
            },
            {
                "displayValue": this.getVariMessage('DATE_SHIPPED'),
                "displayKey": 'S'
            }
        ];
    }

    calculateStagingLifeMinutes() {
        let roomLifeMinutes = parseInt(this.itemMasterRecord.roomLifeMinutes as any);
        let handlingLifeMinutes = parseInt(this.itemMasterRecord.handlingLifeMinutes as any);
        if(!Number.isNaN(roomLifeMinutes) && !Number.isNaN(handlingLifeMinutes)) {
            this.itemMasterRecord.matHandlingLifeMinutes = roomLifeMinutes - handlingLifeMinutes;
        } else {
            this.itemMasterRecord.matHandlingLifeMinutes = null;
        }
        this.dataChanged();
    }

    drilldownInfoPop() {
        showModal("#infoPopUpModal");
    }

    cleanup(eventType, transitionInfo?) : boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isDataModified || this.domain.modifiedItemMasterRecord || (this.isFromUIConfig && (this.itemmasteruiconfigdomain.uiConfigEdited || this.acsecuritygroupdomain.isLanguageEdited())) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (!this.isFromUIConfig) {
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
