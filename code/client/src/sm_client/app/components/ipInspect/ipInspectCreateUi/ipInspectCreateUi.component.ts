import * as lodash from 'lodash';
import { Router } from '@angular/router';
import {IpInspectCommonController} from "../ipInspectCommon.controller";
import {ChangeDetectionStrategy, Component, effect, OnDestroy, OnInit, signal, viewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {NotificationService} from "src/sm_client/app/common/notification/notification.service";
import {TipSharedService} from "../../../sharedTools/tipSharedService.service";
import {ipInspectCreateUiService} from "./ipInspectCreateUi.service";
import {IpInspectDomain} from "../ipInspect.domain";
import {IpTypeParamsDomain} from "../../ipInspectAdministration/ipTypeParams/ipTypeParams.domain";
import {IpInspectService} from "../ipInspect.service";
import {uiLayoutUtils} from "../../../utils/uiLayoutUtils";
import {TipUiSortableOptions, TipUiSortableComponent} from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {TipQaUiElement} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {TipZoomMemoFormComponent} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import {TipAdminUiDrawerComponent} from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component";
import {TipQaUiSignalComponent} from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component";
import {TipValidationTypeInfoComponent} from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
@Component({
    selector: 'ip-inspect-create-ui',
    templateUrl: './ipInspectCreateUi.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAdminUiDrawerComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent,
        TipZoomMemoFormComponent
    ]})
export class IpInspectCreateUi extends IpInspectCommonController implements OnInit, OnDestroy {
    historyRecord:boolean;
    canEditIpUiConfig: boolean;
    readonly sortableOptionsAdminDrawer = signal<TipUiSortableOptions>(null);
    readonly sortableOptionsCriticalView = signal<TipUiSortableOptions>(null);
    criticalView = signal<TipQaUiElement[]>([]);
    receiving: boolean;
    zoomElement:any;
    readonly zoomMemoForm = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    readonly adminUiDrawerComponent = viewChild<TipAdminUiDrawerComponent>(TipAdminUiDrawerComponent);

    constructor ( readonly ipIdentService: ipInspectCreateUiService,  readonly domain: IpInspectDomain,
                  readonly iptypeparamsdomain: IpTypeParamsDomain, notificationService:NotificationService, public tipSharedService:TipSharedService,  public ipInspectService: IpInspectService, protected router: Router ) {
        super( 'ipInspectCreateUi', domain, ipInspectService, iptypeparamsdomain, tipSharedService, notificationService, router);
        this.name = "ipInspectCreateUi";

        this.setupViewChildHelpers();
        this.setupDataSourceTracking();
    }

    // Wire up viewChild signals for initialization
    private setupViewChildHelpers() {
        effect(() => {
            const adminDrawer = this.adminUiDrawerComponent();
            if (adminDrawer) {
                adminDrawer.handleAdminUIPaneOpenClose('ipInspectCreateUiId', false);
            }
        });
    }

    // Track domain.inspectDetails and customElementData changes and update element dataSources reactively
    private setupDataSourceTracking() {
        effect(() => {
            const ipRec = this.domain.inspectDetails()?.ipRec; // Track signal with optional chaining
            const customData = this.customElementData(); // Track customElementData signal

            if (!ipRec) return;

            // Update dataSource immutably when signals change
            this.criticalView.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: el.isCustomElement ? customData : ipRec
                }))
            );

            this.adminDrawerView.update(elements =>
                elements.map(el => ({
                    ...el,
                    dataSource: el.isCustomElement ? customData : ipRec
                }))
            );
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.historyRecord = (this.iptypeparamsdomain && this.iptypeparamsdomain.showIpTypeHistory) ? true : false;
        this.domain.setIsStateFromIpUIConfig( true );
        this.isFromIpUiConfig.set(true);
        this.setLanguageFromUiConfiguration();
        this.canEditIpUiConfig = this.userData.menuAccessMap.IPfrmIpType478.accessType === "E";

        this.loadUiLayout();
        this.subscribeToEventQueueService(this.iptypeparamsdomain, "SAVE_CONFIGURATION", (event) => {
            this.saveConfiguration();
        });

        this.subscribeToEventQueueService(this.iptypeparamsdomain, "RECORD_CHANGED_CHILD", (event) => {
            this.loadUiLayout();
        });

        this.subscribeToEventQueueService(this.iptypeparamsdomain, "UI_CONFIG_LANGUAGE_CHANGED", (event) => {
            this.setLanguageFromUiConfiguration();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "iptypeparamsdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initUISortingOptions () {
        this.sortableOptionsAdminDrawer.set({
            "stop": () => {
                this.updateIpType(this);
            },
            "update": function ( ui) {
                if (this.receiving) {
                    this.updateIpType(this);
                    this.receiving = false;
                }
            }
        });
        this.sortableOptionsCriticalView.set({
            "stop": () => {
                this.updateIpType(this);
            },
            "update": ( ui ) => {
                if (this.receiving) {
                    this.criticalView().map((i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            this.updateIpType(this);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        });

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin || !this.canEditIpUiConfig || !this.isFromIpUiConfig() || this.historyRecord) {
            this.sortableOptionsAdminDrawer.set({
                "disabled": true
            });
            this.sortableOptionsCriticalView.set({
                "disabled": true
            });
        }
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView() ];
        uiLayoutUtils.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView() ];
        uiLayoutUtils.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateIpType.bind(this));
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.criticalView.set([...this.criticalView()]);
        this.adminDrawerView.set([...this.adminDrawerView()]);
    }

    loadUiLayout () {
        this.defaultUiFields();
        this.myType =  this.iptypeparamsdomain.selectedListRow ? this.iptypeparamsdomain.selectedListRow : null;
        if (this.myType ) {
            let tcode = this.myType.typeCode;
            let typeRev = this.myType.typeRev;

            let loadCustomElementPromise = this.loadCustomElements();
            Promise.all([ loadCustomElementPromise ]).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     tcode,
                    "typeRev": 		   typeRev,
                    "businessUnit": this.userData.businessUnit
                };

                super.loadUILayout( params ).then( result =>{
                    if ( result && lodash.isString( result.layoutObject ) ) {
                        let uiLayoutObj = JSON.parse( result.layoutObject );
                        if ( uiLayoutObj ) {
                            let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.adminDrawerView ]);
                            let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.criticalView(), this.adminDrawerView() ]);
                            if (uiLayoutObj.criticalView) {
                                this.criticalView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView(), allSavedElements, allDefaultElements));
                            }
                            if (uiLayoutObj.adminDrawerView) {
                                this.adminDrawerView.set(uiLayoutUtils.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView(), allSavedElements, allDefaultElements));
                            }
                        }
                    }

                    this.initUISortingOptions();
                    let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView() ];
                    this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap( combinedArrayOfAllSection );
                    if (this.isFromIpUiConfig()) {
                        this.setScreenViewOnly();
                    }
                    this.assignViewDataSources( this.criticalView(), this.adminDrawerView() );
                    if (this.isFromIpUiConfig() && this.userData.isWebAdmin) {
                        this.uiConfigSetup(); //Only for IpType maintenance
                        this.refreshDataSource.update(v => v + 1);
                    }

                } );
            });
        }
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        this.zoomMemoForm()?.openZoomMemoForm(element);
    }

    assignViewDataSources ( criticalView, adminDrawerView ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( criticalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( adminDrawerView );
        this.criticalView.set([...this.criticalView()]);
        this.adminDrawerView.set([...this.adminDrawerView()]);
    }

    setScreenViewOnly () {
        let combinedArrayOfAllSection = [ this.criticalView(), this.adminDrawerView() ];
        uiLayoutUtils.setScreenViewOnly( combinedArrayOfAllSection );
        // Update signals after mutation - create new array references for change detection
        this.criticalView.set([...this.criticalView()]);
        this.adminDrawerView.set([...this.adminDrawerView()]);
    }

    defaultUiFields () {
        const fields = this.ipInspectService.getCreateUiFields(this);
        this.criticalView.set(fields.createView);
        this.adminDrawerView.set(fields.adminDrawerView);

        if (this.isFromIpUiConfig() && this.iptypeparamsdomain) {
            [ ...this.criticalView(),
                ...this.adminDrawerView()
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = lodash.get(this, "iptypeparamsdomain.localizationService", null);
                        element.labelEditEnabled = this.userData.isWebAdmin;
                        // Clear event handlers that should not fire in UI config mode
                        element.ngBlurEvent = null;
                        element.ngEnterEvent = null;
                        element.ngChangeEvent = null;
                    }
                });
            // Update signals after mutation - create new array references for change detection
            this.criticalView.set([...this.criticalView()]);
            this.adminDrawerView.set([...this.adminDrawerView()]);
        }
    }

    updateIpType(scope) {
        this.iptypeparamsdomain.saveDataDisable = false;
        this.iptypeparamsdomain.dataChanged = true;
        this.iptypeparamsdomain.deleteDisable = true;
    }

    /**Load custom element in screen */
    loadCustomElements ( ) {
        let params: CustomElementGetRequestDTO = {
            "moduleFk":     this.myType.ipTypeKey,
            "moduleRev":    this.myType.typeRev,
            "moduleSn":     this.domain.inspectDetails().ipRec ? this.domain.inspectDetails().ipRec.ipsn : null,
            "businessUnit": this.myType ? this.myType.businessUnit : "",
            "moduleName":   "IP",
            "screenName":   'ipInspectIdent'
        };
        // this.customDataCaptureView = [];
        this.customElementData.set({});
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipIdentService.getAllCustomElements(params)).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage.set(this.lang()[message] ? this.lang()[message] : message);
                    this.showMessageBox( this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.hasCustomElement = true;
                        this.isCustomElementUpdated = false;
                        for (let i = 0; i < data.elements.length; i++) {
                            data.elements[i].isCustomElement = true;
                            this.prepareElementToDisplay(data.elements[i]);
                            this.adminDrawerView.update(arr => [...arr, data.elements[i]]);
                        }
                    }
                }
            });
        }
    }
    /**Call this function for each custom element */
    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = false;
        elementToView.isVisible = true;
        elementToView.isCustomElement = true;
        elementToView.canDelete = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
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
        elementToView.ngChangeEvent = this.valChanged.bind(this);
        elementToView.bindValue = elementToView.elementId;
        elementToView.bindValue2 = elementToView.elementId + 'ev2';
        elementToView.bindValue3 = elementToView.elementId + 'ev3';
        if ( elementToView.defaultSelectedOption ) {
            this.customElementData.update(data => ({...data, [elementToView.bindValue]: elementToView.defaultSelectedOption}));
        }
        if ( elementToView.maxLimitTc ) {
            elementToView.minLimitTc = elementToView.minLimitTc ? elementToView.minLimitTc : 0;
        }
        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            elementToView.attachmentSettings = this.getAttachmentSettings();
            elementToView.attachmentSaveEvent = ( ) => {
                this.valChanged();
            };
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    saveConfiguration() {
        //First save IP Type then use new revision of IP type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveIpType().then(success => {
        //     if (success) {
        //this.updateRecordsToElementsRelation();
        let ipType = this.iptypeparamsdomain.selectedListRow.typeCode;
        let typeRev = this.iptypeparamsdomain.selectedListRow.typeRev;
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView(), true);
        let adminDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView(), true);

        let uiLayout = { "criticalView": criticalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = JSON.stringify(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   'ipInspectCreateUi',
            "typeCode":     ipType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage.set(this.lang().ERROR_SAVING_UI_LAYOUT + result.message);
                this.showMessageBox( this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
        //     }
        // });
    }
}

