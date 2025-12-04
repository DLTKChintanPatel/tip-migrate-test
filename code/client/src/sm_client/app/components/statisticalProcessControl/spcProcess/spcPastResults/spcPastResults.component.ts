'use strict';
import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal, computed } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { CalineDListDTO } from 'src/sm_client/app/common/dataservice/dto/calineDListDTO.model';
import { SpcPointDTO } from 'src/sm_client/app/common/dataservice/dto/spcPointDTO.model';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../utils/dateUtils';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { firstValueFrom } from '../../../../utils/observableUtils';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { SpcPastResultsDomain } from './spcPastResults.domain';
import { SpcPastResultsService } from './spcPastResults.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SpcSubgroupDTO } from 'src/sm_client/app/common/dataservice/dto/spcSubgroupDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'spc-past-results',
    templateUrl: './spcPastResults.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule
    ],
})
export class SpcPastResultsComponent extends BaseComponentController implements OnInit, OnDestroy {
    spcPastResultsService: SpcPastResultsService;
    angularDataService: AngularDataService;
    domain: SpcPastResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    spcPartResultsCaTypeGridContainer: string;
    tipSharedService : TipSharedService;
    spcPartResultGridComponent = viewChild.required<GridComponent>('spcPartResultGridComponent');
    setup: any;

    // Signal properties for grid
    caTypeListGridConfig = signal<TipGridConfig<any> | null>(null);
    caTypeListGridData = signal<CaType[]>([]);

    // Signal properties for navigation state
    gridDataResults = signal<any[]>([]);
    currentRecordIndex = signal<number>(0);

    // Signal properties for Create CA button state
    caPwadminAllowDocumentCreation = signal<string>('F');
    sessionAvailable = signal<boolean>(false);
    readOnly = signal<boolean>(false);

    // Computed signals for button states
    allowPrevRecord = computed(() =>
        this.gridDataResults().length > 1 && this.currentRecordIndex() > 0
    );
    allowNextRecord = computed(() =>
        this.gridDataResults().length > 1 && this.currentRecordIndex() < this.gridDataResults().length - 1
    );
    allowFirstRecord = computed(() =>
        this.gridDataResults().length > 1 && this.currentRecordIndex() > 0
    );
    allowLastRecord = computed(() =>
        this.gridDataResults().length > 1 && this.currentRecordIndex() < this.gridDataResults().length - 1
    );

    // Computed signal for Create CA button disabled state
    createCaButtonDisabled = computed(() =>
        this.caPwadminAllowDocumentCreation() !== 'T' || !this.sessionAvailable() || this.readOnly()
    );

    constructor(spcPastResultsService : SpcPastResultsService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, router: Router, private cdr: ChangeDetectorRef){
        super("spcPastResults", angularDataService, navigationService, spcPastResultsDomain,  tipSharedService, router);
        
        this.spcPastResultsService = spcPastResultsService;
        this.angularDataService = angularDataService;
        this.domain = spcPastResultsDomain;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.spcPartResultsCaTypeGridContainer = "spcPartResultsCaTypeGridContainer";
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        if (!this.angularDataService.getCaReturning() && !this.tipSharedService.stateInfoService.getPreviousState().includes("/app/statisticalprocesscontrol/spcpastresults")) {
            this.domain.clear();
        }
        super.activate();

        setTimeout(() => {
            this.angularDataService.setCaReturning(false);
        }, 0);

        this.domain.readOnly = !this.userData.menuAccessMap.SPCfrmSpcPastResults302 || this.userData.menuAccessMap.SPCfrmSpcPastResults302.accessType !== 'E' || this.userData.businessUnitObj.buIsMasterBu !== 'F';
        this.readOnly.set(this.domain.readOnly);
        // TODO: Fix hlog usage - $log.info("SpcPastResults:", this);
        if (!this.vari) {
            this.initLanguage();
        }

        if (this.vari) {
            this.caTypeListGridConfig.set(this.getCaTypeListGridConfigs());
            this.cdr.markForCheck();
        } else {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.caTypeListGridConfig.set(this.getCaTypeListGridConfigs());
                this.cdr.markForCheck();
            });
        }

        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
            self.cdr.markForCheck();
        });

        this.getPwadmin();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();

        // Initialize signals from domain
        if (this.domain.gridDataResults) {
            this.gridDataResults.set(this.domain.gridDataResults);
        }
        if (this.domain.currentRecordIndex !== undefined) {
            this.currentRecordIndex.set(this.domain.currentRecordIndex);
        }

        // Initialize sessionAvailable signal based on currentSelectedRecord
        if (this.domain.currentSelectedRecord &&
            !(Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object)) {
            this.sessionAvailable.set(true);
        } else {
            this.sessionAvailable.set(false);
        }

        // Subscribe to domain events to sync signals
        this.subscribeToEventQueueService(this.domain, 'SPC_PAST_RESULTS_RECORD_CHANGED', () => {
            if (this.domain.gridDataResults) {
                this.gridDataResults.set(this.domain.gridDataResults);
            }
            if (this.domain.currentRecordIndex !== undefined) {
                this.currentRecordIndex.set(this.domain.currentRecordIndex);
            }
            // Sync sessionAvailable when record changes
            if (this.domain.currentSelectedRecord &&
                !(Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object)) {
                this.sessionAvailable.set(true);
            } else {
                this.sessionAvailable.set(false);
            }
            this.cdr.markForCheck();
        });

        this.cdr.markForCheck();
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.spcPastResultsService.getCaPwAdmin(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('get pwadmin: ', data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.caPwadmin = data.caPwadmin;
                this.caPwadminAllowDocumentCreation.set(data.caPwadmin?.allowDocumentCreation || 'F');
            }
        });
    }

    prevRecord() {
        if (this.allowPrevRecord()) {
            this.domain.currentRecordIndex--;
            this.currentRecordIndex.set(this.domain.currentRecordIndex);
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.allowNextRecord()) {
            this.domain.currentRecordIndex++;
            this.currentRecordIndex.set(this.domain.currentRecordIndex);
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.allowFirstRecord()) {
            this.domain.currentRecordIndex = 0;
            this.currentRecordIndex.set(0);
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.allowLastRecord()) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.currentRecordIndex.set(this.domain.currentRecordIndex);
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        if (Object.keys(this.domain.currentSelectedRecord).length === 0 && this.domain.currentSelectedRecord.constructor === Object) {
            this.domain.sessionAvailable = false;
            this.sessionAvailable.set(false);
        } else {
            this.domain.sessionAvailable = true;
            this.sessionAvailable.set(true);
        }
        this.domain.dispatchEvent('SPC_PAST_RESULTS_RECORD_CHANGED');
    }

    createCa() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.spcPastResultsService.getCaTypesListForSpc(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.caTypeListGridData.set(data.caTypes);
                this.cdr.markForCheck();
                if (this.caTypeListGridData().length > 1) {
                    //angular.element('#caTypeModal').modal('show');
                    showModal("#caTypeModal");
                } else if (this.caTypeListGridData().length == 1) {
                    this.createCaWithCaType(this.caTypeListGridData()[0]);
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_TYPES_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    selectedCaType() {
        let rows = this.spcPartResultGridComponent().getGridInstance().getSelectedRowsData();
        if (rows.length > 0) {
            this.createCaWithCaType(rows[0]);
        }
    }

    getSetup() {
        if (!this.setup) {
            let params = { "businessUnit": this.userData.businessUnit };
            return firstValueFrom(this.angularDataService.getSpcSetup(params).pipe(map(response => response.body ))).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else if (data.spcSetupList.length > 0) {
                    this.setup = data.spcSetupList[0];
                    return true;
                } else {
                    this.messageDialogBoxService.show(this.vari[0].NO_SPC_SETUP_AVAILABLE, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
            });
        } else {
            return Promise.resolve(true);
        }
    }

    createCaWithCaType(caType) {
        this.getSetup().then(() => {
            let params_ = {
                "partNumber":   this.domain.currentSelectedRecord.partNumber,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.angularDataService.getItemMaster(params_).pipe(map(response => response.body )).subscribe(data => {
                let itemMaster = data.itemMaster;
                if (!itemMaster) {
                    itemMaster = {};
                }
                let workOrderPromise;
                if (this.domain.currentSelectedRecord.workOrder) {
                    let params__ = {
                        "workOrder":    this.domain.currentSelectedRecord.workOrder,
                        "businessUnit": this.domain.currentSelectedRecord.businessUnit
                    };
                    workOrderPromise = firstValueFrom(this.angularDataService.getWorkOrder(params__).pipe(map(response => response.body)));
                } else {
                    workOrderPromise = Promise.resolve({ "data": { "workOrder": null } });
                }
                workOrderPromise.then(data => {
                    let workOrder = data.workOrder;
                    let params = {
                        "loginId":                 this.userData.loginId,
                        "isCaCreating":            true,
                        "isCaUpdating":            false,
                        "isCaDeleting":            false,
                        "userAcceptedAllWarnings": true,
                        "businessUnit":            this.userData.businessUnit,
                        "correct":                 {
                            "caType":            caType.type,
                            "caStatus":          'NEW',
                            "caPn":              this.domain.currentSelectedRecord.partNumber,
                            "caPnRev":           this.domain.currentSelectedRecord.partRevision,
                            "workOrder":         this.domain.currentSelectedRecord.workOrder,
                            "workCenter":        this.domain.currentSelectedRecord.workCenter,
                            "caCommodity":       itemMaster.commRefNum,
                            "caBuyer":           itemMaster.partBuyer,
                            "planner":           itemMaster.partPlanner,
                            "caDrawNum":         itemMaster.drawingNumber,
                            "productGroup":      itemMaster.prodGroup,
                            "productSubgroup":   itemMaster.productSubgroup,
                            "caPartCriticality": itemMaster.partCriticalityCode,
                            "factoryCode":       itemMaster.factoryCode,
                            "caProject":         workOrder ? workOrder.project : null,
                            "fracasIdentifier":  workOrder ? workOrder.fracasIdentifier : null,
                            "workSupervisor":    workOrder ? workOrder.workSupervisor : null,
                            "modLinkFrom":       'SPC',
                            "modLinkSn":         this.domain.currentSelectedRecord.sessionSn,
                            // mslLevel: itemMaster.mslLevel,
                            // partStdCost: itemMaster.partStdCost,
                            // partDescription: itemMaster.partDesc,
                            "businessUnit":        this.userData.businessUnit,
                            "typeRev":             caType.typeRev,
                            "caSupplier":          this.userData.restrictSupplier,
                            "siteCode":            this.userData.restrictSupplierSite,
                        },
                        "followupText":         '',
                        "effectivenessText":    '',
                        "dateExtendedComments": ''
                    };
                    this.spcPastResultsService.saveCaIdentification(params).subscribe(data => {
                        if (!data.isSuccess && data.message) {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.handleCreatedCaRecord(data.caRecord, caType);
                        }
                    });
                });
            });
        });
    }

    getNextDateInRange (caRecord, caType) {
        if (caType.containment == 'T') {
            if (caType.defaultContainDays) {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "indexDate":    caRecord.caExtension ? caRecord.caExtension : dateToFrmtDate(caRecord.caDateCreat),
                    "offset":       caType.defaultContainDays
                };
                return firstValueFrom(this.angularDataService.getNextDateInRange(params).pipe(map(response => response.body ))).then(data => {
                    return data.nextDateInRange;
                });
            } else {
                return Promise.resolve(dateToFrmtDate(new Date()));
            }
        } else {
            return Promise.resolve(null);
        }
    }

    handleCreatedCaRecord(caRecord, caType) {
        let params = {
            "casn":         caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "isCaViewOnly": false
        };
        this.spcPastResultsService.getCaRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // TODO: Fix hlog usage - $log.info('getCaRecord', data);
                let caRecord = data.caResults;
                let violation = false;
                if (this.setup.activateControlRules) {
                    let subgroup = this.domain.currentSelectedRecord;
                    let xbarViolation = subgroup.xbar1OutsideZoneA === 'T' || subgroup.xbar2Of3SuccInZoneA === 'T' || subgroup.xbar4Of5SuccInZoneB === 'T' || subgroup.xbar8SuccInZoneC === 'T' || subgroup.xbar9SuccInZoneC === 'T' || subgroup.xbar6ConsTrend === 'T' || subgroup.xbar14ConsAlt === 'T' || subgroup.xbar8ConsNotInZoneC === 'T' || subgroup.xbar15ConsInZoneC === 'T';
                    let rangeViolation = subgroup.range1OutsideZoneA === 'T' || subgroup.range2Of3SuccInZoneA === 'T' || subgroup.range4Of5SuccInZoneB === 'T' || subgroup.range8SuccInZoneC === 'T' || subgroup.range9SuccInZoneC === 'T' || subgroup.range6ConsTrend === 'T' || subgroup.range14ConsAlt === 'T' || subgroup.range8ConsNotInZoneC === 'T' || subgroup.range15ConsInZoneC === 'T';
                    violation = xbarViolation || rangeViolation;
                }
                this.getNextDateInRange(caRecord, caType).then(date => {
                    let calineDList = [
                        {
                            "casn":                       caRecord.casn,
                            "caLetter":                   "A",
                            "discrepMtsn":                0,
                            "descriptionText":            violation ? this.getVariMessage('CA_GENERATED_FROM_AN_SPC_SESSION_WHERE_ONE_OR_MORE_CONTROL_RULES_WERE_VIOLATED') : null,
                            "revisedBy":                  null,
                            "revisedDate":                null,
                            "popupComplete":              'F',
                            "attachmentGrp":              0,
                            "caCategory":                 '',
                            "businessUnit":               this.userData.businessUnit,
                            "revision":                   1,
                            "isTextRevised":              violation ? 'T' : 'F',
                            "processCode":                '',
                            "caLetterOrd":                0,
                            "isPopupRevised":             'F',
                            "isAttachmentRevised":        'F',
                            "eraImplemented":             'F',
                            "eraPerformedBy":             '',
                            "dateEraComplete":            null,
                            "eraMtsn":                    0,
                            "eraAttachmentGrp":           0,
                            "isEraTextRevised":           'F',
                            "isEraAttachmentRevised":     'F',
                            "containImplemented":         'F',
                            "containPerformedBy":         '',
                            "dateContainComplete":        null,
                            "containMtsn":                0,
                            "containAttachmentGrp":       0,
                            "isContainTextRevised":       'F',
                            "isContainAttachmentRevised": 'F',
                            "d2ProblemDefined":           'F',
                            "dateContainmentDue":         date,
                            "isLetterDeleted":            'F',
                            "defectLocation":             '',
                            "riskCompleted":              'F',
                            "riskCompletedBy":            '',
                            "dateRiskCompleted":          null,
                            "riskMtsn":                   0,
                            "riskAttachmentGrp":          0,
                            "isRiskTextRevised":          'F',
                            "isRiskAttachmentRevised":    'F',
                            "riskAssessmentLevel":        ''
                        }
                    ];
                    let params_ : CalineDListDTO= {
                        "caLineDList":  calineDList,
                        "casn":         caRecord.casn,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId,
                        "correct":      {
                            ...lodash.cloneDeep(caRecord),
                            "nextEscDate": caRecord.nextEscDate ? dateToFrmtDate(caRecord.nextEscDate) : null,
                        },
                        "riskInitiated": false
                    };
                    //               this.angularDataService.setCaData(data);
                    // this.angularDataService.setCaReturnState(this.$state.current.name);
                    this.angularDataService.saveCaDiscrepancy(params_).pipe(map(response => response.body )).subscribe(() => {
                        this.navigate(['/app/correctiveaction/caidentification'], { "caParams": data, "caReturnState": this.navigationService.getCurrentState().name});
                    });
                });
            }
        });
    }

    getCaTypeListGridConfigs () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.spcPartResultsCaTypeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.spcPastResultsService.getCaTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };
        return gridConfig;
    }

    navigateToLinkedDocument(spcSubgroupDTO: SpcSubgroupDTO) {
        switch(spcSubgroupDTO.modLinkFrom) {
            case "IP":
                this.navigate(['/app/ipinspect/ipinspectident'], {
                        "ipsn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                 );
                break;
            case "RI":
                this.navigate(['/app/receivinginspection/receivinginspectionidentification'], {
                        "risn": spcSubgroupDTO.modLinkSn,
                        "stateToReturn": "/app/statisticalprocesscontrol/spcpastresults/spcpastresultsquery",
                        "sessionSn": spcSubgroupDTO.sessionSn,
                    }
                 );
                break;
            default:
                console.warn(`no action for modLinkFrom = ${spcSubgroupDTO.modLinkFrom}`)
                return;
        }
    }
}

