import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, signal, WritableSignal, viewChild, viewChildren, effect } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChCca } from "src/sm_client/app/common/dataservice/domain/chCca.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, MODULE_NAME } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { TipQaUiSignalComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChCauseCorrectiveActionService } from "./chCauseCorrectiveAction.service";
import * as lodash from 'lodash';
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement, TipQaUiElementId } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { GCauseCodes } from "src/sm_client/app/common/dataservice/domain/gCauseCodes.model";
import { GCaCode } from "src/sm_client/app/common/dataservice/domain/gCaCode.model";
import { ChCcaListDTO } from "src/sm_client/app/common/dataservice/dto/chCcaListDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { StandardTextFindFormOkClickEvent } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component";

export interface ChCcaExtendedDTO extends ChCca {
    causeCodeList?:  GCauseCodes[];
    correctCodeList?: GCaCode[];
}

@Component({
    selector: 'ch-cause-corrective-action',
    templateUrl: './chCauseCorrectiveAction.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipUiSortableComponent,
        TipZoomMemoFormComponent,
        GridComponent,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        DataSegmentFindFormComponent
    ]
})
export class ChCauseCorrectiveActionComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {
    
    stateName: string;
    processClick = signal<boolean>(false);
    siState: string;
    loginIdContainer: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridHelper: GridHelper;
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    chLineItem: ChCcaExtendedDTO;
    chLineItemOrig: ChCcaExtendedDTO;
    letterHighest: string = '';
    hasDependency = signal<boolean>(false);
    internalUser: boolean;
    dataLoading: boolean;
    chTypeObject: ChType;
    chPwAdmin: ChPwadmin;
    isStatusViewOnly = signal<boolean>(false);
    origIdx: number;
    nextStatusAssignee: string;
    assignToTemp = signal<string>("");
    canEditThisStatus: boolean;
    canEditWithoutReverse: boolean;
    insertPaText = signal<boolean>(false);
    inserCaText = signal<boolean>(false);
    insertCauseText = signal<boolean>(false);
    validData = signal<boolean>(true);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;
    // ✨ Signal-based sortable options for optimal OnPush performance
    sortableOptionsGeneralView = signal<TipUiSortableOptions>({});
    sortableOptionsAdminDrawerView = signal<TipUiSortableOptions>({});
    generalView = signal<TipQaUiElement[]>([]);

    // ✨ Signal to trigger UI refresh when elements are mutated (for backward compatibility)
    refreshDataSource = signal<number>(0);

    preventiveActionAttachSettings: TipAttachmentSettings;
    correctiveActionAttachSettings: TipAttachmentSettings;
    causeAttachSettings: TipAttachmentSettings;

    // ✨ Signal-based ViewChildren and ViewChild
    elementComponentList = viewChildren(TipQaUiSignalComponent);
    adminUiDrawer = viewChild(TipAdminUiDrawerComponent);
    loginIdDataGrid = viewChild<GridComponent>('loginIdGrid');
    infoDrillDownComponent = viewChild(TipInfoDrilldownComponent);
    dataSegmentFindFormComponentRef = viewChild(DataSegmentFindFormComponent);
    zoomMemoFormComponentRef = viewChild(TipZoomMemoFormComponent);

    constructor(public chCauseCorrectiveActionService: ChCauseCorrectiveActionService, public domain: ComplaintHandlingDomain, public complainthandlingservice: ComplaintHandlingService, public tipSharedService: TipSharedService, chTypeDomain: ChTypeDomain, notificationService: NotificationService, router: Router, private cdr: ChangeDetectorRef) {
        super("chCauseCorrectiveAction", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain, router);

        // ✨ Effect to handle viewChild initialization (replaces setter-based @ViewChild pattern)
        effect(() => {
            const infoDrill = this.infoDrillDownComponent();
            if (infoDrill) {
                this.domain.infoDrillDownComponent.componentSetter(infoDrill);
            }

            const dataSegmentForm = this.dataSegmentFindFormComponentRef();
            if (dataSegmentForm) {
                this.dataSegmentFindFormComponent.componentSetter(dataSegmentForm);
            }

            const zoomMemo = this.zoomMemoFormComponentRef();
            if (zoomMemo) {
                this.zoomMemoFormComponent.componentSetter(zoomMemo);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.updateChType = this.updateChType.bind(this);
        this.chRecord = {};
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        this.siState = this.domain.getSiStateData();
        this.processClick.set(false);
        this.loginIdContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_CA_CO_LOGIN_GRID_CONTAINER;
        this.loginIdGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_CA_CO_LOGIN_GRID_GENERIC_NAME;
        this.chLineItem = {};
        this.currentNumber.set(0);
        this.letterHighest = 'A';
        this.domain.isFromChUIConfig = false;
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.domain.sName = this.lastDotName(this.tipSharedService.stateInfoService.getCurrentState());
        if ( this.tipSharedService.stateInfoService.getCurrentState().includes('chtypeuiconfig') ) {
            this.domain.isFromChUIConfig = true;
            this.domain.clearRecordSpecificDomainData();
            this.domain.setChTypeObject(this.chTypeDomain.currentSelectedRecord);
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord.chType);

            this.subscribeToEventQueueService(this.chTypeDomain, "CANCEL_CH_TYPE_CHANGES", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_TYPE_RECORD_CHANGED_CHILD", () => {
                this.navigateWithReload(this.router.url);
            });

            this.subscribeToEventQueueService(this.chTypeDomain, "CH_SHOW_HISTORY_CHANGED", () => {
                this.navigateWithReload(this.router.url);
            });

            this.setLanguageFromUiConfiguration();
        }
        this.domain.defaultContacts = [];
        this.hasDependency.set(true);
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.setIsStatusViewOnly( false );

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( "chCauseCorrective tip:logout" );
        //     this.removeOrAddListeners( false );
        //     var doLogout = this.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         this.logout( true );
        //     } else {
        //         this.springlogout();
        //     }
        // } );

        let self = this;
        this.subscribeToEventQueueService(this.domain, "CH_RECORD_CHANGED", () => {
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "RECORD_CHANGED", () => {
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_SAVE", () => {
            this.saveCustomElementsData( this.chLineItem.chLetter );
            this.saveDataAfterValidation();
        })

        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_PROCESS", () => {
            self.process();
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        })

        //TODO: Chinmoy: on cleanup
        // $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
        //     if (self.domain.isChUpdating) {
        //         event.preventDefault();
        //         self.warningMessage = self.lang().SAVE_DATA_WARNING;
        //         angular.element( '#warningMessChCause' ).modal( 'show' );
        //     }
        // });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            this.createCa(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_NC", () => {
            this.createNc(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ELEMENT_MODIFIED", () => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, "STANDARD_TEXT_FIND_FORM_RETURNED", (payload) => {
            let standartTextFindFormEvent: StandardTextFindFormOkClickEvent = payload.payload.event;
            this.standardTextFindFormGridClickOK(standartTextFindFormEvent.memoText, standartTextFindFormEvent.attachmentGrp, standartTextFindFormEvent.attachmentGrpUpdated);
        })

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.router.url);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        const loginGrid = this.loginIdDataGrid();
        if (loginGrid) {
            this.loginIdGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdContainer, this.loginIdGridGenericName, loginGrid.getGridInstance());
        }
        const adminDrawer = this.adminUiDrawer();
        if (this.domain.isFromChUIConfig && this.userData.isWebAdmin && adminDrawer) {
            adminDrawer.handleAdminUIPaneOpenClose("CHIdentificationParentId", false);
        }
        this.loadData();
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
        }
    }

    loadData ( ): void {
        // No need to check where it came from, chList always loads current record
        this.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        this.chRecord = this.chData.chRecord;
        this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        this.chPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if ( ( this.chRecord && this.chRecord.chsn ) || this.domain.isFromChUIConfig ) {
            this.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         this.warningMessage = this.lang().SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChCause' ).modal( 'show' );
        //     }
        // }
        setTimeout( function () {
            this.dataLoading = false;
        }, 250 );
    }

    activate (): void {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadChDomainData();
        this.updateViews();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions (): void {
        let self = this;
        this.sortableOptionsAdminDrawerView.set({
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.chTypeDomain.recordEdited = true;
            },
        });
        this.sortableOptionsGeneralView.set(this.getSortableOptionsProperties(this.generalView(), this.updateChType.bind(this)));

        if ( !this.userData.isWebAdmin || !this.domain.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsAdminDrawerView.set({
                "disabled": true
            });
            this.sortableOptionsGeneralView.set({
                "disabled": true
            });
        }
    }

    initAttachmentBars (): void {
        this.causeAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.correctiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.preventiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.causeAttachSettings );
        this.setupAttachBars( this.correctiveActionAttachSettings );
        this.setupAttachBars( this.preventiveActionAttachSettings );
    }

    setEmptyDataSourceIfNullAndDefaultValues ( generalView: TipQaUiElement[], adminDrawerView: TipQaUiElement[] ): void {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( generalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( adminDrawerView );
    }

    dataModified (): void {
        if ( this.chRecord.chsn ) {
            this.domain.isChUpdating.set(true);
            //Lock the record
            super.lockChRecord(this.chRecord.chsn);
        }
    }

    saveDataAfterValidation(): void {
        if (this.validateRequiredFields()){
            this.saveData();
        }
    }

    isElementValid(element: TipQaUiElement): void {
        // TODO: Fix hlog usage - $log.info("isElementValid --> " + element);

        if (element.isRequired && element.isCustomElement && this.customElementData && ((element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F')
         || this.isNullOrEmpty(this.customElementData[element.bindValue]))) {
            this.lookUpUIElementById.get(element.id).drawRedBorder = true;
            this.validData.set(false);
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.lang().ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.lang().ENTER_VALID_VARIABLE;
                }
                this.warningMessage = this.warningMessage.replace("%1%", element.label ? element.label : this.lang()[element.displayLabelID]);
                this.focusId = element.id as string;
            }
        } else {
            this.lookUpUIElementById.get(element.id).drawRedBorder = false;
        }
        // ✨ Trigger refresh to update UI after mutation
        this.refreshDataSource.update(v => v + 1);
    }

    validateRequiredFields(): boolean {
        this.validData.set(true);
        this.focusId = "";

        this.generalView().forEach( (element) => {
            this.isElementValid(element);
        });

        if (!this.validData()) {
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    drilldownRevisedBy() {
        if (this.domain.isFromChUIConfig) {
            return;
        }
        this.showInfoDrillDown(this.lang().REVISED_BY, {
            drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chLineItem.whoModified,
            businessUnit: this.chLineItem.businessUnit
        });
    }

    defaultUiFields (): void {
        this.CHDrawerView.set([]);

        this.generalView.set([
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this,
                "dataSourceName": "component",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LEVEL"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.chLineItem,
                "dataSourceName":          "chLineItem",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":      this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.chLineItem,
                "dataSourceName":          "chLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "causeCodeList",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEvent":           this.causeCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "correctCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":               this.chLineItem,
                "dataSourceName":          "chLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "correctCodeList",
                "bindValue":               "correctCode",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEvent":           this.correctCodeModified.bind(this),
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":               this.chLineItem,
                "dataSourceName":           "chLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettings":      this.causeAttachSettings,
                "attachmentSaveEvent":     this.saveCauseAttachments.bind(this),
                "ngChangeEvent":           this.updateCauseDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChProduct.bind(this),
                "helpdoc_key":             "CAUSE_DESCRIPTION"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":               this.chLineItem,
                "dataSourceName":           "chLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettings":      this.correctiveActionAttachSettings,
                "attachmentSaveEvent":     this.saveCorrectiveActionAttachments.bind(this),
                "ngChangeEvent":           this.updateCorrectiveActionDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChProduct.bind(this),
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            },
            {
                "id":                      "preventiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PREVENTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSource":              this.chLineItem,
                "dataSourceName":          "chLineItem",
                "bindValue":               "preventiveActionDescription",
                "attachmentSettings":      this.preventiveActionAttachSettings,
                "attachmentSaveEvent":     this.savePreventiveActionAttachments.bind(this),
                "ngChangeEvent":           this.updatePreventiveActionDescription.bind(this),
                "zoomMemoEvent":           this.openZoomMemoForChProduct.bind(this),
                "helpdoc_key":             "PREVENTATIVE_ACTION_DESCRIPTION"
            }
        ]);

        if (this.domain.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.chTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.chTypeDomain.isScreenReadOnly;
                    }
                });
        }
    }

    loadChDomainData (): void {
        this.bindDataToScreen();
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.chDomainData = this.domain.getChData();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, 'A' );
        if ( !this.objectIsEmpty( this.chLineItem ) ) {
            this.currentNumber.set(0);
            this.letterHighest = this.getHighestCHLine( this.chDomainData.causeCorrectiveActions ).chLetter;
            this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
        }
        this.setHeaderInfo(this.chDomainData.chRecord);
        //If user is coming from CH Type then don't worry about the CH data
        if ( this.chRecord ) {
            // this.checkModifyChlineC();   TODO
        }
        this.loadUILayoutForChCauseCorrectiveAction();
    }

    populateCodes (): void {
        this.chLineItem.causeCodeList = [];
        if ( !super.objectIsEmpty( this.chLineItem ) ) {
            this.chLineItem.causeCodeList = this.chData.causeCodes;
            this.chLineItem.correctCodeList = this.chData.correctiveActionCodes;
            if (this.chLineItem.causeCodeList) {
                this.chLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            }
            if (this.chLineItem.correctCodeList) {
                this.chLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
            }
        }
    }

    saveData ( cleanup?: boolean ): Promise<void> {
        let chLineList: ChCca[] = lodash.cloneDeep( this.chDomainData.causeCorrectiveActions );
        let params: ChCcaListDTO = {
            "causeCorrectiveActions": chLineList,
            "chsn":                   this.chRecord.chsn,
            "businessUnit":           this.userData.businessUnit,
            "loginId":                this.userData.loginId
        };

        this.domain.clearMemoText();

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
            return Promise.resolve();
        } else {
            return firstValueFrom(this.chCauseCorrectiveActionService.saveCaCoForCh( params ))
                .then( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    let message = data.message;
                    if ( message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.updateDmWhereUsedList();
                        this.chDomainData.causeCorrectiveActions = data.causeCorrectiveActions;
                        super.chDataWasSaved ();
                        this.dataLoading = true;
                        this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.currentNumber() ) );
                        // this.checkModifyChlineC();   //TODO
                        this.updateViews();
                        this.resetMemoTextFlags();
                        if ( !this.processClick() ) {
                            this.checkFromState();
                        }
                        setTimeout( function () {
                            this.dataLoading = false;
                        }, 250 );
                        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                    }
                } );
        }
    }

    checkFromState (): void {
        if ( this.siState == "/app/sourceinspection/sourcenccriteriaselect" ) {
            this.navigate(['/app/sourceinspection/sourceresults']);
        } else if ( this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate" ) {
            this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
        } else if (this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult") {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectresult']);
        }
    }

    setActiveRecord ( index: number ): void {
        this.currentNumber.set(index);
        this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.currentNumber() ) );
        this.loadCustomElementsData( this.chLineItem.chLetter );
        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly() ) {
            // this.checkModifyChlineC();   //TODO
            this.updateViews();
        } else {
            this.saveData().then( () => {
                // this.checkModifyChlineC();   //TODO
                this.updateViews();
            } );
        }
    }

    clickPrevious (): void {
        if ( this.currentNumber() <= 0 ) {
            return;
        }
        let index = this.currentNumber() - 1;
        this.setActiveRecord( index );
    }

    clickNext (): void {
        if ( this.currentNumber() < 0 || this.currentNumber() >= 701 || this.currentNumber() >= this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }
        let index = this.currentNumber() + 1;
        this.setActiveRecord( index );
    }

    clickFirst (): void {
        if ( this.currentNumber() <= 0 ) {
            return;
        }
        this.setActiveRecord( 0 );
    }

    clickLast (): void {
        // TODO: Fix hlog usage - $log.info( 'clickLast' );
        if ( this.currentNumber() < 0 || this.currentNumber() == 701 || this.currentNumber() == this.getNumberFromLetter( this.letterHighest ) ) {
            return;
        }
        let index = this.getNumberFromLetter( this.letterHighest );
        this.setActiveRecord( index );
    }

    allowPrev(): boolean {
        return this.currentNumber() > 0;
    }

    allowNext(): boolean {
        return  this.chDomainData && this.chDomainData.causeCorrectiveActions && this.currentNumber()  <  this.chDomainData.causeCorrectiveActions.length - 1;
    }

    clickCancel (): void {
        // TODO: Fix hlog usage - $log.info( 'clickCancel' );
        this.chLineItem = this.chDomainData.causeCorrectiveActions[this.currentNumber()] = lodash.cloneDeep(this.chLineItemOrig );
        this.loadCustomElementsData( this.chLineItem.chLetter );
        // this.checkModifyChlineC();       //TODO
        this.updateViews();
    }

    // checkModifyChlineC(): void {
    //     if (this.chLineItem) {
    //         this.hasDependency = true;
    //         this.enableDisableFields();
    //         let params: any = {
    //             "chsn":         this.chRecord.chsn,
    //             "businessUnit": this.chRecord.businessUnit,
    //             "chLetter":     this.chLineItem.chLetter
    //         };
    //         this.chCauseCorrectiveActionService.checkModifyChlineC(params).then(data => {
    //             this.hasDependency = !data.modifiable;
    //             this.enableDisableFields();
    //         });
    //     }
    // }

    updateViews (): void {
        // TODO: Fix hlog usage - $log.info( 'updateViews' );
        this.chLineItemOrig = lodash.cloneDeep(this.chLineItem );
        // this.formatDate();
        this.populateCodes();
        this.getAllAttachments();
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.setEmptyDataSourceIfNullAndDefaultValues( this.generalView(), this.CHDrawerView() );
        this.updateUiElementDataSource();
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.generalView(), this.CHDrawerView()];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
        // ✨ Trigger refresh to notify all tip-qa-ui components that data has changed
        // This replaces the ngDoCheck behavior we removed from TipQaUiSignalComponent
        this.refreshDataSource.update(v => v + 1);
    }

    updateMemosTextForLetter (): void {
        if ( this.chLineItem.isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.causeMtsn, this.chLineItem.causeDescription );
        }

        if ( this.chLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.correctMtsn, this.chLineItem.correctiveActionDescription );
        }

        if ( this.chLineItem.isPaTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.preventMtsn, this.chLineItem.preventiveActionDescription );
        }
    }

    loadMemoTextForLetter (): void {
        let self = this;
        let causeMemoReqDto: MemoRequestDTO = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let caMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( caMemoText != null ) {
                this.chLineItem.causeDescription = caMemoText;
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
            } else {
                this.chCauseCorrectiveActionService.getMemoText( causeMemoReqDto )
                    .subscribe( data => {
                        self.chLineItem.causeDescription = data.text;
                        self.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                        // ✨ Trigger change detection for HTML editor
                        self.cdr.markForCheck();
                    } );
            }
        } else {
            this.chLineItem.causeDescription = '';
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
        }

        let correctMemoReqDto: MemoRequestDTO = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.chLineItem.correctiveActionDescription = coMemoText;
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
            } else {
                this.chCauseCorrectiveActionService.getMemoText( correctMemoReqDto )
                    .subscribe( data => {
                        self.chLineItem.correctiveActionDescription = data.text;
                        self.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                        // ✨ Trigger change detection for HTML editor
                        self.cdr.markForCheck();
                    } );
            }
        } else {
            this.chLineItem.correctiveActionDescription = '';
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
        }

        let preventMemoReqDto: MemoRequestDTO = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.preventMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( preventMemoReqDto.mtsn != null && preventMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( preventMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.chLineItem.preventiveActionDescription = coMemoText;
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
            } else {
                this.chCauseCorrectiveActionService.getMemoText( preventMemoReqDto )
                    .subscribe( data => {
                        self.chLineItem.preventiveActionDescription = data.text;
                        self.domain.setMemoText( preventMemoReqDto.mtsn, data.text );
                        // ✨ Trigger change detection for HTML editor
                        self.cdr.markForCheck();
                    } );
            }
        } else {
            this.chLineItem.preventiveActionDescription = '';
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
        }
    }

    saveCauseAttachments ( attachmentGrp: number ): void {
        console.log( "saveCauseAttachments" );
        this.chLineItem.attachGrpCause = attachmentGrp;
        this.chLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments ( attachmentGrp: number ): void {
        console.log( "saveCorrectiveActionAttachments" );
        this.chLineItem.attachGrpCorr = attachmentGrp;
        this.chLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    savePreventiveActionAttachments ( attachmentGrp: number ): void {
        console.log( "savePreventiveActionAttachments" );
        this.chLineItem.attachGrpPrev = attachmentGrp;
        this.chLineItem.isPaAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCauseDescription (): void {
        console.log( "updateCauseDescription" );
        this.chLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription (): void {
        console.log( "updateCorrectiveActionDescription" );
        this.chLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    updatePreventiveActionDescription (): void {
        console.log( "updatePreventiveActionDescription" );
        this.chLineItem.isPaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags (): void {
        console.log( "resetMemoTextFlags" );
        if ( this.chDomainData.causeCorrectiveActions ) {
            for ( let i = 0; i < this.chDomainData.causeCorrectiveActions.length; i++ ) {
                this.chDomainData.causeCorrectiveActions[i].isCauseTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCaTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isPaTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCauseAttachmentRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCaAttachmentRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isPaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly (): void {
        this.setIsStatusViewOnly( true );
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        this.preventiveActionAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView(), this.CHDrawerView() ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
        // ✨ Trigger refresh to notify tip-qa-ui components of read-only state changes
        this.refreshDataSource.update(v => v + 1);
    }

    setIsStatusViewOnly ( disabled: boolean ): void {
        this.isStatusViewOnly.set(disabled);
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly()) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly (): boolean {
        return this.isStatusViewOnly();
    }

    isNullOrEmpty ( field: any ): boolean {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    process (): void {
        this.processClick.set(true);
        this.saveCustomElementsData( this.chLineItem.chLetter );
        if(this.validateRequiredFields()){
            this.saveData().then( () => {
                if ( this.validateChLinesCaCo() ) {
                    this.processToNextChStatus();
                }
            } );
        } 
    }

    doFocus (): void {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    isRequired ( element: TipQaUiElementId, value: any, message: string ): boolean {
        // TODO: Fix hlog usage - $log.info( "isValidField" );
        if ( this.lookUpUIElementById.get(element).isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById.get(element).drawRedBorder = true;
            this.warningMessage = message + ": " + this.chLineItem.chLetter;
            this.focusId = element as string;
            showModal("#warningMessChCause");
            this.checkViewUpdate();
            // ✨ Trigger refresh to update UI after mutation
            this.refreshDataSource.update(v => v + 1);
            return true;
        } else {
            this.lookUpUIElementById.get(element).drawRedBorder = false;
            // ✨ Trigger refresh to update UI after mutation
            this.refreshDataSource.update(v => v + 1);
            return false;
        }
    }

    checkViewUpdate (): void {
        if ( this.currentNumber() != this.origIdx ) {
            this.updateViews();
        }
    }

    validateChLinesCaCo (): boolean {
        this.warningMessage = '';
        this.origIdx = this.currentNumber();

        for ( let i = 0; i < this.chDomainData.causeCorrectiveActions.length; i++ ) {
            if ( this.currentNumber() != i ) {
                this.currentNumber.set(i);
                this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.currentNumber() ) );
            }

            if ( this.isRequired( "causeCode", this.chLineItem.causeCode, this.lang().CAUSE_CODE_REQUIRED ) ) {
                // this.checkModifyChlineC();       //TODO
                return false;
            }
            if ( this.isRequired( "correctCode", this.chLineItem.correctCode, this.lang().CORRECTIVE_ACTION_REQUIRED ) ) {
                // this.checkModifyChlineC();       //TODO
                return false;
            }
        }
        if ( this.currentNumber() != this.origIdx ) {
            this.currentNumber.set(this.origIdx);
            this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.currentNumber() ) );
            this.loadCustomElementsData( this.chLineItem.chLetter );
        }
        return true;
    }

    processToNextChStatus (): void {
        let self = this;
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.chCauseCorrectiveActionService.getNextStatusAssignTo( params ).subscribe( data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.chRecord.chWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        let approvalDataParams: ApprovalGroupRequestDTO = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.chCauseCorrectiveActionService.getApprovalData( approvalDataParams )
                            .subscribe( result => {
                                if ( result.message ) {
                                    this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.loginIdGridData.set(result.loginIdList);
                                    if ( self.loginIdGridData() && self.loginIdGridData().length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        showModal("#loginIdModal");
                                    } else {
                                        self.chRecord.chWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    clickOkWarnModal (): void {
        hideModal("#warningMessChCause");
        if ( this.warningMessage == this.lang().SAVE_IDENTIFICATION_FIRST ) {
            // super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus();
        }
    }

    loginIdModalClickOk (): void {
        this.chRecord.chWhoResp = this.assignToTemp();
        hideModal("#loginIdModal");
        this.processToNextStatus();
    }

    loginIdModalClickCancel (): void {
        this.assignToTemp.set("");
        hideModal("#loginIdModal");

    }

    processToNextStatus () {
        let self = this;
        let params: ChProcessToNextStatusRequestDTO = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "chWhoResp":                  this.chRecord.chWhoResp
        };
        this.chCauseCorrectiveActionService.processToNextChStatus( params )
            .subscribe( data => {
                if ( data.message && data.message == "THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES" ) {
                    this.messageDialogBoxService.show(this.getVariMessage("THE_ASSOCIATED_POPUP_IS_NOT_COMPLETE_WITH_ALL_REQUIRED_DATA_ENTRIES"), MESSAGE_DIALOG_BOX.OK);
                } else if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.messageDialogBoxService.show(this.getVariMessage("COULD_NOT_MOVE_TO_NEXT_CH_STATUS"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.messageDialogBoxService.show(this.getVariMessage("IP_MOD_LINK_CAN_NOT_BE_COMPLETED"), MESSAGE_DIALOG_BOX.OK);
                    }
                    if ( data.isCreateApprovalGroup ) {
                        this.domain.thisContext = this;
                        this.domain.reassignFindFormSettings = {
                            fromModule: "CH_APPROVALS"
                        }
                        this.domain.reassignFindFormComponent.loadComponent().then(reassignFindForm => {
                            this.isCreateApprovalGroup.set(data.isCreateApprovalGroup);
                            reassignFindForm.showPersonApprovalFindForm();
                        })
                    } else {
                        let reqParams: ChRecordGetRequestDTO = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.chCauseCorrectiveActionService.getChRecord( reqParams )
                            .subscribe( chData => {
                                if ( chData.message ) {
                                    this.messageDialogBoxService.show(this.getVariMessage(chData.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.domain.setChData( chData );
                                    this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                                    self.chRecord = chData.chRecord;
                                    this.setHeaderInfo(self.chRecord);
                                    // self.eraseRedBorders();
                                    // Based on CH status change the state
                                    self.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState (): void {
        if ( this.chRecord.chStatus == 'WPD' ) {
            super.navigateToPage( 'chdiscrepancy' );
        } else if ( this.chRecord.chStatus == 'WD' ) {
            super.navigateToPage( 'chdisposition' );
        } else if ( this.chRecord.chStatus == 'WA' ) {
            super.navigateToPage( 'chapprovals' );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            let isAutoDisplayPopup83 = this.chTypeObject ? (this.chTypeObject.frcDsplyClsPop == 'T' && this.chTypeObject.typeClsPopup == 83 && this.chRecord.chStatus == 'WCL') : false;
            super.navigateToPage( 'chclosure' , { "autoDisplayPopup83": isAutoDisplayPopup83 });
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutForChCauseCorrectiveAction () {
        this.defaultUiFields();
        let self = this;
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let chType = self.chTypeObject.chType;
            let typeRev = self.chTypeObject.typeRev;
            let businessUnit = this.chTypeObject.businessUnit;
            let params: LoadLayoutRequestDTO = {
                "loginId":      self.userData.loginId,
                "screenName":   self.name,
                "typeCode":     chType,
                "typeRev":      typeRev,
                "businessUnit": businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj = JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        // TODO: Fix hlog usage - $log.info( "Loading custom layout from server" );
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ] );
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap( [ self.generalView(), self.CHDrawerView() ] );
                        if ( uiLayoutObj.adminDrawerView ) {
                            self.CHDrawerView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.adminDrawerView, self.CHDrawerView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.generalView ) {
                            self.generalView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.generalView, self.generalView(), allSavedElements, allDefaultElements ));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + chType );
                    if ( result && result.message ) {
                        // TODO: Fix hlog usage - $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                self.setEmptyDataSourceIfNullAndDefaultValues( self.generalView(), self.CHDrawerView() );
                let combinedArrayOfAllSection = [ self.generalView(), self.CHDrawerView() ];
                self.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                super.setHeaderInfo( self.chRecord );
                if ( self.domain.isFromChUIConfig ) {
                    self.setIsStatusViewOnly( true );
                    self.letterHighest = '';
                } else {
                    let userCanEdit = ( self.domain.userHasEditAccess() && self.userCanEditCauseCorrective() && self.chRecord
                                            && self.chRecord.chStatus && !self.chData.recordAlreadyLocked
                                            && self.domain.relatedChTypeAllowsEdit() );
                    self.canEditWithoutReverse = false;
                    self.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        self.canEditThisStatus = ( self.chRecord.chStatus == "WCA" );
                        if ( !self.canEditThisStatus ) {
                            switch ( self.chRecord.chStatus ) {
                                case "VD":
                                    self.canEditWithoutReverse = false;
                                    break;
                                default:
                                    self.canEditWithoutReverse = ( self.chPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    let screenIsViewOnly = !userCanEdit || !self.canEditThisStatus || ( self.userData.restrictSupplier && !self.isSameLoginIdOrValidApprGrpMember( self.userData.loginId, self.chRecord.chWhoResp, MODULE_NAME.CH ) );
                    if (screenIsViewOnly) {
                        self.setScreenViewOnly();
                    }
                    if (this.stateParams.autoDisplayPopup83) {
                        this.openPopup83(screenIsViewOnly, this.chRecord, (this.chTypeObject.frcCmpltCaPop === 'T') ? true : false, this.chLineItem.chLetter);
                    }
                }

                if (!self.canEditThisRecord(self.chRecord)) {
                    self.setScreenViewOnly();
                }

                if (self.chRecord && self.chRecord.chsn > 0) {
                    self.checkRecordLockStatus(self.chRecord.chsn).then( data => {
                        if (!self.objectIsEmpty(data)) {
                            if (data.message) {
                                self.messageDialogBoxService.show(self.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && self.domain.lockedByOther()) {
                                self.setScreenViewOnly();
                                if (data.lockedBy != self.userData.loginId) {
                                    self.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    self.messageDialogBoxService.show(self.warningMessage, MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                self.subscribeRecordLockUpdate(self.chRecord);
                            }
                        }
                    });
                }
                self.enableDisableFields();
                if ( self.domain.isFromChUIConfig ) {
                    self.uiConfigSetup(); //Only for ChType maintenance
                    self.refreshDataSource.update(v => v + 1);
                } else {
                    self.loadCustomElementsData( self.chLineItem.chLetter );
                }
                this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList());
                // self.updateViews();
            } );
        });
    }

    setElementState ( element: TipQaUiElementId, readOnlyValue: string, validateValue: string, forceRequired: string, editWoRevValue?: string ): void {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById.get(element).isReadOnly = true;
        } else {
            this.lookUpUIElementById.get(element).isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById.get(element).isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById.get(element).validationType = validateValue;
        this.lookUpUIElementById.get(element).isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById.get(element).forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById.get(element).isRequired = ( readOnlyValue != 'T' ) && ( validateValue == 'V' || ( validateValue != 'D' && forceRequired == 'T' ) ) ? true : false;
        this.lookUpUIElementById.get(element).isViewOnlyUser = this.domain.userHasViewAccessForChType;
        // ✨ Trigger refresh to update UI after mutations
        this.refreshDataSource.update(v => v + 1);
    }

    enableDisableFields (): void {
        if (this.lookUpUIElementById) {
            this.setElementState("causeCode", "F", "O", this.chTypeObject.fillCcWca);
            this.setElementState("correctCode", "F", "O", this.chTypeObject.fillCaWca);
            // this.setElementState("causeDescription", "F", "O", "F", this.chType.editCauseDescOnCauseTab);
            // this.setElementState("correctiveActionDescription", "F", "O", "F", this.chType.editCaDescOnCauseTab);
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup(): void {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType(  ): void {
        // self.chType.subtierSupplierValidate = self.lookUpUIElementById.subtierSupplier.validationType;
        this.updateCustomElementValidations();
        this.chTypeDomain.recordEdited = true;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.CHDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.CHDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateChType.bind(this) );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration (): void {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChTypeObject( this.chTypeDomain.currentSelectedRecord );
        this.domain.setChType(this.chTypeDomain.currentSelectedRecord.chType);
        this.chType = this.domain.getChType();
        this.chTypeObject = this.domain.getChTypeObject();
        this.updateRecordsToElementsRelation();
        let CHDrawerView = uiLayoutUtils.getViewWithoutDataSources( this.CHDrawerView(), true );
        let generalView = uiLayoutUtils.getViewWithoutDataSources( this.generalView(), true );

        let uiLayout = { "adminDrawerView": CHDrawerView, "generalView": generalView };
        let uiLayoutString = JSON.stringify( uiLayout ); //Angular toJson strips out any $$ properties.

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.chTypeObject.chType,
            "typeRev":      this.chTypeObject.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.getVariMessage("ERROR_SAVING_UI_LAYOUT") + result.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        } );
        //     }
        // });
    }

    openTaskPlanning (): void {
        let params = {
            "currentLetter": this.chLineItem.chLetter,
            "fromState":     this.stateName
        };
        super.navigateToPage( 'chtaskplan', params );
    }

    getDefaultContacts (): void {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let self = this;
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.complainthandlingservice.getSupplierDefaultContacts( params ).subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage("VIEW_PERSON_APPR_GRP"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if ( data.contactList.length > 0 ) {
                        self.domain.defaultContacts[0] = data.contactList[0];
                        if ( data.contactList[1] ) {
                            self.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    getLoginIdGridConfig (): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig: TipGridConfig<GApprGroupsToLoginRel> = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.chCauseCorrectiveActionService.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            const loginGrid = this.loginIdDataGrid();
            if (loginGrid) {
                let dataGrid = loginGrid.getGridInstance();
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( [0] );
                    this.setData( e.component.getSelectedRowsData(  )[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData(  )[0] );
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data: GApprGroupsToLoginRel ) {
        if ( !lodash.isEmpty(data) ) {
            this.assignToTemp.set(data.loginid);
        }
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    super.cleanup();
                    // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                    if (this.domain.isChUpdating()) {
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                    // this.saveData();
                    if ( ( !transitionInfo.goingToState.includes( "/app/complainthandling" ) || transitionInfo.goingToState.includes( "/app/complainthandling/chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    //this.domain.lockedByOther.set(false);
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc) {
                        this.causeAttachSettings.viewingDoc = false;
                        this.correctiveActionAttachSettings.viewingDoc = false;
                        this.preventiveActionAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther.set(false);
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return true;
    }

    /**Used when WD status is disabled and while processing from WCA to WA */
    //TODO: Chinmoy: test
    createCHApprovalGroup ( newWhoResp: string, approvalGroup: string ): void {
        if ( !lodash.isEmpty(newWhoResp) ) {
            let self = this;
            let params: ChProcessToNextStatusRequestDTO = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chTypeObject.typeCode,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup,
                "chWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.chCauseCorrectiveActionService.processToNextChStatus(params).subscribe(data => {
                let message = data.message;
                if ( message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    self.chRecord = data.chRecord;
                    self.chData.chRecord = data.chRecord;
                    this.setHeaderInfo(self.chRecord);
                    // self.$state.go('app.complainthandling.chapprovals', {}, {reload: 'app.complainthandling.chapprovals'});
                    super.navigateToPage( 'chapprovals', {}, true );
                }
            })
        }
    }

    openZoomMemoForChProduct (event: any,  element: TipQaUiElement ): void {
        this.zoomElement = element;
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoFindFrom => {
            zoomMemoFindFrom.openZoomMemoForm(element);
        })
    }

    displayErrorMessage ( message: string ): void {
        this.warningMessage = message;
        this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
    }

    causeCodeModified(): void {
        for (var i = 0; i < this.chData.causeCodes.length; i++) {
            if (this.chData.causeCodes[i].causeCode == this.chLineItem.causeCode) {
                this.chLineItem.causeDescription = ( this.chLineItem.causeDescription || '' ) + '\n';
                if(this.chData.chTypeObject?.chShowCcDesc == "T"){
                    this.chLineItem.causeDescription += ( this.chData.causeCodes[i].causeLongDesc || '' );
                }
            }
        }
        this.chLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    correctCodeModified(): void {
        for (var i = 0; i < this.chData.correctiveActionCodes.length; i++) {
            if (this.chData.correctiveActionCodes[i].correctCode == this.chLineItem.correctCode) {
                this.chLineItem.correctiveActionDescription = ( this.chLineItem.correctiveActionDescription || '' ) + '\n' ;
                if(this.chData.chTypeObject?.chShowCaDesc == "T"){
                    this.chLineItem.correctiveActionDescription += ( this.chData.correctiveActionCodes[i].correctLongDesc || '' );
                }
            }
        }
        this.chLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    openStandardTextFind(insertCauseText: boolean, inserCaText: boolean, insertPaText: boolean): void {
        this.domain.standardTextFindFormComponent.loadComponent().then(standardTextFindForm => {
            this.insertCauseText.set(insertCauseText);
            this.inserCaText.set(inserCaText);
            this.insertPaText.set(insertPaText);
            this.domain.standartTextAppliesToModule = "appliesToChCause";
            if (insertCauseText) {
                let copyToAttachmentDTO = {
                    "moduleType":    this.causeAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.causeAttachSettings.businessUnit,
                    "attachmentGrp": this.causeAttachSettings.attachmentGrp
                };
                standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
            } else if (inserCaText) {
                let copyToAttachmentDTO = {
                    "moduleType":    this.correctiveActionAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.correctiveActionAttachSettings.businessUnit,
                    "attachmentGrp": this.correctiveActionAttachSettings.attachmentGrp
                };
                standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
            } else {
                let copyToAttachmentDTO = {
                    "moduleType":    this.preventiveActionAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.preventiveActionAttachSettings.businessUnit,
                    "attachmentGrp": this.preventiveActionAttachSettings.attachmentGrp
                };
                standardTextFindForm.showFindForm(false, copyToAttachmentDTO, this.domain.standartTextAppliesToModule);
            }
        })
    }

    standardTextFindFormGridClickOK ( memo: string, attachmentGrp: number, attachmentGrpUpdated: boolean ): void {
        if (this.insertCauseText()) {
            if ( this.chLineItem.causeDescription ) {
                this.chLineItem.causeDescription = this.chLineItem.causeDescription + "\n" + memo;
            } else {
                this.chLineItem.causeDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.causeAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCauseAttachments(attachmentGrp);
            }
            this.updateCauseDescription();
        } else if (this.inserCaText()) {
            if ( this.chLineItem.correctiveActionDescription ) {
                this.chLineItem.correctiveActionDescription = this.chLineItem.correctiveActionDescription + "\n" + memo;
            } else {
                this.chLineItem.correctiveActionDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.correctiveActionAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCorrectiveActionAttachments(attachmentGrp);
            }
            this.updateCorrectiveActionDescription();
        } else {
            if ( this.chLineItem.preventiveActionDescription ) {
                this.chLineItem.preventiveActionDescription = this.chLineItem.preventiveActionDescription + "\n" + memo;
            } else {
                this.chLineItem.preventiveActionDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.preventiveActionAttachSettings.attachmentGrp = attachmentGrp;
                this.savePreventiveActionAttachments(attachmentGrp);
            }
            this.updatePreventiveActionDescription();
        }
        // ✨ Trigger refresh to update UI immediately
        this.refreshDataSource.update(v => v + 1);
    }

    userCanEditCauseCorrective(): boolean {
        return this.userData.menuAccessMap.CHtsCause503 && this.userData.menuAccessMap.CHtsCause503.accessType == 'E';
    }

    openPopup(popupVal) {
        if (popupVal == 83) {
            this.openPopup83(this.isStatusViewOnly(), this.chRecord, (this.chTypeObject.frcCmpltCaPop === 'T'), this.chLineItem.chLetter);
        }
    }
    
	getAllAttachments() {
        this.causeAttachSettings.attachmentGrp = this.chLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.chLineItem.attachGrpCorr;
        this.preventiveActionAttachSettings.attachmentGrp = this.chLineItem.attachGrpPrev;
	}

    updateDmWhereUsedList(): void {
        let dmAttachmentBarComponents: TipAttachmentBarComponent[] = [];
        let dmAttachmentSettings: TipAttachmentSettings[] = [];
        const elementList = this.elementComponentList();
        let causeAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(elementList, "causeDescription");
        if (causeAttachment) {
            dmAttachmentBarComponents.push(causeAttachment);
            const causeSettings = causeAttachment.settings();
            this.causeAttachSettings = {
                ...causeSettings,
                prevAttachGrp: causeSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            dmAttachmentSettings.push(this.causeAttachSettings);
        }
        let correctiveAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(elementList, "correctiveActionDescription");
        if (correctiveAttachment) {
            dmAttachmentBarComponents.push(correctiveAttachment);
            const correctiveSettings = correctiveAttachment.settings();
            this.correctiveActionAttachSettings = {
                ...correctiveSettings,
                prevAttachGrp: correctiveSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            dmAttachmentSettings.push(this.correctiveActionAttachSettings);
        }
        let preventiveAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(elementList, "preventiveActionDescription");
        if (preventiveAttachment) {
            dmAttachmentBarComponents.push(preventiveAttachment);
            const preventiveSettings = preventiveAttachment.settings();
            this.preventiveActionAttachSettings = {
                ...preventiveSettings,
                prevAttachGrp: preventiveSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            dmAttachmentSettings.push(this.preventiveActionAttachSettings);
        }
        for (let savedLine of this.chData.causeCorrectiveActions) {
            let prevLine = this.chDataCopy.causeCorrectiveActions?.find(row => row.chCcaPk == savedLine.chCcaPk);
            if (causeAttachment && (!prevLine || savedLine.attachGrpCause != prevLine.attachGrpCause)) {
                this.causeAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpCause : 0,
                    attachmentGrp: savedLine.attachGrpCause ?? 0,
                    moduleType:    this.causeAttachSettings.moduleType,
                    businessUnit:  this.causeAttachSettings.businessUnit,
                    seqSuppNum:    savedLine.chsn?.toString(),
                    attachBarName: "Cause Description"
                });
            }
            if (correctiveAttachment && (!prevLine || savedLine.attachGrpCorr != prevLine.attachGrpCorr)) {
                this.correctiveActionAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpCorr : 0,
                    attachmentGrp: savedLine.attachGrpCorr ?? 0,
                    moduleType:    this.correctiveActionAttachSettings.moduleType,
                    businessUnit:  this.correctiveActionAttachSettings.businessUnit,
                    seqSuppNum:    savedLine.chsn?.toString(),
                    attachBarName: "Corrective Action Description"
                });
            }
            if (preventiveAttachment && (!prevLine || savedLine.attachGrpPrev != prevLine.attachGrpPrev)) {
                this.preventiveActionAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevLine ? prevLine.attachGrpPrev : 0,
                    attachmentGrp: savedLine.attachGrpPrev ?? 0,
                    moduleType:    this.preventiveActionAttachSettings.moduleType,
                    businessUnit:  this.preventiveActionAttachSettings.businessUnit,
                    seqSuppNum:    savedLine.chsn?.toString(),
                    attachBarName: "Preventive Action Description"
                });
            }
        };

        // Update element references AFTER settings are updated
        // This ensures tip-qa-ui receives complete data when input signal triggers
        if (causeAttachment) {
            this.updateElementAttachmentSettings("causeDescription", this.causeAttachSettings);
        }
        if (correctiveAttachment) {
            this.updateElementAttachmentSettings("correctiveActionDescription", this.correctiveActionAttachSettings);
        }
        if (preventiveAttachment) {
            this.updateElementAttachmentSettings("preventiveActionDescription", this.preventiveActionAttachSettings);
        }

        // Use new method with settings directly (avoids timing issues)
        if (dmAttachmentBarComponents.length > 0) {
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                dmAttachmentSettings,
                dmAttachmentBarComponents[0].attachmentService,
                dmAttachmentBarComponents[0].lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through generalView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.generalView
        ];

        // Search across all view arrays to find the element
        for (const viewArray of allViews) {
            if (!viewArray) continue; // Skip null/undefined arrays

            const elementIndex = viewArray().findIndex(e => e && e.id === elementId);
            if (elementIndex !== -1) {
                // Found the element - update it with new settings
                viewArray.update(v => {
                    const updatedView = [...v];
                    updatedView[elementIndex] = {
                        ...updatedView[elementIndex],
                        attachmentSettings: newSettings
                    };
                    return updatedView;
                });
                return; // Element updated, exit
            }
        }

        // Element not found in any view - log warning for debugging
        console.warn(`updateElementAttachmentSettings: Element "${elementId}" not found in any view array`);
    }


}

export { ChCauseCorrectiveActionComponent as ChCauseCorrectiveAction };
