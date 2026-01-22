'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { WorkInstructionSpecificInstructionsListService } from "./workInstructionSpecificInstructionsList.service"
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { WorkInstructionDomain } from "../../workInstruction.domain";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import * as lodash from 'lodash';

@Component({
	selector: 'work-instruction-specific-instructions-list',
    templateUrl: './workInstructionSpecificInstructionsList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        GridModule
    ]
})
export class WorkInstructionSpecificInstructionsListComponent extends BaseComponentController {

    domain: WorkInstructionDomain;
    specificListGridContainer: string;
    specificListGridGenericName: string;
    specificListGridData: any[];
    specificListGridConfig: any;

    @ViewChild('specificListGridComponent') specificListGridComponent: GridComponent;

    constructor (workInstructionSpecificInstructionsListService: WorkInstructionSpecificInstructionsListService, angularDataService : AngularDataService, workInstructionDomain : WorkInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super( 'WorkInstructionSpecificInstructionsList', angularDataService, navigationService, workInstructionDomain, tipSharedService, router);

        this.domain = workInstructionDomain;

        this.specificListGridData = [];
        this.specificListGridContainer = 'specificListGridContainer';
        this.specificListGridGenericName = 'specificListGridGenericName';

        this.specificListGridConfig = this.getSpecificListGridConfig(this);
        if (this.domain.workInstructions.specificInstructionList) {
            this.specificListGridData = this.domain.workInstructions.specificInstructionList;
        }

        this.subscribeToEventQueueService(this.domain, 'WORK_INSTRUCTIONS_CLEARED', () => {
            this.specificListGridData = [];
        });
        
        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_LIST_GRID_DATA_CLEARED', () => {
            this.specificListGridData = [];
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_CHANGED', () => {
            this.changeSeletedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_CHANGED', () => {
            if (this.domain.workInstructions.specificInstructionList) {
                this.specificListGridData = this.domain.workInstructions.specificInstructionList;
                this.changeSeletedRow();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_LIST_CHANGED', () => {
            if (this.domain.workInstructions.specificInstructionList) {
                this.specificListGridData = this.domain.workInstructions.specificInstructionList;
                this.changeSeletedRow();
            }
        });

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( " tip:logout" );
        //     self.removeOrAddListeners( false );
        //     var doLogout = self.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         self.logout( true );
        //     } else {
        //         self.springlogout();
        //     }
        // } );

        $("#workInstructionSpecificInstructions").addClass("active");

    }

    getSpecificListGridConfig (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.specificListGridContainer);
        gridConfig.columns = this.getSpecificListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = "500";
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions.specificInstructionsIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (self.recordEdited != true && self.specificListGridData.length > 0) {
                if (!self.domain.workInstructions.specificInstructionList || self.domain.workInstructions.specificInstructionList.length == 0) {
                    self.domain.workInstructions.specificInstructionList = self.specificListGridData;
                }
                self.domain.workInstructions.specificInstructionsIndex = self.domain.workInstructions.specificInstructionList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.specificInstructions = self.domain.workInstructions.specificInstructionList[self.domain.workInstructions.specificInstructionsIndex];
                self.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(self.domain.workInstructions.specificInstructions);
                self.getInstructionText();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.navToSpecificInstructions();
            }
        };
        return gridConfig;
    }

    getSpecificListGridColumns(lang) {
        let columns: Array<TipGridColumn>  = [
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
            {
                "alignment": 'center',
                "dataField": 'specInstSn',
                "caption":   lang.SEQUENCE_NUMBER
            }
        ];
        return columns;
    }

    changeSeletedRow() {
        if (this.domain.workInstructions.specificInstructionsHeader && this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
            let dataGrid =  this.specificListGridComponent.getGridInstance();
            if (this.domain.workInstructions.specificInstructionList.length > 0 ) {
                if (!this.domain.workInstructions || !this.domain.workInstructions.specificInstructionsHeader || this.domain.workInstructions.specificInstructionsHeader.snSpecInstructionsPk != 0) {
                    this.domain.workInstructions.recordEdited = false;
                    this.domain.workInstructions.specificInstructions = this.domain.workInstructions.specificInstructionList[this.domain.workInstructions.specificInstructionsIndex];
                    this.domain.workInstructions.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions.specificInstructions);
                    dataGrid.selectRows([this.domain.workInstructions.specificInstructions], false);
                    this.getInstructionText();
                }
            }
        }
    }

    getInstructionText() {
        if (this.domain.workInstructions.specificInstructions && this.domain.workInstructions.specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions.specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions.specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            this.domain.workInstructions.recordEdited = false;
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.specificInstructionsText = data.memoHtml;
                            this.domain.workInstructions.specificInstructionsHeaderText = lodash.cloneDeep(this.domain.workInstructions.specificInstructionsText);
                        }
                    });
            } else {
                this.domain.workInstructions.recordEdited = false;
                this.domain.workInstructions.specificInstructionsText = "";
                this.domain.workInstructions.specificInstructionsHeaderText = "";
            }
        }
    }

    navToSpecificInstructions(): void {
        const detailsState = this.domain.workInstructions.queryType === 'routing'
            ? "/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata"
            : "/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata";
        this.navigate([detailsState], {});
    }
}
