import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, signal } from "@angular/core";
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SmRatingHistoryService } from "./smRatingHistory.svc";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import * as lodash from 'lodash';
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { SupplierRatingDTO } from "src/sm_client/app/common/dataservice/dto/supplierRatingDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SupplierListResultDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model";
import { TipQaUiSignalComponent } from "../../tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
    templateUrl: './smRatingHistory.html',
    selector: 'sm-rating-history',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipUiSortableComponent,
        TipQaUiSignalComponent,
        DataSegmentFindFormComponent
    ]
})
export class SmRatingHistoryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    currentRating: SupplierRatingDTO;
    smListGridContainer: string;
    smListGenericName: string;
    smRatingHistoryGridContainer: string;
    smRatingHistGenericName: string;
    smRatingHistoryGridConfig = signal<TipGridConfig<SupplierRatingDTO>>(null);
    @ViewChild('smRatingHistoryGrid') smRatingHistoryGrid: GridComponent;
    smRatingHistoryGridHelper: GridHelper;
    poRatingPct = signal<TipQaUiElement[]>([]);
    poRatingQty = signal<TipQaUiElement[]>([]);
    caRating = signal<TipQaUiElement[]>([]);
    ncRating = signal<TipQaUiElement[]>([]);
    riQualityPieces = signal<TipQaUiElement[]>([]);
    riDeliveryLots = signal<TipQaUiElement[]>([]);
    riQualityLots = signal<TipQaUiElement[]>([]);
    riDeliveryPieces = signal<TipQaUiElement[]>([]);
    ratingQuality = signal<TipQaUiElement[]>([]);
    ratingDelivery = signal<TipQaUiElement[]>([]);
    ratingOverall = signal<TipQaUiElement[]>([]);
    individualView = signal<TipQaUiElement[]>([]);
    historyHeader = signal<TipQaUiElement[]>([]);
    performClickOk: (warningMess?: string) => void;
    smRatingHistoryGridData = signal<SupplierRatingDTO[]>([]);
    showRatingHistoryDetailView: boolean;
    receiving: boolean;
    updating: boolean;
    sortableOptionsSMDrawer: TipUiSortableOptions;
    sortableOptionsHistoryHeaderView: TipUiSortableOptions;
    sortableOptionsIndividualView: TipUiSortableOptions;
    sortableOptionsRatingOverallView: TipUiSortableOptions;
    sortableOptionsRatingDeliveryView: TipUiSortableOptions;
    sortableOptionsRatingQualityView: TipUiSortableOptions;
    sortableOptionsRiDeliveryPiecesView: TipUiSortableOptions;
    sortableOptionsRiDeliveryLotsView: TipUiSortableOptions;
    sortableOptionsRiQualityPiecesView: TipUiSortableOptions;
    sortableOptionsRiQualityLotsView: TipUiSortableOptions;
    sortableOptionsNcRatingView: TipUiSortableOptions;
    sortableOptionsCaRatingView: TipUiSortableOptions;
    sortableOptionsPoQuantityView: TipUiSortableOptions;
    sortableOptionsPoPercentageView: TipUiSortableOptions;
    isSmRatingViewOnly: boolean;
    gridCanEdit: boolean;
    suppliermasterSelectedRow: SupplierListResultDTO;
    lookUp: any;
    userCanEdit: boolean;
    stateName: string;
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }

    constructor(public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public notificationService: NotificationService, public supplierMasterService: SupplierMasterService, public smRatingHistoryService: SmRatingHistoryService, router: Router) {
		super('smRatingHistory', domain, tipSharedService, notificationService, supplierMasterService, router);
        this.stateName = this.navigationService.getCurrentState().name;
    }

    ngOnInit(): void {
        super.onInit();
        this.smRatingHistoryGridContainer = 'smRatingHistoryGridContainer';
        this.smRatingHistGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_RATINGHIST_GENERIC_NAME;
        this.suppliermasterSelectedRow = this.domain.getSmRecord();
        if (!this.domain.accessMap.tsRatingHistory7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.lang().NOT_AUTHORIZED;
            this.navigate(['/error'], { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsRatingHistory7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmRatingViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmRatingViewOnly;
        this.showRatingHistoryDetailView = false;
        this.smRatingHistoryGridConfig.set(this.getBaseRatingHistoryGridConfig());
        this.activate();
        this.initUISortingOptions();
        var self = this;
        this.subscribeToEventQueueService(this.domain, "SITE_CODE_CHANGED", () => {
            //self variable is a workaround to access scope variable in events
            self.loadRatingHistoryGrid();
        });
        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rStatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmRatingViewOnly = !self.userCanEdit;
                if ( self.isSmRatingViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    this.navigateWithReload(self.stateName);
                }
            }

            self.loadRatingHistoryGrid();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smRatingHistoryGridHelper = new GridHelper(this.angularDataService, this.smRatingHistoryGridContainer, this.smRatingHistGenericName, this.smRatingHistoryGrid.getGridInstance());
        this.smRatingHistoryGridConfig.set(this.getRatingHistoryGridConfig());
        this.loadRatingHistoryGrid();

    }

    activate(): void {
        super.activate();
        this.lookUp = {};
        this.currentRating = {};
        this.applyMenuItemAccess();
    }

    getRatingHistoryGridConfig(): TipGridConfig<SupplierRatingDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.smRatingHistoryGridContainer, true);
        gridConfig['columns'] = this.smRatingHistoryService.getListGridColumns(this.lang());
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };

        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = {
            'mode': 'virtual'
        };

        gridConfig['onRowClick'] = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (e.data) {
                    if (gridDoubleClick(e)) {
                        let params = {
                            "ratingBySupplier":      true,
                            "ratingByPartNumber":    false,
                            "ratingByCommodityCode": false,
                            "supplier":              e.data.supplier,
                            "ratingMonth":           e.data.ratingMonth,
                            "ratingYear":            e.data.ratingYear,
                            "businessUnit":          e.data.businessUnit,
                            "doNotCalculateRating":  true
                        };
                        if (this.userData.suppliers) {
                            this.navigate(['/app/processmonthlyresults/receivingdelivery'], params);
                        }
                    }
                }    
            }
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            superOnContentReady(e);
            var dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig['onSelectionChanged'] = (e) => {
            if (e.currentSelectedRowKeys.length > 0) {
                this.currentRating = e.currentSelectedRowKeys[0];
                this.assignViewDataSources(this.historyHeader(), this.individualView(), this.ratingOverall(), this.ratingDelivery(), this.ratingQuality(), this.riDeliveryPieces(), this.riDeliveryLots(), this.riQualityPieces(), this.riQualityLots(), this.ncRating(), this.caRating(), this.poRatingQty(), this.poRatingPct(), this.adminDrawerView());
            }
        };

        gridConfig.stateStoring = this.smRatingHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smRatingHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang()));

        return gridConfig;
    }

    /*
     * Returns a base grid config (columns + event handlers, no stateStoring/toolbar).
     * Called in ngOnInit so the grid renders with correct columns on the very first load,
     * before ngAfterViewInit can create the GridHelper and build the full config.
     */
    private getBaseRatingHistoryGridConfig(): TipGridConfig<SupplierRatingDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.smRatingHistoryGridContainer, true);
        gridConfig['columns'] = this.smRatingHistoryService.getListGridColumns(this.lang());
        gridConfig['editing'] = {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = {
            'mode': 'virtual'
        };
        return gridConfig;
    }

    loadRatingHistoryGrid(): void {
        let params = {
            "supplier":                 this.domain.currentSupplierNumber,
            "siteCode":                 this.domain.getCurrentSiteCode(),
            "businessUnit":             this.domain.supplierBusinessUnit,
            "securityGroups":           this.userData.securityGroups,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        // TODO this is not the _correct_ value for manageSupplierBySiteCode, it needs to be for the supplierBusinessUnit,
        //    not the user business unit
        this.smRatingHistoryService.getSMRatingHistoryData(params)
            .subscribe(data => {
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.lang()[data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.clickedOk();
                    });
                } else {
                    this.smRatingHistoryGridData.set(data.supplierRatingList);
                    // this.smPwadmin = data.smPwadmin;
                    // this.domain.setSmPwadmin(this.smPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    clickedOk(): void {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    switchDetailView(): void {
        this.showRatingHistoryDetailView = !this.showRatingHistoryDetailView;
        if (this.showRatingHistoryDetailView == true) {
            this.loadSMCurrentRatingData();
        }
    }

    getSortableOptionsProperties(viewName: string): TipUiSortableOptions {
        return {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    this.updateSmRatingHist();
                }
                this.updating = false;
            }
        };
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions(): void {
        this.sortableOptionsSMDrawer = this.getSortableOptionsProperties("adminDrawerView");
        this.sortableOptionsHistoryHeaderView = this.getSortableOptionsProperties("historyHeader");
        this.sortableOptionsIndividualView = this.getSortableOptionsProperties("individualView");
        this.sortableOptionsRatingOverallView = this.getSortableOptionsProperties("ratingOverall");
        this.sortableOptionsRatingDeliveryView = this.getSortableOptionsProperties("ratingDelivery");
        this.sortableOptionsRatingQualityView = this.getSortableOptionsProperties("ratingQuality");
        this.sortableOptionsRiDeliveryPiecesView = this.getSortableOptionsProperties("riDeliveryPieces");
        this.sortableOptionsRiDeliveryLotsView = this.getSortableOptionsProperties("riDeliveryLots");
        this.sortableOptionsRiQualityPiecesView = this.getSortableOptionsProperties("riQualityPieces");
        this.sortableOptionsRiQualityLotsView = this.getSortableOptionsProperties("riQualityLots");
        this.sortableOptionsNcRatingView = this.getSortableOptionsProperties("NcRating");
        this.sortableOptionsCaRatingView = this.getSortableOptionsProperties("CaRating");
        this.sortableOptionsPoQuantityView = this.getSortableOptionsProperties("poRatingQty");
        this.sortableOptionsPoPercentageView = this.getSortableOptionsProperties("poRatingPct");
    }

    updateSmRatingHist(): void {
        // No Nothing. Added to complete generic Structure.
    }

    assignViewDataSources(historyHeader: TipQaUiElement[], individualView: TipQaUiElement[], ratingOverall: TipQaUiElement[], 
        ratingDelivery: TipQaUiElement[], ratingQuality: TipQaUiElement[], riDeliveryPieces: TipQaUiElement[], riDeliveryLots: TipQaUiElement[], 
        riQualityPieces: TipQaUiElement[], riQualityLots: TipQaUiElement[], ncRating: TipQaUiElement[], caRating: TipQaUiElement[], poRatingQty: TipQaUiElement[], 
        poRatingPct: TipQaUiElement[], adminDrawerView: TipQaUiElement[]): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(historyHeader);    // non-collapsed
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(individualView);   // Blended - Rating Last Calculated
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingOverall);    // Blended - Overall column
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingDelivery);   // Blended - Delivery column
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ratingQuality);    // Blended - Quality column
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(riDeliveryPieces); // Receiving?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(riDeliveryLots);   // Receiving?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(riQualityPieces);  // Receiving?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(riQualityLots);    // Receiving?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(ncRating);         // NC/CA?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(caRating);         // NC/CA?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(poRatingQty);      // PO?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(poRatingPct);      // PO?
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(adminDrawerView);  // empty
    }

    loadUILayoutRatingHist(): void {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.historyHeader(), this.individualView(), this.ratingOverall(), this.ratingDelivery(), this.ratingQuality(), this.riDeliveryPieces(), this.riDeliveryLots(), this.riQualityPieces(), this.riQualityLots(), this.ncRating(), this.caRating(), this.poRatingQty(), this.poRatingPct(), this.adminDrawerView() ];
        this.lookUp = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
    }

    loadSMCurrentRatingData(): void {
        this.loadUILayoutRatingHist();
        this.assignViewDataSources(this.historyHeader(), this.individualView(), this.ratingOverall(), this.ratingDelivery(), this.ratingQuality(), this.riDeliveryPieces(), this.riDeliveryLots(), this.riQualityPieces(), this.riQualityLots(), this.ncRating(), this.caRating(), this.poRatingQty(), this.poRatingPct(), this.adminDrawerView());
    }

    defaultUiFields(): void {
        this.adminDrawerView.set([

        ]);
        this.historyHeader.set([
            {
                "id":             "siteCode",
                "elementType":    "input",
                "displayLabelID": "SITE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "siteCode",
            },
            {
                "id":             "ratingMonth",
                "elementType":    "input",
                "displayLabelID": "RATING_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ratingMonth",
            },
            {
                "id":             "ratingYear",
                "elementType":    "input",
                "displayLabelID": "RATING_YEAR",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ratingYear",
            },
            {
                "id":             "riActivity",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riActivity",
            },
            {
                "id":             "riQualityActivity",
                "elementType":    "input",
                "displayLabelID": "QUALITY_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riQualityActivity",
            },
            {
                "id":             "ncActivity",
                "elementType":    "input",
                "displayLabelID": "NC_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ncActivity",
            },
            {
                "id":             "poActivity",
                "elementType":    "input",
                "displayLabelID": "PO_ACTIVITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poActivity",
            }
        ]);

        this.individualView.set([
            {
                "id":             "riQuality",
                "elementType":    "input",
                "displayLabelID": "RI_QUALITY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riQuality",
            },
            {
                "id":             "riDelivery",
                "elementType":    "input",
                "displayLabelID": "RI_DELIVERY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riDelivery",
            },
            {
                "id":             "poDelivery",
                "elementType":    "input",
                "displayLabelID": "PO_DELIVERY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poDelivery",
            },
            {
                "id":             "dpmo",
                "elementType":    "input",
                "displayLabelID": "DPM_OVERALL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "dpmo",
            },
            {
                "id":             "ncOverallFinal",
                "elementType":    "input",
                "displayLabelID": "FINAL_NC_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ncOverallFinal",
            },
            {
                "id":             "caRate",
                "elementType":    "input",
                "displayLabelID": "CA_FINAL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "caRate",
            },
            {
                "id":             "qmiOverall",
                "elementType":    "input",
                "displayLabelID": "QMI_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "qmiOverall",
            }
        ]);

        this.ratingOverall.set([
            {

                "id":             "overall1Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "overall1Month",
            },
            {
                "id":             "overall3Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "overall3Month",
            },
            {
                "id":             "overall6Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "overall6Month",
            },
            {
                "id":             "overall12Month",
                "elementType":    "input",
                "displayLabelID": "OVERALL_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "overall12Month",
            }
        ]);

        this.ratingDelivery.set([
            {
                "id":             "delivery1Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "delivery1Month",
            },
            {
                "id":             "delivery3Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "delivery3Month",
            },
            {
                "id":             "delivery6Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "delivery6Month",
            },
            {
                "id":             "delivery12Month",
                "elementType":    "input",
                "displayLabelID": "DELIVERY_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "delivery12Month",
            }
        ]);

        this.ratingQuality.set([
            {
                "id":             "quality1Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_1_MONTH",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "quality1Month",
            },
            {
                "id":             "quality3Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_3_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "quality3Month",
            },
            {
                "id":             "quality6Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_6_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "quality6Month",
            },
            {
                "id":             "quality12Month",
                "elementType":    "input",
                "displayLabelID": "QUALITY_12_MONTH_AVG",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "quality12Month",
            }
        ]);

        this.riDeliveryPieces.set([
            {
                "id":             "piecesTotal",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesTotal",
            },
            {
                "id":             "piecesEarly",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesEarly",
            },
            {
                "id":             "piecesLate",
                "elementType":    "input",
                "displayLabelID": "PIECES_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesLate",
            },
            {
                "id":             "qtyPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "qtyPercentEarly",
            },
            {
                "id":             "qtyPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "qtyPercentLate",
            },
            {
                "id":             "qtyPercentOnTime",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_RECEIVED_ONTIME",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "qtyPercentOnTime",
            },
            {
                "id":             "riDelivery",
                "elementType":    "input",
                "displayLabelID": "RI_DELIVERY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riDelivery",
            }
        ]);

        this.riDeliveryLots.set([
            {
                "id":             "lotTotal",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotTotal",
            },
            {
                "id":             "lotEarly",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotEarly",
            },
            {
                "id":             "lotLate",
                "elementType":    "input",
                "displayLabelID": "LOTS_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotLate",
            },
            {
                "id":             "lotPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotPercentEarly",
            },
            {
                "id":             "lotPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotPercentLate",
            },
            {
                "id":             "lotPercentOnTime",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_RECEIVED_ONTIME",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotPercentOnTime",
            }
        ]);

        this.riQualityPieces.set([
            {
                "id":             "piecesAccept",
                "elementType":    "input",
                "displayLabelID": "PIECES_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesAccept",
            },
            {
                "id":             "piecesReject",
                "elementType":    "input",
                "displayLabelID": "PIECES_REJECTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesReject",
            },
            {
                "id":             "piecesPercentAccept",
                "elementType":    "input",
                "displayLabelID": "PCT_PIECES_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "piecesPercentAccept",
            }
        ]);

        this.riQualityLots.set([
            {
                "id":             "lotAccept",
                "elementType":    "input",
                "displayLabelID": "LOTS_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotAccept",
            },
            {
                "id":             "lotReject",
                "elementType":    "input",
                "displayLabelID": "LOTS_REJECTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotReject",
            },
            {
                "id":             "lotPercentAccept",
                "elementType":    "input",
                "displayLabelID": "PCT_LOTS_ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "lotPercentAccept",
            },
            {
                "id":             "riQuality",
                "elementType":    "input",
                "displayLabelID": "RI_QUALITY_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "riQuality",
            },
            {
                "id":             "dpmo",
                "elementType":    "input",
                "displayLabelID": "DPM_OVERALL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "dpmo",
            }
        ]);

        this.ncRating.set([
            {
                "id":             "ncOverallLots",
                "elementType":    "input",
                "displayLabelID": "LOTS_RATED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ncOverallLots",
            },
            {
                "id":             "ncOverallPieces",
                "elementType":    "input",
                "displayLabelID": "PIECES_RATED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ncOverallPieces",
            },
            {
                "id":             "ncOverallFinal",
                "elementType":    "input",
                "displayLabelID": "FINAL_NC_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "ncOverallFinal",
            }
        ]);

        this.caRating.set([
            {
                "id":             "caTotal",
                "elementType":    "input",
                "displayLabelID": "NUMBER_ISSUED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "caTotal",
            },
            {
                "id":             "caLateResponse",
                "elementType":    "input",
                "displayLabelID": "LATE_RESPONSES",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "caLateResponse",
            },
            {
                "id":             "caLateAction",
                "elementType":    "input",
                "displayLabelID": "LATE_ACTIONS",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "caLateAction",
            },
            {
                "id":             "caRate",
                "elementType":    "input",
                "displayLabelID": "CA_FINAL_RATING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "caRate",
            }
        ]);

        this.poRatingQty.set([
            {
                "id":             "poQtyOrdered",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_ORDERED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poQtyOrdered",
            },
            {
                "id":             "poQtyReceived",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_RECEIVED",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poQtyReceived",
            },
            {
                "id":             "poQtyOutstanding",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_OUTSTANDING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poQtyOutstanding",
            },
            {
                "id":             "poQtyEarly",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poQtyEarly",
            },
            {
                "id":             "poQtyLate",
                "elementType":    "input",
                "displayLabelID": "QUANTITY_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poQtyLate",
            }
        ]);

        this.poRatingPct.set([
            {
                "id":             "poPercentOutstanding",
                "elementType":    "input",
                "displayLabelID": "PCT_OUTSTANDING",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poPercentOutstanding",
            },
            {
                "id":             "poPercentEarly",
                "elementType":    "input",
                "displayLabelID": "PCT_EARLY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poPercentEarly",
            },
            {
                "id":             "poPercentLate",
                "elementType":    "input",
                "displayLabelID": "PCT_LATE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poPercentLate",
            },
            {
                "id":             "poDelivery",
                "elementType":    "input",
                "displayLabelID": "PO_DELIVERY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource": this.currentRating,
                "bindValue":      "poDelivery",
            }
        ]);
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(): void {
        this.isSmRatingViewOnly = true;
        this.gridCanEdit = false;
    }
}