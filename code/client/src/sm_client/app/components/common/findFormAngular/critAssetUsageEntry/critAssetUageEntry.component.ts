import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Input, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import $log from 'hlog';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/riCritRequiredTools.model';
import { RiCriteriaMultiReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaMultiReqToolListRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../enums-angular';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from '../../findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { CritAssetUsageEntryService } from './critAssetUsageEntry.service';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import lodash from 'lodash';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
@Component({
  selector: 'crit-asset-usage-entry',
  templateUrl: './critAssetUsageEntry.component.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        AssetNumberFindFormComponent
    ]
})
export class CritAssetUsageEntryComponent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    refreshDataSource = signal<number>(0);
    @Input() domain: any;
    @Input() inspectionData: any;
    @Input() riToolUsageData: any;
    @Input() selectedCriteria: any;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    tipSharedService: TipSharedService;
    critAssetUsageEntryService: CritAssetUsageEntryService
    name: string;
    userData: any;
    toolNumEntry: any;
    selectedCriteriaList: any[];
    selectedAssetRecordedIndex: number;
    allAssetsRecordedData: any[];
    origInspectionCriteriaListData: any[];
    origAllAssetsRecordedData: any[];
    assetRecordedGridData = signal<any[]>([]);
    newAssetRecordedData: any[];
    deletedAssetRecordedData: any[];
    inspectionCriteriaGridContainer: string;
    inspectionCriteriaGenericName: string;
    assetsListingGridContainer: string;
    assetsListingGenericName: string;
    assetsRecordedGridContainer: string;
    assetsRecordedGenericName: string;
    assetsRecordedHistoryGridContainer: string;
    assetsRecordedHistoryGenericName: string;
    @ViewChild('assetUsageEntry', { static: false }) assetUsageEntry: ElementRef;

    inspectionCriteriaListData = signal<any[]>([]);
    requiredAssetListingAllData: RiCritRequiredTools[];
    requiredAssetListingData = signal<any[]>([]);
    assetsRecordedAuditTrailListGridData: any[];
    currentSelectedInspectionCriteria: any;
    focusId: string;
    gageValidate: string;
    inspectionBusinessUnit: any;
    inspectionSnKey: any;
    inspectionSnValue: any;
    module: string;
    @ViewChild('inspectionCriteriaDataGrid') inspectionCriteriaDataGrid: GridComponent;
    @ViewChild('assetsListingDataGrid') assetsListingDataGrid: GridComponent;
    @ViewChild('assetsRecordedDataGrid') assetsRecordedDataGrid: GridComponent;
    @ViewChild('assetsRecordedHistoryDataGrid') assetsRecordedHistoryDataGrid: GridComponent;
    assetRecordedGridConfiguration: TipGridConfig<any>;
    assetListingGridConfiguration: TipGridConfig<any>;
    assetsRecordedGridConfiguration: TipGridConfig<any>;
    assetsRecordedAuditTrailListGridConfig: TipGridConfig<any>;
    assetsRecordedHistoryGridHelper: GridHelper;
    inspectionCriteriaGridFirstLoad: boolean;

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService,
        tipSharedService: TipSharedService, critAssetUsageEntryService: CritAssetUsageEntryService, router: Router) {
        super('assetUsageEntry', angularDataService, navigationService, null, tipSharedService, router);
        this.angularDataService = angularDataService;
        this.navigationService = navigationService;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.critAssetUsageEntryService = critAssetUsageEntryService;
        this.name = 'assetUsageEntry';
        this.userData = this.angularDataService.getUser().getUserData();
    }

    ngOnInit(): void {
        super.onInit();
        this.toolNumEntry = {};
        this.selectedCriteriaList = [];
        this.selectedAssetRecordedIndex = -1;
        this.allAssetsRecordedData = [];
        this.assetRecordedGridData.set([]);
        this.newAssetRecordedData = [];
        this.deletedAssetRecordedData = [];
        this.requiredAssetListingData.set([]);
        this.inspectionCriteriaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_CRITERIA_LIST_GRID_CONTAINER;
        this.inspectionCriteriaGenericName = GRID_CONTAINERS_GENERIC_NAMES.INSPECTION_CRITERIA_LIST_GENERIC_NAME;
        this.assetsListingGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_LISTING_LIST_GRID_CONTAINER;
        this.assetsListingGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_LISTING_LIST_GENERIC_NAME;
        this.assetsRecordedGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_RECORDED_LIST_GRID_CONTAINER;
        this.assetsRecordedGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_RECORDED_LIST_GENERIC_NAME;
        this.assetsRecordedHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_RECORDED_HISTORY_LIST_GRID_CONTAINER;
        this.assetsRecordedHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.ASSETS_RECORDED_HISTORY_LIST_GENERIC_NAME;
    }

    ngAfterViewInit(): void {
        this.setup();
        this.assetsRecordedHistoryGridHelper = new GridHelper(this.angularDataService, this.assetsRecordedHistoryGridContainer, this.assetsRecordedHistoryGenericName, this.assetsRecordedHistoryDataGrid.getGridInstance());

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setup() {
        ($(this.assetUsageEntry.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(this.assetUsageEntry.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
        $(this.assetUsageEntry.nativeElement).on('show.bs.modal', function () {
              $(this).find('.modal-body').css({
                  'max-height': '100%'
              });
          });
        $(this.assetUsageEntry.nativeElement).on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
    }

    recordAssetsClick() {
        this.inspectionCriteriaListData().forEach(critRecord => {
            let assets = this.allAssetsRecordedData.filter(asset => this.compareCriteria(critRecord, asset));
            critRecord.assetsRecorded = assets.length;
        });
        this.getRecordAssetsGridSettings();
        this.setAssetRecordedAndListingData();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    getAllRequiredAssets() {
        let params: RiCriteriaMultiReqToolListRequestDTO = {
            "riCriteriaReqToolDTOList": this.inspectionCriteriaListData().map(crit => ({
                ['critSn']: crit.critSn,
                ['critCode']: crit.critCode,
                ['critRev']: crit.critRev,
                ['critType']: crit.critType
            })),
            "businessUnit":             this.inspectionCriteriaListData() && this.inspectionCriteriaListData().length > 0 ? this.inspectionCriteriaListData()[0].businessUnit : '',
        };
        return this.critAssetUsageEntryService.getRiMultiCriteriaReqToolList(params).pipe(map(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredAssetListingAllData = data.riCritRequiredToolsList ? data.riCritRequiredToolsList : [];
            }
        }));
    }

    setAssetRecordedAndListingData() {
        let newAssetRecorded = [];
        this.selectedCriteriaList.forEach(critRecord => {
            let critAssetRecorded = this.allAssetsRecordedData.filter(row => {
                return this.compareCriteria(critRecord, row);
            });
            newAssetRecorded.push(...critAssetRecorded);
            newAssetRecorded.forEach(row => {
                let critRecord = this.inspectionCriteriaListData().find(crit => this.compareCriteria(crit, row));
                row.critDesc = critRecord ? critRecord.critDesc : "";
            });
        });
        this.assetRecordedGridData.set(newAssetRecorded);
        this.selectedIndexInAssetRecorded();
        this.getRequiredToolsGridList();
        this.assetsRecordedDataGrid.getGridInstance().refresh();
        this.assetsListingDataGrid.getGridInstance().refresh();
        this.refreshDataSource.set(this.refreshDataSource() + 1);
    }

    getRequiredToolsGridList() {
        this.requiredAssetListingData.set([]);
        this.selectedCriteriaList.forEach(crit => {
            this.requiredAssetListingData.set(this.requiredAssetListingAllData.filter(item => item.critSn == crit.critSn &&
                item.critCode == crit.critCode && item.critRev == crit.critRev && item.businessUnit == crit.businessUnit));
        });
        this.reqToolSatisfied();
    }

    getRecordAssetsGridSettings() {
        this.selectedCriteriaList = [this.currentSelectedInspectionCriteria];
        this.inspectionCriteriaDataGrid.getGridInstance().selectRows(this.selectedCriteriaList, false);
        this.assetRecordedGridConfiguration = this.getAssetRecordedGridConfig(this.lang());
        this.assetListingGridConfiguration = this.getAssetsListingGridConfig();
        this.assetsRecordedGridConfiguration = this.getInspectionCriteriaGridConfig(this.lang());

        // 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $('#assetUsageEntry').on('shown.bs.modal', function () {
            $('#txtToolNumber').focus();
        });
    }

    reqToolSatisfied() {
        this.requiredAssetListingData().forEach(item => {
            item.req_satisfied = false;
        });
        if (this.assetRecordedGridData().length > 0 && this.requiredAssetListingData().length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    compareToolNumAndAssetNum() {
        for (let item of this.assetRecordedGridData()) {
            let flag = false;
            for (let item2 of this.requiredAssetListingData()) {
                if (item.toolNum == item2.assetName && item2.assetType === 'N' && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.requiredAssetListingData()) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    clickDefaultAll() {
        this.validateAndSaveToolNumberEntry(true).then(() => {
            this.reqToolSatisfied();
        });
    }

    triggerClickApply(event) {
        event.preventDefault();
        this.clickApply();
    }

    clickApply() { //Validate entered Tool Number and save.
        if (isNullOrEmpty(this.toolNumEntry.toolNum) || this.selectedCriteriaList.length == 0) {
            this.messageDialogBoxService.show(this.lang().VALID_ASSET_NUMBER_AND_SELECTED_INSPECTION_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.validateAndSaveToolNumberEntry().then(() => {
                this.reqToolSatisfied();
            });

        }
    }

    validateAndSaveToolNumberEntry(defaultAll?) {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        return firstValueFrom(this.validateToolNumber(this.toolNumEntry.toolNum, defaultAll)).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = this.getVariMessage(validation.message).replace('%1%', this.lang().TOOL_NUMBER + " (" + this.toolNumEntry.toolNum + ")");
                if (validation.askToContinue) {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                        if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            return this.saveToolNumEntered(defaultAll);
                        }
                    });
                } else {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                return this.saveToolNumEntered(defaultAll);
            }
        });
    }

    validateToolNumber(toolNum: string, defaultAll: boolean) {
        let criteriaRecords = [];
        let assetsRecordedData = [];
        if (defaultAll) {
            criteriaRecords = this.inspectionCriteriaListData();
            assetsRecordedData = this.allAssetsRecordedData;
        } else {
            criteriaRecords = this.selectedCriteriaList;
            assetsRecordedData = this.assetRecordedGridData();
        }
        let validation: any = {};
        let duplicateFound = false;
        criteriaRecords.forEach(criteriaRow => {
            let dupExits = assetsRecordedData.some(row => {
                return (row.toolNum === toolNum) && this.compareCriteria(row, criteriaRow);
            });
            if (dupExits) {
                validation.validated = false;
                validation.message = "ERROR: The Asset Number, " + toolNum + ", has already been entered for this criteria " + criteriaRow.critCode + ".";
                validation.askToContinue = false;
                validation.toolNumDesc = "";
                duplicateFound = true;
            }
        });
        if(!duplicateFound) {
            return this.doToolValidation(toolNum).pipe(map(result => {
                return result;
            }));
        }
        return of(validation);
    }

    doToolValidation(toolNum) {
        //call server to validate tool and skill.
        return this.critAssetUsageEntryService.validateToolNumber(toolNum, this.gageValidate).pipe(map(result => {
            return {
                "validated":     result.validated,
                "message":       result.message,
                "askToContinue": result.askToContinue,
                "toolNumDesc":   result.toolNumDesc
            }
        }));
    }

    saveToolNumEntered(defaultAll) {
       return this.saveToolNumUsage(defaultAll).then(() => {
                this.assetsRecordedDataGrid.getGridInstance().refresh();
                this.inspectionCriteriaDataGrid.getGridInstance().refresh();
                this.toolNumEntry.toolBeingValidated = false;
                $('#txtToolNumber').focus();
                this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
                this.toolNumEntry.toolNumDesc = "";
             });
    }

    saveToolNumUsage(defaultAll) {
        //add tool to grid.
        let criteriaRecords = defaultAll ? this.inspectionCriteriaListData() : this.selectedCriteriaList;
        let currentDbTime: string;
       return  firstValueFrom(this.critAssetUsageEntryService.getCurrentDBTime()).then(dbTime => {
            currentDbTime = dateToFrmtDateDetailed(dbTime.currentDate);
            criteriaRecords.forEach(crit => {
                let resultToolUsageDTO = {
                    "usageSn":        0,
                    "toolNum":        this.toolNumEntry.toolNum,
                    "toolNumDesc":    this.toolNumEntry.toolNumDesc,
                    "critCode":       crit.critCode,
                    "critType":       crit.critType,
                    "critSn":         crit.critSn,
                    "loginid":        this.userData.loginId,
                    "businessUnit":   this.inspectionBusinessUnit,
                    "reasonModified": 'I',
                    "revision":       1,
                    "dateUsed":       currentDbTime
                };
                resultToolUsageDTO[this.inspectionSnKey] = this.inspectionSnValue;
                this.newAssetRecordedData.push(resultToolUsageDTO);
                this.assetRecordedGridData.set([...this.assetRecordedGridData(), resultToolUsageDTO]);
                this.allAssetsRecordedData.push(resultToolUsageDTO);
                this.inspectionCriteriaListData().forEach(critRecord => {
                    if (this.compareCriteria(critRecord, crit) && crit.critRev === critRecord.critRev) {
                        critRecord.assetsRecorded++;
                    }
                });
            });
        });
    }

    saveToolNumUsageToDB() {
        //Save to database
        if (this.newAssetRecordedData.length > 0) {
            this.saveDataForModulesInDB().subscribe((data: any) => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.newAssetRecordedData = [];
                    let toolUsageList = [];
                    if (this.module == "RI") {
                        toolUsageList = data.riToolUsageDTOList;
                    } else if (this.module == "IP") {
                        toolUsageList = data.ipToolUsageDTOList;
                    } else if (this.module == "GT") {
                        toolUsageList = data.gtToolUsageDTOList;
                    }
                    toolUsageList.forEach((toolUsageItem) => {
                        let assetIndex = this.allAssetsRecordedData.findIndex(
                            (recordedAsset) => toolUsageItem.toolNum === recordedAsset.toolNum && this.compareCriteria(toolUsageItem, recordedAsset)
                        );
                        if (assetIndex !== -1) {
                            this.allAssetsRecordedData.splice(assetIndex, 1, toolUsageItem);
                        }
                    });
                }
                this.cloneCriteriaAndAssets();
            });
        }
    }

    saveDataForModulesInDB() {
        let params: any = {};
        if (this.module == "RI") {
            params.riResultToolUsageList = this.newAssetRecordedData;
            return this.critAssetUsageEntryService.saveToolUsageList(params).pipe(map(data => data));
        } else if (this.module == "IP") {
            params.ipResultToolUsageList = this.newAssetRecordedData;
            return this.critAssetUsageEntryService.ipSaveToolList(params).pipe(map(data => data));
        } else if (this.module == "GT") {
            params.gtResultToolUsageList = this.newAssetRecordedData;
            return this.critAssetUsageEntryService.gtSaveToolList(params).pipe(map(data => data));
        }
        return of({});
    }

    deleteRecord() {
        let rows = this.assetsRecordedDataGrid.getGridInstance().getSelectedRowsData();
        let assetRow = rows[0];
        if (assetRow) {
            this.messageDialogBoxService.show(this.lang().DELETE_REC_YES_NO, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteToolUsage(assetRow);
                    this.reqToolSatisfied();
                    this.inspectionCriteriaListData().forEach(critRecord => {
                        if (this.compareCriteria(critRecord, assetRow)) {
                            critRecord.assetsRecorded--;
                        }
                    });
                    this.assetsRecordedDataGrid.getGridInstance().refresh();
                    this.inspectionCriteriaDataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    deleteToolUsage(assetRow) {
        this.pruneAssetList(this.assetRecordedGridData(), assetRow);          // Delete tool from local array
        this.pruneAssetList(this.newAssetRecordedData, assetRow);           // Delete tool from newly added tools' array
        if (this.pruneAssetList(this.allAssetsRecordedData, assetRow)) {    // Delete tool from tool storage array.
            this.deletedAssetRecordedData.push(assetRow);
        }
    }

    deleteRecordFromDB() {
        if (this.deletedAssetRecordedData.length > 0) {
            this.deleteDataForModulesInDB().subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.deletedAssetRecordedData = [];
                }
                this.cloneCriteriaAndAssets();
            });
        }
    }

    deleteDataForModulesInDB() {
        let params: any = {};
        if (this.module == "RI") {
            params.riToolUsageDTOList = this.deletedAssetRecordedData;
            return this.critAssetUsageEntryService.deleteMultipleToolUsage(params).pipe(map(data => data));
        } else if (this.module == "IP") {
            params.ipToolUsageDTOList = this.deletedAssetRecordedData;
            return this.critAssetUsageEntryService.ipDeleteToolList(params).pipe(map(data => data));
        } else if (this.module == "GT") {
            params.gtResultToolUsageList = this.deletedAssetRecordedData;
            return this.critAssetUsageEntryService.gtDeleteToolList(params).pipe(map(data => data));
        }
    }

    getInspectionCriteriaGridConfig(lang) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.inspectionCriteriaGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.critAssetUsageEntryService.getInspectionCriteriaGridColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple',
        };
        gridConfig.editing = {
        "allowUpdating": false
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (e.component.getSelectedRowKeys().length == 0 || this.inspectionCriteriaGridFirstLoad) {
                e.component.selectRows(this.selectedCriteriaList, false);
                this.inspectionCriteriaGridFirstLoad = false;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedCriteriaList = e.selectedRowsData;
            this.setAssetRecordedAndListingData();
        };
        return gridConfig;
    }

    getAssetRecordedGridConfig(lang) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.assetsRecordedGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.critAssetUsageEntryService.getAssetRecordedGridColumns(lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editing = {
        "allowUpdating": false
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (e.component.getSelectedRowKeys().length == 0) {
                e.component.selectRowsByIndexes([0]);
                this.selectedAssetRecordedIndex = 0;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedAssetRecordedIndex = -1;
                this.selectedIndexInAssetRecorded(e.data);
            }
        };
        return gridConfig;
    }

    getAssetsListingGridConfig () {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.assetsListingGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.critAssetUsageEntryService.getAssetListingGridColumns( self.lang() );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.editing = {
            "allowUpdating": false
        };
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
        };
        gridConfig.height = 300;
        return gridConfig;
    }

    okClicked() {
        this.saveToolNumUsageToDB();
        this.deleteRecordFromDB();
    }

    openAuditTrailModal () {
        showModal("#recordAssetAuditTrailWarningModal");
        let params = {
            "businessUnit": this.currentSelectedInspectionCriteria?.businessUnit,
        };
        params[this.inspectionSnKey] = this.inspectionSnValue;
        this.auditTrialForModulesInDB( params ).subscribe( (data: any) =>{
            if ( data.message ) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.assetsRecordedAuditTrailListGridConfig = this.listAuditTrailGetGridConfig();
                this.assetsRecordedAuditTrailListGridData = this.getAuditDataForModule(data);
                let dataGrid = this.assetsRecordedDataGrid.getGridInstance();
                dataGrid.refresh();
                dataGrid.repaint();
            }
        } );
    }

    auditTrialForModulesInDB(params) {
        if (this.module == "RI") {
            return this.critAssetUsageEntryService.getRiAssteRecordedHistList(params).pipe(map(data => data));
        } else if (this.module == "IP") {
            return this.critAssetUsageEntryService.getIpAssteRecordedHistList(params).pipe(map(data => data));
        } else if (this.module == "GT") {
            return this.critAssetUsageEntryService.getGtAssteRecordedHistList(params).pipe(map(data => data));
        }
        return of({});
    }

    getAuditDataForModule(data) {
        let records = [];
        if (this.module == "RI" && data.riResultToolUsageHistList) {
            records = data.riResultToolUsageHistList;
        } else if (this.module == "IP" && data.ipResultToolUsageHistList) {
            records = data.ipResultToolUsageHistList;
        } else if (this.module == "GT" && data.gtResultToolUsageHistList) {
            records = data.gtResultToolUsageHistList;
        }
        return records;
    }

    listAuditTrailGetGridConfig () {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(self.assetsRecordedHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.critAssetUsageEntryService.getAuditTrailListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editing = {
        "allowUpdating": true
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = this.assetsRecordedHistoryGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.assetsRecordedHistoryGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    disableDefaultBtn() {
        return isNullOrEmpty(this.toolNumEntry.toolNum);
    }

    selectedIndexInAssetRecorded(data?) {
        if (this.selectedAssetRecordedIndex == -1) {
            let keys = [];
            if (data) {
                keys.push(data);
            } else {
                let dataGrid = this.assetsRecordedDataGrid.getGridInstance();
                keys = dataGrid.getSelectedRowKeys();
            }
            if (keys.length) {
                for (let i = 0; i < this.assetRecordedGridData().length; i++) {
                    if (this.assetRecordedGridData()[i].toolNum === keys[0].toolNum) {
                        this.selectedAssetRecordedIndex = i;
                        break;
                    }
                }
            }
        }
    }

    setRecord(index) {
        let dataGrid = this.assetsRecordedDataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes(index);
        this.selectedAssetRecordedIndex = index;
        dataGrid.refresh();
    }

    allowPrev() {
        return this.assetRecordedGridData() && this.assetRecordedGridData().length > 1 && this.selectedAssetRecordedIndex > 0;
    }

    allowNext() {
        return this.assetRecordedGridData() && this.assetRecordedGridData().length > 0 && this.selectedAssetRecordedIndex < this.assetRecordedGridData().length - 1;
    }

    allowDelete() {
        return this.assetRecordedGridData() && this.assetRecordedGridData().length > 0;
    }

    firstRecord() {
        this.setRecord(0);
    }

    prevRecord() {
        this.setRecord(this.selectedAssetRecordedIndex - 1);
    }

    nextRecord() {
        this.setRecord(this.selectedAssetRecordedIndex + 1);
    }

    lastRecord() {
        this.setRecord(this.assetRecordedGridData().length - 1);
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
            });
        }
    }

    assetNumberFindFormGridClickOK(dataList: AssetNumberFindFormResponseType, multiple) {
        if (dataList && dataList.selectedRows.length > 0) {
            this.toolNumEntry.toolNum = dataList.selectedRows[0].toolNum;
        }
    }

    setAllDataFromParent(inspectionSnValue, inspectionSnKey, inspectionBusinessUnit, inspectionCriteriaListData,
        allAssetsRecordedData, requiredAssetListingAllData, currentSelectedInspectionCriteria, gageValidate, inspectionPkKey) {
        this.inspectionSnValue = inspectionSnValue;
        this.inspectionSnKey = inspectionSnKey;
        this.inspectionBusinessUnit = inspectionBusinessUnit;
        this.inspectionCriteriaListData.set(this.filterCriteriaList(inspectionCriteriaListData, inspectionPkKey));
        this.origInspectionCriteriaListData = lodash.cloneDeep(this.inspectionCriteriaListData());
        this.allAssetsRecordedData = allAssetsRecordedData;
        this.origAllAssetsRecordedData = lodash.cloneDeep(allAssetsRecordedData);
        this.requiredAssetListingAllData = requiredAssetListingAllData;
        this.setCurrentSelectedInspectionCriteria(currentSelectedInspectionCriteria, inspectionPkKey);
        this.gageValidate = gageValidate;
    }

    setCurrentSelectedInspectionCriteria(currentSelectedInspectionCriteria, inspectionPkKey) {
        let selectedCriteriaIndex = this.inspectionCriteriaListData().findIndex(item => item[inspectionPkKey] == currentSelectedInspectionCriteria[inspectionPkKey]);
        if (this.inspectionCriteriaListData().length > 0) {
            if (selectedCriteriaIndex < 0) {
                this.currentSelectedInspectionCriteria = this.inspectionCriteriaListData()[0]
            } else {
                this.currentSelectedInspectionCriteria = this.inspectionCriteriaListData()[selectedCriteriaIndex];
            }
        } else {
            this.currentSelectedInspectionCriteria = {};
        }
    }

    openAssetUsageEntry(module: string) {
        this.cancelClicked();
        this.module = module;
        this.inspectionCriteriaGridFirstLoad = true;
        if (this.module == "RI") {
            this.setAllDataFromParent(this.inspectionData.riRecord.risn, 'risn', this.inspectionData.riRecord.businessUnit,
                this.domain.RICriteriaListData, this.riToolUsageData, [],
                this.domain.selectedCriteria, this.domain.riSetup.gageValidate, 'riResultPk');
            this.getAllRequiredAssets().subscribe(() => {
                this.getRequiredToolsGridList();
            });
        } else if (this.module == "IP") {
            this.setAllDataFromParent(this.domain.inspectDetails().ipRec.ipsn, 'ipsn', this.domain.inspectDetails().ipRec.businessUnit,
                this.domain.inspectDetails().specificCriteriaDTOList, this.domain.inspectDetails().ipToolUsageData, this.domain.inspectDetails().critRequiredTools,
                this.selectedCriteria, this.domain.inspectDetails().ipTypeObj.gageValidate, 'pk');
            this.inspectionCriteriaListData().forEach(insp => insp.critSn = insp.critSN);
        } else if (this.module == "GT") {
            this.setAllDataFromParent(this.domain.gtCalRecord.gtsn, 'gtsn', this.domain.gtCalRecord.businessUnit,
                this.domain.toolCriteria, this.domain.gtToolUsageData, this.domain.gtCritRequiredTools,
                this.selectedCriteria, this.domain.gtType.gageValidate, 'gtCalResultPk');
        } else {
            return;
        }
        showModal('#assetUsageEntry');
        this.recordAssetsClick();
    }

    compareCriteria(crit, row) : boolean {
        return crit.critCode == row.critCode && crit.critSn == row.critSn && crit.critType == row.critType;
    }

    cancelClicked() {
        if (this.module == "RI" && this.inspectionData.riRecord.risn == this.inspectionSnValue) {
            this.riToolUsageData = lodash.cloneDeep(this.origAllAssetsRecordedData);
        } else if (this.module == "IP" && this.domain.inspectDetails().ipRec.ipsn == this.inspectionSnValue) {
            this.domain.inspectDetails().specificCriteriaDTOList = lodash.cloneDeep(this.origInspectionCriteriaListData);
            this.domain.inspectDetails().ipToolUsageData = lodash.cloneDeep(this.origAllAssetsRecordedData);
        } else if (this.module == "GT" && this.domain.gtCalRecord.gtsn == this.inspectionSnValue) {
            this.domain.toolCriteria = lodash.cloneDeep(this.origInspectionCriteriaListData);
            this.domain.gtToolUsageData = lodash.cloneDeep(this.origAllAssetsRecordedData);
        }
        this.newAssetRecordedData = [];
        this.assetRecordedGridData.set([]);
        this.deletedAssetRecordedData = [];
        this.selectedCriteriaList = [];
        this.selectedAssetRecordedIndex = -1;
        this.toolNumEntry = {};
    }

    filterCriteriaList(criteriaListData: any, inspectionPkKey: string) {
        const criteriaMap: Map<number, boolean> = new Map();
        const uniqueCriteriaList = [];
        criteriaListData.forEach((criteria) => {
            if (!criteriaMap.has(criteria[inspectionPkKey])) {
                criteriaMap.set(criteria[inspectionPkKey], true);
                uniqueCriteriaList.push(criteria);
            }
        });
        return uniqueCriteriaList;
    }

    pruneAssetList(assetList, assetRow) {
        const assetIndex = assetList.findIndex(
            (assetItem) => assetItem.toolNum === assetRow.toolNum && this.compareCriteria(assetItem, assetRow)
        );
        if (assetIndex !== -1) {
            assetList.splice(assetIndex, 1);
            return true;
        } else {
            return false;
        }
    }

    cloneCriteriaAndAssets(): void {
        this.origInspectionCriteriaListData = lodash.cloneDeep(this.inspectionCriteriaListData());
        this.origAllAssetsRecordedData = lodash.cloneDeep(this.allAssetsRecordedData);
    }
}
