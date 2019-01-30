// LINT_TAG 589A8EE0A930FFD95EBF8AD5A4FDAEAE47161E5B4F0C34EE987BFE61861682EC
'use strict';
import $log from 'hlog';
import TmPersonnelMasterController from '../tmPersonnelMaster.controller'
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmPersonnelMasterListController extends TmPersonnelMasterController {
    constructor ( tmPersonnelMasterListService, dataService, $state, tmpersonnelmasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super( 'tmPersonnelMasterList', dataService, tmpersonnelmasterdomain, tmPersonnelMasterListService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelMasterListService = tmPersonnelMasterListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = tmpersonnelmasterdomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListGenericName = 'tmBusinessUnitSchedulingGridList';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.tmPersonnelMasterListGridData = []
        if(this.domain.originalGridData){
            this.tmPersonnelMasterListGridData = this.domain.originalGridData;
        }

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

    getClassPurpose (ref) {
        if ( ref.tcMtsn && ref.tcMtsn > 0 && !ref.classPurpose ) {
            let params = {};
            params.moduleType = "TM";
            params.rStatus = "A";
            params.mtsn = ref.tcMtsn;
            params.businessUnit = ref.businessUnit;

            let self = this;
            self.tmPersonnelMasterListService.getMemoText( params ).then( data => {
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
            self.tmPersonnelMasterListService.getMemoText( params ).then( data => {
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
                caption: lang.PERSONNEL_NUMBER 
            },
            {
                alignment: 'center',
                dataField: '',
                caption: lang.PERSONNEL_ID
            },
            {
                alignment: 'center',
                dataField: 'courseId',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'courseDurationType',
                caption: lang.MIDDLE_INITIAL
            },
            {
                alignment: 'center',
                dataField: 'courseDuration',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'trainingMethod',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'roomSetup',
                caption: lang.PHONE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'trainingLocation',
                caption: lang.PHONE_EXTENSION
            },
            {
                alignment: 'center',
                dataField: 'instructorId',
                caption: lang.EMAIL
            },
            {
                alignment: 'center',
                dataField: 'plannedStartDate',
                dataType: 'date',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'plannedEndDate',
                dataType: 'date',
                caption: lang.INSPECTION_STAMP
            },
            {
                alignment: 'center',
                dataField: 'startTime',
                caption: lang.SUPERVISOR
            },
            {
                alignment: 'center',
                dataField: 'endTime',
                caption: lang.SUPERVISOR_NAME
            },
            {
                alignment: 'center',
                dataField: 'minAttendees',
                caption: lang.DATE_HIRED 
            },
            {
                alignment: 'center',
                dataField: 'maxAttendees',
                caption: lang.DATE_ASSIGNED
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.DATE_NEXT_ASSESSMENT
            },
            {
                alignment: 'center',
                dataField: 'RStatus',
                caption: lang.JOB_CODE
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.PERSONNEL_CLASS
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: 'date',
                caption: lang.PERSONNEL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'testingReq',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.testingReq == 'T' || data.testingReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.DEVELOPMENT_PLAN_CREATED
            },
            {
                alignment: 'center',
                dataField: 'certificateReq',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.VALID_DRIVER_LICENSE
            },
            {
                alignment: 'center',
                dataField: 'gradeParams',
                caption: lang.WORK_CENTER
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

export default TmPersonnelMasterListController;
