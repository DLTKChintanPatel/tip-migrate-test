'use strict';
import * as lodash from 'lodash';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren, WritableSignal, effect, signal, viewChild, viewChildren } from "@angular/core";
import { TipUiSortableComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChClosureService } from "./chClosure.service";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { ChClosure } from "src/sm_client/app/common/dataservice/domain/chClosure.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipAdminUiDrawerComponent } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GApprGroupsToLoginRel } from 'src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model';
import { ChLetterListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chLetterListResponseDTO.model';
import { StandardTextFindFormOkClickEvent } from 'src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component';
import { map } from 'rxjs/operators';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ch-identification',
    templateUrl: './chClosure.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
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
export class ChClosureComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {
    chPwAdmin: ChPwadmin;
    stateName: string;
    userAcceptedAllWarnings = signal<boolean>(false);
    dataLoading = signal<boolean>(false);
    isStatusViewOnly = signal<boolean>(false);
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    processClick = signal<boolean>(false);
    siState: string;
    loginIdContainer: string;
    chLineItem: ChClosure;
    letterHighest: string = "";
    isFirstLoad = signal<boolean>(false);
    isTaskPlanEnable = signal<boolean>(false);
    isFromChUIConfig = signal<boolean>(false);
    hasClosureTabEditAccess = signal<boolean>(false);
    chLineItemOrig: ChClosure;
    sortableOptionsCHDrawer = signal<TipUiSortableOptions>({});
    sortableOptionsGeneralView = signal<TipUiSortableOptions>({});
    generalView = signal<TipQaUiElement[]>([]);
    sortableOptionsStandardView = signal<TipUiSortableOptions>({});
    standardView = signal<TipQaUiElement[]>([]);
    refreshDataSource = signal<number>(0);
    clsAttachSettings: TipAttachmentSettings;
    standardClosureAttachSettings: TipAttachmentSettings;
    creatingCH = signal<boolean>(false);
    isChNonTraceable = signal<boolean>(false);
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    letterListGridData = signal<ChLetterListResponseDTO[]>([]);
    letterListGridConfig: TipGridConfig<ChLetterListResponseDTO>;
    assignToTemp = signal<string>("");
    closureTextElement: TipQaUiElement;
    letterListGridContainer: string;
    validData = signal<boolean>(true);
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;

    adminUiDrawer = viewChild(TipAdminUiDrawerComponent);
    loginIdModal = viewChild<ElementRef>("loginIdModal");
    letterList = viewChild<ElementRef>("letterList");
    loginIdDataGrid = viewChild<GridComponent>("loginIdDataGrid");
    elementComponentList = viewChildren(TipQaUiSignalComponent);

    dataSegmentFindFormComponentRef = viewChild(DataSegmentFindFormComponent);

    zoomMemoFormComponentRef = viewChild(TipZoomMemoFormComponent);

    infoDrillDownComponentRef = viewChild(TipInfoDrilldownComponent);

    constructor(public chClosureService: ChClosureService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, public complainthandlingservice: ComplaintHandlingService, router: Router, private cdr: ChangeDetectorRef) {
        super("chClosure", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain, router);

        effect(() => {
            const dataSegment = this.dataSegmentFindFormComponentRef();
            if (dataSegment) {
                this.dataSegmentFindFormComponent.componentSetter(dataSegment);
            }

            const zoomMemo = this.zoomMemoFormComponentRef();
            if (zoomMemo) {
                this.zoomMemoFormComponent.componentSetter(zoomMemo);
            }

            const infoDrill = this.infoDrillDownComponentRef();
            if (infoDrill) {
                this.domain.infoDrillDownComponent.componentSetter(infoDrill);
            }
        });

            // Removed UI-Router reference - replaced with NavigationService
            this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.updateChType = this.updateChType.bind(this);
        this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
        // this.siState = this.domain.getSiStateData();
        this.processClick.set(false);
        this.siState = this.domain.getSiStateData();
        this.loginIdContainer = 'loginIdContainer';
        this.letterListGridContainer = 'letterListGridContainer';
        this.chLineItem = {};
        this.currentNumber.set(0);
        this.isFirstLoad.set(false);
        this.isTaskPlanEnable.set(false);
        this.isFromChUIConfig.set(false);
        this.domain.sName = this.lastDotName(this.tipSharedService.stateInfoService.getCurrentState());
        if ( this.tipSharedService.stateInfoService.getCurrentState().includes('chtypeuiconfig') ) {
            this.isFromChUIConfig.set(true);
            this.domain.clearRecordSpecificDomainData();
            this.domain.setChTypeObject(this.chTypeDomain.currentSelectedRecord);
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

        this.hasClosureTabEditAccess.set(this.setClosureEditAccess());
        this.domain.defaultContacts = [];
        this.chLineItemOrig = {};
        this.userAcceptedAllWarnings.set(false);
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.setIsStatusViewOnly( false );
        this.loadData();

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( "chClosure tip:logout" );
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

        this.subscribeToEventQueueService(this.domain, 'CH_RECORD_CHANGED', () => {
            this.resetMemoTextFlags();
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.chTypeDomain, 'RECORD_CHANGED', () => {
            //Called from UI config tab of CH Type Setup
            this.navigateWithReload(this.router.url);
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "SAVE_CONFIGURATION", () => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_SAVE", () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_PROCESS", () => {
            this.process();
        })        

        this.closureTextElement = {
            "id":         "taclosuretext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardClosureModalValue"
        };

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_CA", () => {
            //Called from UI config tab of CH Type Setup
            this.createCa(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_LINKED_NC", () => {
            //Called from UI config tab of CH Type Setup
            this.createNc(this.currentNumber());
        });

        this.subscribeToEventQueueService(this.chTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.domain, "STANDARD_TEXT_FIND_FORM_RETURNED", (payload) => {
            let standartTextFindFormEvent: StandardTextFindFormOkClickEvent = payload.payload.event;
            this.standardTextFindFormGridClickOK(standartTextFindFormEvent.memoText, standartTextFindFormEvent.attachmentGrp, standartTextFindFormEvent.attachmentGrpUpdated);
        })

        this.subscribeToEventQueueService(this.domain, "DATA_SEGMENT_ELEMENT_MODIFIED", () => {
            this.dataModified();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.resetMemoTextFlags();
            this.navigateWithReload(this.router.url);
        });
    }

    ngAfterViewInit(): void {
        if (this.isFromChUIConfig() && this.userData.isWebAdmin) {
            const adminDrawer = this.adminUiDrawer();
            if (adminDrawer) {
                adminDrawer.handleAdminUIPaneOpenClose("CHClosureId", false);
            }
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
        }
    }

    loadData() {
        // No need to check where it came from, chList always loads current record
        this.dataLoading.set(true);
        this.chData = this.domain.getChData();
        this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
        this.chRecord = this.chData.chRecord;
        this.chTypeObject = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChTypeObject();
        this.chPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( this.chRecord && this.chRecord.chsn ) || this.isFromChUIConfig() ) {
            this.activate();
        }
        setTimeout( () => {
            this.dataLoading.set(false);
        }, 250 );
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCHClosureData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsCHDrawer.set({
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                this.chTypeDomain.recordEdited = true;
            },
        });
        this.sortableOptionsGeneralView.set(this.getSortableOptionsProperties(this.generalView(), this.updateChType.bind(this)));
        this.sortableOptionsStandardView.set(this.getSortableOptionsProperties(this.standardView(), this.updateChType.bind(this)));

        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig() || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer.set({
                "disabled": true
            });
            this.sortableOptionsGeneralView.set({
                "disabled": true
            });
            this.sortableOptionsStandardView.set({
                "disabled": true
            });
        }
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType(  ): void {
        this.updateCustomElementValidations();
        this.chTypeDomain.recordEdited = true;
    }

    initAttachmentBars () {
        this.clsAttachSettings = {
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

        this.standardClosureAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.clsAttachSettings );
        this.setupAttachBars( this.standardClosureAttachSettings );
    }

    assignViewDataSources ( generalView, standardView, CHDrawerView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( generalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( standardView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( CHDrawerView );
    }

    dataModified () {
        if ( this.chRecord.chsn  ) {
            this.domain.isChUpdating.set(true);
            //Lock the record
            super.lockChRecord(this.chRecord.chsn);
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup(): void {
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.CHDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateChType.bind(this) );
    }

    drilldownRevisedBy() {
        if (this.isFromChUIConfig()) {
            return;
        }
        this.showInfoDrillDown(this.lang().REVISED_BY, {
            drilldownType:  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            drilldownValue: this.chLineItem.whoModified,
            businessUnit: this.chLineItem.businessUnit
        });
    }

    defaultUiFields (): void {
        this.CHDrawerView.set([

        ]);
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
                "dataSourceName": "this",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":      "revision",
                "drawRedBorder":  false,
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSource":              this.chLineItem,
                "dataSourceName": "chLineItem",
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
                "dataSource":     this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "lineQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSource":     this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":      "lineQty",
                "drawRedBorder":  false,
                "helpdoc_key":    "QUANTITY"
            },
            {
                "id":                "shipDate",
                "elementType":       "date",
                "displayLabelID":    "SHIP_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":         "shipDate",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "DATE_SHIPPED"
            },
            {
                "id":                "trackingNumber",
                "elementType":       "input",
                "displayLabelID":    "TRACKING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "maxlength":         30,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":         "trackingNumber",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "TRACKING_NUMBER"
            },
            {
                "id":                "customerNotified",
                "elementType":       "checkbox",
                "displayLabelID":    "CUSTOMER_NOTIFIED",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSource":        this.chLineItem,
                "dataSourceName": "chLineItem",
                "bindValue":         "customerNotified",
                "drawRedBorder":     false,
                "ngChangeEvent":     this.dataModified.bind(this),
                "helpdoc_key":       "CUSTOMER_NOTIFIED"
            }
        ]);

        this.standardView.set([
            {
                "id":                      "clsCommentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLS_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSource":              this.chLineItem,
                "dataSourceName":          "chLineItem",
                "bindValue":               "clsCommentsText",
                "attachmentSettings":      this.clsAttachSettings,
                "attachmentSaveEvent":     this.saveClsCommentsAttachments.bind(this),
                "ngChangeEvent":           this.updateClsCommentsText.bind(this),
                "drawRedBorder":           false,
                "zoomMemoEvent":       this.zoomMemoEvent.bind(this),
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ]);

        if (this.isFromChUIConfig() && this.chTypeDomain && this.chTypeDomain.localizationService) {
            [ ...this.generalView(),
                ...this.standardView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.chTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.chTypeDomain.isScreenReadOnly;
                    }
                });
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
    }

    validateCustomFields(): boolean {
        this.validData.set(true);
        this.focusId = "";

        this.generalView().forEach( (element) => {
            this.isElementValid(element);
        });

        this.standardView().forEach( (element) => {
            this.isElementValid(element);
        });

        if (!this.validData()) {
            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    zoomMemoEvent(e: Event, element: TipQaUiElement) {
        this.openZoomMemoForm(element);
    }

    loadCHClosureData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Ch Dispsotion information to the UI: Fields, grids and the Ch Dispsotion Objective attachment bar. */
    bindDataToScreen () {
        if ( !this.isFromChUIConfig() && this.chRecord ) {
            this.setHeaderInfo(this.chRecord);
            if ( this.chData.chClosures && this.chData.chClosures.length > 0 ) {
                this.chLineItem = this.getCHLine( 0 );
                this.currentNumber.set(0);
                this.letterHighest = this.chData.chClosures[this.chData.chClosures.length - 1].chLetter;
                this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
                this.updateViews();
            } else {
                this.chLineItem = {};
                this.currentNumber.set(-1);
                this.creatingCH.set(true);
            }
        }
        // this.formatDate();
        this.loadUILayoutForChClosure();
    }

    enableDisableFields () {
        this.isChNonTraceable.set(this.chRecord.chSerials == 'F');
        if ( this.chPwAdmin.allowProcWcl == 'T' && this.chRecord.chStatus == 'WCL' ) {
            this.domain.setProcessEnabled( true );
        }
    }

    drawAsterisks () {
        this.lookUpUIElementById.get("clsCommentsText").isRequired = false;
        if ( this.chTypeObject.mustEnterClosureComment == "P" || this.chTypeObject.mustEnterClosureComment == "M" ) {
            this.lookUpUIElementById.get("clsCommentsText").isRequired = true;
        }
        // ✨ Trigger refresh to notify tip-qa-ui components of property changes
        this.refreshDataSource.update(v => v + 1);
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    process () {
        this.processClick.set(true);
        this.saveData().then( () => {
            this.validateChClosureata();
        } );
    }

    validateChClosureata ( continueWithEmptyComments? ) {
        // for ( let i = 0; i < this.chData.chClosures.length; i++ ) {
        //     if ( this.lookUpUIElementById.clsCommentsText.isRequired && this.isNullOrEmpty( this.chData.chClosures[i].closeMtsn ) ) {
        //         if ( this.chTypeObject.mustEnterClosureComment == "P" ) {
        //             this.lookUpUIElementById.clsCommentsText.drawRedBorder = true;
        //             this.warningMessage = this.lang().CLS_COMMENTS_REQ + ": " + this.chData.chClosures[i].letterAndLine;
        //             this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             return false;
        //         } else if ( this.chTypeObject.mustEnterClosureComment == "M" && !continueWithEmptyComments ) {
        //             this.warningMessage = this.lang().CLS_COMMENTS_EMPTY_WARN + ": " + this.chData.chClosures[i].letterAndLine + ". ";
        //             angular.element( '#warnOnEmptyComment' ).modal( 'show' );
        //             return false;
        //         }
        //     }
        // }

        if(!this.validateCustomFields()){
            return false;
        }

        this.processToNextChStatus();
    }

    saveData ( cleanup? ) {
        let chLineList = lodash.cloneDeep( this.chData.chClosures );
        for ( var i = 0; i < chLineList.length; i++ ) {
            chLineList[i].shipDate = dateToFrmtDate( chLineList[i].shipDate );
        }
        let params = {
            "chClosures":   chLineList,
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
            return Promise.resolve([]);
        } else {
            return firstValueFrom(this.chClosureService.saveChClosure( params )).then( data => {
                let dataaaaa = lodash.cloneDeep(data);
                // TODO: Fix hlog usage - $log.info( 'Received: ', dataaaaa );
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.resolve([]);
                } else {
                    this.updateDmWhereUsedList();
                    this.chData.chClosures = data.chClosures;
                    super.chDataWasSaved ();
                    this.dataLoading.set(true);
                    this.saveCustomElementsData(this.chLineItem.chLetter);
                    this.chLineItem = this.getCHLine( this.currentNumber() );
                    this.domain.setChData( this.chData );
                    this.chDataCopy = lodash.cloneDeep(this.domain.getChData());
                    this.setHeaderInfo(this.chData.chRecord);
                    if ( !this.processClick() ) {
                        this.checkFromState();
                    }
                    this.updateViews().then( () => {
                        return Promise.resolve([]);
                    });
                    setTimeout( () => {
                        this.dataLoading.set(false);
                    }, 250 );
                    return Promise.resolve([]);
                }
            } );
        }
    }

    checkFromState () {
        if ( this.siState == "/app/sourceinspection/sourcenccriteriaselect" ) {
            this.navigate(['/app/sourceinspection/sourceresults']);
        } else if ( this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate" ) {
            this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
        } else if (this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult") {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectresult']);
        }
    }

    processToNextChStatus () {
        let self = this;
        if ( this.chTypeObject.dfltApprGrpWcl && this.chTypeObject.dfltApprGrpWcl === this.chTypeObject.dfltApprGrpWcl.toLowerCase() ) {
            this.chRecord.chWhoResp = this.chTypeObject.dfltApprGrpWcl;
            this.processToNextStatus();
        } else if ( this.chTypeObject.dfltApprGrpWcl ) {
            let params = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": this.chTypeObject.dfltApprGrpWcl
            };
            this.chClosureService.getApprovalData( params )
                .subscribe( data => {
                    if ( data.message ) {
                        if (self.lang()[data.message]) {
                            self.warningMessage = self.lang()[data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loginIdGridData.set(data.loginIdList);
                        if ( this.loginIdGridData() && this.loginIdGridData().length > 0 ) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            const loginModal = this.loginIdModal();
                            if (loginModal) {
                                showModal(loginModal.nativeElement);
                            }
                        } else {
                            this.chRecord.chWhoResp = data.approvalGroup;
                            this.processToNextStatus();
                        }
                    }
                } );
        } else {
            this.processToNextStatus();
        }
    }

    viewLetterList() {
        this.letterListGridConfig = this.getLetterListGridConfig();
        this.letterListGridData.set([]);
        const letterListModal = this.letterList();
        if (letterListModal) {
            showModal(letterListModal.nativeElement);
        }
        this.loadLetterList();
    }

    /* Letter List */
    getLetterListGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.chClosureService.getLetterListGridColumns( this.lang() );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": "infinite"
        };
        gridConfig.showBorders = true;
        return gridConfig;
    }

    loadLetterList() {
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "status":       'WE'
        };
        this.chClosureService.getChLetterList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.letterListGridData.set(data.chLetterList);
            }
        });
    }

    loginIdModalClickOk () {
        this.chRecord.chWhoResp = this.assignToTemp();
        const loginModal = this.loginIdModal();
        if (loginModal) {
            hideModal(loginModal.nativeElement);
        }
        this.processToNextStatus();
    }

    loginIdModalClickCancel () {
        this.assignToTemp.set("");
        const loginModal = this.loginIdModal();
        if (loginModal) {
            hideModal(loginModal.nativeElement);
        }
    }

    clickWarningYes () {
        this.userAcceptedAllWarnings.set(true);
        const loginModal = this.loginIdModal();
        if (loginModal) {
            hideModal(loginModal.nativeElement);
        }
        this.processToNextStatus();
    }

    processToNextStatus () {
        // TODO: Fix hlog usage - $log.info( 'processToNextStatus' );
        let params = {
            "chsn":                    this.chRecord.chsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "userAcceptedAllWarnings": this.userAcceptedAllWarnings(),
        };
        this.chClosureService.processToNextChStatus( params )
            .subscribe( data => {
                if ( data.message && data.message == "LINKED_CA_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE") {
                    this.userAcceptedAllWarnings.set(false);
                    this.warningMessage = this.lang()[data.message];
                    this.warningMessage = this.warningMessage.replace("%1%", data.openLinkedItems);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.message && data.message == "LINKED_NC_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE") {
                    this.userAcceptedAllWarnings.set(false);
                    this.warningMessage = this.lang()[data.message];
                    this.warningMessage = this.warningMessage.replace("%1%", data.openLinkedItems);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let reqParams = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "siteCode":       data.chRecord.siteCode,
                            "supplierNumber": data.chRecord.chSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.chClosureService.getChRecord( reqParams )
                            .subscribe( chData => {
                                if ( chData.message ) {
                                    if (this.lang()[chData.message]) {
                                        this.warningMessage = this.lang()[chData.message];
                                    } else {
                                        this.warningMessage = chData.message;
                                    }
                                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.domain.setChData( chData );
                                    this.chRecord = chData.chRecord;
                                    this.setHeaderInfo(this.chRecord);
                                    if ( this.userData.restrictSupplier ) {
                                        this.getDefaultContacts();
                                    }
                                    this.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        if ( this.chRecord.chStatus == 'CLS' ) {
            super.navigateToPage( 'chclosure' , { "autoDisplayPopup83": false }, true);
            if ( this.siState == "/app/sourceinspection/sourcenccriteriaselect" ) {
                this.navigate(['/app/sourceinspection/sourceresults']);
            } else if ( this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate" ) {
                this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
            }
        }
    }

    setActiveRecord ( index ) {
        // TODO: Fix hlog usage - $log.info( 'setActiveRecord' );
        if ( !this.isNullOrEmpty( this.chData.chClosures ) && index != this.currentNumber() && index >= 0 && index < this.chData.chClosures.length ) {
            // No need to hit the server if nothing changed
            if (this.domain.isChUpdating()) {
                this.saveData().then( () => {
                    this.chLineItem = this.getCHLine( index );
                    this.loadCustomElementsData(this.chLineItem.chLetter);
                    this.updateViews();
                } );
            } else {
                this.chLineItem = this.getCHLine( index );
                this.loadCustomElementsData(this.chLineItem.chLetter);
                this.updateViews();
            }
        }
    }

    clickPrevious () {
        this.setActiveRecord( this.currentNumber() - 1 );
    }

    clickNext () {
        this.setActiveRecord( this.currentNumber() + 1 );
    }

    clickFirst () {
        this.setActiveRecord( 0 );
    }

    clickLast () {
        this.setActiveRecord( this.chData.chClosures.length - 1 );
    }

    allowPrev() {
        return this.currentNumber() > 0;
    }

    allowNext() {
        return this.chData && this.chData.chClosures && this.currentNumber()  <  this.chData.chClosures.length - 1;
    }

    clickCancel () {
        // TODO: Fix hlog usage - $log.info( 'clickCancel' );
        // let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.chLineItem = this.chData.chClosures[this.currentNumber()] = jQuery.extend( true, {}, this.chLineItemOrig );
        this.loadCustomElementsData(this.chLineItem.chLetter);
        this.updateViews();
    }

    getCHLine ( index ) {
        this.resetMemoTextFlags();
        let result = {};
        this.currentNumber.set(-1);
        if ( index > -1 ) {
            if ( this.chData.chClosures && this.chData.chClosures.length > index ) {
                this.currentNumber.set(index);
                result = this.chData.chClosures[index];
            }
        }
        // TODO: Fix hlog usage - $log.info("getCHLine: ", result);
        return result;
    }

    updateViews () {
        // TODO: Fix hlog usage - $log.info( 'updateViews chLineItem: ', this.chLineItem );
        this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
        this.formatDate();
        this.clsAttachSettings.attachmentGrp = this.chLineItem.attachmentGrp;
        return this.loadMemoTextForLetter().then( () => {
            // TODO: Fix hlog usage - $log.info("assignViewDataSources chLineItem: ", this.chLineItem);
            this.assignViewDataSources( this.generalView(), this.standardView(), this.CHDrawerView() );
            this.updateUiElementDataSource();
            return Promise.resolve([]);
        });
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [ this.generalView(), this.standardView(), this.CHDrawerView() ];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
        // ✨ Trigger refresh to notify all tip-qa-ui components that data has changed
        // This replaces the ngDoCheck behavior we removed from TipQaUiSignalComponent
        this.refreshDataSource.update(v => v + 1);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        if (this.chLineItem) {
            this.chLineItem.shipDate = this.chLineItem.shipDate ? dateToFrmtDateDetailedWithoutAmPm(frmtDateToDate(this.chLineItem.shipDate)) : null;
        }
    }

    updateMemosTextForLetter () {
        if ( this.chLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.closeMtsn, this.chLineItem.clsCommentsText );
        }
    }

    loadMemoTextForLetter () {
        // TODO: Fix hlog usage - $log.info("loadMemoTextForLetter start chLineItem: ", this.chLineItem);
        let descriptionMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.closeMtsn,
            "businessUnit": this.chLineItem.businessUnit
        };

        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let clMemoText = this.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( clMemoText ) {
                this.chLineItem.clsCommentsText = clMemoText;
                // TODO: Fix hlog usage - $log.info("loadMemoTextForLetter end chLineItem: ", this.chLineItem);
                // ✨ Trigger change detection for HTML editor
                this.cdr.markForCheck();
                return Promise.resolve([]);
            } else {
                return firstValueFrom(this.chClosureService.getMemoText( descriptionMemoReqDto ))
                    .then( data => {
                        this.chLineItem.clsCommentsText = data.text;
                        this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                        // TODO: Fix hlog usage - $log.info("loadMemoTextForLetter end chLineItem: ", this.chLineItem);
                        // ✨ Trigger change detection for HTML editor
                        this.cdr.markForCheck();
                        return Promise.resolve([]);
                    } );
            }
        } else {
            this.chLineItem.clsCommentsText = "";
            // TODO: Fix hlog usage - $log.info("loadMemoTextForLetter end chLineItem: ", this.chLineItem);
            // ✨ Trigger change detection for HTML editor
            this.cdr.markForCheck();
            return Promise.resolve([]);
        }
    }

    saveClsCommentsAttachments ( attachmentGrp ) {
        this.chLineItem.attachmentGrp = attachmentGrp;
        this.chLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClsCommentsText () {
        console.log( "updateClsCommentsText" );
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chClosures ) {
            for ( let i = 0; i < this.chData.chClosures.length; i++ ) {
                this.chData.chClosures[i].isTextRevised = 'F';
                this.chData.chClosures[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.clsAttachSettings.isViewOnly = true;
        this.standardClosureAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView(), this.standardView(), this.CHDrawerView() ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
        // ✨ Trigger refresh to notify tip-qa-ui components of read-only state changes
        this.refreshDataSource.update(v => v + 1);
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly.set(disabled);
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly()) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayoutForChClosure () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let chType = this.chTypeObject.chType;
            let typeRev = this.chTypeObject.typeRev;
            let businessUnit = this.chTypeObject.businessUnit;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     chType,
                "typeRev":      typeRev,
                "businessUnit": businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && lodash.isString( result.layoutObject ) ) {
                    let uiLayoutObj = JSON.parse( result.layoutObject );
                    if ( uiLayoutObj ) {
                        // TODO: Fix hlog usage - $log.info( "Loading custom layout from server" );
                        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.CHDrawerView ] );
                        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap( [ this.generalView(), this.standardView(), this.CHDrawerView() ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.generalView, this.generalView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.standardView, this.standardView(), allSavedElements, allDefaultElements ));
                        }
                        if ( uiLayoutObj.CHDrawerView ) {
                            this.CHDrawerView.set(uiLayoutUtils.mergeUiLayout( uiLayoutObj.CHDrawerView, this.CHDrawerView(), allSavedElements, allDefaultElements ));
                        }
                    }
                } else {
                    // TODO: Fix hlog usage - $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + chType );
                    if ( result && result.message ) {
                        // TODO: Fix hlog usage - $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView(), this.standardView(), this.CHDrawerView() );
                let combinedArrayOfAllSection = [ this.generalView(), this.standardView(), this.CHDrawerView() ];
                this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                // ✨ Re-bind data sources after UI layout is loaded
                // Note: refreshDataSource is triggered later in drawAsterisks() after localizationService is set
                uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
                if ( this.isNullOrEmpty( this.chData.chClosures ) && !this.isFromChUIConfig() ) {
                    this.setScreenViewOnly();
                    this.isFirstLoad.set(true);
                }
                super.setHeaderInfo( this.chRecord );
                if ( this.isFromChUIConfig() ) {
                    this.setIsStatusViewOnly( true );
                } else if ( !this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        if ( !this.domain.userHasEditAccess() || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true
                                || !this.hasClosureTabEditAccess() || !this.domain.relatedChTypeAllowsEdit()) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else if ( this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        if ( !this.domain.userHasEditAccess() || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH )
                                || !this.hasClosureTabEditAccess() || !this.domain.relatedChTypeAllowsEdit()) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else {
                    this.setScreenViewOnly()
                }

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly()
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther()) {
                                this.setScreenViewOnly();

                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                        if (this.stateParams.autoDisplayPopup83) {
                            this.openPopup83(this.isStatusViewOnly(), this.chRecord, (this.chTypeObject.frcCmpltClsPop === 'T') ? true : false, this.chLineItem.chLetter);
                        }
                    });
                }
                if ( this.isFromChUIConfig() != true ) {
                    this.enableDisableFields();
                    this.loadCustomElementsData(this.chLineItem.chLetter);
                } else {
                    this.uiConfigSetup();
                    this.refreshDataSource.update(v => v + 1);
                }
                // TODO Chinmoy: Ensure if necessary and if yes, find Appropriate Syntax
                // $('#clsCommentsText').attr('contenteditable', !this.lookUpUIElementById["clsCommentsText"].isReadOnly);
                this.drawAsterisks();
            } );
        });
    }

    getDefaultContacts () {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.angularDataService.getSupplierDefaultContacts( params ).pipe(map(response => response.body)).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if ( data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if ( data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChTypeObject( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let chType = this.chTypeObject.chType;
        let typeRev = this.chTypeObject.typeRev;
        let generalView = uiLayoutUtils.getViewWithoutDataSources( this.generalView(), true );
        let standardView = uiLayoutUtils.getViewWithoutDataSources( this.standardView(), true );
        let CHDrawerView = uiLayoutUtils.getViewWithoutDataSources( this.CHDrawerView(), true );

        let uiLayout = { "generalView": generalView, "standardView": standardView, "CHDrawerView": CHDrawerView };
        let uiLayoutString = JSON.stringify( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        // TODO: Fix hlog usage - $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.lang().ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        } );
        //     }
        // });
    }

    openStandardTextFind() {
        let copyToAttachmentDTO = {
            "moduleType":    this.clsAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.clsAttachSettings.businessUnit,
            "attachmentGrp": this.clsAttachSettings.attachmentGrp
        };
        this.domain.standardTextFindFormComponent.loadComponent().then(standardTextFindForm => {
            standardTextFindForm.showFindForm(false, copyToAttachmentDTO, "appliesToChClose");
        });
    }

    standardTextFindFormGridClickOK ( memo: string, attachmentGrp: number, attachmentGrpUpdated: boolean ): void {
        if ( this.chLineItem.clsCommentsText ) {
            this.chLineItem.clsCommentsText = this.chLineItem.clsCommentsText + "\n" + memo;
        } else {
            this.chLineItem.clsCommentsText = memo;
        }
        if (attachmentGrpUpdated) {
            this.clsAttachSettings.attachmentGrp = attachmentGrp;
            this.chLineItem.attachmentGrp = attachmentGrp;
            this.chLineItem.isAttachmentRevised = 'T';
        }
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
        // ✨ Trigger refresh to update UI immediately
        this.refreshDataSource.update(v => v + 1);
    }

    getLoginIdGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer); //Load default config from Grid Component
        gridConfig.columns = this.chClosureService.getLoginIdGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            const loginIdGrid = this.loginIdDataGrid();
            if (loginIdGrid) {
                let dataGrid = loginIdGrid.getGridInstance( );
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes([0] );
                    this.setData( e.component.getSelectedRowsData()[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData() );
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

    setData ( data ) {
        if ( data ) {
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
                    if ( ( !transitionInfo.goingToState.includes( "/app/complainthandling" ) || transitionInfo.goingToState.includes( "/app/complainthandling/chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    } else {
                        this.updateMemosTextForLetter();
                    }
                    //this.domain.lockedByOther.set(false);
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    break;
                case "tip:download":
                    if ( this.clsAttachSettings.viewingDoc || this.standardClosureAttachSettings.viewingDoc ) {
                        this.clsAttachSettings.viewingDoc = false;
                        this.standardClosureAttachSettings.viewingDoc = false;
                        doLogout = true;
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
                    break;
            }
        }
        return doLogout;
    }

    // openZoomMemoForm ( element ) {
    //     this.zoomElement = element;
    //     angular.element( "#zoomMemo" ).modal( "show" );
    //     openZoomMemoForm( this );
    // }

    openZoomMemoForm(element: TipQaUiElement) {
        this.zoomElement = element;
        this.zoomElement.textValue = element.dataSource[element.bindValue];
        this.zoomMemoFormComponent.loadComponent().then(zoomMemoForm => {
            zoomMemoForm.openZoomMemoForm(this.zoomElement);
        });
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setClosureEditAccess() {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.CHtsClosure503) && this.userData.menuAccessMap.CHtsClosure503.accessType == 'E');
    }

    openPopup(popupVal) {
        if (popupVal === 83) {
            this.openPopup83(this.isStatusViewOnly(), this.chRecord, (this.chTypeObject.frcCmpltClsPop === 'T'), this.chLineItem.chLetter);
        }
    }

    updateDmWhereUsedList(): void {
        let commentAttachment = uiLayoutUtils.getAttachmentBarComponentByElementId(this.elementComponentList(), "clsCommentsText");
        if (commentAttachment) {
            const commentSettings = commentAttachment.settings();
            this.clsAttachSettings = {
                ...commentSettings,
                prevAttachGrp: commentSettings.attachmentGrp,
                dmWhereUsedDTOList: []
            };
            for (let savedLine of this.chData.chClosures) {
                let prevLine = this.chDataCopy.chClosures?.find(row => row.chClosurePk == savedLine.chClosurePk);
                if (!prevLine || savedLine.attachmentGrp != prevLine.attachmentGrp) {
                    this.clsAttachSettings.dmWhereUsedDTOList.push({
                        prevAttachGrp: prevLine ? prevLine.attachmentGrp : 0,
                        attachmentGrp: savedLine.attachmentGrp ?? 0,
                        moduleType:    this.clsAttachSettings.moduleType,
                        businessUnit:  this.clsAttachSettings.businessUnit,
                        seqSuppNum:    savedLine.chsn?.toString(),
                        attachBarName: "Closure Comments"
                    });
                }
            };

            // Update element references AFTER settings are updated
            // This ensures tip-qa-ui receives complete data when input signal triggers
            this.updateElementAttachmentSettings("clsCommentsText", this.clsAttachSettings);

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.clsAttachSettings],
                commentAttachment.attachmentService,
                commentAttachment.lang()
            );
        }
    }

    /**
     * Helper method to update element's attachmentSettings reference in view arrays
     * Searches through standardView to find the element
     * This handles custom UI layouts where elements can be moved between views
     */
    private updateElementAttachmentSettings(elementId: string, newSettings: TipAttachmentSettings): void {
        const allViews = [
            this.standardView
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

export { ChClosureComponent as ChClosure };
