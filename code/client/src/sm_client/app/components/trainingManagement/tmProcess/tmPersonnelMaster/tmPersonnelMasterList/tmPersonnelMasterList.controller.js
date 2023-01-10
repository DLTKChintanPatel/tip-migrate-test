// LINT_TAG 2FA3F0BFBC77A35EE44D1BBA0A529E82546CD0CC62CB98941A66D259D26FE254
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, activatePivotGrid, updatePivotGridConfig, getAllSortOptions } from './../../../../grid/grid.controller';
import lodash from 'lodash';

class TmPersonnelMasterListController extends TmPersonnelMasterController {
    constructor ( tmPersonnelMasterListService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'tmPersonnelMasterList', dataService, tmpersonnelmasterdomain, tmPersonnelMasterListService, $state, $stateParams, $q, $scope, $compile, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelMasterListService = tmPersonnelMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.TM_PERSONNEL_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.TM_PERSONNEL_MASTER_LIST_PIVOT_GENERIC_NAME;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        if ($stateParams && $stateParams.module) {
            this.domain.module = $stateParams.module;
        }

        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = 'tmBusinessUnitSchedulingGridList';
        this.gridListConfig = this.getListGridConfigs(this);

        this.queryArg = {
            "queryType":    'TM_PM',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.domain.addCol
        };

        this.tmPersonnelMasterListGridData = [];
        if (this.domain.originalGridData) {
            this.tmPersonnelMasterListGridData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
            this.timeout(() => {
                this.setPivotGridConfig();
            }, 100);
        } else if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        } else {
            this.refreshList();
        }

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false,
            "pageSize": 8
        });

        this.sortOptions = null;
        this.filter = null;
        this.firstLoad = true;

        let self = this;

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'onContentReady', e );
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    var keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.currentGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.currentGridResults = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);

            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshList();
                    },
                }
            };
            e.toolbarOptions.items.push(mr);

            // Add pivot grid button
            self.findFormLoaded = {};
            activatePivotGrid(e, self.vari[0], self.findFormLoaded, self.pivotGridContainer);
        };
        return gridConfig;
    }

    queryData(params, qsource) {
        $log.info( 'queryData' );
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        //let params = angular.copy(this.domain.queryData);
        params.rStatus =  this.domain.addCol.showLine.val == true ? "A" : "I";
        this.domain.lastQuery = params;
        $log.info(`listPersonnelMaster start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmPersonnelMasterListService.listPersonnelMaster( params ).then( data => {
            $log.info(`listPersonnelMaster received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'listPersonnelMaster: ', data );
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessPersonnelMasterQuery').modal('show');
            } else {
                this.pivotGridConfig = {};
                this.loadPivotGrid = false;
                this.domain.originalGridData = data.tmPersonnelDTO;
                this.domain.originalGridData.forEach(item => {
                    item.deptNum = lodash.toUpper(item.deptNum);
                });
                if (this.domain.originalGridData) {
                    for (var i = 0; i < this.domain.originalGridData.length; i++) {
                        this.domain.originalGridData[i].dateHired = this.frmtDateToDate( this.domain.originalGridData[i].dateHired );
                        this.domain.originalGridData[i].plannedEndDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedEndDate );
                        this.domain.originalGridData[i].dateAssessed = this.frmtDateToDate( this.domain.originalGridData[i].dateAssessed );
                        this.domain.originalGridData[i].nextAssessmentDate = this.frmtDateToDate( this.domain.originalGridData[i].nextAssessmentDate );
                        this.domain.originalGridData[i].dateModified = this.dateToFrmtDateDetailedCorrectHours( this.domain.originalGridData[i].dateModified );
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.originalGridData = [];
                }
                this.tmPersonnelMasterListGridData = this.domain.originalGridData;
                this.domain.currentGridResults = this.domain.originalGridData;
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.originalGridData,
                    "paginate": false,
                    "pageSize": 8
                });
                this.domain.currentGridResults = this.mapSource.store()._array.slice();
                this.timeout(() => {
                    this.loadPivotGrid = true;
                    this.setPivotGridConfig();
                }, 100);
            }
        } );
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'pisn',
                "dataType":  'number',
                "caption":   lang.PERSONNEL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "dataType":  'string',
                "caption":   lang.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "dataType":  'string',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'firstInitial',
                "dataType":  'string',
                "caption":   lang.MIDDLE_INITIAL
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "dataType":  'string',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'phone',
                "dataType":  'string',
                "caption":   lang.PHONE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'phoneExtension',
                "dataType":  'string',
                "caption":   lang.PHONE_EXTENSION
            },
            {
                "alignment": 'center',
                "dataField": 'email',
                "dataType":  'string',
                "caption":   lang.EMAIL
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "dataType":  'string',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "dataType":  'string',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "dataType":  'string',
                "caption":   lang.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'supervisorName',
                "dataType":  'string',
                "caption":   lang.SUPERVISOR_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dateHired',
                "dataType":  'date',
                "caption":   lang.DATE_HIRED
            },
            {
                "alignment": 'center',
                "dataField": 'dateAssigned',
                "dataType":  'date',
                "caption":   lang.DATE_ASSIGNED
            },
            {
                "alignment": 'center',
                "dataField": 'nextAssessmentDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_ASSESSMENT
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'personnelClass',
                "dataType":  'string',
                "caption":   lang.PERSONNEL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelType',
                "dataType":  'string',
                "caption":   lang.PERSONNEL_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'devPlanCreated',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.devPlanCreated == 'T' || data.devPlanCreated == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.DEVELOPMENT_PLAN_CREATED
            },
            {
                "alignment":          'center',
                "dataField":          'validDl',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.validDl == 'T' || data.validDl == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.VALID_DRIVER_LICENSE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "dataType":  'string',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "dataType":  'string',
                "caption":   lang.WORK_SHIFT
            },
            {
                "alignment":          'center',
                "dataField":          'instructor',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.instructor == 'T' || data.instructor == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.INSTRUCTOR
            },
            {
                "alignment": 'center',
                "dataField": 'instructorType',
                "dataType":  'string',
                "caption":   lang.INSTRUCTOR_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang.Supplier
            },
        ];
        return columns;
    }

    // getListGridColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'pisn',
    //             "caption":   lang.PERSONNEL_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'personnelId',
    //             "caption":   lang.PERSONNEL_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'firstname',
    //             "caption":   lang.FIRST_NAME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'firstInitial',
    //             "caption":   lang.MIDDLE_INITIAL
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'lastname',
    //             "caption":   lang.LAST_NAME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'loginid',
    //             "caption":   lang.LOGIN_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'phone',
    //             "caption":   lang.PHONE_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'phoneExtension',
    //             "caption":   lang.PHONE_EXTENSION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'email',
    //             "caption":   lang.EMAIL
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'deptNum',
    //             "caption":   lang.DEPARTMENT_NUMBER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'inspStampId',
    //             "caption":   lang.INSPECTION_STAMP
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'supervisor',
    //             "caption":   lang.SUPERVISOR
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'supervisor',
    //             "caption":   lang.SUPERVISOR_NAME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'dateHired',
    //             "dataType":  'date',
    //             "caption":   lang.DATE_HIRED
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'dateAssigned',
    //             "dataType":  'date',
    //             "caption":   lang.DATE_ASSIGNED
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'nextAssessmentDate',
    //             "dataType":  'date',
    //             "caption":   lang.DATE_NEXT_ASSESSMENT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'jobCode',
    //             "caption":   lang.JOB_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'locationCode',
    //             "caption":   lang.LOCATION_CODE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'personnelClass',
    //             "caption":   lang.PERSONNEL_CLASS
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'personnelType',
    //             "caption":   lang.PERSONNEL_TYPE
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'devPlanCreated',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.devPlanCreated == 'T' || data.devPlanCreated == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.DEVELOPMENT_PLAN_CREATED
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'validDl',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.validDl == 'T' || data.validDl == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.VALID_DRIVER_LICENSE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'workCenter',
    //             "caption":   lang.WORK_CENTER
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'workShift',
    //             "caption":   lang.WORK_SHIFT
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'instructor',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.instructor == 'T' || data.instructor == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.INSTRUCTOR
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'instructorType',
    //             "caption":   lang.INSTRUCTOR_TYPE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'supplier',
    //             "caption":   lang.Supplier
    //         },
    //     ];
    //     return columns;
    // }

    refreshList() {
        if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        let columns = this.buildAdditionalGridColumns();
        this.pivotGridConfig = updatePivotGridConfig(this.domain.originalGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        this.pivotGridConfig.stategenericname = this.pivotGridGenericName;
    }

    buildAdditionalGridColumns() {
        let dataGrid = getGridInstance(this.gridListContainer);
        let columns = this.getListGridColumns(this.vari[0]);

        let additionalColumns = this.getAdditionalGridColumns(dataGrid, this.domain.originalGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }
}

export default TmPersonnelMasterListController;
