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
import { NotificationService } from '../../../../common/notification/notification.service';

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

    constructor (workInstructionSpecificInstructionsListService: WorkInstructionSpecificInstructionsListService, angularDataService : AngularDataService, workInstructionDomain : WorkInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router, public notificationService: NotificationService) {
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
            console.log( 'onContentReady', e );
            if(self.specificListGridData().length === 0){
                this.domain.wiSpecInstLockState.lockedSn = 0;
                this.domain.wiSpecInstLockState.lockedByOther = false;
                this.domain.wiSpecInstLockState.recordLockStatusMessage = '';
            }
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions().specificInstructionsIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            console.log( 'onSelectionChanged', e );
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
            self.checkAndSubscribeToLock(self.domain.workInstructions().specificInstructions?.specInstSn);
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

    /**
     * Check and subscribe to specific instruction lock
     */
    private checkAndSubscribeToLock(specInstSn: number): void {
        if (!specInstSn || specInstSn <= 0) {
            this.domain.wiSpecInstLockState.lastCheckedLockSn = specInstSn;
            return;
        }

        if (specInstSn !== this.domain.wiSpecInstLockState.lastCheckedLockSn) {
            this.cleanupSpecInstSubscriptions();
            this.lockStatusCheckForSpecInst(specInstSn);
            this.domain.wiSpecInstLockState.lastCheckedLockSn = specInstSn;
        }
    }

    /**
     * Check lock status for specific instruction
     */
    private lockStatusCheckForSpecInst(specInstSn: number): void {
        const params = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       specInstSn,
            "moduleCode":   this.domain.wiSpecInstLockModuleCode
        };

        const isInLockedCache = this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers.includes(specInstSn+'');
        if(isInLockedCache){
            this.domain.wiSpecInstLockState.lockedSn = specInstSn;
            this.domain.wiSpecInstLockState.lockedByOther = true;
            const topic = this.domain.wiSpecInstLockModuleCode + specInstSn + this.userData.businessUnit;
            this.manageSubscriptionForSpecInst(topic);
            return;
        }
        this.angularDataService.recordLockStatus(params).pipe(map(response => response.body)).subscribe(
            (data: any) => {
                if (data) {
                    let warningMessage = '';
                    if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        warningMessage = this.generateRecordLockInfoMessage(data);
                        this.domain.wiSpecInstLockState.recordLockStatusMessage = warningMessage;

                        this.tipSharedService.messageDialogBoxService.show(
                            warningMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                        if (!this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers.includes(specInstSn+'')) {
                            this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers.push(specInstSn+'');
                        }
                    } else if (!data.isLocked) {
                        this.domain.clearSpecificInstructionLockState();
                    }

                    const topic = this.domain.wiSpecInstLockModuleCode + specInstSn + this.userData.businessUnit;
                    this.manageSubscriptionForSpecInst(topic);
                }
            }
        );
    }

    /**
     * Subscribe to WebSocket notifications
     */
    private manageSubscriptionForSpecInst(topic: string): void {
        if (!topic) {
            return;
        }

        let index = this.domain.wiSpecInstTopicSubscribers.findIndex(item => item.topic === topic);
        if (index != -1) {
            this.notificationService.unsubscribe(this.domain.wiSpecInstTopicSubscribers[index].topic, this.domain.wiSpecInstTopicSubscribers[index].scope);
            this.domain.wiSpecInstTopicSubscribers.splice(index, 1);
        }

        this.domain.wiSpecInstTopicSubscribers.push({ topic, scope: this });
        this.notificationService.subscribe(topic, this);
    }

    /**
     * Clean up all specific instruction subscriptions
     */
    private cleanupSpecInstSubscriptions(): void {
        while (this.domain.wiSpecInstTopicSubscribers.length > 0) {
            const sub = this.domain.wiSpecInstTopicSubscribers.pop();
            this.notificationService.unsubscribe(sub.topic, sub.scope);
        }
    }

    /**
     * Override base class notification handler to handle specific instruction notifications
     */
    onNotificationArrived(data: any, topic?: string, domain?: any): void {
        // Check if this is a specific instruction notification
        if (topic && topic.startsWith(this.domain.wiSpecInstLockModuleCode)) {
            try {
                if (data) {
                    const specInstSn = this.domain.workInstructions().specificInstructions?.specInstSn;

                    let warningMessage = '';
                    if (data.isLocked && data.lockedBy != this.userData.loginId) {
                        this.domain.wiSpecInstLockState.lockedSn = specInstSn;
                        this.domain.wiSpecInstLockState.lockedByOther = true;
                        warningMessage = this.generateRecordLockInfoMessage(data);
                        this.domain.wiSpecInstLockState.recordLockStatusMessage = warningMessage;

                        if (!this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers.includes(specInstSn+'')) {
                            this.domain.wiSpecInstLockState.lockedWorkOrdersByOthers.push(specInstSn+'');
                        }

                        this.domain.setScreenReadOnlyForSpecInst();
                        this.tipSharedService.messageDialogBoxService.show(
                            warningMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    }
                }
            } catch (error) {
                console.error('Error handling SI notification:', error);
            }
        } else {
            // Call base class for work order notifications
            super.onNotificationArrived(data, topic, domain || this.domain);
        }
    }

    navToSpecificInstructions(): void {
        const detailsState = this.domain.workInstructions().queryType === 'routing'
            ? "/app/workinstruction/workinstructionsteprelation/workinstructionstepspecificinstructions/workinstructionstepspecificinstructionsdata"
            : "/app/workinstruction/workordersteprelation/workorderstepspecificinstructions/workorderstepspecificinstructionsdata";
        this.navigate([detailsState], {});
    }
}
