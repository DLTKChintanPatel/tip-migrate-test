// LINT_TAG 8CC07C515F8274F6F186EB5B43EA0E0D60AA273CF12822399F3F8C8BF2EAA66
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
                dataField: 'pisn',
                caption: lang.PERSONNEL_NUMBER 
            },
            {
                alignment: 'center',
                dataField: 'personnelId',
                caption: lang.PERSONNEL_ID
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {
                alignment: 'center',
                dataField: 'firstname',
                caption: lang.FIRST_NAME
            },
            {
                alignment: 'center',
                dataField: 'firstInitial',
                caption: lang.MIDDLE_INITIAL
            },
            {
                alignment: 'center',
                dataField: 'lastname',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'loginid',
                caption: lang.LOGIN_ID
            },
            {
                alignment: 'center',
                dataField: 'phone',
                caption: lang.PHONE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'phoneExtension',
                caption: lang.PHONE_EXTENSION
            },
            {
                alignment: 'center',
                dataField: 'email',
                caption: lang.EMAIL
            },
            {
                alignment: 'center',
                dataField: 'deptNum',
                caption: lang.DEPARTMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'inspStampId',
                caption: lang.INSPECTION_STAMP
            },
            {
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR
            },
            {
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang.SUPERVISOR_NAME
            },
            {
                alignment: 'center',
                dataField: 'dateHired',
                dataType: 'date',
                caption: lang.DATE_HIRED 
            },
            {
                alignment: 'center',
                dataField: 'dateAssigned',
                dataType: 'date',
                caption: lang.DATE_ASSIGNED
            },
            {
                alignment: 'center',
                dataField: 'nextAssessmentDate',
                caption: lang.DATE_NEXT_ASSESSMENT
            },
            {
                alignment: 'center',
                dataField: 'jobCode',
                caption: lang.JOB_CODE
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'personnelClass',
                caption: lang.PERSONNEL_CLASS
            },
            {
                alignment: 'center',
                dataField: 'personnelType',
                caption: lang.PERSONNEL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'devPlanCreated',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.devPlanCreated == 'T' || data.devPlanCreated == true)? true: false;
                    return cellvalue;
                },
                caption: lang.DEVELOPMENT_PLAN_CREATED
            },
            {
                alignment: 'center',
                dataField: 'validDl',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.validDl == 'T' || data.validDl == true)? true: false;
                    return cellvalue;
                },
                caption: lang.VALID_DRIVER_LICENSE
            },
            {
                alignment: 'center',
                dataField: 'workCenter',
                caption: lang.WORK_CENTER
            },
            {
                alignment: 'center',
                dataField: 'workShift',
                caption: lang.WORK_SHIFT
            },
            {
                alignment: 'center',
                dataField: 'instructor',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.instructor == 'T' || data.instructor == true)? true: false;
                    return cellvalue;
                },
                caption: lang.INSTRUCTOR
            },
            {
                alignment: 'center',
                dataField: 'instructorType',
                caption: lang.INSTRUCTOR_TYPE
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.Supplier
            },
        ]
        return columns;
    }
  
}

export default TmPersonnelMasterListController;
