// LINT_TAG 2230746715FA028C1476A2A3420471959583BDD6C7D9F3ABF59E4BC94E6A5B8E
'use strict';
import WorkInstructionSpecificInstructionsController from '../workInstructionSpecificInstructions.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../../grid/grid.controller';
import $log from 'hlog';

class WorkInstructionSpecificInstructionsListController extends WorkInstructionSpecificInstructionsController {
    constructor ( dataService, workinstructiondomain, workInstructionSpecificInstructionsListservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionSpecificInstructionsListservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.specificListGridData = [];
        this.specificListGridContainer = 'specificListGridContainer';
        this.specificListGridConfig = this.specificListGridConfig(this);
        if (this.domain.workInstructions.specificInstructionList) {
            this.specificListGridData = this.domain.workInstructions.specificInstructionList;
        }

        var self = this;
        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.specificListGridData = [];
        });

        $scope.$on('SPECIFIC_INSTRUCTION_CHANGED', function(event, arg) {
            self.changeSeletedRow();
        });

        $scope.$on('OP_STEP_CHANGED', function(event, arg) {
            if (self.domain.workInstructions.specificInstructionList) {
                self.specificListGridData = self.domain.workInstructions.specificInstructionList;
                self.changeSeletedRow();
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.SPECIFIC_INSTRUCTION_LIST_CHANGED, () => {
            if (this.domain.workInstructions.specificInstructionList) {
                this.specificListGridData = this.domain.workInstructions.specificInstructionList;
                this.changeSeletedRow();
            }
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( " tip:logout" );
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

        $("#workInstructionSpecificInstructions").addClass("active");
        // $scope.$on('REFRESHED_SPECIFIC_INSTRUCTION_LIST', (event, arg) => {
        //     this.specificListGridData = this.domain.workInstructions.specificInstructionList;
        // });
    }

    specificListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSpecificListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = "100%";
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions.specificInstructionsIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.recordEdited != true && self.specificListGridData.length > 0) {
                if (!self.domain.workInstructions.specificInstructionList || self.domain.workInstructions.specificInstructionList.length == 0) {
                    self.domain.workInstructions.specificInstructionList = self.specificListGridData;
                }
                self.domain.workInstructions.specificInstructionsIndex = self.domain.workInstructions.specificInstructionList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.specificInstructions = self.domain.workInstructions.specificInstructionList[self.domain.workInstructions.specificInstructionsIndex];
                self.domain.workInstructions.specificInstructionsHeader = angular.copy(self.domain.workInstructions.specificInstructions);
                self.getInstructionText();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.navToSpecificInstructions();
            }
        };
        return gridConfig;
    }

    getSpecificListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE,
                "cssClass":  'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER
            },
        ];
        return columns;
    }

    changeSeletedRow() {
        if (this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
            let dataGrid = getGridInstance(this.specificListGridContainer);
            if (this.domain.workInstructions.specificInstructionList.length > 0 ) {
                if (!this.domain.workInstructions || !this.domain.workInstructions.specificInstructionsHeader || this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                    this.domain.workInstructions.recordEdited = false;
                    dataGrid.selectRows(this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex], false);
                    this.domain.workInstructions.specificInstructions = this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex];
                    this.domain.workInstructions.specificInstructionsHeader = angular.copy(this.domain.workInstructions.specificInstructions);
                    this.getInstructionText();
                }
            }
        }
    }
}

export default WorkInstructionSpecificInstructionsListController;