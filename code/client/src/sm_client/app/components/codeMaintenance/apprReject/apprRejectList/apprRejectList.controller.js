// LINT_TAG A33BD9DFE37EAC06A7A93DF46F029B899A89BBE6129D6E46C3EDC48BFAB10131
'use strict';
import $log from 'hlog';
import ApprRejectController from '../apprReject.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class ApprRejectListController extends ApprRejectController {
    constructor(apprRejectListService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, $location, $timeout, apprrejectservice, messageDialogBoxService) {
        super(apprRejectListService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.apprRejectListService = apprRejectListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.apprRejectService = apprrejectservice;
        this.domain = apprrejectdomain;

        this.gridListContainer = this.enums.APPR_REJECT_GRID_CONTAINER;
        this.gridListGenericName = this.enums.APPR_REJECT_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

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
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
                            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                            self.updateGridRow();
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    self.updateGridRow();
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                self.domain.currentSelectedRecord = e.data;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "caption":   lang.APPROVAL_REJECTION_REASON
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            lang.APPLIES_TO_CH,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDm',
                "caption":            lang.APPLIES_TO_DM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDm == 'T' || data.appliesToDm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}

export default ApprRejectListController;
