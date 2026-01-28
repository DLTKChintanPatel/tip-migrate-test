'use strict';
import BaseComponentController from '../../../baseComponent.controller';
import { Component, OnDestroy, OnInit, signal, viewChild, ChangeDetectionStrategy } from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    specificListGridData = signal<any[]>([]);
    specificListGridConfig = signal<any>(null);

    specificListGridComponent = viewChild.required<GridComponent>('specificListGridComponent');

    constructor (workInstructionSpecificInstructionsListService: WorkInstructionSpecificInstructionsListService, angularDataService : AngularDataService, workInstructionDomain : WorkInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super( 'WorkInstructionSpecificInstructionsList', angularDataService, navigationService, workInstructionDomain, tipSharedService, router);

        this.domain = workInstructionDomain;

        this.specificListGridData.set([]);
        this.specificListGridContainer = 'specificListGridContainer';
        this.specificListGridGenericName = 'specificListGridGenericName';

        this.specificListGridConfig.set(this.getSpecificListGridConfig(this));
        if (this.domain.workInstructions().specificInstructionList) {
            this.specificListGridData.set(this.domain.workInstructions().specificInstructionList);
        }

        this.subscribeToEventQueueService(this.domain, 'WORK_INSTRUCTIONS_CLEARED', () => {
            this.specificListGridData.set([]);
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_LIST_GRID_DATA_CLEARED', () => {
            this.specificListGridData.set([]);
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_CHANGED', () => {
            this.changeSeletedRow();
        });

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_CHANGED', () => {
            if (this.domain.workInstructions().specificInstructionList) {
                this.specificListGridData.set(this.domain.workInstructions().specificInstructionList);
                this.changeSeletedRow();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'SPECIFIC_INSTRUCTION_LIST_CHANGED', () => {
            if (this.domain.workInstructions().specificInstructionList) {
                this.specificListGridData.set(this.domain.workInstructions().specificInstructionList);
                this.changeSeletedRow();
            }
        });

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
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions().specificInstructionsIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if (self.domain.recordEdited() != true && self.specificListGridData().length > 0) {
                if (!self.domain.workInstructions().specificInstructionList || self.domain.workInstructions().specificInstructionList.length == 0) {
                    self.domain.workInstructions.update(wi => {
                        wi.specificInstructionList = self.specificListGridData();
                        return wi;
                    });
                }
                self.domain.workInstructions.update(wi => {
                    wi.specificInstructionsIndex = self.domain.workInstructions().specificInstructionList.indexOf(e.selectedRowsData[0]);
                    wi.specificInstructions = self.domain.workInstructions().specificInstructionList[self.domain.workInstructions().specificInstructionsIndex];
                    wi.specificInstructionsHeader = lodash.cloneDeep(self.domain.workInstructions().specificInstructions);
                    return wi;
                });
                self.getInstructionText();
            }
        };
        gridConfig.onRowClick = ( e ) => {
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
        if (this.domain.workInstructions().specificInstructionsHeader && this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk != 0) {
            let dataGrid =  this.specificListGridComponent().getGridInstance();
            if (this.domain.workInstructions().specificInstructionList.length > 0 ) {
                if (!this.domain.workInstructions() || !this.domain.workInstructions().specificInstructionsHeader || this.domain.workInstructions().specificInstructionsHeader.snSpecInstructionsPk != 0) {
                    this.domain.workInstructions.update(wi => {
                        wi.recordEdited = false;
                        wi.specificInstructions = this.domain.workInstructions().specificInstructionList[this.domain.workInstructions().specificInstructionsIndex];
                        wi.specificInstructionsHeader = lodash.cloneDeep(this.domain.workInstructions().specificInstructions);
                        return wi;
                    });
                    dataGrid.selectRows([this.domain.workInstructions().specificInstructions], false);
                    this.getInstructionText();
                }
            }
        }
    }

    getInstructionText() {
        if (this.domain.workInstructions().specificInstructions && this.domain.workInstructions().specificInstructions.specInstMtsn) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.domain.workInstructions().specificInstructions.specInstMtsn,
                "businessUnit": this.domain.workInstructions().specificInstructions.businessUnit
            };

            if (memoTextReqDto.mtsn && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.angularDataService.getMemo(memoTextReqDto).pipe(map(response => response.body))
                    .subscribe(data => {
                        if (data && !this.isNullOrEmpty(data.memoHtml)) {
                            data.memoHtml = this.removeDeleteButtonFromSpecInst(data.memoHtml);
                            this.domain.workInstructions.update(wi => {
                                wi.recordEdited = false;
                                wi.specificInstructionsText = data.memoHtml;
                                wi.specificInstructionsHeaderText = lodash.cloneDeep(wi.specificInstructionsText);
                                return wi;
                            });
                        }
                    });
            } else {
                this.domain.workInstructions.update(wi => {
                    wi.recordEdited = false;
                    wi.specificInstructionsText = "";
                    wi.specificInstructionsHeaderText = "";
                    return wi;
                });
            }
        }
    }

    navToSpecificInstructions(): void {
        const detailsState = this.domain.workInstructions().queryType === 'routing'
            ? "/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata"
            : "/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata";
        this.navigate([detailsState], {});
    }
}
