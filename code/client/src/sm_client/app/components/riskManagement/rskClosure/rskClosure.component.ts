import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, QueryList, ViewChild, ViewChildren, signal} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoadLayoutResponseDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutResponseDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { uiLayoutUtils } from "src/sm_client/app/utils/uiLayoutUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipQaUiComponent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.component";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { TipUiSortableComponent, TipUiSortableOptions } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { TipValidationTypeInfoComponent } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.component";
import { RiskManagementDomain, ExtendedRskRecord } from "../riskManagement.domian";
import { RiskManagementService } from "../riskManagement.svc";
import { RiskManagementCommonController } from "../riskManagementCommon.controller";
import { RskClosureService } from "./rskClosure.svc";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { DataSegmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.component";
import { RskRecord } from "src/sm_client/app/common/dataservice/domain/rskRecord.model";
import { RskCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/rskCreateOrUpdateRequestDTO.model";
import { SaveLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLayoutRequestDTO.model";
import { LoadLayoutRequestDTO } from "src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { RskTypeDomain } from '../rskAdministration/rskModuleSetup/rskType/rskType.domain';
import { TipAdminUiDrawerComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

interface RskClosureApqRecord extends ExtendedRskRecord {
    closureComment?: string}

@Component({
    selector: 'rsk-closure',
    templateUrl: './rskClosure.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiComponent,
        TipInfoDrilldownComponent,
        DataSegmentFindFormComponent,
        TipAdminUiDrawerComponent,
        TipZoomMemoFormComponent,
        TipUiSortableComponent,
        TipValidationTypeInfoComponent
    ]
})
export class RskClosureComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskRecord: RskClosureApqRecord;
    generalView: TipQaUiElement[];
    refreshDataSource = signal<number>(0);
    sortableOptionsAdminDrawer: TipUiSortableOptions;
    sortableOptionsGeneralView: TipUiSortableOptions;
    closureAttachSettings: TipAttachmentSettings;
    receiving: boolean;
    updating: boolean;
    
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(DataSegmentFindFormComponent) set dataSegmentFindFormInit(element: DataSegmentFindFormComponent) {
        this.dataSegmentFindForm.componentSetter(element);
    }
    @ViewChild(TipAdminUiDrawerComponent) set adminUiDrawerInit(element: TipAdminUiDrawerComponent) {
        if(element) {
            element.handleAdminUIPaneOpenClose('RSKClosureParentId', false);
        }
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChildren(TipQaUiComponent) elementComponentList: QueryList<TipQaUiComponent>;

    constructor(public rskClosureService: RskClosureService, public rskTypeDomain: RskTypeDomain, domain: RiskManagementDomain,
        riskManagementService: RiskManagementService, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super("rskClosure", domain, tipSharedService, notificationService, riskManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.isFromUIConfig = false;
        this.domain.currentTab = this.name;

        if (this.navigationService.getCurrentState().name?.includes('rsktypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.rskRecord = {};
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.setLanguageFromUiConfiguration();
        }

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_RSK, () => {
            this.saveData(false);
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.initializeRskClosureFields();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_TYPE_RECORD_CHANGED", (recordSaved) => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            if (recordSaved.payload) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "CANCEL_RSK_TYPE_CHANGES", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.subscribeToEventQueueService(this.rskTypeDomain, "RSK_SHOW_HISTORY_CHANGED", () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord());
            this.initializeUILayout();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.initializeRskClosureFields();
        if (this.navigationService.getCurrentState().name?.includes('rsktypeuiconfig')) {
            this.setLanguageFromUiConfiguration();
        }
    }

    setLanguageFromUiConfiguration(): void {
        const lang = lodash.get(this, "rskTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.lang.set(lang);
        }
    }

    initializeUILayout(): void {
        this.initAttachmentBars();
        this.loadUILayout().then(()=> {
            this.disableAllValidationIcons();
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.adminDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.generalView);
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.rskRecord = {};
            } else {
                this.loadCustomElementsData(this.rskRecord);
                this.loadMemoTextOfClosureTab();
                this.getAllAttachments();
            }
            if (this.isClosureViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarComponents = uiLayoutUtils.getAllAttachmentBarComponents(this.elementComponentList);
            this.subscribeForRecordLockNotification();
            // Trigger change detection for OnPush parent strategy after async layout load
            this.refreshDataSource.set(this.refreshDataSource() + 1);
        });
    }

    isClosureViewOnly(): boolean {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isRskStatusWCL();
    }

    isRskStatusWCL(): boolean {
        return (this.domain.getRskRecord()?.rskStatus == 'WCL');
    }

    getRskRecordForClosure(): void {
        this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord() ? this.domain.getRskRecord() : {});
    }

    getCombinedArrayOfAllSection(): TipQaUiElement[][] {
        return [ this.adminDrawerView, this.generalView ];
    }

    processUILayoutString(uiLayoutObj: any): void {
        let allSavedElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.generalView ]);
        let allDefaultElements: Map<string|number, TipQaUiElement> = uiLayoutUtils.createAndLoadLookUpMap([ this.adminDrawerView, this.generalView ]);
        let viewList: string[] = [ 'adminDrawerView', 'generalView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName: string, uiLayoutObj: any, allSavedElements: Map<string|number, TipQaUiElement>, allDefaultElements: Map<string|number, TipQaUiElement>): void {
        if (uiLayoutObj[viewName]) {
            this[viewName] = uiLayoutUtils.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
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
                    this.updateRskType();
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions(): void {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    initUISortingOptions (): void {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isScreenReadOnly())) {
            this.disableSortableOptions();
        }
    }

    initAttachmentBars (): void {
        let isViewOnly: boolean = this.isClosureViewOnly();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.closureAttachSettings);
    }

    setScreenViewOnly (): void {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    loadUILayout(): Promise<LoadLayoutResponseDTO> {
        this.defaultUiFields();
        if (this.domain.getRskType()?.typeRev) {
            return this.loadCustomElements().then(() => {
                let params: LoadLayoutRequestDTO = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getRskType().type,
                    "typeRev":      this.domain.getRskType().typeRev,
                    "businessUnit": this.userData.businessUnit
                };
                return super.loadUILayout(params).then(result => {
                    if (result && lodash.isString(result.layoutObject)) {
                        let uiLayoutObj: any = JSON.parse(result.layoutObject);
                        if (uiLayoutObj) {
                            this.processUILayoutString(uiLayoutObj);
                        }
                    } else {
                        if (result && result.message) {
                            // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                        }
                    }
                    return result;
                });
            });
        }
        return Promise.resolve({} as LoadLayoutResponseDTO);
    }

    updateRskType(): void {
        this.updateCustomElementsValidations();
        this.removeFieldsFromAdminDrawerView();
        this.rskTypeDomain.setRecordEdited(true);
        this.rskTypeDomain.setSaveDataDisable(false);
    }

    saveConfiguration(): void {
        this.updateRecordsToElementsRelation();

        let generalView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.generalView, true);
        let adminDrawerView: TipQaUiElement[] = uiLayoutUtils.getViewWithoutDataSources(this.adminDrawerView, true);
        let uiLayout: any = { "generalView": generalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString: string = JSON.stringify(uiLayout);

        let params: SaveLayoutRequestDTO = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getRskType().type,
            "typeRev":      this.domain.getRskType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeRskClosureFields(): void {
        this.getRskRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab(): void {
        this.rskRecord.closureComment = null;
        this.getMemoTextByMtsn(this.rskRecord.closureMtsn).then(data => {
            this.rskRecord.closureComment = data.text;
        });
    }

    getAllAttachments(): void {
        this.closureAttachSettings.attachmentGrp = this.rskRecord.closureAttachmentGrp;
    }

    saveClosureAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.rskRecord.closureAttachmentGrp = attachmentGrp;
        this.rskRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment(): void {
        this.rskRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    saveData(userAcceptedAllWarnings?: boolean): void {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let rskRecordParams: RskCreateOrUpdateRequestDTO = {
            "rskRecord":               this.getReadOnlyRskRecordOnThisScreen() as RskRecord,
            "isCreating":              this.domain.isRskCreating,
            "isUpdating":              this.domain.isRskUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.rskRecord.closureComment
        };
        this.formatDatesToString(rskRecordParams.rskRecord);

        this.riskManagementService.saveOrUpdateRskRecord(rskRecordParams).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            let message: string = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.updateDmWhereUsedList();
                if(data && data.rskData) {
                    this.setDomainRskDataAndRecord(data.rskData);
                }
                this.rskRecord = lodash.cloneDeep(this.domain.getRskRecord());
                this.saveCustomElementsData(this.domain.getRskRecord())
                    .then(() => {
                        this.saveDataCompleted(data.rskData, data.rskListRow, rskRecordParams.isCreating);
                        this.initializeRskClosureFields()
                    });
            }
        });
    }

    getReadOnlyRskRecordOnThisScreen(): ExtendedRskRecord {
        return lodash.cloneDeep(this.rskRecord);
    }

    validateRequiredCustomFields(): boolean {
        let viewList: string[] = [ 'generalView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    handleValidationErrors(message: string): void {
        let errorAndWarningMessageObj: any = super.handleValidationErrors(message);
        let errorMessage: string = errorAndWarningMessageObj['errorMessage'];
        let warningMessage: string = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    removeFieldsFromAdminDrawerView(): void {
        let removeableFields: any = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement: TipQaUiElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id as string));
        let index: number = this.adminDrawerView.indexOf(removeElement);
        if (!isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer(): any {
        return {
            'rskDocumentCompleted': 'generalView'
        };
    }

    defaultUiFields (): void {
        this.adminDrawerView = [];
        this.generalView = [
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.rskRecord,
                "bindValue":               "whoModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isDrilldown":             true,
                "drilldownClickEvent":     this.drilldownRevisedBy.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSource":              this.rskRecord,
                "bindValue":               "dateModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "rskDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "RSK_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSource":              this.rskRecord,
                "bindValue":               "rskDocumentCompleted",
                "ngChangeEvent":           this.dataModified.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isRequired":              true,
                "helpdoc_key":             "RSKP_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettings":      this.closureAttachSettings,
                "attachmentSaveEvent":     this.saveClosureAttachments.bind(this),
                "dataSource":              this.rskRecord,
                "bindValue":               "closureComment",
                "width":                   "col-md-12",
                "ngChangeEvent":           this.updateClosureComment.bind(this),
                "zoomMemoEvent":            this.openZoomMemoForm.bind(this),
                "disableResize":           this.isClosureViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];
        if (this.isFromUIConfig && this.rskTypeDomain) {
            [ ...this.generalView
    ]
                .forEach(element => {
                    if (element) {
                        element.localizationService = this.rskTypeDomain.localizationService;
                        element.labelEditEnabled = this.userData.isWebAdmin && !this.rskTypeDomain.isScreenReadOnly();
                    }
                });
        }
    }

    disableAllValidationIcons(): void {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.rskTypeDomain && this.rskTypeDomain.isScreenReadOnly())) {
            uiLayoutUtils.disableValidationIcons(this.adminDrawerView);
            uiLayoutUtils.disableValidationIcons(this.generalView);
        }
    }

    openAddDataSegment(): void {
        this.dataSegmentFindForm.loadComponent()
            .then(element => super.addDataSegment(element))
    }

    updateDmWhereUsedList(): void {
        if (this.domain.allAttachmentBarComponents && this.domain.allAttachmentBarComponents.length > 0) {
            this.domain.allAttachmentBarComponents.forEach((att, index) => {
                const currentSettings = att.settings();
                this.domain.allAttachmentBarSettings[index] = {
                    ...currentSettings,
                    prevAttachGrp: currentSettings.attachmentGrp,
                    attachmentGrp: this.rskRecord.closureAttachmentGrp,
                    additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.rskRecord.rskPn,
                        null, "Closure Comments", this.rskRecord.rsksn)
                };
            });
            this.getAllAttachments();

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                this.domain.allAttachmentBarSettings,
                this.domain.allAttachmentBarComponents[0].attachmentService,
                this.domain.allAttachmentBarComponents[0].lang()
            );
        }
    }
}// Missing CommonModule export
