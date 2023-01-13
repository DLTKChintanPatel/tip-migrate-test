// LINT_TAG 6DD1F1E8F1346410A36EE87A6AADA0D97D8E8EB79D0AF18C7C57DFED66BF47C5
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AmTypeCATypeRelationController extends AmTypeController {
    constructor(amTypeCATypeRelationService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService) {
        super("amTypeCATypeRelation", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout);
        let self = this;
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.domain = amTypeDomain;
        this.parentScope = $scope.$parent.$parent;
        this.amTypeService = amTypeService;
        this.amTypeCATypeRelationService = amTypeCATypeRelationService;
        this.amTypeCATypeRelGridContainer = this.enums.AM_TYPE_CA_TYPE_REL_GRID_CONTAINER;
        this.amTypeCATypeRelGenericName = this.enums.AM_TYPE_CA_TYPE_REL_GRID_GENERIC_NAME;
        this.amTypeCATypeRelGridData = [];
        this.caTypeDataMap = {};
        this.caTypeLookupData = { "types": [] };
        this.relationDataEdited = false;

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeCATypeRelation tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on('AM_TYPE_RECORD_CHANGED', function (event, arg) {
            self.loadData();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amTypeCATypeRelGridData.slice(),
            "paginate": false
        });

        this.loadData();
    }

    loadData() {
        this.loadCaTypeList().then(() => {
            this.amTypeCATypeRelationGridConfig = this.getAmTypeCATypeRelationGridConfig(this);
        });
        const params = {
            "amType":       this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.amTypeCATypeRelationService.getAmTypeToCaTypeList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                angular.element('#amTypeCATypeWarningModal').modal('show');
            } else {
                if (data.caTypeList) {
                    this.amTypeCATypeRelGridData = data.caTypeList;
                    this.amTypeCATypeRelGridOriginalData = angular.copy(data.caTypeList);
                    if (data.caTypeList.length) {
                        this.currentCATypeRelIndex = 0;
                        this.currentSelectedCATypeRel = this.amTypeCATypeRelGridData[0];
                    }
                } else {
                    this.amTypeCATypeRelGridData = [];
                }
            }
        });
    }

    getAmTypeCATypeRelationGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.amTypeCATypeRelationService.getAmTypeCATypeRelationGridColumns(this.vari[0], this.caTypeLookupData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.domain.isScreenReadOnly
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.amTypeCATypeRelGridContainer);

            if (this.amTypeCATypeRelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.currentSelectedCATypeRel;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.amTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.amTypeRowData) {
                        this.currentSelectedCATypeRel = self.amTypeRowData;
                        this.currentSelectedCATypeRelOriginalData = angular.copy(this.currentSelectedCATypeRel);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.amTypeCATypeRelGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.amTypeCATypeRelGridResults = items;
                            if (!self.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.currentSelectedCATypeRel);
                                if (newCurrentRecordIndex === -1) {
                                    self.currentCATypeRelIndex = 0;
                                    this.currentSelectedCATypeRel = self.amTypeCATypeRelGridResults[self.currentCATypeRelIndex];
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.amTypeCATypeRelGridContainer, self.amTypeCATypeRelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.amTypeCATypeRelGridContainer, self.amTypeCATypeRelGenericName, self.amTypeCATypeRelationGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedCATypeRel = e.data;
                this.currentSelectedCATypeRelOriginalData = angular.copy(this.currentSelectedCATypeRel);
                this.currentCATypeRelIndex = this.amTypeCATypeRelGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };
        gridConfig.onEditingStart = e => {
            if (this.relationDataEdited && e.key.amTypeCaTypeRelPk !== this.currentEditingRow.amTypeCaTypeRelPk) {
                e.cancel = true;
            }
        };
        gridConfig.onRowUpdated = e => {
            this.relationDataEdited = true;
            e.data.description = this.caTypeDataMap[e.data.caType].description;
            this.currentEditingRow = e.key;
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField === "caType") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.caType = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amTypeCATypeRelGridContainer);
        dataGrid.selectRows(this.currentSelectedCATypeRel, false);
    }

    addCATypeRel() {
        const newCATypeRel = {
            "amTypeCaTypeRelPk": 0,
            "amType":            this.domain.currentSelectedRecord.auditTypeCode,
            "caType":            '',
            "description":       '',
            "businessUnit":      this.userData.businessUnit
        };
        this.amTypeCATypeRelGridData.push(newCATypeRel);
        this.currentSelectedCATypeRel = newCATypeRel;
        this.currentCATypeRelIndex = this.amTypeCATypeRelGridData.length - 1;
        this.relationDataEdited = true;
        this.currentEditingRowIndex = this.currentCATypeRelIndex;
        this.changeSelectedRow();
        this.refreshDataGrid();
    }

    loadCaTypeList() {
        const params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.amTypeCATypeRelationService.getCATypeList(params).then(data => {
            if (data.caTypeList) {
                this.caTypeDataMap = data.caTypeList.reduce((acc, item) => Object.assign(acc, { [item.type]: item }), {});
                this.caTypeLookupData.types = data.caTypeList.map(item => item.type);
            }
        });
    }

    saveAmTypeToCaTypeRel() {
        const params = {
            "caType":       this.currentSelectedCATypeRel,
            "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit,
            "isDeleting":   false
        };

        return this.amTypeCATypeRelationService
            .saveAmTypeToCaTypeRel(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeCATypeWarningModal').modal('show');
                } else {
                    if (data.caTypeList) {
                        this.amTypeCATypeRelGridData = data.caTypeList;
                        this.amTypeCATypeRelGridOriginalData = angular.copy(data.caTypeList);
                        if (data.caTypeList.length) {
                            this.currentCATypeRelIndex = 0;
                            this.currentSelectedCATypeRel = this.amTypeCATypeRelGridData[0];
                        }
                    } else {
                        this.amTypeCATypeRelGridData = [];
                    }
                    this.relationDataEdited = false;
                }
            });
    }

    deactivateCATypeRelData() {
        const params = {
            "caType":       this.currentSelectedCATypeRel,
            "auditType":    this.domain.currentSelectedRecord.auditTypeCode,
            "businessUnit": this.userData.businessUnit,
            "isDeleting":   true
        };

        return this.amTypeCATypeRelationService
            .saveAmTypeToCaTypeRel(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    angular.element('#amTypeCATypeWarningModal').modal('show');
                } else {
                    if (data.caTypeList) {
                        this.amTypeCATypeRelGridData = data.caTypeList;
                        this.amTypeCATypeRelGridOriginalData = angular.copy(data.caTypeList);
                        if (data.caTypeList.length) {
                            this.currentCATypeRelIndex = 0;
                            this.currentSelectedCATypeRel = this.amTypeCATypeRelGridData[0];
                        }
                    } else {
                        this.amTypeCATypeRelGridData = [];
                    }
                    this.relationDataEdited = false;
                }
            });
    }

    rowCancelChanges() {
        this.amTypeCATypeRelGridData = this.amTypeCATypeRelGridOriginalData;
        this.relationDataEdited = false;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.relationDataEdited ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#amTypeCATypeWarningModal').modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.amTypeCATypeRelGridContainer);
        dataGrid.refresh();
    }
}

export default AmTypeCATypeRelationController;
