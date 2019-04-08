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
                dataField: 'lotCode',
                caption: lang.LOT_CODE 
            },
            {
                alignment: 'center',
                dataField: 'container',
                caption: lang.CONTAINER
            },
            {
                alignment: 'center',
                dataField: 'inventoryStatus',
                caption: lang.INVENTORY_STATUS
            },
            {
                alignment: 'center',
                dataField: 'toolNum',
                caption: lang.STORAGE_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poReleaseNum',
                caption: lang.PO_RELEASE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'trainingLocation',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'dateOfInventory',
                dataType: 'date',
                caption: lang.DATE_OF_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'receivedBy',
                dataType: 'date',
                caption: lang.RECEIVED_BY
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption: lang.PLANNER 
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption: lang.BUYER
            },
            {
                alignment: 'center',
                dataField: 'mslLevel',
                caption: lang.MOISTURE_SENSITIVITY_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'cureType',
                caption: lang.CURE_TYPE
            },
            {
                alignment: 'center',
                dataField: 'msdsNumber',
                caption: lang.MSDS_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeDays',
                caption: lang.SHELF_LIFE_DAYS
            },
            {
                alignment: 'center',
                dataField: 'roomLifeMinutes',
                dataType: 'date',
                caption: lang.ROOM_LIFE_MINUTES
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                caption: lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                alignment: 'center',
                dataField: 'requalificationPeformed',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.certificateReq == 'T' || data.certificateReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.REQUALIFICATIONS_PERFORMED
            },
            {
                alignment: 'center',
                dataField: 'requalificationAllowed',
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.gradeReq == 'T' || data.gradeReq == true)? true: false;
                    return cellvalue;
                },
                caption: lang.REQUALIFICATIONS_ALLOWED
            },
            {
                alignment: 'center',
                dataField: 'remainingRoomMinutes',
                caption: lang.REMAINING_ROOM_MINUTES
            },
            {
                alignment: 'center',
                dataField: 'receiverNumber',
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dateReceiverCompleted',
                caption: lang.DATE_RECEIVER_COMPLETED
            },
            {
                alignment: 'center',
                dataField: 'inspectedBy',
                caption: lang.INSPECTED_BY
            },
            {
                alignment: 'center',
                dataField: 'receiverDisposition',
                caption: lang.RECEIVER_DISPOSITION
            },
            {
                alignment: 'center',
                dataField: 'certificateNumber',
                caption: lang.CERTIFICATE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'preReleaseNumber',
                caption: lang.PRE_RELEASE_NUMBER
            }
        ]
        return columns;
    }
  
}

export default ViewTransactionsListController;
