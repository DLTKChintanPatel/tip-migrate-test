// LINT_TAG D8194CD6AF42CD9DD54C8EA2DAF01563FD1097034E898B84E7310CA406E6943C
'use strict';
import $log from 'hlog';
import SampleMethodToSampleSizeController from '../sampleMethodToSampleSize.controller'

class SampleMethodToSampleSizeFormViewController extends SampleMethodToSampleSizeController {
    constructor(sampleMethodToSampleSizeFormViewService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $location, $timeout, sampleMethodToSampleSizeService, messageDialogBoxService) {
        super("sampleMethodToSampleSizeFormView", sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.domain = sampleMethodToSampleSizeDomain;
        this.sampleMethodToSampleSizeFormViewService = sampleMethodToSampleSizeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.sampleMethodToSampleSizeGridContainer = this.enums.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleMethodToSampleSizeGenericName = this.enums.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
        this.samplePlanTypes = [{ samplePlanType: 'A' }, { samplePlanType: 'V' }];
        this.sampleMethodToSampleSizeGridConfig = this.getListGridConfig(this);
        
        let self = this;

        $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });

        if(this.domain.currentSelectedRecord && this.domain.originalSizeGridData.length == 0) {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    changeRecordTo(record) {
        this.gridcanedit = !this.screenReadOnly && this.domain.currentSelectedRecord.tipDefault != 'T';
        let params = {
            planCode: record.planCode,
            businessUnit: record.businessUnit
        };
        this.sampleMethodToSampleSizeFormViewService.getSampleMethodToSampleSizeList(params).then(data => {
            if(data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.domain.currentSizeRecordIndex = 0;
                this.domain.currentSelectedSizeRecord = 0;
                this.domain.currentSampleMethodToSampleSizeGridResults = [];
                this.loadGridData();
            }
        });
    }
    
    loadGridData() {
        let sampleMethodToSampleSizeListData;
        if (this.domain.sampleMethodToSampleSizeListData) {
            sampleMethodToSampleSizeListData = this.domain.sampleMethodToSampleSizeListData;
        } else {
            sampleMethodToSampleSizeListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            store: sampleMethodToSampleSizeListData.slice(),
            paginate: false
        });
        getGridInstance(this.sampleMethodToSampleSizeGridContainer).refresh();
        getGridInstance(this.sampleMethodToSampleSizeGridContainer).repaint();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sampleMethodToSampleSizeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSizeRecord, false);
    }

    getListGridConfig(self) {
        if(!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sampleMethodToSampleSizeFormViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.sampleMethodToSampleSizeGridContainer);

            if (this.domain.originalSizeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedSizeRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let sampleMethodRowData = e.component.getSelectedRowsData(0)[0];
                    if (sampleMethodRowData) {
                        this.domain.currentSelectedSizeRecord = sampleMethodRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentsampleMethodToSampleSizeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentsampleMethodToSampleSizeGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentSizeRecordIndex = 0;
                                self.setRecord(self.domain.currentsampleMethodToSampleSizeGridResults[self.domain.currentSizeRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns , refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if(refreshColumnOnly){
                return;
            }
            $.each(columns, (index, col) => {
                if (col.dataField === 'samplePlanType') {
                    col.lookup = {
                        dataSource: (options) => { return { store: self.samplePlanTypes }; },
                        valueExpr: 'samplePlanType',
                        displayExpr: 'samplePlanType'
                    }
                }
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            if(e.row.data.tipDefault == 'T' || e.row.data.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onEditingStart = (e) => {
            this.domain.recordEdited = true;
            this.currentSizeRecordIndex = e.component.getRowIndexByKey(e.key);
        }
        gridConfig.onRowUpdating = (e) => {
            this.valueChanged();
        }
        gridConfig.onRowClick = (e) => {
            if(!this.domain.recordEdited) {
                this.currentSizeRecordIndex = e.rowIndex;
                e.component.selectRows(e.key, false);
            }
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.sampleMethodToSampleSizeGridContainer, self.sampleMethodToSampleSizeGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.sampleMethodToSampleSizeGridContainer, self.sampleMethodToSampleSizeGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentSelectedSizeRecord = e.data
            this.domain.currentSizeRecordIndex = this.domain.currentSampleMethodToSampleSizeGridResults.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    prevRecordSize() {
        if (this.domain.recordEdited) return;
        
        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSizeRecordIndex > 0) {
            this.domain.currentSizeRecordIndex--;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    nextRecordSize() {
        if (this.domain.recordEdited) return;
        
        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1 && this.domain.currentSizeRecordIndex < this.domain.currentSampleMethodToSampleSizeGridResults.length - 1) {
            this.domain.currentSizeRecordIndex++;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    firstRecordSize() {
        if (this.domain.recordEdited) return;
        
        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSizeRecordIndex = 0;
            this.setRecord(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    lastRecordSize() {
        if (this.domain.recordEdited) return;
        
        if (this.domain.currentSampleMethodToSampleSizeGridResults && this.domain.currentSampleMethodToSampleSizeGridResults.length > 1) {
            this.domain.currentSizeRecordIndex = this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
            this.setRecordSize(this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex]);
        }
    }

    setRecord(record) {
        this.domainSize.currentSelectedSizeRecord = record;
    }

    canAddSize() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable && this.domain.currentSelectedRecord.tipDefault != 'T';
    }

    canDeleteSize() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedSizeRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.tipDefault != 'T' && this.domain.currentSelectedSizeRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancelSize() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable && this.domain.currentSelectedRecord.tipDefault != 'T' && this.domain.currentSelectedSizeRecord.businessUnit == this.userData.businessUnit;
    }

    allowNextSize() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSizeRecordIndex != this.domain.currentSampleMethodToSampleSizeGridResults.length - 1;
    }

    allowPrevSize() {
        return this.domain.saveDataDisable && this.domain.currentSampleMethodToSampleSizeGridResults.length && this.domain.currentSizeRecordIndex;
    }


    openDeleteConfirmModal() {

        this.warningMessage = this.vari[0].DELETE_SELECTED_SAMPLE_METHOD_RECORD;
        angular.element("#cmWarningDelete").modal('show');
    }

    deleteSelectedRecordSize() {
        let params = {
            aqlSample: this.domain.currentSelectedSizeRecord,
            planCode: this.domain.currentSelectedRecord.planCode,
            isNew: false,
            businessUnit: this.userData.businessUnit
        };
        params.aqlSample.rstatus = 'I';

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.loadGridData();
                if(this.domain.currentSizeRecordIndex > 0) {
                    this.domain.currentSizeRecordIndex--;
                }
                this.domain.currentSelectedSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex];
            }
        });
    }

    createNewSampleMethodToSampleSizeSize() {
        let newRecord = {
            aql: null,
            sampleCode: null,
            sampleSize: null,
            rejectQty: null,
            samplePlanType: 'A',
            revisedBy: null,
            dateRevised: null
        };
        this.domain.newRecord = true;
        this.domain.sampleMethodToSampleSizeListData.push(newRecord);
        this.loadGridData();
    }

    cancelChangesSize() {
        this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
        this.loadGridData();
        this.clearDomainFlags();
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChangesSize() {
        this.saveData();
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
        }, 0);
    }
    
    valueChanged() {
        super.recordIsEdited();
    }

    validationCheck(){
        let datagrid = getGridInstance(this.sampleMethodToSampleSizeGridContainer);
        if (!this.record.samplePlanType) {
            this.focusId = 'planCode';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_SAMPLE_METHOD_BEFORE_CONTINUING');
            angular.element('#warningSampleMethodToSampleSizeForm').modal('show');
            return true;
        }
        return false;
    }

    saveData(){
        if (this.validationCheck()) {
            return;
        }
        let params = {
            aqlSample: this.domain.currentSelectedSizeRecord,
            planCode: this.domain.currentSelectedRecord.planCode,
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit
        };

        this.sampleMethodToSampleSizeFormViewService.sampleMethodToSampleSizeSaveOrUpdate(params).then(data => {
            if(data.message){
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                angular.element('#warningSampleMethodToSampleSizeForm').modal('show');
            } else {
                this.domain.originalSizeGridData = data.aqlSampleList;
                this.domain.sampleMethodToSampleSizeListData = angular.copy(this.domain.originalSizeGridData);
                this.loadGridData();
                this.domain.currentSelectedSizeRecord = this.domain.currentSampleMethodToSampleSizeGridResults[this.domain.currentSizeRecordIndex];
                this.timeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        })
    }
}

export default SampleMethodToSampleSizeFormViewController;
