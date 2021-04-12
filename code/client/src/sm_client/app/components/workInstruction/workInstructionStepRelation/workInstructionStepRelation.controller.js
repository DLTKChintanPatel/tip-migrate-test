// LINT_TAG 23745852F837E28BCEAC3717C361377DE9047885ACAFAB4FF1D6878A47C02F4A
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import GridController, { gridDoubleClick } from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';
import $log from 'hlog';
import { hideFirstPane, showFirstPane, hideSecondPane, showSecondPane } from '../../splitter/splitter';

class WorkInstructionStepRelationController extends WorkInstructionController {
    constructor ( dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService ) {
        super( dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService );
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        this.opListGridData = [];
        this.opListGridContainer = 'opListGridContainer';
        this.opListGridConfig = this.opListGridConfig(this);
        if (this.domain.workInstructions.opListGridData) {
            this.opListGridData = this.domain.workInstructions.opListGridData;
        }

        var self = this;
        $scope.$on('OP_STEP_CHANGED', function(event, arg) {
            self.opStepChanged();
        });

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.opStepListChanged();
        });

        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.opListGridData = [];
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
        this.$timeout = $timeout;
        if (!this.$state.previousState.name.includes("app.workinstruction.workinstructionsteprelation")) {
            this.firstPaneVisible = true;
            this.secondPaneVisible = true;
        }
    }

    opListGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOpListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && !self.domain.workInstructions.selectedOperationStepIndex) {
                e.component.selectRowsByIndexes(0);
                self.domain.workInstructions.selectedOperationStepIndex = 0;
                self.domain.workInstructions.selectedOperationStep = self.domain.workInstructions.opListGridData[0];
                this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep);
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions.selectedOperationStepIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.opListGridData.length > 0) {
                self.domain.workInstructions.selectedOperationStepIndex = self.domain.workInstructions.opListGridData.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedOperationStep = self.domain.workInstructions.opListGridData[self.domain.workInstructions.selectedOperationStepIndex];

                //clear out specific instructions domain
                //this.clearSpecificInstructionDomain();

                // this.getSpecificInstructionList(self.domain.workInstructions.selectedWo, self.domain.workInstructions.selectedOperationStep);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep, true);
                } else {
                    this.$timeout(() => {
                        this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep);
                    }, 302); // since double click count if diff between consecutive click is less than 300ms
                }
            }
        };
        return gridConfig;
    }

    opStepListChanged() {
        this.opListGridData = this.domain.workInstructions.opListGridData;
    }

    getOpListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "caption":      lang.HOST_IMPORT_DATE,
                "dataType":     'date',
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTING_NUMBER,
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
        ];
        return columns;
    }

    opStepChanged() {
        let dataGrid = getGridInstance( this.opListGridContainer );
        if (dataGrid && this.domain.workInstructions) {
            dataGrid.selectRowsByIndexes(this.domain.workInstructions.selectedOperationStepIndex );
        }
    }

    //navigation
    prevRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1 && this.domain.workInstructions.selectedOperationStepIndex > 0) {
            this.domain.workInstructions.selectedOperationStepIndex--;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    nextRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1 && this.domain.workInstructions.selectedOperationStepIndex < this.domain.workInstructions.opListGridData.length - 1) {
            this.domain.workInstructions.selectedOperationStepIndex++;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    firstRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1) {
            this.domain.workInstructions.selectedOperationStepIndex = 0;
            this.getSpecificInstructionList( this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    lastRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1) {
            this.domain.workInstructions.selectedOperationStepIndex = this.domain.workInstructions.opListGridData.length - 1;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    allowFirst() {
        let result = (this.domain.workInstructions.selectedOperationStepIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.workInstructions.selectedOperationStepIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.workInstructions.opListGridData ) {
            result =  (this.domain.workInstructions.selectedOperationStepIndex < (this.domain.workInstructions.opListGridData.length - 1) ? true : false);
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.workInstructions.opListGridData ) {
            result =  (this.domain.workInstructions.selectedOperationStepIndex < (this.domain.workInstructions.opListGridData.length - 1) ? true : false);
        }
        return result;
    }

    hideFirstPane() {
        if (!this.secondPaneVisible) {
            showSecondPane("workInstructionStepSplitter");
            this.secondPaneVisible = true;
        }
        hideFirstPane("workInstructionStepSplitter");
        this.firstPaneVisible = false;
    }

    showBothPane() {
        if (!this.firstPaneVisible) {
            showFirstPane("workInstructionStepSplitter");
            this.firstPaneVisible = true;
        } else if (!this.secondPaneVisible) {
            showSecondPane("workInstructionStepSplitter");
            this.secondPaneVisible = true;
        }
    }

    hideSecondPane() {
        if (!this.firstPaneVisible) {
            showFirstPane("workInstructionStepSplitter");
            this.firstPaneVisible = true;
        }
        hideSecondPane("workInstructionStepSplitter");
        this.secondPaneVisible = false;
    }
}

export default WorkInstructionStepRelationController;