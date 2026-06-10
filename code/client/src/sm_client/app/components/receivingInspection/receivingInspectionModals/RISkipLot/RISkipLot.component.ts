'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, input, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ReceivingInspection } from '../../receivingInspection.component';
import { TipUiSortableComponent, TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { RIIdentificationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model';
import { map } from 'rxjs/operators';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import * as lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { RITransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model';
import { RITraceability } from '../RITraceability/RITraceability.component';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';

@Component({
    selector: 'ri-skip-lot-modal',
    templateUrl: './RISkipLot.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipQaUiSignalComponent,
        TipAttachmentBarComponent,
        TipUiSortableComponent,
        TipInfoDrilldownComponent,
        RITraceability
    ]
})
export class RISkipLot extends ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit {
    fieldReadOnly = input<boolean>();
    parentScope = input<ReceivingInspection>();
    messageDialogBoxService: MessageDialogBoxService;
    inspectorsRemarksSettings: TipAttachmentSettings;
    misc: any;
    attachmentGrp: number;
    sortableOptionsCriticalView: TipUiSortableOptions;
    receiving: boolean;
    remarkWarned: boolean;
    printWarned: boolean;
    resultText: string;
    refreshDataSource = signal<number>(0);

    riSkipLotModal = viewChild.required<ElementRef>('riSkipLotModal');
    inspectorRemarks = viewChild.required<TipAttachmentBarComponent>("inspectorRemarks");

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownSignal = viewChild(TipInfoDrilldownComponent);

    riTraceability = new LazyLoadedChildHelper<RITraceability>();
    riTraceabilitySignal = viewChild(RITraceability);

    constructor(public domain: ReceivingInspectionProcessDomain,
        public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public navigationService: NavigationService, router: Router) {
		super('RISkipLot', receivingInspectionService, domain, notificationService, tipSharedService, false, router);

        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        effect(() => {
            const element = this.infoDrillDownSignal();
            if (element) {
                this.infoDrillDown.componentSetter(element);
            }
        });

        effect(() => {
            const element = this.riTraceabilitySignal();
            if (element) {
                this.riTraceability.componentSetter(element);
            }
        });
    }

    ngOnInit(): void {
        this.inspectorsRemarksSettings = {
            "isViewOnly":          this.fieldReadOnly(),
            "moduleType":          "RI",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false,
        };

        this.misc = {};
        this.misc.labelPrint = false;

        this.subscribeToEventQueueService(this.domain, 'RECEIVING_INSPECTION_SKIPLOT_LAYOUT', () => {
            this.getDefaultUIConfig();
            this.assignUILayoutDataSources(this.criticalView());
        });

    }
    
    ngAfterViewInit(): void {
        this.initializeUILayout();
    }

    ngOnDestroy(): void {
        if (this.domain.skipLotModalResolve) {
            this.domain.skipLotModalResolve({ action: 'cancel' });
            this.domain.skipLotModalResolve = null;
        }
        super.onDestroy();
    }

    inspectorsRemarksSaveEvent(attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
        this.valueChanged();
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsCriticalView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView().map( (i) => {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                            //TODO: declared in RiIdentficaition, suspect no use. Need verification
                            // self.updateRIIdentification(self);
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
            }
        };
        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
        }
    }

    getLocalDates() {
        if (this.domain.skipMaster && this.domain.skipMaster.lastSkipDate) {
            this.misc.lastSkipDate = new Date(this.domain.skipMaster.lastSkipDate);
        } else {
            this.misc.lastSkipDate = null;
        }
        if (this.domain.skipMaster && this.domain.skipMaster.lastInspection) {
            this.misc.lastInspection = new Date(this.domain.skipMaster.lastInspection);
        } else {
            this.misc.lastInspection = null;
        }
    }

    initializeUILayout() {
        this.remarkWarned = false;
        this.printWarned = false;
        this.getLocalDates();

        if (this.objectIsEmpty(this.domain.modifiedRiIdentRec) && !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            let params: RIIdentificationRequestDTO = {};
            params.risn = this.domain.currentSelectedRI.risn;
            params.businessUnit = this.userData.businessUnit;
            this.tipSharedService.angularDataService.getRIIdent(params).pipe(map(response => response.body)).subscribe(data => {
                
                // TODO: Fix hlog usage - $log.info("getRIIdent results: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.riRecord.dateInsp = dateToFrmtDateDetailedWithoutAmPm(data.riRecord.dateInsp);
                    this.domain.riIdentRec = data;
                    if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                        this.domain.riIdentRec.calculatedShelfLifeExpirationDate = dateToFrmtDateDetailedWithoutAmPm(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                    }
                    this.domain.modifiedRiIdentRec = lodash.cloneDeep(this.domain.riIdentRec);
                    this.initializeUILayout();
                }
            });
        } else {
            this.getDefaultUIConfig();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.criticalView());
        }
    }

    getDefaultUIConfig() {
        this.criticalView.set([
            {
                "id":                      "partNumber",
                "elementType":             "input",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "partNumber",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "partRevision",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "maxlength":               20,
                "isValidationIconVisible": false
            },
            {
                "id":                      "supplier",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "maxlength":               255,
                "bindValue":               "supplier",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEvent":     this.supplierDrillDownOpen.bind(this)
            },
            {
                "id":                      "siteCode",
                "elementType":             "input",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "siteCode",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "manufacturer",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "skipFrequency",
                "elementType":             "number",
                "displayLabelID":          "SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.skipMaster,
                "bindValue":               "skipFrequency",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lotsSkipped",
                "elementType":             "number",
                "displayLabelID":          "SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.skipMaster,
                "bindValue":               "lotsSkipped",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lastSkipDate",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_LAST_SKIP",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.misc,
                "bindValue":               "lastSkipDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "lastInspection",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_LAST_INSPECT",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.misc,
                "bindValue":               "lastInspection",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "printLabels",
                "elementType":             "uicheckbox",
                "displayLabelID":          "PRINT_LABELS",
                "isVisible":               this.domain.riSetup.labelSn > 0 && this.userData.businessUnitObj.printCsvLblFile == "C",
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.misc,
                "bindValue":               "labelPrint",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
    ]);
    }

    hideModal() {
        hideModal(this.riSkipLotModal().nativeElement);
    }

    clickContinue() {
        hideModal(this.riSkipLotModal().nativeElement);
        if (this.domain.skipLotModalResolve) {
            this.domain.skipLotModalResolve({ action: 'continue' });
            this.domain.skipLotModalResolve = null;
        }
    }

    clickSkip() {
        let params: any = {};
        params.inspectorMemoText = this.resultText ? this.resultText.trim() : "";
        params.lotResultText = this.resultText ? this.resultText.trim() : "";
        params.inspectorMemoChanged = false;

        if (this.resultText != this.domain.riIdentRec.riRecord.resultText) {
            params.inspectorMemoChanged = true;
        }

        params.attachmentGrp = this.attachmentGrp;
        params.printLabels = this.misc.labelPrint;
        // Added Server side validation to be consiatant with validation on other places in RI
        // if (this.domain.riSetup.reqInspectorAttach == "T" && (!this.attachmentGrp || this.attachmentGrp == 0)) {
        //     this.warningMessage = this.lang().REQ_ONE_ATTACHMENT;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // } else if (this.domain.riSetup.reqInspectorRemarks == "P" && !params.lotResultText) {
        //     this.warningMessage = this.lang().INSPECT_REMARKS_HARD;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     return;
        // } else if (this.domain.riSetup.reqInspectorRemarks == "M" && !params.lotResultText && !this.remarkWarned) {
        //     this.warningMessage = this.lang().INSPECT_REMARKS_SOFT;
        //     this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
        //         if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //             this.remarkWarned = true;
        //             this.clickSkip();
        //         }
        //     });
        //     return;
        // }
        if (this.misc.labelPrint) {
            if (this.domain.riSetup.prmptBfLblPrint == "T" && !this.printWarned) {
                this.warningMessage = this.lang().PRINT_A_LABEL; // Not sure if this is correct meesage but INSPECT_REMARKS_SOFT is definately a wrong one
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(clickedButton => {
                    if (clickedButton == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printWarned = true;
                    } else {
                        this.misc.labelPrint = false;
                        this.printWarned = false;
                    }
                    this.clickSkip();
                });
                return;
            }
        }

        this.parentScope().doSkipLot(params, false)
            .then(result => {
                // Only resolve modal here
                if (this.domain.skipLotModalResolve) {
                    this.domain.skipLotModalResolve({ action: 'skip' });
                    this.domain.skipLotModalResolve = null;
                }
            })

    }

    openRITraceabilityModal() {
        this.riTraceability.loadComponent().then(element => {
            element.openRITraceabilityModal(false, this.domain);
        })
    }

    updateTransactList(data) {
        this.transactList = lodash.cloneDeep(data);
        this.saveRITransactList(false).then((res: RITransactListRequestDTO) => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            this.riTraceability.unloadComponent();
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                this.riTraceability.unloadComponent();
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.riTraceability.unloadComponent();
            }
        });
    }

    canAddOrRemoveTraceability() {
        return (this.isSerialized() || this.isTraceControlled()) && this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length;
    }

    openRISkipLotModal() {
        showModal(this.riSkipLotModal().nativeElement);
        this.initializeUILayout();
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.supplier, this.lang().SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER);
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRI.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element =>{
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    updateDmWhereUsedList(): void {
        const settings = this.inspectorRemarks().settings();
        this.inspectorsRemarksSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.attachmentGrp
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.inspectorsRemarksSettings],
            this.inspectorRemarks().attachmentService,
            this.inspectorRemarks().lang()
        );
    }
}
