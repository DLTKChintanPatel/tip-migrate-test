// LINT_TAG 47B374C29AAE6047DEC8525E82025089E6C729C8589278CF355A89865C2F183E
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import dxDataGrid from 'devextreme/ui/data_grid';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { CopyGtCalCritsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/copyGtCalCritsRequestDTO.model';
import { ExistingCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/existingCriteriaRequestDTO.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { GtCalCritValidateDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCritValidateDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { SpecificCalibrationDomain, stringToBoolean, stringToString } from '../specificCalibration.domain';
import { SpecificCalibrationService } from '../specificCalibration.service';
import { SpecificCalibrationCommonController } from '../specificCalibrationCommon.controller';
import { SpecificCalibrationCopyWizardModalService } from './specificCalibrationCopyWizardModal.service';

let parentScope = {};
let childScope: any;

@Component({
    selector: 'specific-calibration-copy-wizard-modal',
    templateUrl: './specificCalibrationCopyWizardModal.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class SpecificCalibrationCopyWizardModalComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    specCalCopyWizListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specCalCopyWizListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specCalCopyWizCurrSelectGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specCalCopyWizCurrSelectGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specCalCopyWizPrevDataGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specCalCopyWizPrevDataGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    screenNames: stringToString;
    assetNumberFindFormDataField: string;
    specCalCopyWizListGridConfig: TipGridConfig<any>;
    specCalCopyWizCurrSelectGridConfig: TipGridConfig<any>;
    specCalCopyWizPrevDataGridConfig: TipGridConfig<any>;
    visibleTabs: stringToBoolean;
    prevCritListGridData: GtCalCriteria[];
    queryCriteriaCode: string;
    queryToolNumber: string;
    newHeaderToolNumber: string;

    @ViewChild('listGridContainer') listDataGrid: GridComponent;
    @ViewChild('currSelectGridContainer') currentSelectedDataGrid: GridComponent;
    @ViewChild('prevDataGridContainer') prevDataGrid: GridComponent;
    listGridHelper: GridHelper;
    currentSelectedGridHelper: GridHelper;
    prevGridHelper: GridHelper;
    selectedCritFromList: GtCalCritValidateDTO[];
    critListGridData: GtCalCriteria[];

    isCritCreated: boolean;

    constructor(public specificCalibrationService: SpecificCalibrationService, public specificCalibrationCopyWizardModalService: SpecificCalibrationCopyWizardModalService,
        public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService) {
        super("specificCalibrationCopyWizard", specificCalibrationService, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.specCalCopyWizListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GRID_CONTAINER;
        this.specCalCopyWizListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GENERIC_NAME;
        this.specCalCopyWizCurrSelectGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GRID_CONTAINER;
        this.specCalCopyWizCurrSelectGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GENERIC_NAME;
        this.specCalCopyWizPrevDataGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GRID_CONTAINER;
        this.specCalCopyWizPrevDataGenericName = GRID_CONTAINERS_GENERIC_NAMES.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GENERIC_NAME;
        this.screenNames = {
            "query":    "query",
            "copyFrom": "copyFrom",
            "copyTo":   "copyTo",
            "result":   "result",
        };
        childScope = this;

        this.isCritCreated = false;
        this.visibleTabs = {
            "query":    true,
            "copyFrom": false,
            "copyTo":   false,
            "result":   false,
        };

        this.subscribeToEventQueueService(this.domain, 'ASSET_NUMBER_FIND_FORM_GRID_CLICK_OK', (event: any) => {
            if(this.domain.assetNumberFindFormOpenedFrom == "copyWizard") {
                let assetNumberObj: AssetNumberFindFormResponseType = event.payload.response;
                if (!lodash.isEmpty(assetNumberObj) && lodash.size(assetNumberObj.selectedRows) > 0) {
                    this[this.assetNumberFindFormDataField] = assetNumberObj.selectedRows[0].toolNum;
                }
            }
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.listGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.specCalCopyWizListGridContainer, this.specCalCopyWizListGenericName, this.listDataGrid.getGridInstance());
        this.prevGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.specCalCopyWizPrevDataGridContainer, this.specCalCopyWizPrevDataGenericName, this.prevDataGrid.getGridInstance());
        this.currentSelectedGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.specCalCopyWizCurrSelectGridContainer, this.specCalCopyWizCurrSelectGenericName, this.currentSelectedDataGrid.getGridInstance());
        this.initializeScope();
    }

    openAssetFindForm(dataField: string): void {
        this.domain.assetNumberFindFormOpenedFrom = "copyWizard"
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        this.domain.assetNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm(false, gtData, null);
        })
        this.assetNumberFindFormDataField = dataField;
    }

    initializeScope(): void {
        this.assetNumberFindFormDataField = '';
        this.specCalCopyWizListGridConfig = this.getSpecCalCopyWizListGridConfig();
        this.specCalCopyWizCurrSelectGridConfig = this.getSpecCalCopyWizCurrSelectGridConfig();
        this.specCalCopyWizPrevDataGridConfig = this.getSpecCalCopyWizPrevDataGridConfig();
        this.clearWizQuery();
        this.clearNewHeader();
        this.prevCritListGridData = [];
        this.triggerQueryTab();
    }

    clearWizQuery(): void {
        this.queryCriteriaCode = '';
        this.queryToolNumber = '';
    }

    clearNewHeader(): void {
        this.newHeaderToolNumber = '';
    }

    navNextToTab(screenName: string): void {
        switch (screenName) {
            case this.screenNames.result:
                this.visibleTabs.result = true;
                this.visibleTabs.copyTo = true;
                this.visibleTabs.copyFrom = true;
                break;
            case this.screenNames.copyTo:
                this.visibleTabs.copyTo = true;
                this.visibleTabs.copyFrom = true;
                break;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyFrom = true;
                break;
            default:
                break;
        }
        this.triggerTab(screenName);
    }

    navBackToTab(screenName: string): void {
        switch (screenName) {
            case this.screenNames.query:
                this.visibleTabs.copyFrom = false;
                this.visibleTabs.copyTo = false;
                this.visibleTabs.result = false;
                break;
            case this.screenNames.copyFrom:
                this.visibleTabs.copyTo = false;
                this.visibleTabs.result = false;
                setTimeout(() => {
                    let dataGrid: dxDataGrid = this.listDataGrid.getGridInstance();
                    dataGrid.selectRows(dataGrid.getSelectedRowKeys(), false);
                }, 300);
                break;
            case this.screenNames.copyTo:
                this.visibleTabs.result = false;
                break;
            default:
                break;
        }
        this.triggerTab(screenName);
    }

    clearSelection(): void {
        this.selectedCritFromList = [];
        this.listDataGrid.getGridInstance().clearSelection();
    }

    triggerTab(screenName: string): void {
        switch (screenName) {
            case this.screenNames.result:
                this.triggerResultTab();
                break;
            case this.screenNames.copyTo:
                this.triggerCopyToTab();
                break;
            case this.screenNames.copyFrom:
                this.triggerCopyFromTab();
                break;
            case this.screenNames.query:
                this.triggerQueryTab();
                break;
            default: break;
        }
    }

    queryCriteria(): void {
        this.navNextToTab(this.screenNames.copyFrom);
        this.loadCopyFromGridData();
        this.clearSelection();
    }

    openNewHeader(): void {
        this.navNextToTab(this.screenNames.copyTo);
    }

    loadExistingCrit(): any {
        let params: ExistingCriteriaRequestDTO = {
            "toolNum":      this.newHeaderToolNumber || '',
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.specificCalibrationCopyWizardModalService.existingCriteriaList(params)).then(data => {
            if (!lodash.isEmpty(data.message)) {
                let message = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            }

            this.prevCritListGridData = data.criteriaList || [];
        });
    }

    populateNewlyCreatedCriteriaData(): void {
        this.selectedCritFromList = this.selectedCritFromList.map((data) => {
            data.toolNum = this.newHeaderToolNumber;
            data.critRev = 1;
            data.whoModified = this.userData.loginId;
            return data;
        });
    }

    openCopyCritResult(): void {
        if (lodash.isEmpty(this.newHeaderToolNumber)) {
            this.messageDialogBoxService.show(this.getVariMessage('MISSING_ASSET_NUMBER_IN_HEADER_INFORMARTION'), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.populateNewlyCreatedCriteriaData();
            this.loadExistingCrit();
            this.validateCritsForTool().then(() => {
                this.navNextToTab(this.screenNames.result);
            });
        }
    }

    createCritFromWizard(): void {
        this.currentSelectedDataGrid.getGridInstance().saveEditData().then(() => {
            if (this.hasInvalidCrits()) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CRITERIA_CODE_EXISTS_CONTINUE'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.saveSelectedCritCodes().then(() => {
                            this.hideCopyWizardModal();
                        });
                    }
                });
            } else {
                this.saveSelectedCritCodes().then(() => {
                    this.hideCopyWizardModal();
                });
            }
        });
    }

    hideCopyWizardModal(): void {
        hideModal('#gtSpecificCriteriaCopyWizardModal');
    }

    againFunction(): void {
        this.currentSelectedDataGrid.getGridInstance().saveEditData().then(() => {
            if (this.hasInvalidCrits()) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CRITERIA_CODE_EXISTS_CONTINUE'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == MESSAGE_DIALOG_BOX.YES) {
                        this.showSaveHistPrompt().then(() => {
                            this.navBackToTab(this.screenNames.query);
                        });
                    }
                });
            } else {
                this.showSaveHistPrompt().then(() => {
                    this.navBackToTab(this.screenNames.query);
                });
            }
        });
    }

    hasInvalidCrits(): boolean {
        let invalidCrits = this.selectedCritFromList.filter(x => x.validCrit == 'F');
        return invalidCrits && invalidCrits.length > 0;
    }

    showSaveHistPrompt(): Promise<void> {
        return new Promise<void>((resolve, reject) =>{
            this.messageDialogBoxService.show(this.getVariMessage('DO_YOU_WANT_TO_SAVE_THIS_NEW_SET_OF_CRITERIA_RECORDS'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.saveSelectedCritCodes().then(() => {
                        resolve();
                    },() => {
                        reject();
                    });
                } else {
                    resolve();
                }
            });
        });
    }

    triggerQueryTab(): void {
        $("#gtSpecificCriteriaCopyWizardModal-query-tab").trigger('click');
    }
    triggerCopyFromTab(): void {
        $("#gtSpecificCriteriaCopyWizardModal-copy-from-tab").trigger('click');
    }
    triggerCopyToTab(): void {
        $("#gtSpecificCriteriaCopyWizardModal-copy-to-tab").trigger('click');
    }
    triggerResultTab(): void {
        $("#gtSpecificCriteriaCopyWizardModal-result-tab").trigger('click');
    }

    loadCopyFromGridData(): void {
        let params: GtCalCriteriaSpecificCalibrationRequestDTO = {
            "toolNum":      this.queryToolNumber || '',
            "critCode":     this.queryCriteriaCode || '',
            "businessUnit": this.userData.businessUnit
        };
        this.specificCalibrationCopyWizardModalService.getSpecificCalibrationList(params).subscribe(data => {
            if (!lodash.isEmpty(data.message)) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.critListGridData = data.gtCalCriteriaList || [];
            }
        });
    }

    validateCritsForTool(): any {
        return new Promise<void>((resolve, reject) => {
            let params: CopyGtCalCritsRequestDTO = {
                "toolNum":      this.newHeaderToolNumber || '',
                "criteriaList": this.selectedCritFromList || [],
                "businessUnit": this.userData.businessUnit
            };
            this.specificCalibrationCopyWizardModalService.validateGtCritsFromCopyWiz(params).subscribe(data => {
                if (!lodash.isEmpty(data.message)) {
                    this.selectedCritFromList = data.criteriaList || [];
                    if (data.message != "INVALID_TOOL_NUMBER") {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        resolve();
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        reject();
                    }
                } else {
                    this.selectedCritFromList = data.criteriaList || [];
                    resolve();
                }
            });
        });
    }

    getSpecCalCopyWizListGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig(this.specCalCopyWizListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0], null);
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
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.height = window.innerHeight - 205;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            if (this.critListGridData && this.critListGridData.length > 0) {
                e.component.selectRowsByIndexes([0]);
                this.selectedCritFromList = e.component.getSelectedRowsData();
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            this.selectedCritFromList = e.selectedRowsData || [];
        };
        gridConfig.stateStoring = this.listGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.listGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getGridColumns(lang: Map<string, string>, errorVisible: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'critCode',
                "caption":      lang['CRITERIA_CODE'],
                "allowEditing": errorVisible ? true : false
            },
            {
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang['CRITERIA_DESC'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'critRev',
                "caption":      lang['REVISION'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'skillLevel',
                "caption":      lang['SKILL_LEVEL'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'toolNum',
                "caption":      lang['ASSET_NUMBER'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'alwNumValues',
                "caption":      lang['ALLOW_NUMERIC_VALUES_ONLY'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'measurementReq',
                "caption":      lang['MEASUREMENT_REQURED'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critDate',
                "dataType":     'datetime',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'specMin',
                "caption":      lang['MINIMUM'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "caption":      lang['MAXIMUM'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'target',
                "caption":      lang['TARGET'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'newArticle',
                "caption":      lang['NEW_ARTICLE'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'calArticle',
                "caption":      lang['INSPECTION_CALIBRATION'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang['DISPLAY_ORDER'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'classification',
                "caption":      lang['CLASSIFICATION_CODE'],
                "allowEditing": false
            }
        ];

        if (errorVisible) {
            columns.unshift({
                "alignment":          'center',
                "dataField":          'error', //validCrit
                "caption":            lang['ERROR'],
                "allowEditing":       false,
                "calculateCellValue": (data) => {
                    return data.validCrit == 'T' ? 'F' : 'T';
                }
            });
        }
        return columns;
    }

    getSpecCalCopyWizCurrSelectGridConfig(): TipGridConfig<GtCalCritValidateDTO> {
        let gridConfig: TipGridConfig<GtCalCritValidateDTO> = GridComponent.getGridDefaultConfig(this.specCalCopyWizCurrSelectGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0], true);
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
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': true
        };
        gridConfig.height = 400;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowUpdating = (e) => {
            let params: CopyGtCalCritsRequestDTO = {
                "toolNum":      this.newHeaderToolNumber || '',
                "criteriaList": [ e.newData ],
                "businessUnit": this.userData.businessUnit
            };

            e.cancel = this.validateGtCritsFromCopyWiz(params).then(data => {
                if (!lodash.isEmpty(data.message)) {
                    this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CRITERIA_CODE_NOT_CHANGED'), MESSAGE_DIALOG_BOX.OK);
                    return Promise.resolve(true);
                } else {
                    e.newData.validCrit = 'T';
                    return Promise.resolve(false);
                }
            }).catch(() => Promise.resolve(true));
        };
        gridConfig.stateStoring = this.currentSelectedGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.currentSelectedGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    validateGtCritsFromCopyWiz(params: CopyGtCalCritsRequestDTO): Promise<CopyGtCalCritsRequestDTO> {
        return firstValueFrom(this.specificCalibrationCopyWizardModalService.validateGtCritsFromCopyWiz(params));
    }

    getSpecCalCopyWizPrevDataGridConfig(): TipGridConfig<GtCalCriteria> {
        let gridConfig: TipGridConfig<GtCalCriteria> = GridComponent.getGridDefaultConfig(this.specCalCopyWizListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getGridColumns( this.vari[0], null);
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
        gridConfig.height = 400;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.stateStoring = this.prevGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.prevGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    saveSelectedCritCodes(): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            let params: CopyGtCalCritsRequestDTO = {
                "toolNum":      this.newHeaderToolNumber || '',
                "criteriaList": this.selectedCritFromList || [],
                "businessUnit": this.userData.businessUnit
            };
            this.specificCalibrationCopyWizardModalService.createMultipleGtCriteriaFromCopyWiz(params).subscribe(data => {
                if (!lodash.isEmpty(data.message)) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    reject();
                } else {
                    resolve();
                }
            });
        });
    }

    confirmCancelWithoutSaving(): void {
        this.messageDialogBoxService.show(this.getVariMessage('ARE_YOU_SURE_YOU_WANT_TO_CLOSE_WITHOUT_SAVING_THE_NEW_CRITERIA'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.hideCopyWizardModal();
            }
        });
    }
}

export function openSpecificCalibrationCopyWizard(pageScope: any): void {
    parentScope = pageScope;
    showModal('#gtSpecificCriteriaCopyWizardModal');
    childScope.initializeScope();
}
