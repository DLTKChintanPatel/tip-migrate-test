import { OnInit, OnDestroy, Component } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ExtendedGtType, GtTypeDomain } from '../gtType.domain';
import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeCalibrationService } from './gtTypeCalibration.service';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtTypeService } from '../gtType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-type-void-rev-reassign',
    templateUrl: './gtTypeCalibration.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],  })
export class GtTypeCalibration extends  GtTypeCommonController implements OnInit, OnDestroy {
    domain: GtTypeDomain;
    screenIsViewOnly: boolean;
    validationTypes: { id: string; name: string; }[];
    nmpOptions: { id: string; name: string; }[];
    cdbOptions: { id: string; name: string; }[];
    
	constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
       private gtTypeCalibrationService: GtTypeCalibrationService, gtTypeService: GtTypeService, router: Router) {
			super("gtTypeCalibration", domain, tipSharedService, gtTypeService, router);
            this.domain = domain;
            this.validationTypes = [ {
                "id":   'T',
                "name": 'Today'
            }, {
                "id":   'C',
                "name": 'Current Calibration/PM Due Date'
            }, {
                "id":   'D',
                "name": 'Date Completed'
            } ];
            this.nmpOptions = [ {
                "id":   'N',
                "name": this.vari[0]['NMP_NO_MESSAGE']
            }, {
                "id":   'M',
                "name": this.vari[0]['NMP_MESSAGE']
            }, {
                "id":   'P',
                "name": this.vari[0]['NMP_PREVENT']
            } ];
            this.cdbOptions = [ {
                "id":   'I',
                "name": 'Inspections'
            }, {
                "id":   'T',
                "name": 'Transaction'
            }, {
                "id":   'B',
                "name": 'Both'
            } ];
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.loadCommentData(this.domain.gtType);
		this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
            this.loadCommentData(this.domain.gtType);
        });
		this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
            this.loadCommentData(this.domain.gtType);
        });
		this.subscribeToEventQueueService(this.domain, "SAVE_CONFIGURATION", () => {
            this.manageScreenAccess();
            this.loadCommentData(this.domain.gtType);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }

    loadCommentData(gtType: ExtendedGtType): void {
        if (gtType && gtType.certReportMtsn > 0) {
            let memoRequestDto = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         gtType.certReportMtsn,
                "businessUnit": gtType.businessUnit
            };
            if ( memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0 ) {
                this.gtTypeCalibrationService.getMemo( memoRequestDto )
                    .subscribe( data => {
                        this.domain.gtType.certReportText = data.memoHtml;
                        this.domain.gtType.certReportTextEdited = false;
                    } );
            } else {
                this.domain.gtType.certReportText = "";
                this.domain.gtType.certReportTextEdited = false;
            }
        } else {
            this.domain.gtType.certReportText = "";
            this.domain.gtType.certReportTextEdited = false;
        }
    }

    commentTextUpdated() {
        // TODO: Fix hlog usage - $log.info("commentTextUpdated");
        this.domain.gtType.certReportTextEdited = true;
        this.dataModified();
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}// Missing CommonModule export
