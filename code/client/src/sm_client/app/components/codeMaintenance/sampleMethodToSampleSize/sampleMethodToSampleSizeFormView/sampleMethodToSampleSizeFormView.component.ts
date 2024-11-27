// LINT_TAG CB3F9E15520572B9CA795D1B6F9CC97E563A2FFED91C69ACAB4CDF91CDFEBC7
'use strict';
import $log from 'hlog';
import { SampleMethodToSampleSizeCommonController } from '../sampleMethodToSampleSizeCommon.controller';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SampleMethodToSampleSizeFormViewService } from './sampleMethodToSampleSizeFormView.service';
import { SampleMethodToSampleSizeDomain } from '../sampleMethodToSampleSize.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GSamplePlans } from 'src/sm_client/app/common/dataservice/domain/GSamplePlans.model';
import { GetSampleMethodToSampleSizeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getSampleMethodToSampleSizeListRequestDTO.model';
import lodash from 'lodash';
import { SampleMethodToSampleSizeSaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodToSampleSizeSaveOrUpdateRequestDTO.model';
import { GAqlSampleDTO } from 'src/sm_client/app/common/dataservice/dto/gAqlSampleDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

@Component({
    selector: 'sample-method-to-sample-size-form-view',
    templateUrl: './sampleMethodToSampleSizeFormView.html'
})
export class SampleMethodToSampleSizeFormView extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    sampleMethodToSampleSizeFormViewService: SampleMethodToSampleSizeFormViewService;
    sampleSizeGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sampleSizeGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sampleSizeGridConfig: TipGridConfig<GAqlSampleDTO>;
    sampleSizeGridHelper: GridHelper;
    sampleSizeGridDataSource: TipGridDataSource<GAqlSampleDTO>;
    samplePlanTypes: GAqlSampleDTO[];
    domain: SampleMethodToSampleSizeDomain;

    @ViewChild(GridComponent) sampleSizeDataGrid: GridComponent;
    gridcanedit: boolean;

    constructor(sampleMethodToSampleSizeFormViewService: SampleMethodToSampleSizeFormViewService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super("sampleMethodToSampleSizeFormView", sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeFormViewService = sampleMethodToSampleSizeFormViewService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'SAMPLE_METHOD_RECORD_CHANGED', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.sampleSizeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleSizeGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.sampleSizeGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.sampleSizeGridContainer, this.sampleSizeGenericName, this.sampleSizeDataGrid.getGridInstance());
        this.loadData();
    }

    async loadData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.planCode && this.domain.currentSelectedRecord.businessUnit) {
            await this.changeRecordTo(this.domain.currentSelectedRecord);
        } else {
            this.domain.originalSizeGridData = [];
            this.domain.sampleMethodToSampleSizeListData = [];
            this.domain.currentSampleSizeIndex = 0;
            this.domain.currentSampleSizeRecord = null;
            this.domain.currentSampleMethodToSampleSizeGridResults = [];
        }
        this.updateDataSource();
        this.sampleSizeGridConfig = this.getListGridConfig();
    }

    async changeRecordTo(record: GSamplePlans) {
        this.gridcanedit = !this.domain.screenReadOnly && (record && record.tipDefault && record.tipDefault != 'T');
        let params: GetSampleMethodToSampleSizeListRequestDTO = {
            "planCode":     record.planCode,
            "businessUnit": record.businessUnit
        };
        await firstValueFrom(this.sampleMethodToSampleSizeFormViewService.getSampleMethodToSampleSizeList(params)).then(response => {
            if(response) {
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalSizeGridData = response.aqlSampleList;
                    this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
                    this.domain.currentSampleSizeIndex = 0;
                    this.domain.currentSampleSizeRecord = null;
                    this.domain.currentSampleMethodToSampleSizeGridResults = lodash.cloneDeep(this.domain.originalSizeGridData);
                }
            }
        });
    }

    updateDataSource(): void {
        this.sampleSizeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalSizeGridData.bind(this.domain),
            this.domain.getCurrentSampleMethodToSampleSizeGridResults.bind(this.domain),
            this.domain.getCurrentSampleSizeRecord.bind(this.domain),
            this.domain.getCurrentSampleSizeIndex.bind(this.domain),
            this.domain.setCurrentSampleMethodToSampleSizeGridResults.bind(this.domain),
            this.domain.setCurrentSampleSizeRecord.bind(this.domain),
            this.domain.setCurrentSampleSizeIndex.bind(this.domain)
        );
    }

    changeSelectedRow(): void {
        let sampleSizeDataGrid = this.sampleSizeDataGrid.getGridInstance();
        sampleSizeDataGrid.selectRows([this.domain.currentSampleSizeRecord], false);
    }

    getListGridConfig(): TipGridConfig<GAqlSampleDTO> {
        var self = this;
        let gridConfig: TipGridConfig<GAqlSampleDTO> = GridComponent.getGridDefaultConfig<GAqlSampleDTO>(this.sampleSizeGridContainer);
        gridConfig.columns = this.sampleMethodToSampleSizeFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridcanedit
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e);
            this.domain.firstLoad = false;
            this.sampleSizeGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            this.sampleSizeGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.sampleSizeGridDataSource.storeState(e.component, this.domain.setSampleSizeGridListState.bind(this.domain));
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info("onEditingStart: ", e);
            this.domain.currentSampleSizeIndex = e.component.getRowIndexByKey(e.key);
            this.domain.currentSampleSizeRecord = e.data;
            e.component.selectRows(e.key, false);
            if (e.data.tipDefault == 'T' || e.data.businessUnit != this.userData.businessUnit || (this.domain.recordEdited && e.data != this.domain.currentSampleSizeRecord)) {
                e.cancel = true;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            if(e.parentType == 'dataRow') {
                if(e.dataField == "sampleCode") {
                    e.editorOptions.onValueChanged = function (args) {
                        e.row.data.sampleCode = args.value;
                        self.valueChanged();
                    };
                    e.editorOptions.maxLength = 1;
                }
                if(e.dataField == "aql") {
                    e.editorOptions.onValueChanged = function (args) {
                        if(args.value < -9999.9999 || args.value > 9999.9999 
                            || args.value.toString().length > 10 || args.value.toString().length > 9 && args.value > 0
                            || args.value.toString().split(".").length > 1 && args.value.toString().split(".")[1].length > 4) {
                            return;
                        }
                        e.row.data.aql = args.value;
                        self.valueChanged();
                    };
                    e.editorOptions.maxLength = 8;
                }
            }
        }
        gridConfig.onRowUpdating = (e) => {
            if (e.newData.sampleCode) {
                e.newData.sampleCode = e.newData.sampleCode.toUpperCase().substring(0, 1);
            }
            if (e.newData.sampleSize || e.newData.sampleSize == 0) {
                e.newData.sampleSize = Math.trunc(e.newData.sampleSize);
            }
            if (e.newData.rejectQty || e.newData.rejectQty == 0) {
                e.newData.rejectQty = Math.trunc(e.newData.rejectQty);
            }
            if (!this.domain.recordEdited) {
                this.domain.recordEdited = true;
                this.domain.saveDataDisable = false;
                this.domain.currentSampleSizeRecord = e.key;
                this.domain.currentSampleSizeIndex = e.component.getRowIndexByKey(e.key);
                this.changeSelectedRow();
            }
            this.valueChanged();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.domain.currentSampleSizeRecord = e.key;
                this.domain.currentSampleSizeIndex = e.rowIndex;
                this.changeSelectedRow();
            }
        };
        gridConfig.stateStoring = this.sampleSizeGridHelper.initGridStateStoring(this.domain.getSampleMethodGridListState());
        gridConfig.toolbar = this.sampleSizeGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    prevRecordSize(): void {
        if (this.domain.recordEdited) {
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodToSampleSizeGridResults) && this.domain.currentSampleSizeIndex > 0) {
            this.domain.currentSampleSizeIndex--;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    nextRecordSize(): void {
        if (this.domain.recordEdited) {
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodToSampleSizeGridResults) && this.domain.currentSampleSizeIndex < this.domain.currentSampleMethodToSampleSizeGridResults.length - 1) {
            this.domain.currentSampleSizeIndex++;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    firstRecordSize(): void {
        if (this.domain.recordEdited) {
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodToSampleSizeGridResults)) {
            this.domain.currentSampleSizeIndex = 0;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    lastRecordSize(): void {
        if (this.domain.recordEdited) {
            return;
        }

        if (lodash.size(this.domain.currentSampleMethodToSampleSizeGridResults)) {
            this.domain.currentSampleSizeIndex = this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    setRecord(record: GAqlSampleDTO) {
        this.domain.currentSampleSizeRecord = record;
        this.changeSelectedRow();
    }

    isBuDifferent(): boolean {
        return this.userData?.businessUnit != this.domain.currentSelectedRecord?.businessUnit;
    }

    canAddSize(): boolean {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable
            && !this.isBuDifferent()
            && (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T');
    }

    canDeleteSize(): boolean {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable
            && !isNullOrEmpty(this.domain.currentSampleSizeRecord)
            && !this.isBuDifferent()
            && this.domain.currentSelectedRecord.tipDefault != 'T' && this.domain.currentSampleSizeRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancelSize(): boolean {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable
            && !this.isBuDifferent()
            && (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T')
            && this.domain.currentSampleSizeRecord && this.domain.currentSampleSizeRecord.businessUnit == this.userData.businessUnit;
    }

    allowNextSize(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSampleSizeIndex != this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
    }

    allowPrevSize(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length > 0 && this.domain.currentSampleSizeIndex > 0;
    }

    openDeleteConfirmModal(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_SAMPLE_METHOD_RECORD'), MESSAGE_DIALOG_BOX.YESNO).then(option => {
            if (option == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecordSize();
            }
        });
    }

    deleteSelectedRecordSize(): void {
        let params: SampleMethodToSampleSizeSaveOrUpdateRequestDTO = {
            "aqlSample":    this.domain.currentSampleSizeRecord,
            "planCode":     this.domain.currentSelectedRecord.planCode,
            "isNew":        false,
            "businessUnit": this.userData.businessUnit
        };
        params.aqlSample.rStatus = 'I';

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params)
        .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
                if (this.domain.currentSampleSizeIndex > 0) {
                    this.domain.currentSampleSizeIndex--;
                }
                this.domain.currentSampleSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex];
                this.domain.clearDomainFlags();
                this.updateDataSource();
            }
        });
    }

    createNewSampleMethodToSampleSize(): void {
        let newRecord: GAqlSampleDTO = {
            "planCode":       this.domain.currentSelectedRecord.planCode,
            "aql":            null,
            "sampleCode":     null,
            "sampleSize":     null,
            "rejectQty":      null,
            "samplePlanType": 'A',
            "revisedBy":      null,
            "dateRevised":    null,
            "tipDefault":     'F',
            "rStatus":        'A',
            "businessUnit":   this.userData.businessUnit
        };
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.domain.originalSizeGridData.push(newRecord);
        this.domain.currentSampleSizeRecord = newRecord;
        this.domain.currentSampleSizeIndex = this.domain.currentSampleMethodToSampleSizeGridResults.findIndex(record => record.gAqlSamplePk === this.domain.currentSampleSizeRecord.gAqlSamplePk);
        this.sampleSizeDataGrid.getGridInstance().selectRows([newRecord], false);
    }

    cancelChangesSize(): void {
        this.domain.clearDomainFlags();
        this.domain.originalSizeGridData = lodash.cloneDeep(this.domain.sampleMethodToSampleSizeListData);
        this.domain.currentSampleSizeRecord = {};
        this.domain.currentSampleSizeIndex = 0;
    }

    valueChanged(): void {
        this.domain.recordIsEdited();
    }

    saveData(): void {
        let params: SampleMethodToSampleSizeSaveOrUpdateRequestDTO = {
            "aqlSample":    this.domain.currentSampleSizeRecord,
            "planCode":     this.domain.currentSelectedRecord.planCode,
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit
        };

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params)
        .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK).then(() => {
                    let index = this.domain.currentSampleMethodToSampleSizeGridResults.indexOf(this.domain.currentSampleSizeRecord);
                    if (data.message == "PLEASE_ENTER_AN_AQL_BEFORE_CONTINUING" ||
                       data.message == "A_DUPLICATE_AQL_LOT_QUANTITY_CODE_COMBINATION_ALREADY_EXISTS_PLEASE_REENTER") {
                        this.sampleSizeDataGrid.getGridInstance().editCell(index, 'aql');
                    } else if (data.message == "PLEASE_ENTER_A_LOT_QUANTITY_CODE_BEFORE_CONTINUING") {
                        this.sampleSizeDataGrid.getGridInstance().editCell(index, 'sampleCode');
                    }
                });
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
                this.domain.currentSampleSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex];
                this.domain.clearDomainFlags();
                this.updateDataSource();
            }
        });
    }
}

