'use strict';
import * as lodash from 'lodash';
import moment from 'moment';
import { AfterViewInit, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, ChangeDetectionStrategy, signal, effect, viewChild, viewChildren} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { GtMasterService } from "../gtMaster.service";
import { GtMasterIdentificationService } from "./gtMasterIdentification.service";
import { GtMasterDomain, StroageType } from "../gtMaster.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { DataSegmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { SaveLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCategoryRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { GWarehouse } from 'src/sm_client/app/common/dataservice/domain/gWarehouse.model';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipValidationTypeInfoComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component';

@Component({
    selector: 'gt-master-identification',
    templateUrl: './gtMasterIdentification.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        PartNumberFindFormComponent,
        ManufacturerFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        DepartmentFindFormComponent,
        LocationFindFormComponent,
        SkillLevelFindFormComponent,
        LoginIdFindFormComponent,
        DataSegmentFindFormComponent,
        PoNumberFindFormComponent,
        WarehouseFindFormComponent,
        TipValidationTypeInfoComponent
    ]
})
export class GtMasterIdentificationComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    stateName: string;
    dataLoading: boolean;
    creationInitiated: boolean;
    currentScreenName: string;
    tabViewOnly: boolean;
    receiving: boolean;
    oldPartNumber: string;
    readonly criticalView = signal<TipQaUiElement[]>([]);
    readonly poDetailView = signal<TipQaUiElement[]>([]);
    readonly contractView = signal<TipQaUiElement[]>([]);
    readonly inventoryView = signal<TipQaUiElement[]>([]);
    readonly commentsView = signal<TipQaUiElement[]>([]);
    readonly revisionHistoryView = signal<TipQaUiElement[]>([]);
    sortableOptionsGTDrawer: TipUiSortableOptions;
    sortableOptionsCriticalView: TipUiSortableOptions;
    sortableOptionsPoDetailView: TipUiSortableOptions;
    sortableOptionsContractView: TipUiSortableOptions;
    sortableOptionsInventoryView: TipUiSortableOptions;
    sortableOptionsCommentsView: TipUiSortableOptions;
    sortableOptionsRevisionHistoryView: TipUiSortableOptions;
    commentAttachSettings: TipAttachmentSettings;
    isStatusViewOnly: boolean;
    focusId: string;
    validData: boolean;
    goingToStateWithoutSaving: string;
    gtLabelVersion: any;
    API_BASE_URL: any;
    isToolNumDisabled: boolean;

    adminUiDrawer = viewChild.required<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    elementComponentList = viewChildren<TipQaUiSignalComponent>(TipQaUiSignalComponent);

    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    manufacturerFindFormRef = viewChild<ManufacturerFindFormComponent>(ManufacturerFindFormComponent);
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();

    contractFindFormRef = viewChild<ContractFindFormComponent>(ContractFindFormComponent);
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();

    customerFindFormRef = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();

    departmentFindFormRef = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();

    locationFindFormRef = viewChild<LocationFindFormComponent>(LocationFindFormComponent);
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();

    skillLevelFindFormRef = viewChild<SkillLevelFindFormComponent>(SkillLevelFindFormComponent);
    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();

    loginIdFindFormRef = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();

    dataSegmentFindFormRef = viewChild<DataSegmentFindFormComponent>(DataSegmentFindFormComponent);
    dataSegmentFindForm = new LazyLoadedChildHelper<DataSegmentFindFormComponent>();

    poNumberFindFormRef = viewChild<PoNumberFindFormComponent>(PoNumberFindFormComponent);
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();

    warehouseFindFormRef = viewChild<WarehouseFindFormComponent>(WarehouseFindFormComponent);
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();

    constructor(private gtMasterIdentificationService: GtMasterIdentificationService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterIdentification", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.partNumberFindFormRef();
            if (component) {
                this.partNumberFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.manufacturerFindFormRef();
            if (component) {
                this.manufacturerFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.contractFindFormRef();
            if (component) {
                this.contractFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.customerFindFormRef();
            if (component) {
                this.customerFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.departmentFindFormRef();
            if (component) {
                this.departmentFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.locationFindFormRef();
            if (component) {
                this.locationFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.skillLevelFindFormRef();
            if (component) {
                this.skillLevelFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.loginIdFindFormRef();
            if (component) {
                this.loginIdFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.dataSegmentFindFormRef();
            if (component) {
                this.dataSegmentFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.poNumberFindFormRef();
            if (component) {
                this.poNumberFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.warehouseFindFormRef();
            if (component) {
                this.warehouseFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.dataLoading = false;
        this.creationInitiated = this.tipSharedService.navigationService.getCurrentParams().creationInitiated;
        this.currentScreenName = 'gtMasterIdentification';
        this.tabViewOnly = !this.doesUserHaveEditAccessOnTab("GTtsFormView232");
        if (this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig')) {
            this.isFromGtMasterUIConfig = true;
            this.domain.initialize();
            this.gtType = this.gtTypeDomain.gtType;
            this.setLanguageFromUiConfiguration();
        } else {
            this.gtType = this.domain.gtType || {};
            this.isFromGtMasterUIConfig = false;
        }

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        } );
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        } );

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SELECTED_ROW_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        } );

        this.subscribeToEventQueueService(this.gtTypeDomain, 'RECORD_CHANGED', () => {
            this.navigateWithReload(this.stateName, {});
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'SAVE_CONFIGURATION', () => {
            this.saveConfiguration();
        } );
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.populateCodes();
            this.formatDate();
            this.initAttachmentBars();
            this.loadUILayoutOfIdentification();
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.navigateWithReload(this.stateName, {});
        } );
        
        this.subscribeToEventQueueService(this.domain, 'GT_MASTER_PRINT_LABELS', () => {
            this.fetchLabels();
        });

        this.subscribeToEventQueueService(this.gtTypeDomain, 'UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, 'DATA_MODIFIED', () => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.stateName, {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        if (this.isFromGtMasterUIConfig && this.userData.isWebAdmin) {
            this.setLanguageFromUiConfiguration();
            this.adminUiDrawer().handleAdminUIPaneOpenClose("GTMasterIdentificationParentId", false);
        }
        this.activate();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "gtTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    activate() {
        super.activate();
        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.domain.gtMaster = lodash.cloneDeep(this.domain.currentSelectedRecord());
            this.oldPartNumber = this.domain.gtMaster.partNumber;
        } else if (this.domain.newRecord() == true && (!this.domain.gtMaster || !this.domain.gtMaster.isInitilized)) {
            this.domain.gtMaster = {} as any;
            this.oldPartNumber = "";
        }

        this.domain.gtMaster.storageTypeList = this.getStorageTypeList();
        this.assignDescriptionListToGtMaster();
        this.initAttachmentBars();
        this.getGtType().then(() => {
            this.initUISortingOptions();
            this.loadGtMasterIdentificationData();
        });
    }

    /* initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsGTDrawer = {
            "stop":        () => {
                let logEntry = this.GTDrawerView.map((i) => {
                    return i.id;
                }).join(', ');
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
            }
        };

        this.sortableOptionsCriticalView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsPoDetailView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.poDetailView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsContractView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.contractView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsInventoryView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.inventoryView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsCommentsView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.commentsView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        this.sortableOptionsRevisionHistoryView = {
            "stop":        () => {
                this.updateGtType();
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.revisionHistoryView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateGtType();
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };

        if (!this.userData.isWebAdmin || !this.isFromGtMasterUIConfig || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
            this.sortableOptionsGTDrawer = {
                "disabled": true};
            this.sortableOptionsCriticalView = {
                "disabled": true};
            this.sortableOptionsPoDetailView = {
                "disabled": true};
            this.sortableOptionsContractView = {
                "disabled": true};
            this.sortableOptionsInventoryView = {
                "disabled": true};
            this.sortableOptionsCommentsView = {
                "disabled": true};
            this.sortableOptionsRevisionHistoryView = {
                "disabled": true};
        }
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.gtMaster?.attachmentGrp || 0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachSettings );
    }

    saveData() {
        if (this.validateRequiredFields()) {
            this.saveGtMasterDataToDb();
        }
    }

    updateViews() {
        // TODO: Fix hlog usage - $log.info('updateViews');
        this.dataLoading = true;
        this.formatDate();
        this.loadCommentData();
        this.domain.gtMasterOrig = lodash.cloneDeep(this.domain.gtMaster);
        this.assignViewDataSources(this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView());
        this.commentAttachSettings.attachmentGrp = this.domain.gtMaster.attachmentGrp;
        setTimeout(() => {
            this.dataLoading = false;
        }, 250);
    }

    cancelData() {
        this.domain.gtMaster = lodash.cloneDeep(this.domain.gtMasterOrig);
        this.domain.isGtMasterUpdating = false;
        this.domain.newRecord.set(false);
        this.updateViews();
        // super.navigateToPage('chlist');
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        let combinedArrayOfAllSection = [ this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView() ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        this.commentAttachSettings.isViewOnly = true;
        if (this.domain.gtMaster.message) {
            this.showWarningMessGTMasterIdentification(this.domain.gtMaster.message);
        }
    }

    setIsStatusViewOnly(disabled: boolean) {
        this.isStatusViewOnly = disabled;
        if (this.isStatusViewOnly) {
            if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                super.unlockGtMaster(this.domain.gtMaster.toolNum);
            }
        }
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.domain.gtMaster);
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    isElementValid(element: TipQaUiElement) {
        // TODO: Fix hlog usage - $log.info("isElementValid --> " + element);

        if (element.isRequired &&
            ((element.isCustomElement && isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && (this.domain.gtMaster[element.id] == null || this.domain.gtMaster[element.id] == '')) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.domain.gtMaster[element.bindValue] == undefined || this.domain.gtMaster[element.bindValue] <= 0)) ||
                        (typeof element.minimum === 'number' && this.domain.gtMaster[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", this.lang()[element.displayLabelID] || element.label);
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";
        this.criticalView().forEach((element) => {
            this.isElementValid(element);
        });

        this.poDetailView().forEach((element) => {
            this.isElementValid(element);
        });

        this.inventoryView().forEach((element) => {
            this.isElementValid(element);
        });

        this.contractView().forEach((element) => {
            this.isElementValid(element);
        });

        this.commentsView().forEach((element) => {
            this.isElementValid(element);
        });

        this.revisionHistoryView().forEach((element) => {
            this.isElementValid(element);
        });

        if (this.domain.gtMaster.location && this.domain.gtMaster.useAssetStockLocRel && this.validData) {
            let isValidStockRoom = false;
            this.domain.gtMaster.gtLocations.forEach(row => {
                if (row.location === this.domain.gtMaster.location ) {
                    isValidStockRoom = true;
                }
            });
            if (!isValidStockRoom) {
                let warningMsg = this.lang().LOCATION_RELATION_INVALID;
                this.warningMessage = warningMsg.replace('(%1)', this.domain.gtMaster.toolNum);
            }
            this.validData = isValidStockRoom;
        }

        if (!this.validData) {
            this.showWarningMessGTMasterIdentification(this.warningMessage);
            return false;
        }

        if (!this.domain.gtMaster.toolNum) {
            this.lookUpUIElementById.get("toolNum").drawRedBorder = true;
            this.lookUpUIElementById.get("toolNum").drawRedBorder = true;
            this.focusId = 'toolNum';
            this.showWarningMessGTMasterIdentification("TOOL_NUM_REQUIRED");
            return false;
        } else {
            this.lookUpUIElementById.get("toolNum").drawRedBorder = false;
        }

        return true;
    }

    loadCommentData() {
        if ( this.domain.gtMaster && this.domain.gtMaster.gtMasterMtsn > 0 && this.domain.gtMaster.gtMasterMtsn != this.domain.gtMaster.gtMasterMtsnLoaded ) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "GT",
                "rStatus":      this.domain.gtMaster.rstatus,
                "mtsn":         this.domain.gtMaster.gtMasterMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.gtMasterIdentificationService.getMemo(memoRequestDto)
                    .subscribe(data => {
                        this.domain.gtMaster.commentText = data.text;
                        this.domain.gtMaster.gtMasterMtsnLoaded = lodash.cloneDeep(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.commentText = "";
            }
        }
        if ( this.domain.gtMaster && this.domain.gtMaster.catalogMtsn > 0 && this.domain.gtMaster.catalogMtsn != this.domain.gtMaster.catalogMtsnLoaded ) {
            let memoRequestDto: MemoRequestDTO = {
                "moduleType":   "GT",
                "rStatus":      this.domain.gtMaster.rstatus,
                "mtsn":         this.domain.gtMaster.catalogMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.gtMasterIdentificationService.getMemo(memoRequestDto)
                    .subscribe(data => {
                        this.domain.gtMaster.catalogText = data.text;
                        this.domain.gtMaster.catalogMtsnLoaded = lodash.cloneDeep(memoRequestDto.mtsn);
                    });
            } else {
                this.domain.gtMaster.catalogText = "";
            }
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutOfIdentification() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let gtType = this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig') ? this.gtTypeDomain.gtType : this.gtType;
            let params: LoadLayoutRequestDTO = {
                "loginId":      this.userData.loginId,
                "screenName":   this.currentScreenName,
                "typeCode":     gtType.gtype,
                "typeRev":      1,    //GT Master record is not tied to GT type hence use static value for saving UI layout
                "businessUnit": gtType.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && lodash.isString(result.layoutObject)) {
                    let uiLayoutObj = JSON.parse(result.layoutObject);
                    if (uiLayoutObj) {
                        // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.poDetailView, uiLayoutObj.contractView, uiLayoutObj.inventoryView, uiLayoutObj.adminDrawerView, uiLayoutObj.commentsView, uiLayoutObj.revisionHistoryView ]);
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView() ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.poDetailView) {
                            this.poDetailView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.poDetailView, this.poDetailView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.contractView) {
                            this.contractView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.contractView, this.contractView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.inventoryView) {
                            this.inventoryView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.inventoryView, this.inventoryView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.GTDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.GTDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.commentsView) {
                            this.commentsView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.commentsView, this.commentsView(), allSavedElements, allDefaultElements));
                        }
                        if (uiLayoutObj.revisionHistoryView) {
                            this.revisionHistoryView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.revisionHistoryView, this.revisionHistoryView(), allSavedElements, allDefaultElements));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info("using default UI Layout for screen:" + params.screenName + " type:" + this.gtType.gtype);
                    if (result && result.message) {
                        // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assignViewDataSources(this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView());
                let combinedArrayOfAllSection = [ this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
                this.setAccess();
                if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.domain.newRecord()) {
                    if (!this.getIsStatusViewOnly()) {
                        //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                        this.checkRecordLockStatus(this.domain.gtMaster.toolNum).then(data => {
                            if (!this.objectIsEmpty(data)) {
                                if (data.message) {
                                    this.showWarningMessGTMasterIdentification(data.message);
                                } else if (data.isLocked && this.domain.lockedByOther) {
                                    this.setScreenViewOnly();
                                    if (data.lockedBy != this.userData.loginId) {
                                        this.warningMessage = this.generateRecordLockInfoMessage(data);
                                        this.showWarningMessGTMasterIdentification(this.warningMessage);
                                    }
                                } else {
                                    if (this.notificationService) {
                                        this.manageSubscription("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                    }
                                }
                            }
                        });
                    }
                }
                this.enableDisableFields();
                $('#commentText').attr('contenteditable', `${!this.lookUpUIElementById.get("commentText").isReadOnly}`);
                $('#catalogText').attr('contenteditable', `${!this.lookUpUIElementById.get("catalogText").isReadOnly}`);
                if (this.isFromGtMasterUIConfig) {
                    this.uiConfigSetup(); //Only for GtType maintenance
                    if (!this.isWebAdminAndFromUiConfig() || !this.gtTypeDomain || this.gtTypeDomain.screenIsViewOnly) {
                        uiLayoutUtils.disableValidationIcons(this.criticalView());
                        uiLayoutUtils.disableValidationIcons(this.poDetailView());
                        uiLayoutUtils.disableValidationIcons(this.contractView());
                        uiLayoutUtils.disableValidationIcons(this.inventoryView());
                        uiLayoutUtils.disableValidationIcons(this.GTDrawerView);
                        uiLayoutUtils.disableValidationIcons(this.commentsView());
                        uiLayoutUtils.disableValidationIcons(this.revisionHistoryView());
                    }
                }
                // Call updateViews() immediately so the initial render has correct data regardless of which branch is taken
                this.updateViews();

                // Create new attachmentSettings objects so wrapper detects changes
                [this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.commentsView(), this.revisionHistoryView()].forEach(view => {
                    view.forEach(el => {
                        if (el.attachmentSettings) {
                            el.attachmentSettings = { ...el.attachmentSettings };
                        }
                    });
                });

                // Force view signals to emit new values after attachmentSettings are updated
                this.criticalView.set([...this.criticalView()]);
                this.poDetailView.set([...this.poDetailView()]);
                this.contractView.set([...this.contractView()]);
                this.inventoryView.set([...this.inventoryView()]);
                this.commentsView.set([...this.commentsView()]);
                this.revisionHistoryView.set([...this.revisionHistoryView()]);

                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.domain.commentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "commentText");
                const customDataSub = this.loadCustomElementsData();
                if (customDataSub) {
                    customDataSub.add(() => {
                        // Re-apply after custom data is loaded to reflect fetched attachment group values
                        this.updateViews();
                        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                        this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                        this.domain.commentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "commentText");
                        // Manually trigger attachment bar refresh after data is loaded
                        // Use setTimeout(0) to defer to next tick, allowing Angular to complete current cycle
                        setTimeout(() => {
                            this.refreshAllAttachmentBars();
                            // Force immediate synchronous CD on tip-qa-ui components to propagate
                            // the new attachmentSettings reference to TipAttachmentBarComponent
                            this.elementComponentList().forEach(component => {
                                if (component.getElement().elementType.startsWith("attachmentbar")) {
                                    component['cdr'].detectChanges();
                                }
                            });
                        }, 0);
                    });
                } else {
                    // No custom data to load (new record or no custom elements)
                    // updateViews() already called above; refresh attachment bars to ensure OnPush CD fires
                    setTimeout(() => {
                        this.refreshAllAttachmentBars();
                        this.elementComponentList().forEach(component => {
                            if (component.getElement().elementType.startsWith("attachmentbar")) {
                                component['cdr'].detectChanges();
                            }
                        });
                    }, 0);
                }
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                this.domain.commentAttachment =  uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "commentText");

                // Trigger change detection after data is loaded (signals handle this automatically)
                this.domain.refreshDataSource.update(val => val + 1);
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.poDetailView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.contractView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.inventoryView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentsView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.revisionHistoryView().forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /**
     * Manually refresh all attachment bars after custom data is loaded.
     * This forces attachment bars to reload with the updated attachmentGrp values by creating
     * new attachmentSettings object references on the view elements.
     * This triggers Angular's input binding change detection.
     */
    refreshAllAttachmentBars() {
        [this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.commentsView(), this.revisionHistoryView()].forEach(view => {
            if (view) {
                view.forEach(element => {
                    if (element.elementType && element.elementType.startsWith("attachmentbar") && element.attachmentSettings) {
                        element.attachmentSettings = { ...element.attachmentSettings };
                        const lookupEl = this.lookUpUIElementById ? this.lookUpUIElementById.get(element.elementId) : null;
                        if (lookupEl) {
                            lookupEl.attachmentSettings = element.attachmentSettings;
                        }
                    }
                });
            }
        });
    }

    setAccess() {
        if (this.isFromGtMasterUIConfig) {
            this.setScreenViewOnly();
        } else {
            if (this.tabViewOnly || this.domain.isGtMasterRecReadOnly()) {
                this.setScreenViewOnly();
            }
        }
    }

    /** Set element state based on CH type */
    setElementState(element: string, readOnlyValue: string, validateValue: string, forceRequired: string) {
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = this.tabViewOnly;
        }
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccess;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.GTDrawerView.length; i++) {
                let hiddenElement = this.GTDrawerView[i];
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
                this.criticalView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.poDetailView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.contractView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.inventoryView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.GTDrawerView.push(elmentToMove);
                this.commentsView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.revisionHistoryView.update(view => view.filter(function (el) {
                    return el.id != element;
                }));
                this.lookUpUIElementById.set(elmentToMove.id, elmentToMove);
            }
        }
    }

    enableDisableFields() {
        let gtType: any = {};
        let gtPwadmin =  this.userData.gtData.gtPwadmin || {};
        let isContractFieldsReadonly = gtPwadmin.editContractFields == 'T' ? 'F' : 'T';
        let isInventoryFieldsReadonly = gtPwadmin.editInventoryFields == 'T' ? 'F' : 'T';
        if (this.gtTypeDomain && this.tipSharedService.stateInfoService.getCurrentState().includes('gttypeuiconfig')) {
            gtType = this.gtTypeDomain.gtType;
        } else {
            gtType = this.gtType;
        }
        if (this.domain.newRecord()) {
            let isToolReadyOnly = (gtType && gtType.autoSequenceToolnumbers == "T" && gtType.forceAutoSequenceUse == "T") ? "T" : "F";
            this.setElementState("toolNum", isToolReadyOnly, "O", "T");
        } else {
            this.setElementState("toolNum", "T", "O", "T");
        }
        this.setElementState("location", "F", gtType.locValidate, "F");
        this.setElementState("category", "F", gtType.categoryValidate, "F");
        this.setElementState("fedSupplyCode", "F", gtType.fedSupplyCodeValidate, "F");
        this.setElementState("fedSupplyClass", "F", gtType.fedSupplyClassValidate, "F");
        this.setElementState("manufacturer", "F", gtType.manufacturerValidate, "F");
        this.setElementState("toolClass", "F", gtType.toolClassValidate, gtType.requireToolClass);
        this.setElementState("poNumber", "F", gtType.poValidate, "F");
        this.setElementState("lineNumber", "F", gtType.poValidate, "F");
        this.setElementState("partNumber", "F", gtType.pnValidate, "F");
        this.setElementState("warehouse", gtType.lockWarehouse, gtType.warehouseValidate, "F");

        this.setElementState("owningDepartment", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDoc", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningOrganization", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractPostDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("contractAuthDate", isContractFieldsReadonly, "O", "F");
        this.setElementState("owningContract", (isContractFieldsReadonly == 'T' || gtType.editContract == 'F') ? 'T' : 'F', gtType.contractValidate, "F");
        this.setElementState("invDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invPostDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDoc", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invRefDocDate", isInventoryFieldsReadonly, "O", "F");
        this.setElementState("invLastAccounted", gtPwadmin.allowEditInvLastAccounted == 'T' ? 'F' : 'T', "O", "F");
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for GtType setup, it doesn't update the actual value in GtType object. So we have to manualy update the GtType in domain object */
    updateGtType() {
        if (this.gtTypeDomain && this.gtTypeDomain.screenIsViewOnly == false) {
            this.updateCustomElementValidations();
            this.gtTypeDomain.gtType.locValidate = this.lookUpUIElementById.get("location").validationType;
            this.gtTypeDomain.gtType.categoryValidate = this.lookUpUIElementById.get("category").validationType;
            this.gtTypeDomain.gtType.pnValidate = this.lookUpUIElementById.get("partNumber").validationType;
            this.gtTypeDomain.gtType.fedSupplyCodeValidate = this.lookUpUIElementById.get("fedSupplyCode").validationType;
            this.gtTypeDomain.gtType.fedSupplyClassValidate = this.lookUpUIElementById.get("fedSupplyClass").validationType;
            this.gtTypeDomain.gtType.manufacturerValidate = this.lookUpUIElementById.get("manufacturer").validationType;
            this.gtTypeDomain.gtType.toolClassValidate = this.lookUpUIElementById.get("toolClass").validationType;
            this.gtTypeDomain.gtType.requireToolClass = this.lookUpUIElementById.get("toolClass").forceRequired ? "T" : "F";
            this.gtTypeDomain.gtType.poValidate = this.lookUpUIElementById.get("poNumber").validationType;
            this.gtTypeDomain.gtType.warehouseValidate = this.lookUpUIElementById.get("warehouse").validationType;
            this.gtTypeDomain.gtType.lockWarehouse = this.lookUpUIElementById.get("warehouse").isLocked ? "T" : "F";

            this.gtTypeDomain.setRecordEdited();
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the gtType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.poDetailView(), this.contractView(), this.inventoryView(), this.GTDrawerView, this.commentsView(), this.revisionHistoryView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateGtType.bind(this));
    }

    assignViewDataSources(criticalView: TipQaUiElement[], poDetailView: TipQaUiElement[], contractView: TipQaUiElement[], inventoryView: TipQaUiElement[], GTDrawerView: TipQaUiElement[], commentsView: TipQaUiElement[], revisionHistoryView: TipQaUiElement[]) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(criticalView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(contractView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(poDetailView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(inventoryView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(GTDrawerView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(commentsView);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(revisionHistoryView);
    }

    dataModified() {
        if (this.domain.gtMaster && this.domain.gtMaster.toolNum && !this.dataLoading && !this.getIsStatusViewOnly()) {
            this.domain.recordIsEdited();
            this.lockGtMasterRecord(this.domain.gtMaster.toolNum);
        }
    }

    defaultUiFields() {
        this.GTDrawerView = [

        ];

        this.criticalView.set([
            {
                "id":                      "gtype",
                "elementType":             "input",
                "displayLabelID":          "ASSET_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "isRequired":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "gtype",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               4,
                "helpdoc_key":             "GT_TYPE"
            },
            {
                "id":                      "stockRoom",
                "elementType":             "input",
                "displayLabelID":          "STOCK_ROOM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "isRequired":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "stockRoom",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               2,
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "custodian",
                "elementType":             "input",
                "displayLabelID":          "CUSTODIAN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "custodian",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "CUSTODIAN"
            },
            {
                "id":                      "toolNum",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               32,
                "helpdoc_key":             "ASSET_NUMBER"
            },
            {
                "id":                      "toolNumDesc",
                "elementType":             "inputWithOption",
                "displayLabelID":          "DESCRIPTION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolNumDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "optionValues":            "gtDescriptionList",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               40,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "gaugeIdentity",
                "elementType":             "input",
                "displayLabelID":          "TOOL_IDENTITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "gaugeIdentity",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "TOOL_IDENTITY"
            },
            {
                "id":                      "cmsNumber",
                "elementType":             "input",
                "displayLabelID":          "CMS_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "cmsNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               3,
                "helpdoc_key":             "CMS_NUMBER"
            },
            {
                "id":                      "testStationNum",
                "elementType":             "input",
                "displayLabelID":          "TEST_STATION_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "testStationNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               32,
                "helpdoc_key":             "TEST_STATION_NUMBER"
            },
            {
                "id":                      "natoStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATO_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "natoStockroomNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "NATO_STOCK_NUMBER"
            },
            {
                "id":                      "nationalStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "NATIONAL_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "nationalStockroomNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "N_STOCK_NUMBER"
            },
            {
                "id":                      "otherStockroomNumber",
                "elementType":             "input",
                "displayLabelID":          "OTHER_STOCK_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "otherStockroomNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20
            },
            {
                "id":                      "location",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "STOCK_ROOM_LOCATION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "gtLocations",
                "bindValue":               "location",
                "codePropertyName":        "location",
                "descriptionPropertyName": "locationDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "STOCK_ROOM_LOCATION"
            },
            {
                "id":                      "locationCmnts",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "LOCATION_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "locationCmnts",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               40,
                "helpdoc_key":             "LOCATION_COMMENTS"
            },
            {
                "id":                      "category",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_CATEGORY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "gtCategoryList",
                "bindValue":               "category",
                "codePropertyName":        "category",
                "descriptionPropertyName": "categoryDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_CATEGORY"
            },
            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "partNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openPartNumberFindForm.bind(this),
                "ngBlurEvent":             this.lookupPartNumber.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.partNumberDrillDownOpen.bind(this),
                "maxlength":               50,
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "partRevision",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "modelNum",
                "elementType":             "input",
                "displayLabelID":          "MODEL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "modelNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               50,
                "helpdoc_key":             "MODEL_NUMBER"
            },
            {
                "id":                      "rangeNum",
                "elementType":             "input",
                "displayLabelID":          "RANGE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "rangeNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               50
            },
            {
                "id":                      "subdivided",
                "elementType":             "input",
                "displayLabelID":          "SUBDIVIDED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "subdivided",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "SUBDIVIDED"
            },
            {
                "id":                      "accuracy",
                "elementType":             "input",
                "displayLabelID":          "ACCURACY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "accuracy",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               50,
                "helpdoc_key":             "ACCURACY"
            },
            {
                "id":                      "wearTolerrance",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "WEAR_TOLERANCE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "wearTolerrance",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "WEAR_TOLERANCE"
            },
            {
                "id":                      "fixedAssetNumber",
                "elementType":             "input",
                "displayLabelID":          "FIXED_ASSET_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "fixedAssetNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "FIXED_ASSET_NUMBER"
            },
            {
                "id":                      "firmwareRevision",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "FIRMWARE_REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "firmwareRevision",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "FIRMWARE_REVISION"
            },
            {
                "id":                      "gtStatusCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_STATUS",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "assetStatusList",
                "bindValue":               "gtStatusCode",
                "codePropertyName":        "gtStatusCode",
                "descriptionPropertyName": "statusDesc",
                "ngChangeEvent":           this.gtStatusCodeUpdated.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ASSET_STATUS"
            },
            {
                "id":                      "locationCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "locationCode",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openLocationCodeFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               60,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "dateService",
                "elementType":             "date",
                "displayLabelID":          "PLACED_IN_SERVICE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "dateService",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLACED_IN_SERVICE"
            },
            {
                "id":                      "technician",
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "GT_TECHNICIAN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "technician",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openLoginIdFindForm.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownTechnician.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               8,
                "helpdoc_key":             "GT_TECHNICIAN"
            },
            {
                "id":                      "skillLevel",
                "elementType":             "searchableinput",
                "displayLabelID":          "SKILL_LEVEL",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "skillLevel",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openSkillFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "SKILL_LEVEL"
            },
            {
                "id":                      "toolNumCost",
                "elementType":             "input",
                "displayLabelID":          "ASSET_NUMBER_COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolNumCost",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               15,
                "helpdoc_key":             "TOOL_NUMBER_COST"
            },
            {
                "id":                      "fedSupplyCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CODE",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "fedSupplyCodeList",
                "bindValue":               "fedSupplyCode",
                "codePropertyName":        "fedSupplyCode",
                "descriptionPropertyName": "fedSupplyCodeDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CODE"
            },
            {
                "id":                      "fedSupplyClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "FEDERAL_SUPPLY_CLASSIFICATION",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "fedSupplyClassificationList",
                "bindValue":               "fedSupplyClass",
                "codePropertyName":        "fedSupplyClass",
                "descriptionPropertyName": "fedSupplyClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FEDERAL_SUPPLY_CLASSIFICATION"
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "manufacturer",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openManufacturerFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               25,
                "helpdoc_key":             "MANUFACTURER"
            },
            {
                "id":                      "manufacturerSn",
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_SERIAL_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "manufacturerSn",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               40,
                "helpdoc_key":             "MANUFACTURER_SERIAL_NUM"
            },
            {
                "id":                      "environmentNum",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "ENVIRONMENT_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "environmentNum",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               7,
                "helpdoc_key":             "ENVIRONMENT_NUMBER"
            },
            {
                "id":                      "associatedTo",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "USED_ON",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "associatedTo",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "USED_ON"
            },
            {
                "id":                      "lastActivityDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_LAST_ACTIVE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "lastActivityDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_LAST_ACTIVITY"
            },
            {
                "id":                      "toolQuantity",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolQuantity",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            },
            {
                "id":                      "cost",
                "elementType":             "number",
                "displayLabelID":          "COST",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "cost",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST"
            },
            {
                "id":                      "delinqNoticeDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DELINQUENCY_NOTICE_SENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "delinqNoticeDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DELINQUENCY_NOTICE_SENT"
            },
            {
                "id":                      "delinqNoticeSent",
                "elementType":             "checkbox",
                "displayLabelID":          "DELINQUENCY_NOTICE_SENT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "delinqNoticeSent",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DELINQUENT_NOTICE_SENT_CB"
            },
            {
                "id":                      "extendedCost",
                "elementType":             "number",
                "displayLabelID":          "EXTENDED_COST",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "extendedCost",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "EXTENDED_COST"
            },
            {
                "id":                      "unitOfMeasure",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "unitOfMeasure",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               4,
                "helpdoc_key":             "UNIT_OF_MEASURE"
            },
            {
                "id":                      "weight",
                "elementType":             "input",
                "displayLabelID":          "WEIGHT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "weight",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "WEIGHT"
            },
            {
                "id":                      "toolClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "ASSET_CLASSIFICATION",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "assetClassificationList",
                "bindValue":               "toolClass",
                "codePropertyName":        "toolClass",
                "descriptionPropertyName": "toolClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "ASSET_CLASSIFICATION"
            },
            {
                "id":                      "loantype",
                "elementType":             "input",
                "displayLabelID":          "UK_MD_LOAN_TYPE",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "loantype",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               30,
                "helpdoc_key":             "UK_MD_LOAN_TYPE"
            },
            {
                "id":                      "industrialSecClass",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "INDUSTRIAL_SECURITY_CLASSIFICATION",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "securityClassificationList",
                "bindValue":               "industrialSecClass",
                "codePropertyName":        "industrialSecClass",
                "descriptionPropertyName": "industrialSecClassDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INDUSTRIAL_SECURITY_CLASSIFICATION"
            },
            {
                "id":                      "storageType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "STORAGE_TYPE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "dropdownselection":       "storageTypeList",
                "bindValue":               "storageType",
                "codePropertyName":        "storageType",
                "descriptionPropertyName": "storageTypeDesc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "STORAGE_TYPE"
            },
            {
                "id":                      "warehouse",
                "elementType":             "searchableinput",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "warehouse",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openWarehouseFindForm.bind(this),
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               8,
                "helpdoc_key":             "WAREHOUSE"
            }
    ]);

        this.poDetailView.set([
            {
                "id":                      "poNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "poNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openPoNumberFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "maxlength":               20,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "lineNumber",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "lineNumber",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               10,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "purchaseDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_PO",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "purchaseDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_PO"
            }
        ]);

        this.contractView.set([
            {
                "id":                      "owningContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_CONTRACT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningContract",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openContractFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               130,
                "helpdoc_key":             "OWNING_CONTRACT"
            },
            {
                "id":                      "owningDepartment",
                "elementType":             "searchableinput",
                "displayLabelID":          "OWNING_DEPARTMENT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningDepartment",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openDepartmentFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "OWNING_DEPARTMENT"
            },
            {
                "id":                      "contractAuthDoc",
                "elementType":             "input",
                "displayLabelID":          "AUTHORIZING_DOCUMENT_NUMBER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractAuthDoc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "AUTHORIZING_DOCUMENT_NUMBER"
            },
            {
                "id":                      "owningOrganization",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "owningOrganization",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.openCustomerFindForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.customerDrillDownOpen.bind(this),
                "maxlength":               30,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "contractPostDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_POST_DATE",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractPostDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CONTRACT_POSTED"
            },
            {
                "id":                      "contractAuthDate",
                "elementType":             "date",
                "displayLabelID":          "CONTRACT_AUTH_DATE",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "contractAuthDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            }
        ]);

        this.inventoryView.set([
            {
                "id":                      "invDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_OF_INVENTORY",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "ngClickEvent":            this.dateOfInventoryFieldClicked.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_INVENTORY"
            },
            {
                "id":                      "invPostDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_INVENTORY_POSTED",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invPostDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_INVENTORY_POSTED"
            },
            {
                "id":                      "invRefDoc",
                "elementType":             "input",
                "displayLabelID":          "INVENTORY_AUTHORIZING_DOCUMENT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invRefDoc",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "maxlength":               20,
                "helpdoc_key":             "INVENTORY_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invRefDocDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_AUTHORIZING_DOCUMENT",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invRefDocDate",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_OF_AUTHORIZING_DOCUMENT"
            },
            {
                "id":                      "invLastAccounted",
                "elementType":             "checkbox",
                "displayLabelID":          "ACCOUNT_DURING_LAST_INV",
                "isVisible":               this.gtType.maintScreen == 5,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "invLastAccounted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ACCOUNTED_FOR_DURING_LAST_INVENTORY"
            }
        ]);

        this.commentsView.set([
            {
                "id":                      "commentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "commentText",
                "attachmentSettings":      this.commentAttachSettings,
                "attachmentSaveEvent":     this.saveCommentAttachments.bind(this),
                "ngChangeEvent":           this.updateCommentText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "catalogText",
                "elementType":             "textarea",
                "displayLabelID":          "CATALOG",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   "col-xs-6 col-sm-6 col-md-6",
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "catalogText",
                "ngChangeEvent":           this.updateCatalogText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":           this.openZoomMemoForm.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATALOG"
            }
        ]);

        this.revisionHistoryView.set([
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "whoModified",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isDrilldown":             true,
                "drilldownClickEvent":     this.whoRevisedDrillDownOpen.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "dateModified",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "toolNumRev",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSource":              this.domain.gtMaster,
                "bindValue":               "toolNumRev",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            }
        ]);
        if (this.isFromGtMasterUIConfig && this.gtTypeDomain) {
            [ ...this.criticalView(),
                ...this.poDetailView(),
                ...this.contractView(),
                ...this.inventoryView(),
                ...this.commentsView(),
                ...this.revisionHistoryView()
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.gtTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.gtTypeDomain.screenIsViewOnly;
                    }
                });
        }
    }

    loadGtMasterIdentificationData() {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CH information to the UI: Fields, grids and the CH Objective attachment bar. */
    bindDataToScreen() {
        if (this.userData.restrictSupplier) {
            this.domain.gtMaster.businessUnit = this.userData.businessUnit;
            // this.getDefaultContacts(); Found no such method
        }
        if (this.domain.newRecord() && this.creationInitiated) {
            this.domain.gtMaster = {
                siteCodeList: [],
                businessUnit: this.userData.businessUnit,
                toolNum: this.getDefaultToolNum(),
                gtype: this.userData.gtData.gtype,
                stockRoom: this.userData.gtData.stockRoom,
                toolNumCost: 0,
                calIntOrExt: 'I',
                calUses: 0,
                totalNumUses: 0,
                useAsFreqAdj: 'F',
                gtStatusCode: 'NEW',
                useAsTstStation: 'F',
                isInitilized: true,
                storageTypeList: this.getStorageTypeList(),
                storageType: 'N/A'
            } as any;
            this.isToolNumDisabled = !this.isToolNumEditable();
            this.domain.headerToolNum = this.domain.gtMaster?.toolNum;
            //TODO - initialize if needed
            // this.setHeaderInfo( this.domain.gtMaster, this.parentScope );
        }
        this.populateCodes();
        this.formatDate();
        this.loadUILayoutOfIdentification();
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        const gt = this.domain.gtMaster;
        gt.lastActivityDate = frmtDateToDate(gt.lastActivityDate);
        gt.lastCalDate = frmtDateToDate(gt.lastCalDate);
        gt.calDueDate = frmtDateToDate(gt.calDueDate);
        gt.statusCodeDate = frmtDateToDate(gt.statusCodeDate);
        gt.delinqNoticeDate = frmtDateToDate(gt.delinqNoticeDate);
        gt.purchaseDate = frmtDateToDate(gt.purchaseDate);
        gt.freqChangeDate = frmtDateToDate(gt.freqChangeDate);
        gt.escCalibDate = frmtDateToDate(gt.escCalibDate);
        gt.escTransDate = frmtDateToDate(gt.escTransDate);
        gt.contractAuthDate = frmtDateToDate(gt.contractAuthDate);
        gt.contractPostDate = frmtDateToDate(gt.contractPostDate);
        gt.invDate = frmtDateToDate(gt.invDate);
        gt.invRefDocDate = frmtDateToDate(gt.invRefDocDate);
        gt.invPostDate = frmtDateToDate(gt.invPostDate);
        gt.dateService = frmtDateToDate(gt.dateService);
        gt.recalcCalStatusDate = frmtDateToDate(gt.recalcCalStatusDate);
        gt.dateConfirmed = frmtDateToDate(gt.dateConfirmed);
        this.domain.refreshDataSource.update(val => val + 1);
    }

    populateCodes() {
        if (!this.domain.gtMaster) {
            return;
        }
        if (!this.isFromGtMasterUIConfig) {
            this.getStockRoomLocationsList();
        }
        if (!this.domain.gtCategoryList) {
            let params: GtCategoryRequestDTO = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.gtMasterIdentificationService.listAssetCategory( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.showWarningMessGTMasterIdentification(data.message);
                    } else {
                        this.domain.gtCategoryList = data.gtCategoryList;
                        const sortedList = data.gtCategoryList.sort((a, b) => (a.category > b.category) ? 1 : -1);
                        this.domain.gtMaster.gtCategoryList = sortedList;
                    }
                } );
        } else {
            const sortedList = this.domain.gtCategoryList.sort((a, b) => (a.category > b.category) ? 1 : -1);
            this.domain.gtMaster.gtCategoryList = sortedList;
        }

        this.getAssetClassificationList();
        this.getSecurityClassificationList();
        this.getFedSupplyCodeList();
        this.getFedSupplyClassificationList();
        this.getAssetStatusList();
        this.assignDescriptionListToGtMaster();
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        this.updateRecordsToElementsRelation();
        let gtType = this.gtTypeDomain.gtType.gtype;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let poDetailView = uiLayoutUtils.getViewWithoutDataSources(this.poDetailView(), true);
        let contractView = uiLayoutUtils.getViewWithoutDataSources(this.contractView(), true);
        let inventoryView = uiLayoutUtils.getViewWithoutDataSources(this.inventoryView(), true);
        let GTDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.GTDrawerView, true);

        let uiLayout = { "criticalView": criticalView, "poDetailView": poDetailView, "contractView": contractView, "inventoryView": inventoryView, "adminDrawerView": GTDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout);
        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.currentScreenName,
            "typeCode":     gtType,
            "typeRev":      1,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.showWarningMessGTMasterIdentification(this.warningMessage);
            }
        });
    }

    getCurrentDBTime() {
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
            if (data.message) {
                this.showWarningMessGTMasterIdentification(data.message);
            } else {
                if (data.currentDate) {
                    return data.currentDate;
                }
            }
        });
    }

    warningClickOk() {
        this.doFocus();
    }

    updateCommentText () {
        this.domain.gtMaster.isCommentUpdated = true;
        this.dataModified();
    }

    updateCatalogText () {
        this.domain.gtMaster.isCatalogUpdated = true;
        this.dataModified();
    }

    saveCommentAttachments( attachmentGrp: number ) {
        this.domain.gtMaster.attachmentGrp = attachmentGrp;
        this.domain.gtMaster.isAttachmentUpdated = true;
        this.dataModified();
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm(true)
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
        if (lodash.size(selectedRow)) {
            this.partInfoFromItemMaster(selectedRow[0]);
            this.dataModified();
            // Fetch custom data for the selected part number
           this.loadPartNumberDetails(selectedRow[0].partNumber);
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (lodash.size(rows)) {
            this.domain.gtMaster.technician = rows[0].loginId;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openManufacturerFindForm() {
        this.manufacturerFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    manufacturerFindFormGridClickOK(selectedRow: ManufacturerFindFormEvent) {
        if (lodash.size(selectedRow)) {
            this.domain.gtMaster.manufacturer = selectedRow[0].manufacturer;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openPoNumberFindForm() {
        this.poNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    poNumberFindFormGridClickOK(selectedRows: PoNumberFindFormEvent) {
        if (selectedRows && selectedRows.length) {
            this.domain.gtMaster.poNumber = selectedRows[0].poNumber;
            this.domain.gtMaster.lineNumber = selectedRows[0].poLine;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent) {
        if (lodash.size(selectedRow)) {
            this.domain.gtMaster.owningContract = selectedRow[0].contract;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent) {
        if (lodash.size(selectedRow)) {
            this.domain.gtMaster.owningOrganization = selectedRow[0].customer;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openDepartmentFindForm() {
        this.departmentFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    departmentFindFormGridClickOK(selectedRows: DepartmentFindFormEvent) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.gtMaster.owningDepartment = selectedRows[0].deptNumber;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openLocationCodeFindForm() {
        this.locationFindForm.loadComponent().then(component => {
            let lookupParams = {
                "moduleType": "GT"
            };
            component.showFindForm(lookupParams)
        });
    }

    locationFindFormGridClickOK( row: LocationFindFormEvent ) {
        if (row && row[0].locateCode) {
            this.domain.gtMaster.locationCode = row[0].locateCode;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openSkillFindForm() {
        this.skillLevelFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    skillLevelFindFormGridClickOK(rows: SkillLevelFindFormEvent) {
        if (lodash.size(rows)) {
            this.domain.gtMaster.skillLevel = rows[0].skillLevel;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    openWarehouseFindForm() {
        this.warehouseFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    warehouseFindFormGridClickOK(rows: GWarehouse[]) {
        if (lodash.size(rows)) {
            this.domain.gtMaster.warehouse = rows[0].warehouse;
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    getStorageTypeList() {
        let storageTypeList: StroageType[] = [
            {
                'storageType':     'N/A',
                'storageTypeDesc': 'N/A'
            },
            {
                'storageType':     'COOLER',
                'storageTypeDesc': 'Cooler'
            },
            {
                'storageType':     'FREEZER',
                'storageTypeDesc': 'Freezer'
            }
        ];
        return storageTypeList;
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.domain.gtMaster.partNumber, this.lang().PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    whoRevisedDrillDownOpen() {
        this.viewInfoDrilldown(this.domain.gtMaster.whoModified, this.lang().REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownTechnician() {
        this.viewInfoDrilldown(this.domain.gtMaster.technician, this.lang().GT_TECHNICIAN, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    customerDrillDownOpen() {
        this.viewInfoDrilldown(this.domain.gtMaster.owningOrganization, this.lang().CUSTOMER, this.enums.INFO_DRILLDOWN_TYPE.CUSTOMER);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        if (this.domain.gtMaster) {
            switch (eventType) {
                case "stateChange":
                    if (transitionInfo) {
                        if ((this.domain.recordEdited() && this.domain.gtMaster.toolNum) || (this.gtTypeDomain && !this.gtTypeDomain.saveDataDisable)) {
                            if ((transitionInfo.goingToState != "/app/gtmaster/gtmasterpropertyrecord") &&
                                    (transitionInfo.goingToState != "/app/gtmaster/gtmastercalibration") &&
                                    (transitionInfo.goingToState != "/app/gtmaster/gtmasteridentification")) {
                                this.goingToStateWithoutSaving = transitionInfo.goingToState;
                                doLogout = false;
                                this.showWarningMessGTMasterIdentification("SAVE_DATA_WARNING");
                                break;
                            }
                        }
                    }
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                    this.domain.wasRecordLockedbyOther = this.domain.lockedByOther;
                    this.checkNotGoingToLockedState(transitionInfo);
                    break;
                case "tip:download":
                    doLogout = false;
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    // TODO: Fix hlog usage - $log.info("unloadHandler");
                    super.cleanup();
                    if (this.domain.gtMaster && this.domain.gtMaster.toolNum) {
                        this.saveGtMasterDataToDb(true);
                        super.unlockGtMaster(this.domain.gtMaster.toolNum);
                        this.notificationService.unsubscribe("GT" + this.domain.gtMaster.toolNum + this.userData.businessUnit, this);
                    }
                    break;
            }
        }
        return doLogout;
    }

    dateOfInventoryFieldClicked() {
        if ((this.domain.gtMaster.invDate == null || this.domain.gtMaster.invDate == undefined) && this.userData.gtData.gtPwadmin.editInventoryFields == 'T') {
            this.domain.gtMaster.invDate = moment().milliseconds(0).seconds(0).toDate();
            this.domain.refreshDataSource.update(val => val + 1);
            this.dataModified();
        }
    }

    fetchLabels() {
        let selectedRows = [];
        if (this.domain.currentSelectedRecord()) {
            selectedRows.push(this.domain.currentSelectedRecord());
        }

        if (this.userData.businessUnitObj.printCsvLblFile == "P") {
            if (selectedRows.length > 0) {
                if (!this.gtLabelVersion && window.localStorage.getItem('gtLabelVersion')) {
                    this.gtLabelVersion = window.localStorage.getItem('gtLabelVersion');
                } else if (!this.gtLabelVersion) {
                    this.gtLabelVersion = "v7";
                }
                showModal('#gtLabelVersionSelectModal');
            }
        } else {
            let form = this.constructDownloadCvsForm(selectedRows);
            form.submit();
            document.body.removeChild( form );
        }
    }

    constructDownloadCvsForm (rows) {
        this.API_BASE_URL = this.angularDataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/downloadTransactionOutCSV';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadCvsForm( form, rows );

        document.body.appendChild( form );
        this.warningMessage = this.lang().CSV_CREATED;
        // this.domain.dispatchEvent("SET_WARNING_MESS", this.lang().CSV_CREATED);
        showModal('#warningMessGTMasterIdentification');

        return form;
    }

    addFieldsToDownloadCvsForm ( form, rows ) {
        let data = JSON.stringify( this.prepParamsForReportCvs(rows) );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    prepParamsForReportCvs (rows) {
        return {
            "toolNum":   rows[0].toolNum,
            "labelType": this.gtLabelVersion,
            "cvsList":   rows.map( entry => {
                let params: any = {
                    "toolNum":    entry.toolNum,
                    "calDueDate": dateToFrmtDate(entry.calDueDate)};
                if (this.gtLabelVersion == "v9" && this.userData.businessUnitObj.printCsvLblFile == "P") {
                    params.partNumber = entry.partNumber;
                } else {
                    params.locationCode = entry.locationCode;
                }
                return params;
            } )
        };
    }

    constructDownloadForm (rows) {
        this.API_BASE_URL = this.angularDataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'gt/downloadTransactionOutPDF';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form, rows );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form, rows ) {
        let params = JSON.stringify( this.prepParamsForReportCvs(rows) );

        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", params );
        form.appendChild( hiddenField );
    }

    gtLabelVersionSelected() {
        let selectedRows = [];
        if (this.domain.currentSelectedRecord()) {
            selectedRows.push(this.domain.currentSelectedRecord());
        }
        let form = this.constructDownloadForm(selectedRows);
        form.submit();
        document.body.removeChild( form );
        if (this.gtLabelVersion != window.localStorage.getItem('gtLabelVersion')) {
            window.localStorage.setItem('gtLabelVersion', this.gtLabelVersion);
        }
    }

    lookupPartNumber () {
        if (this.domain.gtMaster && this.domain.gtMaster.partNumber) {
            this.loadPartNumberDetails(this.domain.gtMaster.partNumber);
        } else {
            this.partInfoFromItemMaster({});
            this.oldPartNumber = "";
        }
    }

    loadPartNumberDetails(partNumber: string) {
        if(this.oldPartNumber != partNumber) {
            this.oldPartNumber = partNumber;
            let params: ItemMasterRequestDTO = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
            this.gtMasterIdentificationService.getItemMaster(params)
                .subscribe(data => {
                    if(data?.itemMaster) {
                        this.partInfoFromItemMaster(data?.itemMaster);
                        // Handle flowable custom elements if they exist
                        if (data.flowableCustomElements && data.flowableCustomElements.length > 0) {
                            this.flowItemMasterCustomDataToGTRec(data.flowableCustomElements);
                        }
                    }
                });
        }
    }

    partInfoFromItemMaster(partNumberInfo: any) {
        this.domain.gtMaster.partNumber = partNumberInfo.partNumber;
        this.domain.gtMaster.partRevision = partNumberInfo.partRevision;
        this.domain.refreshDataSource.update(val => val + 1);
    }

    flowItemMasterCustomDataToGTRec(flowableCustomElementsData) {
        let customElementIdArray = [];
        if (this.lookUpUIElementById) {
            for (let key of this.lookUpUIElementById.keys()) {
                if (this.lookUpUIElementById.get(key) && this.lookUpUIElementById.get(key).isCustomElement) {
                    customElementIdArray.push(this.lookUpUIElementById.get(key).elementId);
                }
            }
        }
        
        flowableCustomElementsData = flowableCustomElementsData.filter(customElement => customElementIdArray.includes(customElement.elementId));
        this.assignCustomDataToElement(flowableCustomElementsData, true, true);
    }

    showWarningMessage(message: string) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    showWarningMessGTMasterIdentification(message: string) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.warningClickOk()
        });
    }
}// Missing CommonModule export
