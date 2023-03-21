// LINT_TAG BBC42896DDDF7CADB2B3FEAC2A24C45B167E44D60E2B1CD67701B11DB282D17C
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import $log from 'hlog';
import lodash from 'lodash';
import { Promise } from 'q';
import { Subscription } from 'rxjs';
import { AppEvent } from 'src/sm_client/app/appEvent/event.class';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import { GDefectLocation } from 'src/sm_client/app/common/dataservice/domain/gDefectLocation.model';
import { GInspSkillLevel } from 'src/sm_client/app/common/dataservice/domain/gInspSkillLevel.model';
import { GSampleLevels } from 'src/sm_client/app/common/dataservice/domain/GSampleLevels.model';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { GtCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/gtCritRequiredTools.model';
import { OpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/opCritRequiredTools.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GtCalCriteriahstRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriahstRequestDTO.model';
import { GtCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCriteriaReqToolListRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridDataType, ModifiedCritRecordType, SpecificCalibrationDomain, SpecificCalibrationDomainEventType, stringToBoolean } from '../specificCalibration.domain';
import { SpecificCalibrationService } from '../specificCalibration.service';
import { SpecificCalibrationCommonController } from '../specificCalibrationCommon.controller';
import { SpecificCalibrationDetailService } from './specificCalibrationDetail.service';

@Component({
    selector: 'specific-calibration-detail',
    templateUrl: './specificCalibrationDetail.html',
})

export class SpecificCalibrationDetailComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    gdtPrimaryList: string[];
    getValue: any;
    critRecord: ModifiedCritRecordType;
    numberRowsPerPiece: boolean;
    toolNumberBtnDisable: stringToBoolean;
    searchOnAssetType: string;
    searchOnAssetNumber: boolean;
    searchOnAssetFamily: boolean;
    requiredToolsEdit: boolean;
    customEditField: GtCritRequiredTools;
    requiredToolsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    requiredToolsGridConfig: TipGridConfig<any>;
    specificCalibrationHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specificCalibrationHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    angularDataService: AngularDataService;
    isDataModified: boolean;
    qtyTypeList: string[];
    assetRecordType: string;
    reToolsEditRowIndex: number;
    @ViewChild('requiredToolsGrid') dataGrid: GridComponent;
    @ViewChild('specificCalibrationHistoryGrid') historyGrid: GridComponent;
    dataLoading: boolean;
    dmTemplateAttachmentSettings: TipAttachmentSettings;
    visibleAttachmentSettings: TipAttachmentSettings;
    instructionAttachSettings: TipAttachmentSettings;
    auditTextAttachSettings: TipAttachmentSettings;
    preloadQtyType: boolean;
    toleranceControlDisable: boolean;
    measurementReqDisable: boolean;
    measurementShowDisable: boolean;
    critDate: Date;
    isToolNumberDisable: boolean;
    isScreenReadOnly: boolean;
    specificCalibrationHistoryListGridConfig: TipGridConfig<any>;
    specificCalibrationHistoryList: any[]; // TODO: type check
    classCodeList: GClassCode[];
    historyGridHelper: GridHelper;
    @ViewChild('memoTextContainer') memoTextContainerComponent: DxHtmlEditorComponent;
    @ViewChild('instructionsMemoContainer') instructionsMemoContainerComponent: DxHtmlEditorComponent;

    @ViewChild('visibleAttachmentToolbar') visibleAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('dmTemplateToolbar') dmTemplateAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('instructionsAttachmentToolbar') instructionsAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('auditTextAttachmentToolbar') auditTextAttachmentComponent: TipAttachmentBarComponent;
    specMinDisable: boolean;
    specMaxDisable: boolean;
    bilateralToleranceDisable: boolean;
    positiveToleranceDisable: boolean;
    negativeToleranceDisable: boolean;
    targetDisable: boolean;
    auditMemoText: string;
    methodDesc: string;
    classificationCodeDesc: string;
    skillLevelDesc: string;
    inspectionLevelDesc: string;
    okExecute: string;
    expanded: boolean;
    htmlEditor: dxHtmlEditor;
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetFamilyFindFormComponent = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    skillLevelList: GInspSkillLevel[];
    defectLocationList: GDefectLocation[];
    methodList: GSamplePlans[];
    levelList: GSampleLevels[];
    classCodeElementArrayList: string[];
    skillLevelElementArrayList: string[];
    isRequired: boolean;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(component: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(component);
    };
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(component: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(component);
    }
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(component: AssetFamilyFindFormComponent) {
        this.assetFamilyFindFormComponent.componentSetter(component);
    }

    constructor ( public specificCalibrationDetailService: SpecificCalibrationDetailService, public specificCalibrationService: SpecificCalibrationService,
        public domain: SpecificCalibrationDomain, public  tipSharedService: TipSharedService) {
        super( 'specificCalibrationDetail', specificCalibrationService, domain,tipSharedService );
        this.angularDataService = this.tipSharedService.angularDataService;

    }
    ngOnInit(): void {
        super.onInit();
        this.critRecord = {} /* this.domain.modifiedCritRecord ? lodash.cloneDeep( this.domain.modifiedCritRecord ) : lodash.cloneDeep( this.domain.selectedListRow ) */;
        //this.critRecord.preloadQtyType=true;
        this.gdtPrimaryList = [ "", "~", "!", "#", "$", "%", "^", "&", "*", "_", "{", "}", "|", ":", "<", ">", "?", ";", "[", "]", "\\" ];
        let self = this;
        this.getValue = () => {
            if (this.critRecord.preloadQtyType == "S")
                this.numberRowsPerPiece = false;
            else
                this.numberRowsPerPiece = true;
        };
        // this.EnableDataCapture = function() {
        //     alert(this.DataCapture);
        // };

        this.toolNumberBtnDisable = {
            "add":    true,
            "delete": true,
            "save":   true,
            "cancel": true
        };

        this.searchOnAssetType = "assetNumber";
        this.searchOnAssetNumber = true;
        this.searchOnAssetFamily = false;
        this.requiredToolsEdit = false;
        this.domain.requiredToolChanged = false;
        this.customEditField = {};
        this.domain.requiredToolsList = [];
        this.warningMessage = "";
        this.domain.allowCopyWizardInCurrentScreen = true;
        this.requiredToolsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GRID_CONTAINER;
        this.requiredToolsGenericName = GRID_CONTAINERS_GENERIC_NAMES.REQUIRED_TOOLS_GENERIC_NAME;
        this.specificCalibrationHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_HISTORY_LIST_GRID_CONTAINER;
        this.specificCalibrationHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_HISTORY_LIST_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'UPDATE_DOMAIN_OBJ', () => {
            this.updateDomainCritObjectOnTabChange();
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_NEW_CRIT', () => {
            this.createNewCrit();
        });

        this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', (value: AppEvent<SpecificCalibrationDomainEventType, any>) => {
            self.isDataModified = false;
            self.domain.requiredToolChanged = false;
            self.domain.customDataEdited = false;
            self.cancelEdit();
            self.emptyDescriptionFields();
            self.loadDataOnScreen();
            self.updateSaveDisable();
        })

        //this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];

        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;

        // $( '#frequency' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) && ( value.indexOf( '.' ) === -1 ) ) {
        //         $( this ).val( Math.max( Math.min( value, 9999 ), 0 ) );
        //         self.dataChanged();
        //     }
        // } );

        // $( '#quantity' ).on( 'input', function () {
        //     var value = $( this ).val();
        //     if ( ( value !== '' ) ) {
        //         $( this ).val( parseFloat( value ).toFixed( 4 ) );
        //         self.dataChanged();
        //     }
        // } );

        // TODO: type convertion done with 'as' keyword
        $( '#minimumDecimalPrecision' ).on( 'input', () => {
            let value = $( this ).val();
            if ( ( value !== '' ) && ( (value as string).indexOf( '.' ) === -1 ) ) {
                $( this ).val( Math.max( Math.min( (value as number), 6 ), 1 ) );
                self.dataChanged();
            }
        } );

        // TODO: below properties are only used in html
        this.isRequired = false;

        this.updateSaveDisable();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.historyGridHelper = new GridHelper(this.tipSharedService.dataService, this.specificCalibrationHistoryListGridContainer, this.specificCalibrationHistoryListGenericName, this.historyGrid.getGridInstance());
        this.requiredToolsGridConfig = this.requiredToolsListGridConfig(this);
        this.initAttachmentBars();
        // this.loadDataOnScreen();
        this.updateButtons();

        this.loadDescriptionListsData().then( ()=>{
            this.isDataModified = false;
            if (this.domain.doCreateNew) {
                this.createNewCrit();
            } else {
                this.loadDataOnScreen();
            }
        } );

        this.setAuditEditorConfig();
        this.setEditorConfig();
    }

    updateSaveDisable (): void {
        // this.domain.saveDisable = this.domain.saveDataDisable || this.domain.requiredToolChanged;
    }

    getRequiredToolsGridList(critRecord: GridDataType): void {
        let params: GtCriteriaReqToolListRequestDTO = {
            "critSn":       critRecord.critSn,
            "critCode":     critRecord.critCode,
            "critRev":      critRecord.critRev,
            "businessUnit": critRecord.businessUnit
        };
        this.specificCalibrationDetailService.getRequiredToolsGridList(params).subscribe(res => {
            if (res.message) {
                this.showWarningMessage(this.getVariMessage(res.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.requiredToolsList = res.gtCritRequiredTools ? res.gtCritRequiredTools : [];
                this.toolNumberBtnDisable.delete = !this.critRecord || this.critRecord.toolNumbersRequired === 'F' || this.domain.requiredToolsList.length == 0;
            }
        });
    }

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType): boolean {
        // angular.element('#assetNumberQuery').modal("hide");
        hideModal('#assetNumberQuery');
        if (!lodash.isEmpty(response) && lodash.size(response.selectedRows) > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === response.selectedRows[0].toolNum;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_NUMBER_ALREADY_EXISTS", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = response[0].toolNum;
            this.assetRecordType = 'N';
            this.domain.requiredToolChanged = true;
            this.updateSaveDisable();
        }
    }

    assetFamilyFindFormGridClickOK(selectedRows: AssetFamilyFindFormEvent): boolean {
        // angular.element('#assetFamilyQuery').modal("hide");
        hideModal('#assetFamilyQuery');
        if (selectedRows && selectedRows.length > 0) {
            if (this.domain.requiredToolsList.filter((data)=> {
                return data.assetName === selectedRows[0].toolFamily;
            }).length > 0) {
                this.showWarningMessage("THE_SELECTED_ASSET_FAMILY_ALREADY_EXISTS", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.customEditField.assetName = selectedRows[0].toolFamily;
            this.assetRecordType = 'F';
            this.domain.requiredToolChanged = true;
            this.updateSaveDisable();
        }
    }

    openSearchOnTypeFindForm(showOrHide: string): void {
        if (showOrHide == "hideOkay") {
            if (this.searchOnAssetType == "assetNumber") {
                // angular.element("#assetNumberQuery").modal("show");
                showModal('#assetNumberQuery');
                let gtData: any = {
                    "gtype":         this.userData.gtData.gtype,
                    "stockRoom":     this.userData.gtData.stockRoom,
                    "stockRoomList": this.userData.gtData.stockRoomList,
                    "readOnly":      true,
                    "screenName":    "specificCalibrationDetail"
                };
                // openAssetNumberFindForm(this, false, gtData, null);
                this.assetNumberFindFormComponent.loadComponent().then(component => {
                    component.showFindForm(false, gtData, null);
                })
            } else {
                // angular.element("#assetFamilyQuery").modal("show");
                showModal('#assetFamilyQuery');
                // openAssetFamilyFindForm(this, false);
                this.assetFamilyFindFormComponent.loadComponent().then(component => {
                    component.showFindForm(false);
                })
            }
            // angular.element('#assetTypeModal').modal('hide');
            hideModal('#assetTypeModal');
        } else {
            // angular.element('#assetTypeModal').modal(showOrHide); // TODO: what is the replacement for showHide
            showModal('#assetTypeModal');
        }
    }

    handleAssetType(): void {
        if (this.searchOnAssetType == "assetNumber") {
            this.searchOnAssetNumber = true;
            this.searchOnAssetFamily = false;
        } else if (this.searchOnAssetType == "assetFamily") {
            this.searchOnAssetFamily = true;
            this.searchOnAssetNumber = false;
        }
    }

    requiredToolsListGridConfig(self): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.requiredToolsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.specificCalibrationDetailService.getrequiredToolsGridColumns(this.vari[0]);
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            /* $.each(columns, (index, col) => {
                if (col.dataField === 'assetName') {
                    col.editCellTemplate = (container, options) => {
                        let template: string = `<div class="row"><div class="col-sm-10"><input type="text" class="form-control"`;
                        template += `class="form-control input-sm" `;
                        template += `[(ngModel)]="customEditField.assetName" [disabled] = "true"/>`;
                        template += `</div><div class="col-sm-1 text-center">`;
                        template += `<i class="fa fa-ellipsis-v text-center cell-findform" (click) = "openSearchOnTypeFindForm('show')">`;
                        template += `</i></div>`;
                        container.append(this.$compile(template)(this.scope)); // TODO: migrate later
                    };
                }
            }); */
        };

        gridConfig['editing'] = {
            "mode": 'column',
        };

        gridConfig.onRowInserted = (e) => {
        };

        gridConfig.onRowRemoved = (e) => {
        };

        gridConfig.onSelectionChanged = (e) => {
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.reToolsEditRowIndex = e.rowIndex;
                if (this.critRecord.toolNumbersRequired === 'F') return;
                if (gridDoubleClick(e)) {
                    this.requiredToolsEdit = true;
                    self.customEditField.assetName = e.data.assetName;
                    e.component.editRow(e.rowIndex);
                    this.toolNumberBtnDisable.add = true;
                    this.toolNumberBtnDisable.delete = true;
                    this.toolNumberBtnDisable.save = false;
                    this.toolNumberBtnDisable.cancel = false;
                    this.domain.requiredToolChanged = true;
                    this.dataChanged();
                }
            }
        };
        //**End */

        //Setup the data items
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.height = 300;
        // gridConfig.pageSize = 10;

        gridConfig['paging'] = {
            'enabled': true, // TODO: check if value is true of false
            'pageSize': 10,
        }

        return gridConfig;
    }

    addNewRequiredTool(): void {
        this.domain.requiredToolChanged = true;
        this.toolNumberBtnDisable.add = true;
        this.toolNumberBtnDisable.delete = true;
        this.toolNumberBtnDisable.save = false;
        this.toolNumberBtnDisable.cancel = false;
        this.customEditField.assetName = "";
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        datagrid.addRow();
        this.domain.saveDataDisable = false;
        // this.dataChanged();
    }

    deleteRequiredTool(): void {
        this.domain.requiredToolChanged = false;
        this.domain.requiredToolsList.splice(this.reToolsEditRowIndex, 1);
        if (this.domain.requiredToolsList.length == 0) {
            this.toolNumberBtnDisable.delete = true;
        }
        this.dataChanged();
    }

    saveRequiredToolRecord(): void {
        if (!this.requiredToolsEdit) {
            let NewRecord: OpCritRequiredTools;
            NewRecord.assetName = this.customEditField.assetName;
            NewRecord.assetType = this.assetRecordType;
            NewRecord.saveItem = true;
            this.domain.requiredToolsList.push(lodash.cloneDeep(NewRecord));
            this.customEditField.assetName = '';
            this.assetRecordType = '';
            if (this.critRecord.minimumNumberToolsRequired < this.domain.requiredToolsList.length) {
                this.critRecord.minimumNumberToolsRequired = this.critRecord.minimumNumberToolsRequired + 1;
            }
        } else {
            this.requiredToolsEdit = false;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetName = this.customEditField.assetName;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].assetType = this.assetRecordType;
            this.domain.requiredToolsList[this.reToolsEditRowIndex].saveItem = true;
        }
        this.cancelEdit();
        this.dataChanged();
    }

    cancelEdit(): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        datagrid.cancelEditData();
        this.toolNumberBtnDisable.add = false;
        this.toolNumberBtnDisable.delete = false;
        this.toolNumberBtnDisable.save = true;
        this.toolNumberBtnDisable.cancel = true;
        this.domain.requiredToolChanged = false;
        this.updateSaveDisable();
    }

    instTextEdited(): void {
        if ( !this.dataLoading ) {
            this.critRecord.isInstTextRevised = 'T';
            this.dataChanged();
        }
    }

    initAttachmentBars (): void {
        this.dmTemplateAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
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
            "moduleType":             "GT",
            "canInsertAttachment":    false,
            "maxAttachmentSize":      0,
            "allowProprietary":       false,
            "canShowProprietary":     false,
            "businessUnit":           "",
            "attachmentGrp":          0,
            "viewingDoc":             false,
            "maxNumberOfAttachments": 1,
            "allowedFileTypes":       [ "png", "gif", "jpg", "jpeg", "wmf", "tiff" ],
            "insertFileOnly":         true
        };

        this.instructionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.auditTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "GT",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "excludeDocRev":       true
        };

        this.setupAttachBars( this.dmTemplateAttachmentSettings );
        this.setupAttachBars( this.visibleAttachmentSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.auditTextAttachSettings );
        this.domain.allAttachmentBarComponents = [
            this.dmTemplateAttachmentComponent,
            this.visibleAttachmentComponent,
            this.instructionsAttachmentComponent,
            this.auditTextAttachmentComponent
        ];
    }

    loadDataOnScreen (): void {
        let self = this;
        this.dataLoading = true;this.preloadQtyType = true;this.toleranceControlDisable = true;
        this.measurementReqDisable = true;
        this.measurementShowDisable = false;
        this.critRecord = this.domain.modifiedCritRecord ? lodash.cloneDeep( this.domain.modifiedCritRecord ) : lodash.cloneDeep( this.domain.selectedListRow ); // TODO: taking this to onInit()
        if ( this.critRecord ) {
            this.domain.toolNum = this.critRecord.toolNum;
            this.critDate = frmtDateToDate( this.critRecord.critDate );
            this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
            this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
            this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
            this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
            this.critRecord.positiveTolerance = this.convertToDecimalPlaces( this.critRecord.positiveTolerance );
            this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            this.dmTemplateAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpTemplate;
            this.instructionAttachSettings.attachmentGrp = this.critRecord.attachmentGrp;
            this.visibleAttachmentSettings.attachmentGrp = this.critRecord.attachmentGrpViewable;
            this.classCodeChanged();
            this.skillLevelChanged();
            this.numberRowsPerPiece = this.critRecord.preloadQtyType == "S" ? false : true;
            this.handleTolearenceTypeSelection();
            if ( !this.critRecord.isInstTextRevised || this.critRecord.isInstTextRevised == "F" ) {
                this.loadInstructionMemoText();
            }
            this.updateHeaderInfo( this.critRecord );
            this.getRequiredToolsGridList(this.critRecord);
            this.toolNumberBtnDisable.add = !this.critRecord || this.critRecord.toolNumbersRequired === 'F';
            this.domain.allowCopyHeader = true;
            this.enableDisableMeasurmentReq();
        } else {
            this.domain.deleteDisable = true;
            this.domain.allowCopyHeader = false;
            this.updateHeaderInfo();
            this.domain.toolNum = "";
        }
        this.manageScreenAccess();
        this.preloadQtyType = true;
        setTimeout( () => {
            self.dataLoading = false;
        }, 300 );
    }

    manageScreenAccess (): void {
        this.isToolNumberDisable = false;
        this.isScreenReadOnly = false;
        //this.critRecord.preloadQtyType=true;
        this.domain.saveDataDisable = this.domain.modifiedCritRecord || this.isDataModified ? false : true;
        if ( this.domain.accessType != "E" || ( this.critRecord && this.critRecord.businessUnit != this.userData.businessUnit ) ) {
            this.isScreenReadOnly = true;this.preloadQtyType = true;
            this.dmTemplateAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.visibleAttachmentSettings.isViewOnly = this.isScreenReadOnly;
            this.instructionAttachSettings.isViewOnly = this.isScreenReadOnly;
            this.domain.deleteDisable = true;
            if ( this.domain.accessType != "E" ) {
                this.domain.createNewDisable = true;
            }
        } else if ( this.domain.modifiedCritRecord || this.isDataModified ) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        } else if ( this.domain.selectedListRow ) {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }
        this.updateButtons();
    }

    convertStringToBoolean ( property: string ): boolean {
        return property == "T" ? true : false;
    }

    changeMeasurementReq (): void {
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
            }
        }

        this.dataChanged();
    }

    loadDescriptionListsData (): any {
        this.skillLevelElementArrayList = [];
        this.skillLevelList = [];
        this.classCodeElementArrayList = [];
        this.classCodeList = [];
        this.defectLocationList = [];
        // this.defectLocationElementArrayList = [];
        this.methodList = [];
        // this.methodElementArrayList = [];
        this.levelList = [];
        // this.inspectionLevelList = [];
        let resolveFunc;
        let rejectFunc;
        let deferred = $.Deferred(); // TODO: how to migrate $q ?!!
        /* let deferred = Promise<any>((resolve , reject) => {
            resolveFunc = resolve;
            rejectFunc = reject;
        }); */
        let params: DefaultListsForCriteriaRequestDTO = {
            "appliesToModule": "GT"
        };
        this.specificCalibrationDetailService.getIpCommCritDescriptionListsData(/* params */).subscribe( data =>{
            if ( !lodash.isEmpty(data.message) ) {
                this.warningMessage = this.getVariMessage(data.message);
                // angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                showModal('#specificCalibrationDetailWarningModal');
                deferred.reject();
            } else {
                this.classCodeList = data.classCodeList;
                this.skillLevelList = data.skillLevelList;
                this.defectLocationList = data.defectLocationList;
                this.methodList = data.methodList;
                this.levelList = data.inspectionLevelList;
                this.generateElementArrayFromObjects( this.classCodeList, this.classCodeElementArrayList, "classification" );
                this.generateElementArrayFromObjects( this.skillLevelList, this.skillLevelElementArrayList, "skillLevel" );
                deferred.resolve();
            }
        } );
        return deferred.promise();
    }

    classCodeChanged () {
        this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        this.dataChanged();
    }

    skillLevelChanged () {
        this.populateDescriptionField( "skillLevelDesc", "skillDesc", "skillLevel", this.skillLevelList );
        this.dataChanged();
    }

    resetMethod (): void {
    }

    defaultPreloadDataCaptureInfo (): void {
        this.critRecord.preloadQtyType = "1";
        this.numberRowsPerPiece = true;
    }

    handleRequiredToolChanged (): void {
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

    loadInstructionMemoText (): any { // TODO: what will be return type!! 
        let resolveFunc;
        // let deferred = this.$q.defer(); // TODO: how to migrate $q ?!!
        let deferred = Promise<any>((resolve) => {
            resolveFunc = resolve;
        });
        // crit instruction
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.critRecord.instMtsn,
            "businessUnit": this.critRecord.businessUnit
        };

        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.specificCalibrationDetailService.getMemoText( memoTextReqDto )
                .subscribe( data => {
                    if ( data && data.memoHtml !== null && data.memoHtml !== "" ) {
                        this.dataLoading = true;
                        this.critRecord.instText = data.memoHtml;
                    } else {
                        this.critRecord.instText = "";
                    }
                    this.dataLoading = false;
                    /* deferred. */resolveFunc();
                } );
        } else {
            this.critRecord.instText = "";
            /* deferred. */resolveFunc();
        }

        return deferred;
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName: string ): void {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
            resultElementArrayList.sort();
        }
    }

    getFieldValue ( fieldName, value, indexField, listOfObjects ): any { // TODO: find return type
        let val = null;
        if ( listOfObjects && value ) {
            let row = listOfObjects.find( ( item ) => {
                return item[indexField] == value;
            } );
            if ( row ) {
                val = row[ fieldName ];
            }
        }
        $log.info( "getFieldValue: ", val );
        return val;
    }

    populateDescriptionField ( descToBeSet, descProperty, codePropertyNeedToBeMatched, listOfObjects ): void {
        console.log();
        let value = this.getFieldValue( descProperty, this.critRecord[codePropertyNeedToBeMatched], codePropertyNeedToBeMatched, listOfObjects );
        $log.info( "populateDescriptionField: ", value );
        this[descToBeSet] = value;
        this.dataChanged();
    }

    visibleAttachmentSaveEvent ( attachmentGrp: number ): void {
        this.critRecord.attachmentGrpViewable = attachmentGrp;
        this.critRecord.isVisibleAttachmentRevised = "T";
        this.dataChanged();
    }

    dmTemplateAttachmentSaveEvent ( attachmentGrp: number ): void {
        this.critRecord.attachmentGrpTemplate = attachmentGrp;
        this.critRecord.isDmAttachmentRevised = "T";
        this.dataChanged();
    }

    instAttachmentSaveEvent ( attachmentGrp: number ): void {
        this.critRecord.attachmentGrp = attachmentGrp;
        this.critRecord.isInstAttachmentRevised = "T";
        this.dataChanged();
    }

    updateDomainCritObjectOnTabChange (): void {
        if ( !lodash.isEmpty(this.critRecord) ) {
            //if ( this.isDataModified && !this.isScreenReadOnly ) {
            if ( this.isDataModified) {
                // this.assignBooleanFieldToStringProperty();
                // this.critRecord.dateExpires = this.dateToFrmtDate( this.critRecord.dateExpires );
                this.domain.modifiedCritRecord = this.critRecord;
                this.domain.modifiedCritRecord.toolNum = this.domain.toolNum;
                this.critRecord.requiredToolsList = this.domain.requiredToolsList;
            } else {
                this.domain.modifiedCritRecord = this.domain.modifiedCritRecord ? this.domain.modifiedCritRecord : null;
                if (!lodash.isEmpty(this.domain.modifiedCritRecord)) {
                    this.domain.modifiedCritRecord.toolNum = this.domain.toolNum ? this.domain.toolNum : null;
                }
            }
        }
    }

    // assignBooleanFieldToStringProperty(){
    //     this.critRecord.prvntIfPriorCritIncmp = this.convertBooleanPropertiesToString(this.prvntIfPriorCritIncmp);
    //     this.critRecord.requireRevision = this.convertBooleanPropertiesToString(this.requireRevision);
    //     this.critRecord.firstarticle = this.convertBooleanPropertiesToString(this.firstarticle);
    //     this.critRecord.rework = this.convertBooleanPropertiesToString(this.rework);
    //     this.critRecord.engineering = this.convertBooleanPropertiesToString(this.engineering);
    //     this.critRecord.lotByLot =  this.convertBooleanPropertiesToString(this.lotByLot);
    //     this.critRecord.measurementReq = this.convertBooleanPropertiesToString(this.measurementReq);
    //     this.critRecord.allowAttributeSpecs = this.convertBooleanPropertiesToString(this.allowAttributeSpecs);
    //     this.critRecord.toolNumbersRequired = this.convertBooleanPropertiesToString(this.toolNumbersRequired);
    // }

    convertBooleanPropertiesToString ( property ): string {
        return property == true ? "T" : "F";
    }

    preloadChanged(): void {
        if (this.critRecord.preloadQtyType == "1") {
            this.numberRowsPerPiece = true;
            this.critRecord.numberRowsPerPiece = null;
        } else {
            this.numberRowsPerPiece = false;
        }
        this.dataChanged();
    }

    dataChanged (): void {
        //if ( !this.dataLoading && !this.isScreenReadOnly ) {
        if ( !this.dataLoading ) {
            this.isDataModified = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.updateButtons();
        }
        this.updateSaveDisable();
    }

    createNewCrit (): void {
        this.domain.doCreateNew = false;
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
        if (!this.domain.doCopyHeader) {
            this.domain.toolNum = "";
        }
        this.domain.doCopyHeader = false;
        this.critRecord = {};
        this.critRecord.measurementType = "A";
        this.critRecord.units2 = "";
        this.critRecord.classification = "";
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
        this.critRecord.alwNumValues = "F";
        this.critRecord.newArticle = "F";
        this.critRecord.calArticle = "F";
        this.critRecord.isReviewTextRevised = "F";
        this.critRecord.prvntIfPriorCritIncmp = "F";
        this.critRecord.passFailRequired = "F";
        this.critRecord.critSn = 0;
        this.critRecord.appliesToPmNewArticle = "F";
        this.critRecord.appliesToPmQuarterly = "F";
        this.critRecord.appliesToPmWeekly = "F";
        this.critRecord.appliesToPmSemiAnnual = "F";
        this.critRecord.appliesToPmMonthly = "F";
        this.critRecord.appliesToPmAnnual = "F";
        this.critRecord.appliesToPmIntervals = "F";
        this.critRecord.appliesToPmUses = "F";
        this.critRecord.measurementReq = "F";
        this.critRecord.businessUnit = this.userData.businessUnit;
        //this.critRecord.periodType = "N";
        this.critRecord.accountability = "C";
        this.critRecord.toleranceType = "T";
        // this.critRecord.dateExpires = null;
        // this.dateExpires = null;
        this.critRecord.critDate = null;
        this.critDate = null;
        this.dmTemplateAttachmentSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrp = 0;
        this.visibleAttachmentSettings.attachmentGrp = 0;
        this.isToolNumberDisable = true;
        this.critRecord.instText = "";
        this.emptyDescriptionFields();
        /* this.enableDisableFrequencyFields(); */ this.measurementReqDisable = true; //TODO: discuss
        this.defaultPreloadDataCaptureInfo();
        this.handleTolearenceTypeSelection();
        this.enableDisableMeasurmentReq();
        this.changeMeasurementReq();
        this.updateHeaderInfo( this.critRecord );
        if ( this.critRecord.classification ) {
            this.populateDescriptionField( "classificationCodeDesc", "description", "classification", this.classCodeList );
        }
        this.updateButtons();
        this.dataChanged();
    }

    handleTolearenceTypeSelection (): void {
        if (this.critRecord.toleranceType == "T") {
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
        }
        this.emptyCharecteristicFields();
        this.dataChanged();
    }

    calculateToleranceFieldValues (): void {
        if ( !this.dataLoading ) {
            if ( this.critRecord.toleranceType == "B" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target.toString() ) - parseFloat( this.critRecord.bilateralTolerance.toString() );
                this.critRecord.specMax = parseFloat( this.critRecord.target.toString() ) + parseFloat( this.critRecord.bilateralTolerance.toString() );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.positiveTolerance = this.convertToDecimalPlaces( this.critRecord.positiveTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            if ( this.critRecord.toleranceType == "U" && this.critRecord.target != null ) {
                this.critRecord.specMin = parseFloat( this.critRecord.target.toString() ) - parseFloat( this.critRecord.negativeTolerance.toString() );
                this.critRecord.specMax = parseFloat( this.critRecord.target.toString() ) + parseFloat( this.critRecord.positiveTolerance.toString() );
                this.critRecord.specMin = this.convertToDecimalPlaces( this.critRecord.specMin );
                this.critRecord.specMax = this.convertToDecimalPlaces( this.critRecord.specMax );
                this.critRecord.negativeTolerance = this.convertToDecimalPlaces( this.critRecord.negativeTolerance );
                this.critRecord.bilateralTolerance = this.convertToDecimalPlaces( this.critRecord.bilateralTolerance );
                this.critRecord.positiveTolerance = this.convertToDecimalPlaces( this.critRecord.positiveTolerance );
                this.critRecord.target = this.convertToDecimalPlaces( this.critRecord.target );
            }
            this.dataChanged();
        }
    }

    emptyCharecteristicFields (): void {
        if ( !this.dataLoading ) {
            this.critRecord.specMin = null;
            this.critRecord.specMax = null;
            this.critRecord.negativeTolerance = null;
            this.critRecord.positiveTolerance = null;
            this.critRecord.bilateralTolerance = null;
            this.critRecord.target = null;
        }
    }

    convertToDecimalPlaces ( fieldValue: any/* TODO: type check */ ): any { // TODO: return type check
        if ( fieldValue !== null && fieldValue !== undefined && !isNaN(fieldValue) && fieldValue !== '' && this.critRecord.minimumDecimalPrecision != null && this.critRecord.minimumDecimalPrecision > 0 ) {
            return parseFloat( fieldValue.toString() ).toFixed( this.critRecord.minimumDecimalPrecision );
        }
        return fieldValue;
    }

    openSpecificCalibrationHistory (): void {
        if ( this.critRecord && this.critRecord.critCode ) {
            let params: GtCalCriteriahstRequestDTO = {
                "critCode":     this.critRecord.critCode,
                "businessUnit": this.critRecord.businessUnit
            };
            this.specificCalibrationDetailService.getSpecificCalibrationHist( params ).subscribe( data =>{
                if ( !lodash.isEmpty(data.message) ) {
                    this.warningMessage = data.message;
                    // angular.element( "#specificCalibrationDetailWarningModal" ).modal( "show" );
                    showModal('#specificCalibrationDetailWarningModal');
                } else {
                    // angular.element( "#specificCalibrationAuditTrailModal" ).modal( "show" );
                    showModal('#specificCalibrationAuditTrailModal');
                    this.auditMemoText = "";
                    this.specificCalibrationHistoryListGridConfig = this.listGetGridConfig( this );
                    this.specificCalibrationHistoryList = [];
                    if ( data.gtCalCriteriahst ) {
                        this.specificCalibrationHistoryList = data.gtCalCriteriahst;
                    }
                }
            } );
        }
    }

    listGetGridConfig ( self ): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.specificCalibrationHistoryListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.specificCalibrationDetailService.getListGridColumns( this.vari[0] );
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
        // gridConfig.pageSize = 10;
        gridConfig['paging'] = {
            'enabled': true,
            'pageSize': 10,
        }
        gridConfig['bindingOptions'] = {
            'dataSource':            'results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid: dxDataGrid = this.historyGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lodash.size(self.specificCalibrationHistoryList) > 0 ) {
                e.component.selectRowsByIndexes( [0] );
                let rowData = e.component.getSelectedRowsData()[0];
                if (rowData) {
                    self.loadAuditInstructionMemoText(rowData);
                }
            } else {
                self.loadAuditInstructionMemoText(keys[0]);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.loadAuditInstructionMemoText(e.data);
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = this.historyGridHelper.initGridStateStoring( self.domain.getHistoryGridState() );
        gridConfig.toolbar = this.historyGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    loadAuditInstructionMemoText (rowData): Subscription {
        let memoTextReqDto = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         rowData.instMtsn,
            "businessUnit": rowData.businessUnit
        };
        this.auditTextAttachSettings.attachmentGrp = rowData.attachmentGrp;
        if ( memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0 ) {
            return this.specificCalibrationDetailService.getMemoHistText( memoTextReqDto )
                .subscribe( data => {
                    this.auditMemoText = data.text;
                } );
        } else {
            this.auditMemoText = "";
        }
    }

    setAuditEditorConfig(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = true;
        editorConfig.bindingOptions = {
            "value":    'auditMemoText',
            "readOnly": true,
            "disabled": false
        };
        setHtmlConfigToComponent(this.memoTextContainerComponent, editorConfig);
    }

    emptyDescriptionFields(): void {
        this.methodDesc = "";
        this.classificationCodeDesc = "";
        this.skillLevelDesc = "";
        this.inspectionLevelDesc = "";
    }

    cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if ((this.isDataModified || this.domain.requiredToolChanged) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    // angular.element( '#specificCalibrationDetailWarningModal' ).modal( 'show' );
                    showModal('#specificCalibrationDetailWarningModal');
                    doLogout = false;
                } else {
                    this.updateDomainCritObjectOnTabChange();
                }

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    warnClickOK (): void {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }

    openPartNumberFindForm(): void {
        // openPartNumberFindForm(this);
        this.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false);
        })
    }

    partNumberFindFormGridClickOK(response: PartNumberFindFormEvent): void {
        if (!lodash.isEmpty(response) && !lodash.isEmpty(response[0])) {
            this.critRecord.componentPartNumber = response[0].partNumber;
            this.dataChanged();
        }
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.width = '100%';
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            self.htmlEditor = instance;
            let quillInstance = instance.getQuillInstance();
            quillInstance.on('text-change', function(delta, oldDelta, source: string) {
                if (source == 'user') {
                    self.instTextEdited();
                }
            });
        };
        editorConfig.readOnly = this.isScreenReadOnly;
        editorConfig.bindingOptions = {
            "value":    'critRecord.instText',
            "readOnly": this.isScreenReadOnly,
            "disabled": false
        };
        setHtmlConfigToComponent(this.instructionsMemoContainerComponent, editorConfig);
    }

    changeExpand() {
        this.expanded = this.expanded ? false : true;
        if (this.expanded) {
            this.htmlEditor.option('height', '1000px');
        } else {
            this.htmlEditor.option('height', '250px');
        }
    }

    enableDisableMeasurmentReq(): void {
        this.measurementReqDisable = this.critRecord.measurementType == 'A';
        this.dataChanged();
    }
}
