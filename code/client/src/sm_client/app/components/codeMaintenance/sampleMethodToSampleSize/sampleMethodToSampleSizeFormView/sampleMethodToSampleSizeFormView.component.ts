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

@Component({
    selector: 'sample-method-to-sample-size-form-view',
    templateUrl: './sampleMethodToSampleSizeFormView.html'
})
export class SampleMethodToSampleSizeFormView extends SampleMethodToSampleSizeCommonController implements OnInit, OnDestroy, AfterViewInit {
    messageDialogBoxService: MessageDialogBoxService;
    sampleMethodToSampleSizeFormViewService: SampleMethodToSampleSizeFormViewService;
    sampleSizeGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    sampleSizeGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    sampleSizeGridConfig: TipGridConfig<any>;
    sampleSizeGridHelper: GridHelper;
    sampleSizeGridDataSource: TipGridDataSource<any>;
    samplePlanTypes: any[];
    vari: any[];
    domain: SampleMethodToSampleSizeDomain;

    @ViewChild(GridComponent) sampleSizeGridComponent: GridComponent;
    gridcanedit: boolean;

    constructor(sampleMethodToSampleSizeFormViewService: SampleMethodToSampleSizeFormViewService, sampleMethodToSampleSizeDomain: SampleMethodToSampleSizeDomain, tipSharedService: TipSharedService) {
        super("sampleMethodToSampleSizeFormView", sampleMethodToSampleSizeDomain, tipSharedService);
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeFormViewService = sampleMethodToSampleSizeFormViewService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.sampleSizeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleSizeGenericName = GRID_CONTAINERS_GENERIC_NAMES.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
        this.samplePlanTypes = [ { "samplePlanType": 'A' }, { "samplePlanType": 'V' } ];
        this.vari = tipSharedService.angularDataService.returnLanguage();
        // this.sampleMethodToSampleSizeGridConfig = this.getListGridConfig(this);

        /* $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }); */

        /* if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.planCode && this.domain.currentSelectedRecord.businessUnit) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        } else {
            this.domain.originalSizeGridData = [];
            this.domain.sampleMethodToSampleSizeListData = [];
            this.domain.currentSizeRecordIndex = 0;
            this.domain.currentSelectedSizeRecord = null;
            this.domain.currentSampleMethodToSampleSizeGridResults = [];
        } */
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'SAMPLE_METHOD_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });

        if(!this.vari) {
            this.initLanguage();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        // throw new Error('Method not implemented.');
        this.domain.sampleSizeGridComponent = this.sampleSizeGridComponent;
        this.sampleSizeGridHelper = new GridHelper(this.tipSharedService.dataService, this.sampleSizeGridContainer, this.sampleSizeGenericName, this.sampleSizeGridComponent.getGridInstance());
        this.sampleSizeGridDataSource = new TipGridDataSource(
            this.domain.getOriginalSizeGridData.bind(this.domain),
            this.domain.getCurrentSampleMethodToSampleSizeGridResults.bind(this.domain),
            this.domain.getCurrentSampleSizeRecord.bind(this.domain),
            this.domain.getCurrentSampleSizeIndex.bind(this.domain),
            this.domain.setCurrentSampleMethodToSampleSizeGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentSelectedIndex.bind(this.domain)
        )
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.planCode && this.domain.currentSelectedRecord.businessUnit) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        } else {
            this.domain.originalSizeGridData = [];
            this.domain.sampleMethodToSampleSizeListData = [];
            this.domain.currentSampleSizeIndex = 0;
            this.domain.currentSampleSizeRecord = null;
            this.domain.currentSampleMethodToSampleSizeGridResults = [];
        }
    }

    loadGridData() {
        /* let sampleMethodToSampleSizeListData;
        if (this.domain.sampleMethodToSampleSizeListData) {
            sampleMethodToSampleSizeListData = this.domain.sampleMethodToSampleSizeListData;
        } else {
            sampleMethodToSampleSizeListData = [];
        } */
        this.sampleSizeGridConfig = this.getListGridConfig();
        /* this.mapSource = new DevExpress.data.DataSource({
            "store":    sampleMethodToSampleSizeListData.slice(),
            "paginate": false
        }); */
        /* this.timeout(() => {
            getGridInstance(this.sampleSizeGridContainer).refresh();
            getGridInstance(this.sampleSizeGridContainer).repaint();
        }, 0); */
    }

    changeRecordTo(record: GSamplePlans) {
        this.gridcanedit = !this.domain.screenReadOnly && (record && record.tipDefault && record.tipDefault != 'T');
        let params: GetSampleMethodToSampleSizeListRequestDTO = {
            "planCode":     record.planCode,
            "businessUnit": record.businessUnit
        };
        this.sampleMethodToSampleSizeFormViewService.getSampleMethodToSampleSizeList(params)
        .subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
                this.domain.currentSampleSizeIndex = 0;
                this.domain.currentSampleSizeRecord = null;
                this.domain.currentSampleMethodToSampleSizeGridResults = [];
                // this.loadGridData();
                this.sampleSizeGridConfig = this.getListGridConfig();
            }
        });
    }

    changeSelectedRow() {
        let sampleSizeGridComponent = this.domain.sampleSizeGridComponent.getGridInstance();
        // let dataGrid = getGridInstance(this.sampleSizeGridContainer);
        sampleSizeGridComponent.selectRows(this.domain.currentSampleSizeRecord as any[], false);
        // dataGrid.selectRows([ this.domain.currentSelectedSizeRecord ], false);
    }

    getListGridConfig(): TipGridConfig<any> {
        let gridConfig: TipGridConfig<any> = GridComponent.getGridDefaultConfig<any>(this.sampleSizeGridContainer);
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
            "mode": 'cell'
        };
        gridConfig.height = 500;
        gridConfig['bindingOptions'] = {
            "dataSource":            'results',
            'editing.allowUpdating': 'gridcanedit'
        };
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
            $.each(columns, (index, col) => {
                if (col.dataField === 'samplePlanType') {
                    col.lookup = {
                        "dataSource": (options) => {
                            return { "store": this.samplePlanTypes };
                        },
                        "valueExpr":   'samplePlanType',
                        "displayExpr": 'samplePlanType'
                    };
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            // if(e.row.data.tipDefault == 'T' || e.row.data.businessUnit != this.userData.businessUnit || (this.domain.recordEdited && e.row.key != this.domain.currentSelectedSizeRecord)) {
            //     e.cancel = true;
            // }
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

    prevRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSampleSizeIndex > 0) {
            this.domain.currentSampleSizeIndex--;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    nextRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSampleSizeIndex < this.domain.currentSampleMethodToSampleSizeGridResults.length - 1) {
            this.domain.currentSampleSizeIndex++;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    firstRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSampleSizeIndex = 0;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    lastRecordSize() {
        if (this.domain.recordEdited) return;

        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSampleSizeIndex = this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex]);
        }
    }

    setRecord(record: GAqlSampleDTO) {
        this.domain.currentSampleSizeRecord = record;
        this.changeSelectedRow();
    }

    canAddSize(): boolean {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable && ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T');
    }

    canDeleteSize(): boolean {
        return !this.domain.screenReadOnly && !isNullOrEmpty(this.domain.currentSampleSizeRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.tipDefault != 'T' && this.domain.currentSampleSizeRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancelSize(): boolean {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable && ( this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tipDefault && this.domain.currentSelectedRecord.tipDefault != 'T') && this.domain.currentSampleSizeRecord && this.domain.currentSampleSizeRecord.businessUnit == this.userData.businessUnit;
    }

    allowNextSize(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSampleSizeIndex != this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
    }

    allowPrevSize(): boolean {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length > 0 && this.domain.currentSampleSizeIndex > 0;
    }

    openDeleteConfirmModal(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_SELECTED_SAMPLE_METHOD_RECORD, MESSAGE_DIALOG_BOX.YESNO).then(option => {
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
                this.loadGridData();
                if (this.domain.currentSampleSizeIndex > 0) {
                    this.domain.currentSampleSizeIndex--;
                }
                this.domain.currentSampleSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex];
                this.clearDomainFlags();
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
        this.domain.sampleMethodToSampleSizeListData.push(newRecord);
        this.domain.currentSampleSizeRecord = newRecord;
        this.loadGridData();
        this.domain.currentSampleSizeIndex = this.domain.currentSampleMethodToSampleSizeGridResults.findIndex(record => record.gAqlSamplePk === this.domain.currentSampleSizeRecord.gAqlSamplePk);
        this.domain.sampleSizeGridComponent.getGridInstance().selectRows(newRecord as any[], false);
        /* this.timeout(() => {
            this.domain.currentSizeRecordIndex = this.domain.currentSampleMethodToSampleSizeGridResults.indexOf(this.domain.currentSelectedSizeRecord);
            getGridInstance(this.sampleSizeGridContainer).selectRows(newRecord, false);
        }, 0); */
    }

    cancelChangesSize(): void {
        this.clearDomainFlags();
        this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
        this.domain.currentSampleSizeRecord = {};
        this.domain.currentSampleSizeIndex = 0;
        this.loadGridData();
    }

    clearDomainFlags(): void {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChangesSize(): void {
        this.saveData();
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
                        // getGridInstance(this.sampleSizeGridContainer).editCell(index, 'aql');
                        this.domain.sampleSizeGridComponent.getGridInstance().editCell(index, 'aql');
                    } else if (data.message == "PLEASE_ENTER_A_LOT_QUANTITY_CODE_BEFORE_CONTINUING") {
                        // getGridInstance(this.sampleSizeGridContainer).editCell(index, 'sampleCode');
                        this.domain.sampleSizeGridComponent.getGridInstance().editCell(index, 'sampleCode');
                    }
                });
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = lodash.cloneDeep(this.domain.originalSizeGridData);
                this.loadGridData();
                this.domain.currentSampleSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSampleSizeIndex];
                this.clearDomainFlags();
                /* this.timeout(() => {
                    this.clearDomainFlags();
                }, 0); */
            }
        });
    }
}

