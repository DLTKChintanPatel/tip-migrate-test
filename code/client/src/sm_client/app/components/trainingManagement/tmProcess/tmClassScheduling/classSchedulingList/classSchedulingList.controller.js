// LINT_TAG 70421AF6484EA940BD6B8FBBC5840EC465E8359619AA5B9BA837D2C4937F0013
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from '../tmClassScheduling.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class ClassSchedulingListController extends TmClassSchedulingController {
    constructor ( classSchedulingListService, dataService, $state, tmclassschedulingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super( 'classSchedulingList', dataService, tmclassschedulingdomain, classSchedulingListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.classSchedulingListService = classSchedulingListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmclassschedulingdomain;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.domain.classAccessType = this.userData.menuAccessMap.TMtsFormView671.accessType;
        this.domain.schedulingAccessType = this.userData.menuAccessMap.TMtsScheduling671.accessType;

        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = 'tmClassSchedulingGridList';
        this.gridListConfig = this.getListGridConfigs(this);

        this.addCol = {};
        this.addCol.activeOnly = true;
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     this.domain.active
        };

        this.firstLoad = true;

        this.queryArg = {
            "queryType":    'TM_CLS',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.queryData,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.addCol

        };

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false,
            "pageSize": 8
        });

        this.classSchedulingListGridData = [];
        if (this.domain.originalGridData) {
            this.classSchedulingListGridData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
        } else if (this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }

        this.domain.deselectAll = false;

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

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
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'onContentReady', e );
            let dataGrid = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    dataGrid.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = dataGrid.getSelectedRowsData()[0];
                } else {
                    dataGrid.selectRows(self.domain.currentSelectedRecord);
                }
                this.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                self.getClassPurpose(self.domain.currentSelectedRecord);
                self.getInstructorComments(self.domain.currentSelectedRecord);

                if (self.mapSource) {
                    self.mapSource.filter(filter ? filter : null);
                    self.mapSource.sort(sortOptions ? sortOptions : null);
                    self.domain.currentGridResults = self.mapSource.store()._array.slice();
                    if (filter || sortOptions) {
                        self.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self.domain.deselectAll = true;
                                dataGrid.deselectAll();
                                self.domain.currentGridResults = items;

                                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                                if (self.domain.currentRecordIndex < 0) {
                                    self.domain.currentRecordIndex = 0;
                                }
                                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                                self.updateGridRow();
                                self.domain.deselectAll = false;
                            });
                    }
                }
            }
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (!this.domain.deselectAll) {
                superOnRowScroll(e);
                if (self.domain.currentGridResults && self.domain.currentGridResults.length > 0) {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
                } else {
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
                }
                if ( self.domain.currentRecordIndex > -1) {
                    this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                    this.getClassPurpose(this.domain.currentSelectedRecord);
                    this.getInstructorComments(this.domain.currentSelectedRecord);
                } else {
                    this.domain.currentSelectedRecord = {};
                    this.domain.originalRecord = {};
                }
            }
            this.domain.deselectAll = false;
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                    this.getInstructorsDeptNum();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        return gridConfig;
    }

    queryData(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        this.domain.active = this.addCol.active.val;
        params.rStatus =  this.domain.active == true ? "A" : "I";
        $log.info( 'queryData: ', params );
        //let params = angular.copy(this.domain.queryData);
        this.domain.lastQuery = params;
        $log.info(`queryClassSchedule start: ${new Date().getTime() - this.domain.startMs}`);
        this.classSchedulingListService.queryClassSchedule( params ).then( data => {
            $log.info(`queryClassSchedule received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'queryClassSchedule: ', data );
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessClassScheduleList').modal('show');
            } else {
                this.domain.originalGridData = data.tmClassScheduleDTO;
                if (this.domain.originalGridData) {
                    for (var i = 0; i < this.domain.originalGridData.size; i++) {
                        this.domain.originalGridData[i].plannedStartDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedStartDate );
                        this.domain.originalGridData[i].plannedEndDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedEndDate );
                        this.domain.originalGridData[i].dateModified = this.frmtDateToDate( this.domain.originalGridData[i].dateModified );
                    }
                }
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.classSchedulingListGridData = this.domain.originalGridData;
                this.domain.currentGridResults = this.domain.originalGridData;
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.originalGridData,
                    "paginate": false,
                    "pageSize": 8
                });
                this.getInstructorsDeptNum();
            }
        } );
    }

    getClassPurpose (ref) {
        if ( ref.tcMtsn && ref.tcMtsn > 0  ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tcMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.classSchedulingListService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMessClassScheduleList' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.classPurpose = data.memoHtml;
                }
            } );
        }
    }

    getInstructorComments (ref) {
        if ( ref.tiMtsn && ref.tiMtsn > 0  ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tiMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.classSchedulingListService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMessClassScheduleList' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.instructorComments = data.memoHtml;
                }
            } );
        }
    }

    // getListGridColumns(lang) {
    //     let columns = [
    //         {
    //             "alignment": 'center',
    //             "dataField": 'trainingClassSn',
    //             "caption":   lang.CLASS_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'trainingClassDesc',
    //             "caption":   lang.CLASS_DESC
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'courseId',
    //             "caption":   lang.COURSE_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'skillLevel',
    //             "caption":   lang.SKILL_LEVEL
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'courseDurationType',
    //             "caption":   lang.DURATION_TYPE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'courseDuration',
    //             "caption":   lang.DURATION_ONLY
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'trainingMethod',
    //             "caption":   lang.TRAINING_METHOD
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'roomSetup',
    //             "caption":   lang.ROOM_SETUP
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'trainingLocation',
    //             "caption":   lang.TRAINING_LOCATION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'instructorId',
    //             "caption":   lang.INSTRUCTOR_ID
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'plannedStartDate',
    //             "dataType":  'date',
    //             "caption":   lang.PLANNED_START_DATE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'plannedEndDate',
    //             "dataType":  'date',
    //             "caption":   lang.PLANNED_END_DATE
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'startTime',
    //             "caption":   lang.START_TIME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'endTime',
    //             "caption":   lang.END_TIME
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'minAttendees',
    //             "caption":   lang.MIN_ATTENDEES
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'maxAttendees',
    //             "caption":   lang.MAX_ATTENDEES
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'businessUnit',
    //             "caption":   lang.BUSINESS_UNIT
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'RStatus',
    //             "caption":   lang.RECORD_STATUS
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'revision',
    //             "caption":   lang.REVISION
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'whoModified',
    //             "caption":   lang.REVISED_BY
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'dateModified',
    //             "dataType":  'date',
    //             "caption":   lang.DATE_REVISED
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'testingReq',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.testingReq == 'T' || data.testingReq == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.TESTING_REQUIRED
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'certificateReq',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.CERTIFICATE_REQUIRED
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'gradeReq',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.gradeReq == 'T' || data.gradeReq == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.GRADE_REQUIRED
    //         },
    //         {
    //             "alignment": 'center',
    //             "dataField": 'gradeParams',
    //             "caption":   lang.GRADE_PARAMETERS
    //         },
    //         {
    //             "alignment":          'center',
    //             "dataField":          'refresherCourseOnly',
    //             "dataType":           'boolean',
    //             "calculateCellValue": function (data) {
    //                 let cellvalue = (data.refresherCourseOnly == 'T' || data.refresherCourseOnly == true) ? true : false;
    //                 return cellvalue;
    //             },
    //             "caption": lang.REFRESHER_COURSE_ONLY
    //         }
    //     ];
    //     return columns;
    // }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'trainingClassSn',
                "dataType":  'number',
                "caption":   lang.CLASS_ID
            },
            {
                "alignment": 'center',
                "dataField": 'trainingClassDesc',
                "dataType":  'string',
                "caption":   lang.CLASS_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'courseId',
                "dataType":  'string',
                "caption":   lang.COURSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "dataType":  'string',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'courseDurationType',
                "dataType":  'string',
                "caption":   lang.DURATION_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'courseDuration',
                "dataType":  'number',
                "caption":   lang.DURATION_ONLY
            },
            {
                "alignment": 'center',
                "dataField": 'trainingMethod',
                "dataType":  'string',
                "caption":   lang.TRAINING_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'roomSetup',
                "dataType":  'string',
                "caption":   lang.ROOM_SETUP
            },
            {
                "alignment": 'center',
                "dataField": 'trainingLocation',
                "dataType":  'string',
                "caption":   lang.TRAINING_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'instructorId',
                "dataType":  'string',
                "caption":   lang.INSTRUCTOR_ID
            },
            {
                "alignment": 'center',
                "dataField": 'plannedStartDate',
                "dataType":  'date',
                "caption":   lang.PLANNED_START_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'plannedEndDate',
                "dataType":  'date',
                "caption":   lang.PLANNED_END_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'startTime',
                "dataType":  'string',
                "caption":   lang.START_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'endTime',
                "dataType":  'string',
                "caption":   lang.END_TIME
            },
            {
                "alignment": 'center',
                "dataField": 'minAttendees',
                "dataType":  'number',
                "caption":   lang.MIN_ATTENDEES
            },
            {
                "alignment": 'center',
                "dataField": 'maxAttendees',
                "dataType":  'number',
                "caption":   lang.MAX_ATTENDEES
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'RStatus',
                "dataType":  'string',
                "caption":   lang.RECORD_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment":          'center',
                "dataField":          'testingReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.testingReq == 'T' || data.testingReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.TESTING_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'certificateReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.CERTIFICATE_REQUIRED
            },
            {
                "alignment":          'center',
                "dataField":          'gradeReq',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.gradeReq == 'T' || data.gradeReq == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.GRADE_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'gradeParams',
                "dataType":  'string',
                "caption":   lang.GRADE_PARAMETERS
            },
            {
                "alignment":          'center',
                "dataField":          'refresherCourseOnly',
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.refresherCourseOnly == 'T' || data.refresherCourseOnly == true) ? true : false;
                    return cellvalue;
                },
                "caption": lang.REFRESHER_COURSE_ONLY
            }
        ];
        return columns;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentTmSkillLevelRecordIndex );
        // this.updateHeaderInfo(this.domain.selectedListRow);
    }
}

export default ClassSchedulingListController;
