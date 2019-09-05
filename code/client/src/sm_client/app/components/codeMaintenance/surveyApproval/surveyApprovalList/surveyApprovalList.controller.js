// LINT_TAG EE257E6D9777289C1453F1060AA4952FA08671FA6B2800F1745851A6DAC7532B
'use strict';
import $log from 'hlog';
import SurveyApprovalController from '../surveyApproval.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class SurveyApprovalListController extends SurveyApprovalController {
    constructor(surveyApprovalListService, dataService, $state, surveyapprovaldomain, $stateParams, $q, $scope, $location, $timeout, surveyapprovalservice) {
        super(surveyApprovalListService, dataService, $state, surveyapprovaldomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.surveyApprovalListService = surveyApprovalListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.surveyApprovalService = surveyapprovalservice;
        this.domain = surveyapprovaldomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                self.domain.currentSelectedRecord = e.data;
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'appClass',
                "caption":      lang.SURVEY_APPROVAL_CLASS
            },
            {
                "alignment": 'center',
                "dataField": 'appDescription',
                "caption":   lang.DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                // cellTemplate: (container, options) => {
                //     if(options.data.revisedBy) {
                //         container.append(`${options.data.revisedBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            }
        ];
        return columns;
    }
}

export default SurveyApprovalListController;
