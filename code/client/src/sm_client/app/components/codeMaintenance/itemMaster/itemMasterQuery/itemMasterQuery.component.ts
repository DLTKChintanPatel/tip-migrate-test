import {Component, OnDestroy, OnInit, viewChild, effect, ChangeDetectionStrategy, signal} from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ItemMasterDomain} from '../itemMaster.domain';
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterQueryService} from "./itemMasterQuery.service";
import * as lodash from 'lodash';
import {triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {
    PartGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {
    RouteCodeFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import {
    ProductGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import {
    ProductSubGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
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
import {TipUiSortableComponent, TipUiSortableOptions} from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {StateInfoService} from "src/sm_client/app/common/stateInfoService/stateInfoService.service";
import {TipAdminUiDrawerComponent} from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import {TipQaDropDownSelectOptions, TipQaUiElement, TipQaUiEvent} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {uiLayoutUtils} from "../../../../utils/uiLayoutUtils";
import {LoadLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import {SaveLayoutRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import {GetItemMasterQueryResponseDTO} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseDTO.model";
import { ItemMasterUiConfigDomain } from '../../../accessControl/acAdministration/acGeneral/acSecurityGroup/itemMasterUiConfig/itemMasterUiConfig.domain';
import { AcSecurityGroupDomain } from '../../../accessControl/acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.domain';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { TipQaUiSignalComponent } from '../../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

type cureType = {
    displayValue: string,
    displayKey: string
}

@Component({
    selector: 'item-master-query',
    templateUrl: './itemMasterQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipZoomMemoFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        PartNumberFindFormComponent,
        RouteCodeFindFormComponent,
        PartGroupFindFormComponent,
        FactoryFindFormComponent,
        CommodityFindFormComponent,
        PartCriticalityFindFormComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterQuery extends ItemMasterCommonController implements OnInit, OnDestroy {
    domain: ItemMasterDomain;
    itemMasterQueryService: ItemMasterQueryService;

    cureTypeArray: cureType[];
    mslLevelArray: TipQaDropDownSelectOptions[] = this.getMslLevelObjectArray();
    partTypeArray: TipQaDropDownSelectOptions[] = this.getPartTypeObjectArray();
    handlingEnter: boolean;
    itemMasterdata: GetItemMasterQueryResponseDTO;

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

    itemmasteruiconfigdomain: ItemMasterUiConfigDomain; /// this need to update after migrate AC > Security Group TWJ-8949
    acsecuritygroupdomain: AcSecurityGroupDomain; /// this need to update after migrate AC > Security Group

    isScreenReadOnly: boolean;
    receiving: boolean;
    stateInfoService: StateInfoService;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    zoomElement: TipQaUiElement;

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

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    constructor(itemMasterQueryService: ItemMasterQueryService, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService, itemmasteruiconfigdomain: ItemMasterUiConfigDomain, acsecuritygroupdomain: AcSecurityGroupDomain, router: Router) { /// inject uiMasterDomain and acsecuritydomain after migrate ac > security group
        super("itemMasterQuery", itemMasterDomain, tipSharedService, router);
        this.itemMasterQueryService = itemMasterQueryService;
        this.domain = itemMasterDomain;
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
        const partNumberForm = this.partNumberFindFormRef();
        if (partNumberForm) {
            this.partNumberFindForm.componentSetter(partNumberForm);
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

        const infoDrillDown = this.infoDrillDownRef();
        if (infoDrillDown) {
            this.infoDrillDown.componentSetter(infoDrillDown);
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "UPDATE_UI_CONFIG", () => {
            this.updateUiConfigFromUiConfig();
        });
        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });
        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        if (this.domain.accessType) {
            this.initializeVariables();
        } else if (this.isFromUIConfig && this.userData.isWebAdmin) {
            this.domain.accessType = 'E';
            this.initializeVariables();
        }
        this.cureTypeArray = this.getCureTypeArray();
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
        this.handlingEnter = false;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromUIConfig) {
            this.domain.clear();
            /// this need to update after migrate AC > Security Group TWJ-8949
           
            this.updateUiConfigFromUiConfig();
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer().handleAdminUIPaneOpenClose("ItemMasterQueryParentId", false);
        }
        this.initUISortingOptions();
        if (!this.isFromUIConfig) {
            this.uiConfigPromise.then(() => this.loadUILayoutForItemMasterQuery());
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "acsecuritygroupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    updateUiConfigFromUiConfig(): void {
        this.domain.clear();
        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        this.loadUILayoutForItemMasterQuery();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() : void {
        if (!this.itemmasteruiconfigdomain.securityGroup) {
            return;
        }

        this.domain.setUiConfig(this.itemmasteruiconfigdomain.uiConfig);
        this.domain.uiConfigObject = this.itemmasteruiconfigdomain.uiConfig;
        this.uiConfig = this.domain.uiConfigObject;
        let uiConfigRev = this.uiConfig.uiConfigRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources(this.generalView(), true);
        let revisionView = uiLayoutUtils.getViewWithoutDataSources(this.revisionView(), true);
        let durationView = uiLayoutUtils.getViewWithoutDataSources(this.durationView(), true);
        let traceView = uiLayoutUtils.getViewWithoutDataSources(this.traceView(), true);
        let extraView = uiLayoutUtils.getViewWithoutDataSources(this.extraView(), true);
        let temperatureControlView = uiLayoutUtils.getViewWithoutDataSources(this.temperatureControlView(), true);
        let riPlanningView = uiLayoutUtils.getViewWithoutDataSources(this.riPlanningView(), true);
        let softwareTypeView = uiLayoutUtils.getViewWithoutDataSources(this.softwareTypeView(), true);
        let itemTypeView = uiLayoutUtils.getViewWithoutDataSources(this.itemTypeView(), true);
        let prvntWoCloseView = uiLayoutUtils.getViewWithoutDataSources(this.prvntWoCloseView(), true);
        let exportView = uiLayoutUtils.getViewWithoutDataSources(this.exportView(), true);
        let snControlView = uiLayoutUtils.getViewWithoutDataSources(this.snControlView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout = {
            "generalView": generalView,
            "revisionView": revisionView,
            "durationView": durationView,
            "traceView": traceView,
            "extraView": extraView,
            "temperatureControlView": temperatureControlView,
            "riPlanningView": riPlanningView,
            "softwareTypeView": softwareTypeView,
            "itemTypeView": itemTypeView,
            "prvntWoCloseView": prvntWoCloseView,
            "exportView": exportView,
            "snControlView": snControlView,
            "adminDrawerView": adminDrawerView};
        let uiLayoutString = JSON.stringify(uiLayout);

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

    initializeVariables(): void {
        this.domain.queryData.activeDeactive = true;
        this.domain.queryData.partNumber = "";
        this.domain.queryData.partRevision = "";
        this.domain.queryData.partIsOnHold = undefined;
        this.domain.queryData.partBuyer = "";
        this.domain.queryData.partPlanner = "";
        this.domain.queryData.partDesc = "";
        this.domain.queryData.prodGroup = "";
        this.domain.queryData.productSubgroup = undefined;
        this.domain.queryData.drawingNumber = "";
        this.domain.queryData.mslLevel = "";
        this.domain.queryData.partCriticalityCode = "";
        this.domain.queryData.commRefNum = "";
        this.domain.queryData.receivingOpportunityCount = "";
        this.domain.queryData.timeControlledItem = undefined;
        this.domain.queryData.lifeCycleDuration = null;
        this.domain.queryData.traceBySerialNumber = undefined;
        this.domain.queryData.traceByHeatCode = undefined;
        this.domain.queryData.traceByLotCode = undefined;
        this.domain.queryData.traceByTraceCode = undefined;
        this.domain.queryData.traceByDateCode = undefined;
        this.domain.queryData.traceByWorkOrder = undefined;
        this.domain.queryData.traceByUid = undefined;
        this.domain.queryData.traceByReceiverNumber = undefined;
        this.domain.queryData.traceByShelfLife = undefined;
        this.domain.queryData.traceByInventoryItemNumber = undefined;
        this.domain.queryData.shelfLife = null;
        this.domain.queryData.modelNumber = "";
        this.domain.queryData.classCode = "";
        this.domain.queryData.invCode = "";
        this.domain.queryData.partGroup = "";
        this.domain.queryData.factoryCode = "";
        this.domain.queryData.itemMake = undefined;
        this.domain.queryData.itemBuy = undefined;
        this.domain.queryData.itemCfeGfe = undefined;
        this.domain.queryData.inspRequired = undefined;
        this.domain.queryData.riPlanningRequired = undefined;
        this.domain.queryData.appliesToFracas = undefined;
        this.domain.queryData.configurationRequired = undefined;
        this.domain.queryData.lineReplaceableUnit = undefined;
        this.domain.queryData.hazmatControlled = undefined;
        this.domain.queryData.msdsNumber = "";
        this.domain.queryData.cotsItem = undefined;
        this.domain.queryData.softwareRequired = undefined;
        this.domain.queryData.softwareTypeNa = false;
        this.domain.queryData.softwareTypeCsc = false;
        this.domain.queryData.softwareTypeCsci = false;
        this.domain.queryData.routeCodeSn = "";
        this.domain.queryData.supplierPartNumber = "";
        this.domain.queryData.mfgPartNumber = "";
        this.domain.queryData.nationalStockNumber = "";
        this.domain.queryData.prvntWoCloseOpenIp = undefined;
        this.domain.queryData.prvntWoCloseOpenNc = undefined;
        this.domain.queryData.prvntWoCloseMissingConfig = undefined;
        this.domain.queryData.prvntWoCloseIncompConfig = undefined;
        this.domain.queryData.prvntWoCloseDeviceConfig = undefined;
        this.domain.queryData.prvntWoCloseRoutedQty = undefined;
        this.domain.queryData.itemTypeEng = false;
        this.domain.queryData.itemTypeManf = false;
        this.domain.queryData.itemTypePhantom = false;
        this.domain.queryData.itemTypeRepair = false;
        this.domain.queryData.proprietary = undefined;
        this.domain.queryData.tariffCode = "";
        this.domain.queryData.countryCode = "";
        this.domain.queryData.designAuthority = "";
        this.domain.queryData.endUsePartModelNumberLoginId = "";
        this.domain.queryData.emailReceipt = undefined;
        this.domain.queryData.autoGenSnOff = false;
        this.domain.queryData.autoGenSnScreen = false;
        this.domain.queryData.autoGenSnInterface = false;
        this.domain.queryData.startingSerialNumber = "";
        this.domain.queryData.lastSerialNumberUsed = "";
        this.domain.queryData.endingSerialNumber = "";
        this.domain.queryData.serialNumUniqnessPn = false;
        this.domain.queryData.serialNumUniqnessSn = false;
        this.domain.queryData.serialNumUniqnessFamily = false;
        this.domain.queryData.partFamily = "";
        this.domain.queryData.patternNumber = "";
        this.domain.queryData.promptCustSnInfo = undefined;
        this.domain.queryData.allowQtyGreaterThanOne = undefined;
        this.domain.queryData.manageByAssetNumber = undefined;
        this.domain.queryData.externallyManaged = undefined;
        this.domain.queryData.allowSnSpecialChars = undefined;
        this.domain.queryData.whoModified = "";
        this.domain.queryData.dateModifiedFrom = null;
        this.domain.queryData.dateModifiedTo = null;
        this.domain.queryData.businessUnit = this.userData.businessUnit;
        this.domain.queryData.RStatus = "A";
        this.domain.queryData.rStatus = "A";
        this.domain.queryData.suppressMatAllocToHost = undefined;
        this.domain.queryData.shelfLifeWip = null;
        this.domain.queryData.temperatureControlledItem = undefined;
        this.domain.queryData.roomLifeMinutes = null;
        this.domain.queryData.coolerLifeMinutes = null;
        this.domain.queryData.handlingLifeMinutes = null;
        this.domain.queryData.matHandlingLifeMinutes = null;
        this.domain.queryData.requalificationLimit = null;
        this.domain.queryData.storageLifeDays = null;
        this.domain.queryData.cureType = null;
        this.domain.queryData.unitOfMeasure = null;
        this.domain.queryData.partStdCost = null;
        this.domain.queryData.routeNumber = null;
        this.domain.queryData.intervalControlledItem = undefined;
        this.domain.queryData.availableForMtbfReporting = undefined;
        this.domain.queryData.usingChildren = false;
        this.domain.queryData.segmentName = null;
        this.domain.queryData.partType = "";
    }

    handleEnterKey(): void {
        if (!this.isFromUIConfig) {
            if (!this.handlingEnter) {
                this.handlingEnter = true;
                this.performQuery();
                setTimeout(() => {
                    this.handlingEnter = false;
                }, 250);
            }
        }
    }

	performQuery() : void {
		this.domain.initGridStateInfo();
		this.domain.gridStateInfo.listQueryInitiated = true;
		this.navToTab('/app/itemmaster/itemmasterlist');
	}

    clear() : void {
        this.initializeVariables();
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() : void {
        this.sortableOptionsAdminDrawer = this.getCommonSortableOptionsProperties();
        this.sortableOptionsGeneralView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsRevisionView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsDurationView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsTraceView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsExtraView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsTemperatureControlView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsRiPlanningView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsSoftwareTypeView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsItemTypeView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsExportView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsSnControlView = this.getCommonSortableOptionsProperties();
        this.sortableOptionsPrvntWoCloseView = this.getCommonSortableOptionsProperties();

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
            this.sortableOptionsRiPlanningView = {
                "disabled": true
            };
            this.sortableOptionsSoftwareTypeView = {
                "disabled": true
            };
            this.sortableOptionsItemTypeView = {
                "disabled": true
            };
            this.sortableOptionsExportView = {
                "disabled": true
            };
            this.sortableOptionsSnControlView = {
                "disabled": true
            };
            this.sortableOptionsPrvntWoCloseView = {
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
        // Apply empty data source and default values with proper signal updates
        this.generalView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.revisionView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.durationView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.traceView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.extraView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.temperatureControlView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.riPlanningView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.softwareTypeView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.itemTypeView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.prvntWoCloseView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.exportView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.snControlView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        this.adminDrawerView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.riPlanningView(), this.softwareTypeView(), this.itemTypeView(), this.prvntWoCloseView(), this.exportView(), this.snControlView(), this.adminDrawerView()];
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
        this.riPlanningView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.softwareTypeView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.itemTypeView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.prvntWoCloseView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.exportView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.snControlView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
        this.adminDrawerView.update(view => { uiLayoutUtils.setScreenViewOnly([view]); return view; });
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutForItemMasterQuery(): void {
        this.defaultUiFields();
        let securityGroup;
        if (this.isFromUIConfig) {
            securityGroup = this.itemmasteruiconfigdomain.securityGroup;
        } else {
            securityGroup = this.userData.primarySecurityGroup;
        }
        Promise.resolve([]).then(() => {
            let params: LoadLayoutRequestDTO = {
                "loginId": this.userData.loginId,
                "screenName": `${this.name}:${securityGroup}`,
                "typeCode": 'IM',
                "typeRev": this.uiConfig ? this.uiConfig.uiConfigRev : 1,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([uiLayoutObj.generalView, uiLayoutObj.revisionView, uiLayoutObj.durationView, uiLayoutObj.traceView, uiLayoutObj.extraView, uiLayoutObj.temperatureControlView, uiLayoutObj.riPlanningView, uiLayoutObj.softwareTypeView, uiLayoutObj.itemTypeView, uiLayoutObj.prvntWoCloseView, uiLayoutObj.exportView, uiLayoutObj.snControlView, uiLayoutObj.adminDrawerView]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.riPlanningView(), this.softwareTypeView(), this.itemTypeView(), this.prvntWoCloseView(), this.exportView(), this.snControlView(), this.adminDrawerView()]);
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
                        if (uiLayoutObj.riPlanningView) {
                            this.riPlanningView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.riPlanningView, this.riPlanningView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.softwareTypeView) {
                            this.softwareTypeView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.softwareTypeView, this.softwareTypeView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.itemTypeView) {
                            this.itemTypeView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.itemTypeView, this.itemTypeView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.prvntWoCloseView) {
                            this.prvntWoCloseView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.prvntWoCloseView, this.prvntWoCloseView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.exportView) {
                            this.exportView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.exportView, this.exportView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.snControlView) {
                            this.snControlView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.snControlView, this.snControlView(), allSavedElements, allDefaultElements));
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
                this.riPlanningView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.softwareTypeView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.itemTypeView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.prvntWoCloseView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.exportView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.snControlView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                this.adminDrawerView.update(view => { uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(view); return view; });
                let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.riPlanningView(), this.softwareTypeView(), this.itemTypeView(), this.prvntWoCloseView(), this.exportView(), this.snControlView(), this.adminDrawerView()];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.manageScreenAccess();
                if (this.isFromUIConfig) {
                    this.uiConfigSetup();
                }
                this.updateViews();
            });
        });
    }

    manageScreenAccess() : void {
        this.isScreenReadOnly = this.isFromUIConfig;
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() : void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for UiConfig setup, it doesn't update the actual value in UiConfig object. So we have to manualy update the UiConfig in domain object */
    updateUiConfig() : void {
        this.itemmasteruiconfigdomain.dispatchEvent('ITEM_MASTER_UI_CONFIG_EDITED');
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock,validate, lookup... */
    activateTypeCodeSetup() : void {
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.riPlanningView(), this.softwareTypeView(), this.itemTypeView(), this.prvntWoCloseView(), this.exportView(), this.snControlView(), this.adminDrawerView()];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the uiConfig in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() : void {
        let combinedArrayOfAllSection = [this.generalView(), this.revisionView(), this.durationView(), this.traceView(), this.extraView(), this.temperatureControlView(), this.riPlanningView(), this.softwareTypeView(), this.itemTypeView(), this.prvntWoCloseView(), this.exportView(), this.snControlView(), this.adminDrawerView()];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateUiConfig);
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
            "dataSource": this.domain.queryData,
            "bindValue": "partNumber",
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "maxlength": 50,
            //"helpName":                "Part_Number",
            "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partRevision",
                "maxlength": 20,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                //"helpName":                "Part_Revision",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_REVISION"
            },
            {
                "id": "partIsOnHold",
                "elementType": "tristatecheckbox",
                "displayLabelID": "ON_HOLD",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "partIsOnHold",
                "ngEnterEvent": this.handleEnterKey.bind(this),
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
                "dataSource": this.domain.queryData,
                "bindValue": "partBuyer",
                "isDrilldown": true,
                "drilldownClickEvent": this.drilldownPartBuyer.bind(this),
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "maxlength": 12,
                //"helpName":                "Buyer",
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partPlanner",
                "isDrilldown": true,
                "drilldownClickEvent": this.drilldownPartPlanner.bind(this),
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "maxlength": 12,
                //"helpName":                "Planner",
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partDesc",
                "maxlength": 240,
                //"helpName":                "Description",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "zoomMemoEvent": this.openZoomMemoForm.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isSummaryElement": true,
                "helpdoc_key": "DESCRIPTION"
            },
            {
                "id": "prodGroup",
                "elementType": "searchableinput",
                "displayLabelID": "PRODUCT_GROUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prodGroup",
                "ngClickEvent": this.openProdGroupFindForm.bind(this),
                "maxlength": 16,
                //"helpName":                "Product_Group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PRODUCT_KEY"
            },
            {
                "id": "productSubgroup",
                "elementType": "searchableinput",
                "displayLabelID": "PRODUCT_SUB_GROUP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "productSubgroup",
                "ngClickEvent": this.openProductSubGroupFindForm.bind(this),
                "maxlength": 16,
                //"helpName":                "Product_Sub_Group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "drawingNumber",

                "maxlength": 30,
                //"helpName":                "Drawing_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "mslLevel",
                "dropdownselection": this.mslLevelArray,
                //"helpName":                "Moisture_Sensitivity_Lvl",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partCriticalityCode",
                "ngClickEvent": this.openPartCriticalityForm.bind(this),
                "maxlength": 15,
                //"helpName":                "Part_Criticality",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "unitOfMeasure",
                "maxlength": 4,
                //"helpName":                "Unit_of_Measure",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "commRefNum",
                "ngClickEvent": this.openCommodityCodeFindForm.bind(this),
                "maxlength": 81,
                //"helpName":                "Commodity_Code",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "receivingOpportunityCount",
                //"helpName":                "Receiving_Opportunity_Count",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "numMinValue": 0,
                "numMaxValue": 9999,
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partStdCost",
                //"helpName":                "Part_Standard_Cost",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "modelNumber",
                "maxlength": 50,
                //"helpName":                "End_Use_Part_Model_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": " END_USE_PART_MODEL_NUMBER"
            },
            {
                "id": "classCode",
                "elementType": "input",
                "displayLabelID": "ITEM_CLASS_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "classCode",
                "maxlength": 6,
                //"helpName":                "Item_Class_Code",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "invCode",
                "maxlength": 6,
                //"helpName":                "Inventory_Code",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "partGroup",
                "ngClickEvent": this.openPartGroupForm.bind(this),
                "maxlength": 20,
                //"helpName":                "Part_Group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "factoryCode",
                "ngClickEvent": this.openFactoryForm.bind(this),
                "maxlength": 10,
                //"helpName":                "Factory_Code",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "routeCodeSn",
                "ngClickEvent": this.openRouteFindForm.bind(this),
                "maxlength": 50,
                //"helpName":                "Route_Code",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ROUTE_CODE"
            },
            {
                "id": "supplierPartNumber",
                "elementType": "input",
                "displayLabelID": "SUPPLIER_PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "supplierPartNumber",

                "maxlength": 50,
                //"helpName":                "Supplier_Part_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SUPPLIER_PART_NUMBER"
            },

            {
                "id": "mfgPartNumber",
                "elementType": "input",
                "displayLabelID": "MANUFACTURING_PART_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "mfgPartNumber",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "maxlength": 50,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MANUFACTURING_PART_NUMBER"
            },
            {
                "id": "routeNumber",
                "elementType": "number",
                "displayLabelID": "ROUTING_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "routeNumber",

                //"helpName":                "Routing_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "nationalStockNumber",

                "maxlength": 15,
                //"helpName":                "N_Stock_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "N_STOCK_NUMBER"
            },
            {
                "id": "endUsePartModelNumberLoginId",
                "elementType": "lowercaseinput",
                "displayLabelID": "END_USE_PART_MODEL_NUMBER_LOGIN_ID",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "endUsePartModelNumberLoginId",

                "maxlength": 8,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "END_USE_PART_MODEL_NUMBER_LOGIN_ID"
            },
            {
                "id": "emailReceipt",
                "elementType": "tristatecheckbox",
                "displayLabelID": "EMAIL_RECIPIENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "emailReceipt",

                //"helpName":                "Email_Recipient",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "EMAIL_RECIPIENT"
            },
            {
                "id": "suppressMatAllocToHost",
                "elementType": "tristatecheckbox",
                "displayLabelID": "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "suppressMatAllocToHost",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SUPPRESS_MATERIAL_ALLOCATION_TO_HOST"
            },
            {
                "id": "intervalControlledItem",
                "elementType": "tristatecheckbox",
                "displayLabelID": "INTERVAL_CONTROLLED_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "intervalControlledItem",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false},
            {
                "id": "availableForMtbfReporting",
                "elementType": "tristatecheckbox",
                "displayLabelID": "AVAILABLE_FOR_MTBF_REPORTING",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "availableForMtbfReporting",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false},
            {
                "id": "segmentName",
                "elementType": "searchableinput",
                "displayLabelID": "SEGMENT_NAME",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "segmentName",

                "ngClickEvent": this.openDataSegmentFindForm.bind(this),
                "maxlength": 40,
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "partType",
                "elementType": "dropdown",
                "displayLabelID": "AS9102_PART_TYPE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "partType",
                "dropdownselection": this.partTypeArray,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MOISTURE_SENSITIVITY_LVL"
            }
    ]);
        this.durationView.set([{
            "id": "durationOnlyLabel",
            "elementType": "label",
            "displayLabelID": "SHELF_LIFE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "timeControlledItem",
                "elementType": "tristatecheckbox",
                "displayLabelID": "TIME_CONTROLLED_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "timeControlledItem",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "lifeCycleDuration",

                //"helpName":                "Life_Cycle_Duration",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "shelfLife",

                //"helpName":                "Shelf_Life_Days",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_DAYS"
            },
            {
                "id": "shelfLifeDaysWip",
                "elementType": "number",
                "displayLabelID": "SHELF_LIFE_DAYS_WIP",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "shelfLifeWip",

                //"helpName":                "Shelf_Life_Days",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_DAYS_WIP"
            }
    ]);
        this.temperatureControlView.set([
            {
                "id": "temperatureControlLabel",
                "elementType": "label",
                "displayLabelID": "TEMPERATURE_CONTROL",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "temperatureControlledItem",
                "elementType": "tristatecheckbox",
                "displayLabelID": "TEMPERATURE_CONTROLLED_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "temperatureControlledItem",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "roomLifeMinutes",
                "numMinValue": -9999999999,
                "numMaxValue": 9999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MECHANICAL_LIFE_MINUTES"
            },
            {
                "id": "coolerLifeMinutes",
                "elementType": "number",
                "displayLabelID": "COOLER_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "coolerLifeMinutes",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COOLER_LIFE_MINUTES"
            },
            {
                "id": "handlingLifeMinutes",
                "elementType": "number",
                "displayLabelID": "HANDLING_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "handlingLifeMinutes",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "HANDLING_LIFE_MINUTES"
            },
            {
                "id": "matHandlingLifeMinutes",
                "elementType": "number",
                "displayLabelID": "STAGING_LIFE_MINUTES",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "matHandlingLifeMinutes",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "STAGING_LIFE_MINUTES"
            },
            {
                "id": "requalificationLimit",
                "elementType": "number",
                "displayLabelID": "REQUALIFICATION_LIMIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "requalificationLimit",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REQUALIFICATION_LIMIT"
            },
            {
                "id": "storagelifeDays",
                "elementType": "number",
                "displayLabelID": "STORAGE_LIFE_DAYS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "storageLifeDays",
                "numMinValue": 0,
                "numMaxValue": 999999999,
                "ngEnterEvent": this.handleEnterKey.bind(this),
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
                "dataSource": this.domain.queryData,
                "bindValue": "cureType",
                "radioGroupOptions": this.cureTypeArray,
                "ngEnterEvent": this.handleEnterKey.bind(this),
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
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "whoModified",
                "elementType": "lowercaseinput",
                "displayLabelID": "REVISED_BY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "whoModified",
                "maxlength": 8,
                //"helpName":                "Revised_By_or_Reviewed_By",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id": "dateModifiedFromTo",
                "elementType": "datetoandfrom",
                "displayLabelID": "DATE_REVISED_FROM",
                "displayLabelID_2": "DATE_REVISED_TO",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "dateModifiedFrom",
                "bindValue2": "dateModifiedTo",
                //"helpName":                "Date_Revised_or_Date_Reviewed",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DATE_REVISED_OR_DATE_REVIEWED"
            }
    ]);
        this.traceView.set([{
            "id": "traceByLabel",
            "elementType": "label",
            "displayLabelID": "TRACE_BY",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "traceBySerialNumber",
                "elementType": "tristatecheckbox",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceBySerialNumber",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByHeatCode",
                "elementType": "tristatecheckbox",
                "displayLabelID": "HEAT_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByHeatCode",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByLotCode",
                "elementType": "tristatecheckbox",
                "displayLabelID": "LOT_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByLotCode",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByTraceCode",
                "elementType": "tristatecheckbox",
                "displayLabelID": "TRACE_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByTraceCode",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByDateCode",
                "elementType": "tristatecheckbox",
                "displayLabelID": "DATE_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByDateCode",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByWorkOrder",
                "elementType": "tristatecheckbox",
                "displayLabelID": "WORK_ORDER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByWorkOrder",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "WORK_ORDER"
            },
            {
                "id": "traceByReceiverNumber",
                "elementType": "tristatecheckbox",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByReceiverNumber",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByUid",
                "elementType": "tristatecheckbox",
                "displayLabelID": "UID",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByUid",

                //"helpName":                "Trace_By_group",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "TRACE_BY_GROUP"
            },
            {
                "id": "traceByShelfLife",
                "elementType": "tristatecheckbox",
                "displayLabelID": "SHELF_LIFE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByShelfLife",

                //"helpName":                "Shelf_Life_Time_Sensitive",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SHELF_LIFE_TIME_SENSITIVE"
            },
            {
                "id": "traceByInventoryItemNumber",
                "elementType": "tristatecheckbox",
                "displayLabelID": "INVENTORY_ITEM_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "traceByInventoryItemNumber",

                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "INVENTORY_ITEM_NUMBER"
            }
    ]);
        this.extraView.set([
            {
                "id": "appliesToFracas",
                "elementType": "tristatecheckbox",
                "displayLabelID": "APPLIES_TO_FRACAS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "appliesToFracas",

                //"helpName":                "Applies_to_FRACAS",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "APPLIES_TO_FRACAS"
            },
            {
                "id": "configurationRequired",
                "elementType": "tristatecheckbox",
                "displayLabelID": "CONFIGURATION_RECORD_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "configurationRequired",

                //"helpName":                "Configuration_Record",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "CONFIGURATION_RECORD"
            },
            {
                "id": "lineReplaceableUnit",
                "elementType": "tristatecheckbox",
                "displayLabelID": "LINE_REPLACEABLE_UNIT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "lineReplaceableUnit",

                //"helpName":                "Line_Replaceable_Unit",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LINE_REPLACEABLE_UNIT"
            },
            {
                "id": "hazmatControlled",
                "elementType": "tristatecheckbox",
                "displayLabelID": "HAZMAT_CONTROLLED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "hazmatControlled",

                //"helpName":                "Hazmat_Controlled",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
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
                "dataSource": this.domain.queryData,
                "bindValue": "msdsNumber",

                "maxlength": 10,
                //"helpName":                "MSDS_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MSDS_NUMBER"
            },
            {
                "id": "cotsItem",
                "elementType": "tristatecheckbox",
                "displayLabelID": "COTS_ITEM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "cotsItem",

                //"helpName":                "COTS_Item",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COTS_ITEM"
            },
            {
                "id": "softwareRequired",
                "elementType": "tristatecheckbox",
                "displayLabelID": "SOFTWARE_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "softwareRequired",

                //"helpName":                "Software_Required",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_REQUIRED"
            }
    ]);
        this.softwareTypeView.set([{
            "id": "softwareTypeLabel",
            "elementType": "label",
            "displayLabelID": "SOFTWARE_TYPE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "softwareTypeNa",
                "elementType": "tristatecheckbox",
                "displayLabelID": "N_A",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "softwareTypeNa",

                //"helpName":                "Software_Type",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_TYPE"
            },
            {
                "id": "softwareTypeCsc",
                "elementType": "tristatecheckbox",
                "displayLabelID": "CSC",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "softwareTypeCsc",

                //"helpName":                "Software_Type",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_TYPE"
            },
            {
                "id": "softwareTypeCsci",
                "elementType": "tristatecheckbox",
                "displayLabelID": "CSCI",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "softwareTypeCsci",

                //"helpName":                "Software_Type",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SOFTWARE_TYPE"
            }
    ]);
        this.riPlanningView.set([{
            "id": "riPlanningLabel",
            "elementType": "label",
            "displayLabelID": "RI_PLANNING",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "itemMake",
                "elementType": "tristatecheckbox",
                "displayLabelID": "MAKE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemMake",

                //"helpName":                "RI_Planning_GB",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RI_PLANNING_GB"
            },
            {
                "id": "itemBuy",
                "elementType": "tristatecheckbox",
                "displayLabelID": "BUY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemBuy",

                //"helpName":                "RI_Planning_GB",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RI_PLANNING_GB"
            },
            {
                "id": "itemCfeGfe",
                "elementType": "tristatecheckbox",
                "displayLabelID": "CFE_GFE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemCfeGfe",

                //"helpName":                "RI_Planning_GB",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RI_PLANNING_GB"
            },
            {
                "id": "inspRequired",
                "elementType": "tristatecheckbox",
                "displayLabelID": "INSPECTION_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "inspRequired",

                //"helpName":                "RI_Planning_GB",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RI_PLANNING_GB"
            },
            {
                "id": "riPlanningRequired",
                "elementType": "tristatecheckbox",
                "displayLabelID": "RI_PLANNING_REQUIRED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "riPlanningRequired",

                //"helpName":                "RI_Planning_GB",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "RI_PLANNING_GB"
            }
    ]);
        this.prvntWoCloseView.set([{
            "id": "prvntWoCloseLabel",
            "elementType": "label",
            "displayLabelID": "PREVENT_ASSOCIATED_WORK_ORDER_FROM_BEING_CLOSED_IF",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "prvntWoCloseOpenIp",
                "elementType": "tristatecheckbox",
                "displayLabelID": "OPEN_IP_TRANSACTION_EXIST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseOpenIp",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            },
            {
                "id": "prvntWoCloseOpenNc",
                "elementType": "tristatecheckbox",
                "displayLabelID": "OPEN_NCS_EXIST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseOpenNc",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            },
            {
                "id": "prvntWoCloseMissingConfig",
                "elementType": "tristatecheckbox",
                "displayLabelID": "PART_REQUIRES_A_CONFIGURATION_AND_NONE_EXIST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseMissingConfig",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            },
            {
                "id": "prvntWoCloseIncompConfig",
                "elementType": "tristatecheckbox",
                "displayLabelID": "INCOMPLETE_CONFIGURATIONS_EXIST",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseIncompConfig",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            },
            {
                "id": "prvntWoCloseDeviceConfig",
                "elementType": "tristatecheckbox",
                "displayLabelID": "DEVICE_APPROVAL_IS_NOT_COMPLETED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseDeviceConfig",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            },
            {
                "id": "prvntWoCloseRoutedQty",
                "elementType": "tristatecheckbox",
                "displayLabelID": "EACH_ROUTED_OPERATION_CODE_DOES_NOT_HAVE_FULL_ORDER_QUANTITY_COMPLETE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "prvntWoCloseRoutedQty",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PREVENT_ASSOCIATED_WO_FROM"
            }
    ]);
        this.itemTypeView.set([{
            "id": "itemTypeLabel",
            "elementType": "label",
            "displayLabelID": "ITEM_TYPE",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "itemTypeEng",
                "elementType": "tristatecheckbox",
                "displayLabelID": "ENGINEERING",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemTypeEng",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ITEM_TYPE_GB"
            },
            {
                "id": "itemTypeManf",
                "elementType": "tristatecheckbox",
                "displayLabelID": "MANUFACTURING",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemTypeManf",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ITEM_TYPE_GB"
            },
            {
                "id": "itemTypePhantom",
                "elementType": "tristatecheckbox",
                "displayLabelID": "PHANTOM",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemTypePhantom",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ITEM_TYPE_GB"
            },
            {
                "id": "itemTypeRepair",
                "elementType": "tristatecheckbox",
                "displayLabelID": "REPAIR",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "itemTypeRepair",

                //"helpName":                "Prevent_Associated_WO_from",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ITEM_TYPE_GB"
            }
    ]);
        this.exportView.set([{
            "id": "exportControlLabel",
            "elementType": "label",
            "displayLabelID": "EXPORT_CONTROL",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "proprietary",
                "elementType": "tristatecheckbox",
                "displayLabelID": "PROPRITERY_EXPORT_RESTRICTED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "proprietary",

                //"helpName":                "Proprietary_Export_Restricted",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PROPRIETARY_EXPORT_RESTRICTED"
            },
            {
                "id": "tariffCode",
                "elementType": "mixedcaseinput",
                "displayLabelID": "TARIFF_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "tariffCode",

                //"helpName":                "Tariff_Code",
                "maxlength": 20,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                'helpdoc_key': "TARIFF_CODE"
            },
            {
                "id": "countryCode",
                "elementType": "input",
                "displayLabelID": "COUNTRY_CODE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "countryCode",

                //"helpName":                "Country",
                "maxlength": 3,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "COUNTRY"
            },
            {
                "id": "designAuthority",
                "elementType": "input",
                "displayLabelID": "DESIGN_AUTHORITY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "designAuthority",

                //"helpName":                "Country",
                "maxlength": 10,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "DESIGN_AUTHORITY"
            }
    ]);
        this.snControlView.set([{
            "id": "snControlLabel",
            "elementType": "label",
            "displayLabelID": "SERIAL_NUMBER_CONTROL",
            "isVisible": true,
            "drawRedBorder": false,
            "isReadOnly": true,
            "ngEnterEvent": this.handleEnterKey.bind(this),
            "isLockIconVisible": false,
            "isRequiredIconVisible": false,
            "isLookupIconVisible": false,
            "isNullIconVisible": false,
            "isValidationIconVisible": false
        },
            {
                "id": "autoGenerateSerialNumbersLabel",
                "elementType": "label",
                "displayLabelID": "AUTO_GENERATE_SERIAL_NUMBERS",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "autoGenSnOff",
                "elementType": "tristatecheckbox",
                "displayLabelID": "OFF",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "autoGenSnOff",

                //"helpName":                "Auto_Generate_Serial_Numbers",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "AUTO_GENERATE_SERIAL_NUMBERS"
            },
            {
                "id": "autoGenSnScreen",
                "elementType": "tristatecheckbox",
                "displayLabelID": "FROM_SCREEN",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "autoGenSnScreen",

                //"helpName":                "Auto_Generate_Serial_Numbers",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "AUTO_GENERATE_SERIAL_NUMBERS"
            },
            {
                "id": "autoGenSnInterface",
                "elementType": "tristatecheckbox",
                "displayLabelID": "FROM_INTERFACE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "autoGenSnInterface",

                //"helpName":                "Auto_Generate_Serial_Numbers",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "AUTO_GENERATE_SERIAL_NUMBERS"
            },
            {
                "id": "startingSerialNumber",
                "elementType": "input",
                "displayLabelID": "STARTING_SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "startingSerialNumber",

                "maxlength": 40,
                //"helpName":                "Starting_Serial_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "STARTING_SERIAL_NUMBER"
            },
            {
                "id": "lastSerialNumberUsed",
                "elementType": "input",
                "displayLabelID": "LAST_SERIAL_NUMBER_USED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "lastSerialNumberUsed",

                "maxlength": 40,
                //"helpName":                "Last_Serial_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "LAST_SERIAL_NUMBER"
            },
            {
                "id": "endingSerialNumber",
                "elementType": "input",
                "displayLabelID": "ENDING_SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "endingSerialNumber",

                "maxlength": 40,
                //"helpName":                "Ending_Serial_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ENDING_SERIAL_NUMBER"
            },
            {
                "id": "snUniqueControlLabel",
                "elementType": "label",
                "displayLabelID": "SERIAL_NUMBER_UNIQUENESS_CONTROL",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "serialNumUniqnessPn",
                "elementType": "tristatecheckbox",
                "displayLabelID": "PART_SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "serialNumUniqnessPn",

                //"helpName":                "Serial_Number_Unqns",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SERIAL_NUMBER_UNQNS"
            },
            {
                "id": "serialNumUniqnessSn",
                "elementType": "tristatecheckbox",
                "displayLabelID": "SERIAL_NUMBER_UNIQUE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "serialNumUniqnessSn",

                //"helpName":                "Serial_Number_Unqns",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SERIAL_NUMBER_UNQNS"
            },
            {
                "id": "serialNumUniqnessFamily",
                "elementType": "tristatecheckbox",
                "displayLabelID": "FROM_PART_FAMILY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "serialNumUniqnessFamily",

                //"helpName":                "Serial_Number_Unqns",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SERIAL_NUMBER_UNQNS"
            },
            {
                "id": "partFamily",
                "elementType": "input",
                "displayLabelID": "PART_FAMILY",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "partFamily",

                //"helpName":                "Part_Family",
                "maxlength": 50,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PART_FAMILY"
            },
            {
                "id": "patternNumber",
                "elementType": "mixedcaseinput",
                "displayLabelID": "SN_PATTERN_FORMAT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "patternNumber",

                //"helpName":                "SN_Pattern_Format",
                "maxlength": 40,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "SN_PATTERN_FORMAT"
            },
            {
                "id": "snMgmtPeripLabel",
                "elementType": "label",
                "displayLabelID": "SERIAL_NUMBER_MANAGEMENT_PERIPHERAL",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": true,
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false
            },
            {
                "id": "promptCustSnInfo",
                "elementType": "tristatecheckbox",
                "displayLabelID": "PROMPT_FOR_CUSTOMER_SN_INFO_DURING_SERIAL_NUMBER_ASSIGNMENT",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "promptCustSnInfo",

                //"helpName":                "Prompt_for_Customer_SN_during",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "PROMPT_FOR_CUSTOMER_SN_DURING"
            },
            {
                "id": "allowQtyGreaterThanOne",
                "elementType": "tristatecheckbox",
                "displayLabelID": "ALLOW_QUANTITIES_GREATER_THAN_ONE",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "allowQtyGreaterThanOne",

                //"helpName":                "Allow_Qty_GreaterThan_1",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ALLOW_QTY_GREATERTHAN_1"
            },
            {
                "id": "manageByAssetNumber",
                "elementType": "tristatecheckbox",
                "displayLabelID": "MANAGE_BY_ASSET_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "manageByAssetNumber",

                //"helpName":                "Manage_By_Asset_Num",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "MANAGE_BY_ASSET_NUM"
            },
            {
                "id": "externallyManaged",
                "elementType": "tristatecheckbox",
                "displayLabelID": "EXTERNALLY_MANAGED",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "externallyManaged",

                //"helpName":                "Externally_Managed",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "EXTERNALLY_MANAGED"
            },
            {
                "id": "allowSnSpecialChars",
                "elementType": "tristatecheckbox",
                "displayLabelID": "ALLOW_SPECIAL_CHARACTER_SC_TO_BE_EMBEDDED_IN_A_SERIAL_NUMBER",
                "isVisible": true,
                "drawRedBorder": false,
                "isReadOnly": false,
                "dataSource": this.domain.queryData,
                "bindValue": "allowSnSpecialChars",

                //"helpName":                "Allow_Special_Character_in_a_Serial_Number",
                "ngEnterEvent": this.handleEnterKey.bind(this),
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "helpdoc_key": "ALLOW_SPECIAL_CHARACTER_IN_A_SERIAL_NUMBER"
            }
    ]);

        if (this.isFromUIConfig && this.acsecuritygroupdomain) {
            [...this.generalView(),
                ...this.durationView(),
                ...this.temperatureControlView(),
                ...this.revisionView(),
                ...this.traceView(),
                ...this.extraView(),
                ...this.softwareTypeView(),
                ...this.riPlanningView(),
                ...this.prvntWoCloseView(),
                ...this.itemTypeView(),
                ...this.exportView(),
                ...this.snControlView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.acsecuritygroupdomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    openPartFind() : void {
        setTimeout(() => {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    partNumberFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partFamily = rowData[0].partNumber;
        }
    }

    openProdGroupFindForm() : void {
        setTimeout(() => {
            this.productGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].productGroup) {
            this.domain.queryData.prodGroup = selectedRow[0].productGroup;
        }
    }

    openProductSubGroupFindForm() : void {
        setTimeout(() => {
            this.productSubGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.domain.queryData.productSubgroup = selectedRow[0].productSubgroup;
        }
    }

    openRouteFindForm() : void {
        setTimeout(() => {
            this.routeCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    routeCodeFindFormGridClickOK(selectedRow) : void {
        if (selectedRow) {
            this.domain.queryData.routeCodeSn = selectedRow[0].routeCode;
        }
    }

    openPartGroupForm() : void {
        setTimeout(() => {
            this.partGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].partGroup) {
            this.domain.queryData.partGroup = selectedRow[0].partGroup;
        }
    }

    openFactoryForm() : void {
        setTimeout(() => {
            this.factoryFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].factoryCode) {
            this.domain.queryData.factoryCode = selectedRow[0].factoryCode;
        }
    }

    openCommodityCodeFindForm() : void {
        setTimeout(() => {
            this.commodityFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].commRefNum) {
            this.domain.queryData.commRefNum = selectedRow[0].commRefNum;
        }
    }

    openPartCriticalityForm() : void {
        setTimeout(() => {
            this.partCriticalityFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }, 0);
    }

    partCriticalityFindFormGridClickOK(selectedRow) : void {
       if (selectedRow && selectedRow[0] && selectedRow[0].partCriticalityCode) {
            this.domain.queryData.partCriticalityCode = selectedRow[0].partCriticalityCode;
        }
    }

    openDataSegmentFindForm() : void {
        setTimeout(() => {
            let params = {
                "appliesTo": 'fleetManagement'
            };
            this.dataSegmentFindForm.loadComponent().then(component => {
                component.showFindForm(params);
            });
        }, 0);
    }

    dataSegmentFindFormGridClickOK(rows) : void {
        if (rows && rows.length > 0) {
            rows.forEach(row => {
                this.domain.queryData.segmentName = row.label;
            });
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    getCureTypeArray(): cureType[] {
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

    drilldownPartBuyer(): void {
        this.showInfoDrilldownFrom(this.domain.queryData.partBuyer, this.lang().BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPartPlanner(): void {
        this.showInfoDrilldownFrom(this.domain.queryData.partPlanner, this.lang().PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    showInfoDrilldownFrom(fieldData, caption, type): void {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.userData.businessUnit,
                "drilldownType": type
            };
            this.infoDrillDown.loadComponent().then(component => {
                component.showInfoDrilldown(caption, params);
            });
        }
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm().openZoomMemoForm(element);
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isFromUIConfig && (this.itemmasteruiconfigdomain.uiConfigEdited || this.acsecuritygroupdomain.isLanguageEdited()) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
