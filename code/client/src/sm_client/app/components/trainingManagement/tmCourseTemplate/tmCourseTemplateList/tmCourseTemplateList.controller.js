// LINT_TAG 7720A9314183A90C36FEBA51A4B8F5EB6C654CE57343DD2FE6D6F1D659A89C4E

'use strict';

import $log from 'hlog';
import TmCourseTemplateController from '../tmCourseTemplate.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../grid/grid.controller';

class TmCourseTemplateListController extends TmCourseTemplateController {
    constructor ( dataService, tmCourseTemplateDomain, tmCourseTemplateService, tmCourseTemplateListService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( 'tmCourseTemplateList', dataService, tmCourseTemplateDomain, tmCourseTemplateService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = tmCourseTemplateDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmCourseTemplateListService = tmCourseTemplateListService;
        this.vari = this.dataService.returnLanguage();
        this.tmCourseTemplateGridContainer = this.enums.TM_COURSE_TEMPLATE_LIST_GRID_CONTAINER;
        this.tmCourseTemplateGenericName = this.enums.TM_COURSE_TEMPLATE_LIST_GENERIC_NAME;
        this.tmCourseTemplateGridConfig = this.getListGridConfig(this);

        if ($stateParams && $stateParams.accessType) {
            this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType != "E";
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "tmCourseTemplateList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        let self = this;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        if (!this.domain.currentTmCourseTemplateGridResults) {
            this.domain.currentTmCourseTemplateGridResults = [];
        }
        this.domain.queryArg = {
            "queryType":    'TM_CTP',
            "accessName":   '',
            "useDefault":   false,
            "loadFunction": this.loadTmCtpListGrid,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.domain.activeRecords
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.domain.queryArg);
        });

        $scope.$on('RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    warningClickOk() {
        // nothing at the moment
    }

    loadTmCtpListGrid(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        let self = this;
        params.rStatus = self.domain.activeRecords.active.val ? 'A' : 'I';

        this.tmCourseTemplateListService.queryTmCourseTemplate(params).then( data => {
            $log.info("queryRIList result: ", data);
            if ( data.message && !self.isMessageTypeInfo(data.message, data.messageType, self.messageDialogBoxService)) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.clear();
                self.domain.tmCourseTemplateListData = data.courseTemplates;
                self.domain.currentTmCourseTemplateGridResults = data.courseTemplates;
                self.domain.originalGridData = angular.copy(data.courseTemplates);

                if (data.courseTemplates.length) {
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.tmCourseTemplateListData[self.domain.currentRecordIndex];
                    self.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                }
                self.mapSource = new DevExpress.data.DataSource({
                    "store":    self.domain.tmCourseTemplateListData,
                    "paginate": false
                });
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tmCourseTemplateGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.tmCourseTemplateListService.getListGridColumns(this.vari[0]);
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.tmCourseTemplateGridContainer);

            if (this.domain.tmCourseTemplateListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tmCourseTemplateRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tmCourseTemplateRowData) {
                        this.domain.currentSelectedRecord = self.tmCourseTemplateRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                if (!self.mapSource) {
                    self.mapSource = new DevExpress.data.DataSource({
                        "store":    self.domain.tmCourseTemplateListData,
                        "paginate": false
                    });
                }
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTmCourseTemplateGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTmCourseTemplateGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.domain.currentSelectedRecord = self.domain.currentTmCourseTemplateGridResults[self.domain.currentRecordIndex];
                                self.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.tmCourseTemplateGridContainer, self.tmCourseTemplateGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tmCourseTemplateGridContainer, self.tmCourseTemplateGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.tmcoursetemplate.tmcoursetemplatecourse');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.tmCourseTemplateListData.indexOf(e.data);
                    this.domain.originalRecord = angular.copy(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

export default TmCourseTemplateListController;
