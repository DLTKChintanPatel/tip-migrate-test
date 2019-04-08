// LINT_TAG FF78E28E81AEB15059F25314BAA7B594BCFD1F71EC17CC3BFE09C8F935E9E008
'use strict';
import $log from 'hlog';
import ViewTransactionsController from '../viewTransactions.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class ViewTransactionsListController extends ViewTransactionsController {
    constructor ( viewTransactionsListService, dataService, $state, viewtransactionsdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'viewTransactionsList', dataService, viewtransactionsdomain, viewTransactionsListService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.viewTransactionsListService = viewTransactionsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = viewtransactionsdomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = 'viewTransactionsGridList';
        this.gridListConfig = this.getListGridConfigs(this);

        this.queryArg = {
            "queryType": 'TCM',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.queryData,
            "autoLoad": this.autoLoad,
            "ctx": this,
            "addCol": this.domain.addCol,
        };


        
        this.viewTransactionsListGridData = []
        if(this.domain.originalGridData) {
            this.viewTransactionsListGridData = this.domain.originalGridData;
            this.queryArg.autoLoad = false;
        } else if(this.domain.lastQuery) {
            this.queryData(this.domain.lastQuery);
        }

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

    updateGridRow(){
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
                self.getClassPurpose(self.domain.currentSelectedRecord);
                self.getInstructorComments(self.domain.currentSelectedRecord);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
            self.getClassPurpose(self.domain.currentSelectedRecord);
            self.getInstructorComments(self.domain.currentSelectedRecord);           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    queryData(params){
        params.rStatus =  this.domain.active == true ? "A" : "I";
        $log.info( 'queryData: ', params );
        //let params = angular.copy(this.domain.queryData);
        this.domain.lastQuery = params;
        this.viewTransactionsListService.queryClassSchedule( params ).then( data => {
            $log.info( 'queryClassSchedule: ', data );
            if ( data.message ) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessViewTransactionsList').modal('show');
            } else {
                this.domain.originalGridData = data.tmClassScheduleDTO;
                if(this.domain.originalGridData){
                    for(var i = 0; i < this.domain.originalGridData.size; i++){
                        this.domain.originalGridData[i].plannedStartDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedStartDate );
                        this.domain.originalGridData[i].plannedEndDate = this.frmtDateToDate( this.domain.originalGridData[i].plannedEndDate );
                        this.domain.originalGridData[i].dateModified = this.frmtDateToDate( this.domain.originalGridData[i].dateModified );
                    }
                }
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                this.viewTransactionsListGridData = this.domain.originalGridData;
            }
        } );
    }

    getClassPurpose (ref) {
        if ( ref.tcMtsn && ref.tcMtsn > 0 && !ref.classPurpose ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tcMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.viewTransactionsListService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.classPurpose= data.text;
                }
            } );
        }
    }

    getInstructorComments (ref) {
        if ( ref.tiMtsn && ref.tiMtsn > 0 && !ref.instructorComments ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tcMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.viewTransactionsListService.getMemoText( params ).then( data => {
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = self.vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.domain.currentSelectedRecord.instructorComments= data.text;
                }
            } );
        }
    }

    getListGridColumns(lang){
        let columns = [
            {
                alignment: 'center',
                dataField: 'trainingClassSn',
                caption: lang.CLASS_ID 
            },
            {
                alignment: 'center',
                dataField: 'trainingClassDesc',
                caption: lang.CLASS_DESC
            },
            {
                alignment: 'center',
                dataField: 'courseId',
                caption: lang.COURSE_ID
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'courseDurationType',
                caption: lang.DURATION_TYPE
            },
            {
                alignment: 'center',
                dataField: 'courseDuration',
                caption: lang.DURATION_ONLY
            },
            {
                alignment: 'center',
                dataField: 'trainingMethod',
                caption: lang.TRAINING_METHOD
            },
            {
                alignment: 'center',
                dataField: 'roomSetup',
                caption: lang.ROOM_SETUP
            },
            {
                alignment: 'center',
                dataField: 'trainingLocation',
                caption: lang.TRAINING_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'instructorId',
                caption: lang.INSTRUCTOR_ID
            },
            {
                alignment: 'center',
                dataField: 'plannedStartDate',
                dataType: 'date',
                caption: lang.PLANNED_START_DATE
            },
            {
                alignment: 'center',
                dataField: 'plannedEndDate',
                dataType: 'date',
                caption: lang.PLANNED_END_DATE
            },
            {
                alignment: 'center',
                dataField: 'startTime',
                caption: lang.START_TIME
            },
            {
                alignment: 'center',
                dataField: 'endTime',
                caption: lang.END_TIME
            },
            {
                alignment: 'center',
                dataField: 'minAttendees',
                caption: lang.MIN_ATTENDEES 
            },
            {
                alignment: 'center',
                dataField: 'maxAttendees',
                caption: lang.MAX_ATTENDEES
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'RStatus',
                caption: lang.RECORD_STATUS
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'testingReq',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.testingReq == 'T' || data.testingReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.TESTING_REQUIRED
            },
            {
                alignment: 'center',
                dataField: 'certificateReq',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.CERTIFICATE_REQUIRED
            },
            {
                alignment: 'center',
                dataField: 'gradeReq',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.gradeReq == 'T' || data.gradeReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.GRADE_REQUIRED
            },
            {
                alignment: 'center',
                dataField: 'gradeParams',
                caption: lang.GRADE_PARAMETERS
            },
            {
                alignment: 'center',
                dataField: 'refresherCourseOnly',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.refresherCourseOnly == 'T' || data.refresherCourseOnly == true)? true: false;
                    return cellvalue;
                },
                caption: lang.REFRESHER_COURSE_ONLY
            }
        ]
        return columns;
    }
  
}

export default ViewTransactionsListController;
