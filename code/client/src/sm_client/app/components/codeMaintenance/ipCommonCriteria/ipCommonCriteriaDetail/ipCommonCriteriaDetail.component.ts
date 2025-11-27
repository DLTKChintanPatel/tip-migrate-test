import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { AssetFamilyFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { IpCommonCriteriaController } from "../ipCommonCriteriaController";
import { IpCommonCriteriaDetailService } from "./ipCommonCriteriaDetail.service";
import $log from 'hlog'
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { IpCommonCriteriaDomain } from "../ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "../ipCommonCriteria.service";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GInspSkillLevel } from "src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model";
import { GClassCode } from "src/sm_client/app/common/dataservice/domain/gClassCode.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { GSamplePlans } from "src/sm_client/app/common/dataservice/domain/GSamplePlans.model";
import { GSampleLevels } from "src/sm_client/app/common/dataservice/domain/gSampleLevels.model";
import { IpCommCritHist } from "src/sm_client/app/common/dataservice/domain/ipCommCritHist.model";
import dxHtmlEditor from "devextreme/ui/html_editor";
import { GtToolFamilyResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtToolFamilyResponseDTO.model";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { CommonCriteriaValidationInterface } from "src/sm_client/app/interfaces/commonCriteriaValidation.interface";
import { ExtendedIpCommCrit } from "src/sm_client/app/common/dataservice/domain/ipCommCrit.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { isNullOrEmptyString } from "src/sm_client/app/utils/objectUtils";
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'ip-common-criteria-detail',
    templateUrl: './ipCommonCriteriaDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        AssetNumberFindFormComponent,
        AssetFamilyFindFormComponent,
        TipInfoDrilldownComponent,
        CapitalizeDirective
    ]
})
export class IpCommonCriteriaDetail extends IpCommonCriteriaController implements OnInit, OnDestroy, CommonCriteriaValidationInterface<ExtendedIpCommCrit> {

    ipCommonCriteriaDetailService : IpCommonCriteriaDetailService;
    ipCommonCriteriaDomain : IpCommonCriteriaDomain;
    gdtPrimaryList: string[];
    searchOnAssetType: string;
    reqToolsDuplicateWarning: string;
    requiredToolsEdit: boolean;
    customEditField: customEditFieldType;
    toolNumberBtnDisable: toolNumberBtnDisableType;
    isToleranceTypeCustom: boolean;
    requiredToolsGridConfig: TipGridConfig<any>;
    dataLoading: boolean;
    accountabilityValues: selectType[];
    critRecord: any;
    isToolNumberDisable: boolean;
    isScreenReadOnly: boolean;
    assetRecordType: string;
    reToolsEditRowIndex: number;
    measurementReqDisable: boolean;
    toleranceControlDisable: boolean;
    skillLevelElementArrayList: selectType[];
    skillLevelList: GInspSkillLevel[];
    classCodeElementArrayList: selectType[];
    classCodeList: GClassCode[];
    defectLocationList: GDefectLocation[];
    defectLocationElementArrayList: selectType[];
    methodList: GSamplePlans[];
    methodElementArrayList: selectType[];
    levelList: GSampleLevels[];
    levelElementArrayList: selectType[];
    aqlDisable : boolean;
    inspectionLevelDisable : boolean;
    percentQtyDisable : boolean;
    instructionMemoText: string;
    aqlArrayList: aqlType[];
    isDataModified: boolean;
    specMinDisable : boolean;
    specMaxDisable : boolean;
    bilateralToleranceDisable : boolean;
    positiveToleranceDisable : boolean;
    negativeToleranceDisable : boolean;
    targetDisable : boolean;
    methodDesc : string;
    classificationCodeDesc : string;
    skillLevelDesc : string;
    inspectionLevelDesc : string;
    okExecute: string;
    customDataCalcGridData : any[];
    customDataCalcGridContainer: string;
    customDataCalcGridGenericName: string;
    editCustomDataRow: boolean;
    customDataCalcGridConfig: any;
    currentCustomGrid : any;
    retrievalMethods: retrievalMethodsType[];
    customDataCaptureView: any;
    newCustomRowData: any;
    expanded: boolean;
    ipCommonCriteriaHistoryList: IpCommCritHist[];
    ipCommonCriteriaHistoryListGridConfig: TipGridConfig<IpCommCritHist>;
    dmTemplateAttachmentSettings: TipAttachmentSettings
    visibleAttachmentSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    auditTrailAttachmentSettings: TipAttachmentSettings;
    currentCommCritHistRecord: IpCommCritHist;
    ipCritInst: string;
    htmlEditor: dxHtmlEditor;
    searchOnAssetNumber : boolean
    searchOnAssetFamily : boolean;
    drawRedBorder: boolean;
    isRequired: boolean;
    qtyTypeList: string[];

    ipCommonCriteriaHistoryListGridContainer: string;
    ipCommonCriteriaHistoryListGenericName: string;
    requiredToolsGridContainer: string;
    requiredToolsGenericName: string;
    ipCommonCritHistGridHelper: GridHelper;
    requiredToolsGridHelper: GridHelper;
    customDataCalcGridHelper: GridHelper;
    @ViewChild('ipCommonCritHistDataGrid') ipCommonCritHistDataGrid: GridComponent;
    @ViewChild('requiredToolsDataGrid') requiredToolsDataGrid: GridComponent;
    @ViewChild('customDataCalcDataGrid') customDataCalcDataGrid: GridComponent;

    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;

    @ViewChild("instructionAttachment") instructionAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("dmTemplateAttachment") dmTemplateAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("visibleAttachment") visibleAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("auditTrailAttachment") auditTrailAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("memoTextContainer") memoTextHtmlEditorComponent: DxHtmlEditorComponent;

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(element);
    }

    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(ipCommonCriteriaDetailService: IpCommonCriteriaDetailService, angularDataService: AngularDataService,
        navigationService: NavigationService, ipCommonCriteriaDomain: IpCommonCriteriaDomain, tipSharedService: TipSharedService, ipCommonCriteriaService: IpCommonCriteriaService, router: Router) {
        super("ipCommonCriteriaDetail", angularDataService, navigationService, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService, router); 

        this.ipCommonCriteriaDetailService  = ipCommonCriteriaDetailService;
        this.ipCommonCriteriaDomain = ipCommonCriteriaDomain;
        this.gdtPrimaryList = this.getGdPrimaryList();
        this.searchOnAssetType = "assetNumber";
        this.reqToolsDuplicateWarning = "";
        this.ipCommonCriteriaDomain.requiredToolsList = [];
        this.requiredToolsEdit = false;
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
        this.customEditField = {};
        this.toolNumberBtnDisable = this.getToolNumberBtnDisable();
        this.critRecord = {};

        this.qtyTypeList = this.getGtTypeList();
        this.initAttachmentBars();
        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.ipCommonCriteriaDomain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.ipCommonCriteriaDomain.createNewDisable = false;
        this.ipCommonCriteriaDomain.deleteDisable = false;
        this.updateButtons();

        this.initializeCustomDataVariables();
        this.ipCommonCriteriaHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.ipCommonCriteriaHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.isToleranceTypeCustom = false;
       
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        })

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'CREATE_NEW_CRIT', () => {
            this.createNewCrit();
        })

        this.subscribeToEventQueueService(this.ipCommonCriteriaDomain,'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.isDataModified = false;
            this.ipCommonCriteriaDomain.requiredToolChanged = false;
            this.ipCommonCriteriaDomain.customDataEdited = false;
            this.cancelEdit();
            this.emptyDescriptionFields();
            this.loadDataOnScreen();
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.ipCommonCritHistGridHelper = new GridHelper(this.angularDataService, this.ipCommonCriteriaHistoryListGridContainer, this.ipCommonCriteriaHistoryListGenericName, this.ipCommonCritHistDataGrid.getGridInstance());
        this.ipCommonCriteriaHistoryListGridConfig = this.listGetGridConfig();

        this.requiredToolsGridHelper = new GridHelper(this.angularDataService, this.requiredToolsGridContainer, this.requiredToolsGenericName, this.requiredToolsDataGrid.getGridInstance());
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig();

        this.customDataCalcGridHelper = new GridHelper(this.angularDataService, this.customDataCalcGridContainer, this.customDataCalcGridGenericName, this.customDataCalcDataGrid.getGridInstance());
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig();

        this.initAttachmentBars();
        this.setEditorConfig();
        this.setAuditEditorConfig();
    }

    getGdPrimaryList() {
        return [ "", "~", "!", "#", "$", "%", "^", "&",
         "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
    }

    getGtTypeList() {
        return [ "", "P", "L" ];
    }

    getToolNumberBtnDisable() {
       return {
        "add":    true,
        "delete": true,
        "save":   true,
        "cancel": true
       }
    }

    onKeyPress(e) {
        if(e.target.value.length === 1 || e.charCode <48 || e.charCode > 57) {
            return false;
        }
        return true;
    }

    initAttachmentBars() {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "useDmTemplate":       true,
            "excludeDocRev":       true
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":             false,
            "moduleType":             "IP",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff", "bmp" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          this.isScreenReadOnly,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.auditTrailAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.ipCommonCriteriaDomain.allAttachmentBarComponents = [
            this.dmTemplateAttachmentBar,
            this.visibleAttachmentBar,
            this.instructionAttachmentBar
    ];
        this.ipCommonCriteriaDomain.instructionAttachmentBar = this.instructionAttachmentBar;
        this.ipCommonCriteriaDomain.dmTemplateAttachmentBar = this.dmTemplateAttachmentBar;
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.isToleranceTypeCustom = false;
        this.accountabilityValues = [
            { "label": "", "value": "" },
            { "label": "A - Acceptance Report", "value": "A" },
            { "label": "C - Characteristic", "value": "C" },
            { "label": "F - Functional Test", "value": "F" },
            { "label": "P - Product", "value": "P" }
        ];
        
        if(!this.ipCommonCriteriaDomain.isReactivating) {
            this.critRecord = !this.objectIsEmpty(this.ipCommonCriteriaDomain.modifiedCritRecord) 
                                ? lodash.cloneDeep( this.ipCommonCriteriaDomain.modifiedCritRecord ) 
                                : lodash.cloneDeep( this.ipCommonCriteriaDomain.selectedListRow );
        }

        if ( this.critRecord.ipCommCritPk || this.ipCommonCriteriaDomain.isReactivating ) {
            this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
            this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
            this.critRecord.critDate = dateToFrmtDate( this.critRecord.critDate );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.dmTemplateAttachmentSettings.businessUnit = this.critRecord.businessUnit; 
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.instructionAttachSettings.businessUnit = this.critRecord.businessUnit;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.visibleAttachmentSettings.businessUnit = this.critRecord.businessUnit;
            this.classCodeChanged();
            this.skillLevelChanged();
            this.enableDisableMeasurmentReq();
            this.changeMeasurementReq();
            this.handleTolearenceTypeSelection();
            this.isToleranceTypeCustom = this.critRecord.toleranceType == "C";
            this.methodChanged();
            this.inspectLevelChanged();
            if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                this.loadInstructionMemoText(this.ipCommonCriteriaDomain.isReactivating ? "T" : "F").then(() => {
					if (this.critRecord.instMtsn != null && this.critRecord.instMtsn != 0 
						&& !isNullOrEmptyString(this.instructionMemoText) && this.ipCommonCriteriaDomain.isReactivating) {
						this.critRecord.isInstTextRevised = 'T';
					}
				});
            }
            this.updateHeaderInfo( this.critRecord );
            this.getRequiredToolsGridList(this.critRecord);
        } else {
            this.ipCommonCriteriaDomain.deleteDisable = true;
            this.updateHeaderInfo();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess () {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        this.ipCommonCriteriaDomain.saveDataDisable = !this.objectIsEmpty(this.ipCommonCriteriaDomain.modifiedCritRecord) || this.isDataModified ? false : true;
        if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) || this.objectIsEmpty(this.ipCommonCriteriaDomain.selectedListRow)) {
            this.isScreenReadOnly = true;
            this.ipCommonCriteriaDomain.deleteDisable = true;
            if ( this.userData.menuAccessMap.IPfrmIpCommCrit121.accessType != 'E' ) {
                this.ipCommonCriteriaDomain.createNewDisable = true;
            }
        } else if ( !this.objectIsEmpty(this.ipCommonCriteriaDomain.modifiedCritRecord) || this.isDataModified ) {
            this.ipCommonCriteriaDomain.createNewDisable = true;
            this.ipCommonCriteriaDomain.deleteDisable = true;
        } else if ( !this.objectIsEmpty(this.ipCommonCriteriaDomain.selectedListRow) ) {
            this.ipCommonCriteriaDomain.createNewDisable = false;
            this.ipCommonCriteriaDomain.deleteDisable = false;
        }
        this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly; 
        this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
        this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
        this.dmTemplateAttachmentSettings.canInsertAttachment = !this.isScreenReadOnly;
        this.visibleAttachmentSettings.canInsertAttachment = !this.isScreenReadOnly;
        this.instructionAttachSettings.canInsertAttachment = !this.isScreenReadOnly;
        this.updateButtons();
    }

    convertStringToBoolean ( property: string ) {
        return property == "T" ? true : false;
    }

    assetNumberFindFormGridClickOK(selectedRows: AssetNumberFindFormResponseType) {
        if (selectedRows && selectedRows.selectedRows.length > 0) {
            if (this.checkAssetName(selectedRows.selectedRows[0].toolNum)) {
                this.reqToolsDuplicateWarning = this.vari[0].THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS;
                this.tipSharedService.messageDialogBoxService.show(this.reqToolsDuplicateWarning, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                return;
            }
            this.customEditField.assetName = selectedRows.selectedRows[0].toolNum;
            this.assetRecordType = 'N';
            this.ipCommonCriteriaDomain.requiredToolChanged = true;
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows: GtToolFamilyResponseDTO[]) {
        if (selectedRows && selectedRows.length > 0) {
            if (this.checkAssetName(selectedRows[0].toolFamily)) {
                this.tipSharedService.messageDialogBoxService.show(this.reqToolsDuplicateWarning, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.ipCommonCriteriaDomain.requiredToolChanged = true;
        }
    }

    checkAssetName(value: string) {
        let index = lodash.findIndex(this.ipCommonCriteriaDomain.requiredToolsList, (data => {
            return data.assetName === value;
        }));

        return index != -1;
    }

    openSearchOnTypeFindForm(showOrHide: string) {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                this.assetNumberFindForm.loadComponent().then(element => {
                    element.showFindForm(false);
                });
            } else {
                
                this.assetFamilyFindForm.loadComponent().then(element => {
                    element.showFindForm(false);
                })
            }
            //TODO: Set data on grid column
        } else {
            showModal("#assetTypeModal")
        }
    }

    handleAssetType() {
        if (this.searchOnAssetType == "assetNumber") {
            console.log('assetNumber');
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            console.log('assetFamily');
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    requiredToolsListGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaDetailService.getRequiredToolsGridColumns( this.vari[0] );
        gridConfig.height = 300;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
              // TODO: Fix hlog usage - $log.info('onContentReady', e);
              superOnContentReady(e);
          };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.critRecord.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    this.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                    this.ipCommonCriteriaDomain.requiredToolChanged = true;
                }
            }
        };
        return gridConfig;
    }

    onAssetNameValueChanged(val: string) {
        this.customEditField.assetName = val;
    }

    addNewRequiredTool() {
        this.ipCommonCriteriaDomain.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        let datagrid = this.requiredToolsDataGrid.getGridInstance();
        datagrid.addRow();
        this.ipCommonCriteriaDomain.saveDataDisable = true;
    }

    deleteRequiredTool() {
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
        this.ipCommonCriteriaDomain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.ipCommonCriteriaDomain.requiredToolsList.length == 0) this.toolNumberBtnDisable.delete = true;
        if (this.critRecord.minimumNumberToolsRequired > 0) {
            this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired - 1;
        }
        this.dataChanged();
    }

    saveRequiredToolRecord() {
        if (!this.requiredToolsEdit) {
            let NewRecord: any = {};
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            this.ipCommonCriteriaDomain.requiredToolsList.push(lodash.cloneDeep(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < this.ipCommonCriteriaDomain.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.ipCommonCriteriaDomain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.ipCommonCriteriaDomain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
        }
        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit() {
        let datagrid = this.requiredToolsDataGrid.getGridInstance();
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
    }

    enableDisableMeasurmentReq () {
        this.measurementReqDisable = this.critRecord.measurementType == 'A';
        this.critRecord.measurementReq = this.critRecord.measurementType == 'A' ? "F" : this.critRecord.measurementReq;
    }

    measurementTypeChanged(): void {
        this.dataChanged();
        this.enableDisableMeasurmentReq();
        this.defaultPreloadDataCaptureInfo();
        this.critRecord.numberRowsPerPiece = null;
    }

    changeMeasurementReq () {
        if (this.critRecord.measurementReq == "T" || this.critRecord.allowAttributeSpecs == "T") {
            this.toleranceControlDisable = false;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
            }
        } else {
            this.toleranceControlDisable = true;
            if ( !this.dataLoading ) {
                this.critRecord.minimumDecimalPrecision = null;
                this.critRecord.gdtPrimary = null;
                this.critRecord.units2 = null;
                this.critRecord.allowAttributeSpecs = 'F';
                this.critRecord.machineCapable = 'F';
                this.resetMachineData(this.critRecord);
            }
        }

        this.dataChanged();
    }

    loadDescriptionListsData () {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        this.classCodeElementArrayList = [];
        this.classCodeList = [];
        this.defectLocationList = [];
        this.defectLocationElementArrayList = [];
        this.methodList = [];
        this.methodElementArrayList = [];
        this.levelList = [];
        this.levelElementArrayList = [];
        let params = {
            "appliesToModule": "IP"
        };
        return firstValueFrom(this.ipCommonCriteriaDetailService.getDescriptionListsData(params)).then( data =>{
            if ( (data as any).message ) {
                let warningMessage = (data as any).message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return Promise.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel", "skillDesc" );
                this.generateElementArrayFromObjects( this.defectLocationList, this.defectLocationElementArrayList, "defectLocation", "defectLocDesc" );
                this.generateElementArrayFromObjects( this.methodList, this.methodElementArrayList, "planCode", "planName", false );
                if (this.critRecord && this.critRecord.planCode) {
                    this.dependentListPopulateDefault();
                }
                return Promise.resolve();
            }
        } );
        
    }

    classCodeChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            this.dependentListPopulateDefault();
        }
        this.dataChanged();
    }

    skillLevelChanged () {
        this.dataChanged();
    }

    methodChanged () {
        if ( this.critRecord.planCode == "1916" ) {
            if ( !this.critRecord.classification || !this.getFieldValue( "classification", this.critRecord.classification, "classification", this.classCodeList ) ) {
                let warningMessage = this.vari[0].CLASSCODE_REQUIRED_1916;
                this.okExecute = "methodReset";
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.warnClickOK();
                })
                return;
            }
        }
        this.getAqlSampleListByPlanCode();
        this.enableDisableBasedOnPlanCode();
        this.dependentListPopulateDefault();
        this.dataChanged();
    }

    resetMethod () {
        let sampMethod = this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt ? this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt : "";
        // TODO: Fix hlog usage - $log.info( "resetMethod: ", sampMethod );
        this.critRecord.planCode = sampMethod;
    }

    inspectLevelChanged () {
        // TODO: Fix hlog usage - $log.info( "inspectLevelChanged" );
        this.dataChanged();
    }

    dependentListPopulateDefault () {
        let cls = this.critRecord.classification;
        let level = this.getFieldValue( "classCriticalityCode", cls, "classification", this.classCodeList );
        let pcode = this.critRecord.planCode;
        let tarr;
        switch ( pcode ) {
            case "1916":
                let tempArray = this.classCodeList.filter( item => item.classification );
                this.generateElementArrayFromObjects( tempArray, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == "1916" );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );

                // if (!tarr.map(item => item.inspectionLevel).includes(this.critRecord.inspectionLevel)) {
                switch (level) {
                    case 'Minor':
                        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.initMinorSampLvl1916;
                        break;
                    case 'Major':
                        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.initMajorSampLvl1916;
                        break;
                    case 'Critical':
                        tarr = this.levelList.filter(item => item.inspectionLevel == "1916-VII");
                        this.generateElementArrayFromObjects(tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
                        this.critRecord.inspectionLevel = "1916-VII";
                        break;
                    default:
                        break;
                }
                break;
            case "Z14":
            default:
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification", "description" );
                tarr = this.levelList.filter( item => item.planCode == pcode || (!this.isPlanCodeSpecial() && !item.planCode) );
                this.generateElementArrayFromObjects( tarr, this.levelElementArrayList, "inspectionLevel", "inspLevelName" );
                break;
        }
    }

    enableDisableBasedOnPlanCode () {
        this.aqlDisable = false;
        this.inspectionLevelDisable = false;
        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.aqlDisable = true;
            this.inspectionLevelDisable = true;
        } else if ( this.critRecord.planCode == "Z14" ) {
            if ( this.ipCommonCriteriaDomain.ipSetup.lockoutZCritAql == "T" ) {
                this.aqlDisable = true;
            } else {
                this.aqlDisable = false;
            }

            if ( this.ipCommonCriteriaDomain.ipSetup.lockoutZCritInspLevel == "T" ) {
                this.inspectionLevelDisable = true;
            } else {
                this.inspectionLevelDisable = false;
            }
            
        } else if ( this.critRecord.planCode == "1916" ) {
            this.aqlDisable = true;
            // let cls = this.critRecord.classification;
            // let level = this.getFieldValue( "classification", cls, "classification", this.classCodeList );
            // switch ( level ) {
            //     case 'Minor':
            //     case 'Major':
            //     case 'Critical':
            //         this.percentQtyDisable = true;
            //         break;
            //     default:
            //         this.percentQtyDisable = false;
            //         break;
            // }
        }

        if ( this.critRecord.planCode == "%" || this.critRecord.planCode == "F" ) {
            this.percentQtyDisable = false;
        } else {
            this.percentQtyDisable = true;
            this.critRecord.percentQty = null;
        }
    }

    defaultPreloadDataCaptureInfo () {
        if ( this.critRecord.measurementType == "A" ) {
            this.critRecord.preloadQtyType = "1";
        } else if ( this.critRecord.measurementType == "V" ) {
            this.critRecord.preloadQtyType = "M";
        }
    }

    handleRequiredToolChanged () {
        if ( this.critRecord.toolNumbersRequired == "T" ) {
            this.critRecord.minimumNumberToolsRequired = 1;
            this.isToolNumberDisable = false;
            this.toolNumberBtnDisable.add = false;
            this.toolNumberBtnDisable.delete = false;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        } else {
            this.critRecord.minimumNumberToolsRequired = 0;
            this.isToolNumberDisable = true;
            this.toolNumberBtnDisable.add = true;
            this.toolNumberBtnDisable.delete = true;
            this.toolNumberBtnDisable.save = true;
            this.toolNumberBtnDisable.cancel = true;
        }
        this.dataChanged();
    }

    loadInstructionMemoText (useHistory: string = 'F') {
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit,
            "useHistory":   useHistory
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return  firstValueFrom(this.ipCommonCriteriaDetailService.getMemoText( memoTextReqDto ))
                .then( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.instructionMemoText = data.memoHtml;
                        this.dataLoading = true;
                        this.critRecord.instText = this.instructionMemoText;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    return Promise.resolve();
                } );
        } else {
            this.critRecord.instText = "";
            return  Promise.resolve();
        }

    }

    getAqlSampleListByPlanCode () {

        if ( this.critRecord && this.critRecord.planCode && this.critRecord.businessUnit ) {
            let params = {
                "businessUnit": this.critRecord.businessUnit,
                "planCode":     this.critRecord.planCode
            };
         return firstValueFrom(this.ipCommonCriteriaDetailService.getAqlSampleList( params )).then( data =>{
                if ( (data as any).message ) {
                    let warningMessage = (data as any).message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {

                    })
                    return Promise.reject();
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    return Promise.resolve();
                }
            } );
        }
        
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted?: any, resultElementArrayList?: any, fieldName?: string, fieldDesc?: string, includeBlank: boolean = true ) {
        if ( objectArrayToBeConverted ) {
            if (fieldDesc) {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push({ "value": '', "label": '' });
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": lodash.get(objectArrayToBeConverted[i], fieldName,"") + ' - ' + lodash.get(objectArrayToBeConverted[i], fieldDesc, "")
                    } );
                }
                resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
            } else {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push( "" );
                }
                for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
                }
                resultElementArrayList.sort();
            }
        }
    }

    getFieldValue ( fieldName?: string, value?: string, indexField?: string, listOfObjects?: any[] ) {
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( function ( item ) {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        // TODO: Fix hlog usage - $log.info( "getFieldValue: ", val );
        return val;
    }

    visibleAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp: number ) {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange () {
        if ( this.critRecord ) {
            if ( this.isDataModified && !this.isScreenReadOnly ) {
             
                this.ipCommonCriteriaDomain.modifiedCritRecord = this.critRecord;
            } else {
                this.ipCommonCriteriaDomain.modifiedCritRecord = this.ipCommonCriteriaDomain.modifiedCritRecord ? this.ipCommonCriteriaDomain.modifiedCritRecord : null;
            }
        }
    }

    convertBooleanPropertiesToString ( property ) {
        return property == true ? "T" : "F";
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
            this.ipCommonCriteriaDomain.saveDataDisable = false;
            this.ipCommonCriteriaDomain.createNewDisable = true;
            this.ipCommonCriteriaDomain.deleteDisable = true;
            this.updateButtons();
        }
    }

    preloadQtyTypeChanged(): void {
        if (this.critRecord.preloadQtyType != "S") {
            this.critRecord.numberRowsPerPiece = null;
        }
        this.dataChanged();
    }

    setDfltMachineDataTestName() {
        if (this.critRecord && this.isNullOrEmpty(this.critRecord.machineDataTestName) && this.critRecord.machineCapable == "T") {
            this.critRecord.machineDataTestName = ( !this.isNullOrEmpty(this.critRecord.critCode) ) ? 'IP - ' + this.critRecord.critCode : "";
        } else if (this.critRecord && this.critRecord.machineCapable != "T") {
            this.resetMachineData(this.critRecord);
        }
        this.dataChanged();
    }

    resetMachineData(rec: any) {
        rec.machineDataTestName = null;
        rec.machineDataRetrievalMethod = "S";
        rec.machineDataDeviceId = null;
    }

    createNewCrit () {
        if (!this.accountabilityValues) {
            this.accountabilityValues = [
                { "label": "", "value": "" },
                { "label": "A - Acceptance Report", "value": "A" },
                { "label": "C - Characteristic", "value": "C" },
                { "label": "F - Functional Test", "value": "F" },
                { "label": "P - Product", "value": "P" }
            ];
        }
        this.ipCommonCriteriaDomain.isReactivating = false;
        this.ipCommonCriteriaDomain.doCreateNew = false;
        this.ipCommonCriteriaDomain.recordCreationInProcess = true;
        this.ipCommonCriteriaDomain.saveDataDisable = false;
        this.ipCommonCriteriaDomain.deleteDisable = true;
        this.ipCommonCriteriaDomain.createNewDisable = true;
        this.isScreenReadOnly = false;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.planCode = this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt ? this.ipCommonCriteriaDomain.ipSetup.sampMthdDflt : "";
        this.critRecord.aql = this.ipCommonCriteriaDomain.ipSetup.aqlDflt ? this.ipCommonCriteriaDomain.ipSetup.aqlDflt : 0;
        this.critRecord.inspectionLevel = this.ipCommonCriteriaDomain.ipSetup.inspLevelDflt ? this.ipCommonCriteriaDomain.ipSetup.inspLevelDflt : "";
        this.critRecord.units2 = this.ipCommonCriteriaDomain.ipSetup.defUnits ? this.ipCommonCriteriaDomain.ipSetup.defUnits : "";
        this.critRecord.classification = this.ipCommonCriteriaDomain.ipSetup.dfltClassification ? this.ipCommonCriteriaDomain.ipSetup.dfltClassification : "";
        this.critRecord.firstarticle = this.ipCommonCriteriaDomain.ipSetup.dfltFirstarticle == "T" ? "T" : "F";
        this.critRecord.lotByLot = this.ipCommonCriteriaDomain.ipSetup.dfltLotByLot == "T" ? "T" : "F";
        this.critRecord.rework = this.ipCommonCriteriaDomain.ipSetup.dfltRework == "T" ? "T" : "F";
        this.critRecord.engineering = this.ipCommonCriteriaDomain.ipSetup.dfltEngineering == "T" ? "T" : "F";
        this.critRecord.partNumber = null;
        this.critRecord.operationCode = null;
        this.critRecord.processCode = null;
        this.critRecord.customerNumber = null;
        this.critRecord.preloadQtyType = "1";
        this.critRecord.forceCompReplacementCount = 0;
        this.critRecord.attachmentGrpViewable = 0;
        this.critRecord.attachmentGrp = 0;
        this.critRecord.attachmentGrpTemplate = 0;
        this.critRecord.toolNumbersRequired = "F";
        this.critRecord.minimumNumberToolsRequired = 0;
        this.critRecord.allowAttributeSpecs = "F";
        this.critRecord.requireRevision = "F";
        this.critRecord.isReviewTextRevised = "F";
        this.critRecord.prvntIfPriorCritIncmp = "F";
        this.critRecord.ipCriteriaPk = 0;
        this.critRecord.critSn = 0;
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        this.critRecord.accountability = "C";
        this.critRecord.critStatus = this.getCritStatusBasedOnParams();
        this.critRecord.toleranceType = "T";
        this.critRecord.critDate = null;
        this.critRecord.machineCapable = "F";
        this.critRecord.machineDataRetrievalMethod = "S";
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.dmTemplateAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.businessUnit = this.userData.businessUnit;
        this.isToolNumberDisable = true;
        this.ipCommonCriteriaDomain.requiredToolsList = [];
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.planCode ) {
            this.getAqlSampleListByPlanCode();
            this.enableDisableBasedOnPlanCode();
            this.dependentListPopulateDefault();
            this.inspectLevelChanged();
        }
        this.updateButtons();
        this.dataChanged();
        this.isToleranceTypeCustom = false;
    }

    getCritStatusBasedOnParams () {
        let critStatus = "";
        if ( this.ipCommonCriteriaDomain.ipSetup.reqCritApproval === "F" ) {
            critStatus = "A";
        } else {
            if ( this.ipCommonCriteriaDomain.ipSetup.reqNewCritReadyAppr === "F" ) {
                critStatus = "W";
                this.critRecord.completedBy = this.userData.loginId;
                this.critRecord.isCompletedByModified = "T";
            } else {
                critStatus = "N";
            }
        }

        return critStatus;
    }

    handleTolearenceTypeSelection () {
        if ( this.critRecord.toleranceType == "T" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "D" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "B" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "U" ) {
            this.specMinDisable = true;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        } else if ( this.critRecord.toleranceType == "N" ) {
            this.specMinDisable = false;
            this.specMaxDisable = true;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "X" ) {
            this.specMinDisable = true;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "M" ) {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = true;
            this.positiveToleranceDisable = true;
            this.negativeToleranceDisable = true;
            this.targetDisable = true;
        } else if ( this.critRecord.toleranceType == "C" ) {
            this.specMinDisable = false;
            this.specMaxDisable = false;
            this.bilateralToleranceDisable = false;
            this.positiveToleranceDisable = false;
            this.negativeToleranceDisable = false;
            this.targetDisable = false;
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    calculateToleranceFieldValues () {
        if ( !this.dataLoading ) {
            if ( this.critRecord.toleranceType == "B" && this.critRecord.target != null ) {
                this.critRecord.specMin = Number( this.critRecord.target ) - Number( this.critRecord.bilateralTolerance );
                this.critRecord.specMax = Number( this.critRecord.target ) + Number( this.critRecord.bilateralTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            if ( this.critRecord.toleranceType == "U" && this.critRecord.target != null ) {
                this.critRecord.specMin = Number( this.critRecord.target ) - Number( this.critRecord.negativeTolerance );
                this.critRecord.specMax = Number( this.critRecord.target ) + Number( this.critRecord.positiveTolerance );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields () {
        if ( !this.dataLoading ) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    convertToDecimalPlaces(fieldValue: number): number {
        let precision: number = this.critRecord.minimumDecimalPrecision  ? this.critRecord.minimumDecimalPrecision  : 0;
        let newValue: number = fieldValue;
        if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision > 0) {
            let power = Math.pow(10, precision);
            newValue = Number( (Math.round(newValue * power) / power).toFixed(precision) );
        } else if (fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && precision == 0) {
            let power = Math.pow(10, 6);
            newValue = Number((Math.round(newValue * power) / power).toFixed(6));
        }
        return newValue;
    }

    isPlanCodeSpecial () {
        switch (this.critRecord.planCode) {
            case "F":
                return true;
            case "%":
                return true;
            case "AUTO":
                return true;
            case "Z14":
                return true;
            case "1916":
                return true;
            default:
                return false;
        }
    }

    openIpCommonCriteriaHistory () {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.ipCommonCriteriaDetailService.getIpCommonCriteriaHistory( params ).subscribe( data =>{
                if ( (data as any).message ) {
                    let warningMessage = (data as any).message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.warnClickOK();
                    })
                } else {
                    this.ipCommonCriteriaHistoryList = [];
                    if ( data.ipCommonCriteriaHistList ) {
                        this.ipCommonCriteriaHistoryList = data.ipCommonCriteriaHistList;
                    }
                    showModal( "#ipCommonCriteriaAuditTrailModal" );
                }
            } );
        }
    }

    listGetGridConfig() {

        let gridConfig = GridComponent.getGridDefaultConfig(this.ipCommonCriteriaHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipCommonCriteriaDetailService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
      
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            if (this.ipCommonCriteriaHistoryList && this.ipCommonCriteriaHistoryList.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.currentCommCritHistRecord = this.ipCommonCriteriaHistoryList[0];
                this.getMemoTextHistForCommCrit();
            }
          
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            let index = this.ipCommonCriteriaHistoryList.indexOf(e.selectedRowsData[0]);
            this.currentCommCritHistRecord = this.ipCommonCriteriaHistoryList[index];
            this.getMemoTextHistForCommCrit();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentCommCritHistRecord = e.data;
            }
        };
        
        gridConfig.stateStoring = this.ipCommonCritHistGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.ipCommonCritHistGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;

    }

    emptyDescriptionFields() {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    instTextEdited() {
        this.critRecord.isInstTextRevised = 'T';
        this.dataChanged();
    }

    toggleSpcCriteria() {
        showModal("#specCriteriaSpcCritModal"); 
    }

    createSpcCriteria() {
        this.critRecord.spcCritSn = -1;
        this.dataChanged();
    }
    
    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownSn":    fieldData,
                "drilldownValue": "COM",
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            
            this.infoDrillDown.loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, params)
            })
        }
    }

    disableCustomFunction() {
        return (this.critRecord) ? this.critRecord.toleranceType == 'C' ? (this.isScreenReadOnly  ? true : false) : true : true;
    }

    initializeCustomDataVariables() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            },
            {
                "method": "Text"
            }
        ];
        this.customDataCalcGridData = [];
        this.customDataCalcGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_CUSTOM_GRID_CONTAINER;
        this.customDataCalcGridGenericName = GRID_CONTAINERS_GENERIC_NAMES. IP_COMMON_CRITERIA_GRID_GENERIC_NAME;
        this.editCustomDataRow = false;
        this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
        this.ipCommonCriteriaDomain.customDataEdited = false;
    }

    getCustomDataCalcGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.customDataCalcGridContainer);
        gridConfig.columns = this.ipCommonCriteriaDetailService.getCustomDataCalcGridColumns(this.vari[0], this.retrievalMethods);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.selection = { "mode": 'single' };
        gridConfig.onContentReady = ( e ) => {
            if(lodash.size(this.customDataCalcDataGrid) > 0) {
                let rowKeys = e.component.getSelectedRowKeys();
                if(lodash.size(rowKeys) == 0) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRows(rowKeys, false);
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if (e.row && e.row.data) {
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        }

        gridConfig.onRowUpdating = (e) => {
            this.editCustomDataRow = true;
        }

        gridConfig.onRowUpdated = (e) => {
            e.component.selectRows([e.key], false);
        }

        gridConfig.stateStoring = this.customDataCalcGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.customDataCalcGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;

    }

    onTestNameValueChanged(e: ValueChangedEvent, options) {
        options.data.testName = lodash.upperCase(e.value);
        this.editCustomDataRow = true;
    }

    loadCustomElements() {
        this.editCustomDataRow = false;
        let params = {
            "moduleFk":   this.critRecord.ipCommCritPk,
            "moduleRev":  this.critRecord.critRev,
            "moduleName": "IPC",
        };
        this.customDataCaptureView = {};
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            return firstValueFrom(this.ipCommonCriteriaDetailService.getAllCustomElements(params)).then(data => {
                if (this.ipCommonCriteriaDomain.customDataEdited) {
                    showModal("#customDataCalcModal");
                    return;
                }
                this.ipCommonCriteriaDomain.segmentRecord = {};
                this.customDataCalcGridData = [];
                showModal("#customDataCalcModal");
                let message = (data as any).message;
                if (message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.elements && data.elements.length > 0) {
                        this.customDataCaptureView = data.elements[0];
                        this.customDataCaptureView.id = this.customDataCaptureView.elementId;
                        //Convert String to JSON object
                        if (this.customDataCaptureView.attributes) {
                            let lData = JSON.parse(this.customDataCaptureView.attributes);
                            lData.tempNumMaxValue = lodash.cloneDeep(lData.numMaxValue);
                            lData.tempNumMinValue = lodash.cloneDeep(lData.numMinValue);
                            lData.numMaxValue = null;
                            lData.numMinValue = null;
                            for (let key in lData) {
                                this.customDataCaptureView[key] = lData[key];
                            }
                        }
                        if (this.customDataCaptureView.elementType === 'customDataCalculation') {
                            this.customDataCalcGridData = this.customDataCaptureView.customGrid ? this.customDataCaptureView.customGrid : [];
                            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
                            this.ipCommonCriteriaDomain.segmentRecord = this.customDataCaptureView;
                        }
                    } else {
                        this.createNewCustomElement();
                    }
                                        //Data is not loading in datagrid on first attempt
                     this.customDataCalcDataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    createNewCustomElement() {
        this.ipCommonCriteriaDomain.segmentRecord = {
            "guiElementsPk":      0,
            "businessUnit":       this.userData.businessUnit,
            "moduleName":         "IPC",
            "loginId":            this.userData.loginId,
            "elementType":        "customDataCalculation",
            "label":              'IP - ' + this.critRecord.critCode,
            "isVisible":          true,
            "canDelete":          true,
            "mruCapable":         'F',
            "appliesToOperation": 'F',
            "appliesToAM":        'F',
            "appliesToDM":        'F',
            "appliesToGT":        'F',
            "appliesToSN":        'F',
            "appliesToCA":        'F',
            "appliesToNC":        'F',
            "appliesToCH":        'F',
            "appliesToRI":        'T',
            "appliesToIP":        'F',
            "appliesToSR":        'F',
            "dataCaptureLevel":   'O'
        };
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            hideModal("#customDataCalcModal");
        }
    }

    addNewRowToCustomDataCalc() {
        this.newCustomRowData = {};
        let gridData = this.customDataCalcGridData;
        let highestIdentifier = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (Number(a.identifier.substring(2)) < Number(b.identifier.substring(2))) {
                    return -1;
                }
                if (Number(a.identifier.substring(2)) > Number(b.identifier.substring(2))) {
                    return 1;
                }
                return 0;
            });
            highestIdentifier = gridData[gridData.length - 1].identifier.substring(2);
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].finalChekbox = "F";
            this.customDataCalcGridData[this.customDataCalcGridData.length - 1].valueDesc = "";
        }
        highestIdentifier = Number(highestIdentifier) + 1;
        this.newCustomRowData.identifier = "CH" + highestIdentifier;
        this.newCustomRowData.displayOrder = highestIdentifier;
        this.newCustomRowData.finalChekbox = "T";
        this.newCustomRowData.retrievalMethod = "Formula";
        this.newCustomRowData.valueDesc = "Custom Data Calculation";
        this.editCustomDataRow = true;
        this.newCustomRowData.formula = "";
        this.newCustomRowData.testName = "";
        this.customDataCalcGridData.push(this.newCustomRowData);
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = lodash.cloneDeep(this.currentCustomGrid);
        this.editCustomDataRow = false;
        this.customDataCalcDataGrid.getGridInstance().refresh();
    }

    clickDelete() {
        let rowKeys = this.customDataCalcDataGrid.getGridInstance().getSelectedRowKeys();
        let self = this;
        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        lodash.forEach(rowKeys, (row, key) => {
                            // TODO: Fix hlog usage - $log.info('clickDelete row', row);
                            let index = self.customDataCalcGridData.indexOf(row);
                            if (index == self.customDataCalcGridData.length - 1 && self.customDataCalcGridData.length > 1) {
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].finalChekbox = "T";
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].retrievalMethod = "Formula";
                                self.customDataCalcGridData[self.customDataCalcGridData.length - 2].valueDesc = "Custom Data Calculation";
                            }
                            self.customDataCalcGridData.splice(index, 1);
                            this.editCustomDataRow = true;
                        });
                    }
                });
        }
    }

    saveCustomDataChanges() {
        //Attributes for custom data calculation
        let customDataCalcDataGrid = this.customDataCalcDataGrid.getGridInstance();
        customDataCalcDataGrid.saveEditData().then(() => {
            let customAttributes: any = {};
            if (this.customDataCalcGridData && this.customDataCalcGridData.length > 0) {
                let index = 0;
                for (; index < this.customDataCalcGridData.length ;) {
                    let row = this.customDataCalcGridData[index];
                    if (row.retrievalMethod == "Formula" && row.formula == "") {
                        let warningMessage = this.vari[0].A_FORMULA_IS_MISSING_ON_THE_CUSTOM_DATA_COLLECTION_RECORD;
                        warningMessage = warningMessage.replace("%1%", this.ipCommonCriteriaDomain.segmentRecord.label);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else if ((row.retrievalMethod == "Static" || row.retrievalMethod == "Polling") && row.testName == "") {
                        let warningMessage = this.vari[0].PLEASE_ENTER_A_TEST_NAME_BEFORE_CONTINUING;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            let rowIndex = customDataCalcDataGrid.getRowIndexByKey(row);
                            if (rowIndex != -1) {
                                customDataCalcDataGrid.editRow(rowIndex);
                                customDataCalcDataGrid.focus(customDataCalcDataGrid.getCellElement(rowIndex, 'testName'));
                            }
                        });
                        return;
                    } else {
                        index++;
                    }
                }
                customAttributes.customGrid = this.customDataCalcGridData;
            }

            this.ipCommonCriteriaDomain.segmentRecord.attributes = JSON.stringify(customAttributes);
            this.currentCustomGrid = lodash.cloneDeep(this.customDataCalcGridData);
            this.editCustomDataRow = false;
            this.ipCommonCriteriaDomain.saveDataDisable = false;
            this.ipCommonCriteriaDomain.customDataEdited = true;
            this.isDataModified = true;
        });
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            self.htmlEditor = instance;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.instTextEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        }
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

	setAuditEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        setHtmlConfigToComponent(this.memoTextHtmlEditorComponent, editorConfig);
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    testConnection() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = {
                "deviceId":      this.critRecord.machineDataDeviceId ? this.critRecord.machineDataDeviceId : "",
                "testName":      this.critRecord.machineDataTestName ? this.critRecord.machineDataTestName : "",
                "orderNumber":   "",
                "operationCode": ""
            };
            this.ipCommonCriteriaDetailService.getInspectMachineFuncResponse(url, params).then(data=>{
                if (data && (data as any).message) {
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED + "\n " + (data as any).message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0].CONNECTION_SUCCESS, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }, response => {
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].CONNECTION_FAILED, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    getMemoTextHistForCommCrit() {
        if (this.currentCommCritHistRecord) {
            this.auditTrailAttachmentSettings.attachmentGrp = this.currentCommCritHistRecord.attachmentGrp;
            this.auditTrailAttachmentSettings.businessUnit = this.currentCommCritHistRecord.businessUnit;
            if (this.currentCommCritHistRecord.instMtsn !== null && this.currentCommCritHistRecord.instMtsn > 0) {
                let params = {
                    "moduleType":   "IP",
                    "rStatus":      "A",
                    "mtsn":         this.currentCommCritHistRecord.instMtsn,
                    "businessUnit": this.currentCommCritHistRecord.businessUnit
                };
                this.ipCommonCriteriaDetailService.getMemoHistText(params).subscribe(data => {
                    if ((data as any).message) {
                        let warningMessage = this.getVariMessage((data as any).message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ipCritInst = data.text;
                    }
                });
            }
        }
    }

    onCritCodeEdit(): void {
        if(!isNullOrEmptyString(this.critRecord.critCode)) {
            this.validateAndUpdateCommonCriteria(this);
        }
    }

    getCriteriaDetails(): Promise<ExtendedIpCommCrit> {
        return this.performCritValidationQuery(this.critRecord.critCode).then(data => {
            if(data == null || (listNullOrEmpty(data.commonCriteriaList) && listNullOrEmpty(data.commonCriteriaHistList))) {
                return null;
            } else {
                if(!listNullOrEmpty(data.commonCriteriaList)) {
                    let res: ExtendedIpCommCrit = data.commonCriteriaList[0];
                    res.isActiveRecord = true;
                    return res;
                } else {
                    let res: ExtendedIpCommCrit = data.commonCriteriaHistList[0];
                    res.isActiveRecord = false;
                    return res;
                }             
            }
        })
    }

    overWriteDataWithHistory(historyData: ExtendedIpCommCrit): void {
        this.critRecord = lodash.cloneDeep(historyData);
        this.ipCommonCriteriaDomain.setSelectedListRow(lodash.cloneDeep(this.critRecord));
        this.loadDataOnScreen();
    }

    setReactivationFlag(flag: boolean): void {
        this.ipCommonCriteriaDomain.isReactivating = flag;
    }

    isRecordActive(record: ExtendedIpCommCrit): boolean {
        return record.isActiveRecord;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.ipCommonCriteriaDomain.requiredToolChanged) && transitionInfo.goingToState != transitionInfo.leavingState) {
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

type customEditFieldType = {
    assetName?: string
}

type toolNumberBtnDisableType = {
    add?: boolean,
    delete?: boolean,
    save?: boolean,
    cancel?: boolean
}

type selectType = {
    label?: string,
    value?: string
}

type aqlType = {
    order?: number,
    aql?: string
}

type retrievalMethodsType = {
    method?: string
}// Missing CommonModule export
