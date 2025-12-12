import { ApqVoidQueryService } from './apqVoidQuery.service';
import { ApqVoidCommonController } from '../apqVoidCommon.controller';
import { Component, OnInit, OnDestroy, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from '../apqVoid.domain';
import { uiLayoutUtils } from '../../../../../app/utils/uiLayoutUtils'
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.types';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { ApqVoidDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apqVoidDataRequestDTO.model';

interface ApqVoidQueryData {
    apqNumber?: string;
    apqStatus?: string[];
    apqPo?: string;
    apqLn?: number;
    statusList?: Array<{id: string, name: string}>;
}

@Component({
	selector: 'apq-void-query',
	templateUrl: './apqVoidQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipQaUiSignalComponent,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApqVoidQuery extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidQueryService: ApqVoidQueryService;
    angularDataService: AngularDataService;
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    lookUpUIElementById: any;
    vari: any[];

    // Signal-based properties
    query = signal<ApqVoidQueryData>({});
    criticalView = signal<TipQaUiElement[]>([]);

    constructor(apqVoidQueryService: ApqVoidQueryService, apqVoidDomain: ApqVoidDomain, tipSharedService: TipSharedService, router: Router) {
        super("apqVoidQuery", apqVoidDomain, tipSharedService, router);
        this.apqVoidQueryService = apqVoidQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.navigationService = tipSharedService.navigationService;
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.angularDataService.returnLanguage();
        this.clearQuery(); //* need to be set after language is set
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // Build status list with translations
        const statusList = [
            { "id": "NEW", "name": this.getVariMessage('NEW') },
            { "id": "WA", "name": this.getVariMessage('WA') },
            { "id": "WP", "name": this.getVariMessage('WP') },
            { "id": "WCL", "name": this.getVariMessage('WCL') },
            { "id": "CLS", "name": this.getVariMessage('CLS') }
        ];

        // Clear all properties and set default selected statuses (all statuses)
        this.query.set({
            apqNumber: undefined,
            apqPo: undefined,
            apqLn: undefined,
            apqStatus: statusList.map(item => item.id), // All status codes
            statusList: statusList
        });
        this.initializeFields();
    }

    initializeFields() {
        this.defaultUiFields();
        let combinedArrayOfAllSection = [ this.criticalView() ];
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView());
    }

    defaultUiFields() {
        this.criticalView.set([
            {
                "id":             "apqNumber",
                "elementType":    "input",
                "displayLabelID": "APQ_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.query(),
                "bindValue":      "apqNumber",
                "maxlength":      10,
                "helpdoc_key":    "APQ_Number"
            },
            {
                "id":                "apqStatus",
                "elementType":       "dropdownMultiButtons",
                "displayLabelID":    "APQ_STATUS",
                "showLabel":         true,
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSource":        this.query(),
                "dropdownselection": "statusList",
                "bindValue":         "apqStatus",
                "allOpenEvent":      this.allOpenAPQStatus.bind(this),
                "maxlength":         3,
                "clearEvent":        this.clearAPQStatus.bind(this)
            },
            {
                "id":             "apqPo",
                "elementType":    "input",
                "displayLabelID": "PO_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.query(),
                "maxlength":      20,
                "bindValue":      "apqPo",
                "helpdoc_key":    "PO_NUMBER"
            },
            {
                "id":             "apqLn",
                "elementType":    "number",
                "displayLabelID": "PO_LINE_NUMBER",
                "showLabel":      true,
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     this.query(),
                "maxlength":      10,
                "bindValue":      "apqLn",
                "helpdoc_key":    "PO_LINE_NUMBER"
            }
        ]);
    }

    runQuery() {
        if (this.query().apqStatus.length <= 0) {
            this.messageDialogBoxService.show(this.getVariMessage('MUST_SELECT_STATUS'), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let params: ApqVoidDataRequestDTO = this.query();
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        this.apqVoidQueryService.runQuery(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData.set(data.list);
                if ( data.list.length > 0 ) {
                    this.domain.currentRecordIndex.set(0);
                    this.domain.currentSelectedRecord.set(this.domain.originalGridData()[0]);
                } else {
                    this.domain.currentRecordIndex.set(-1);
                    this.domain.currentSelectedRecord.set(null);
                }
                this.navigateToPage("apqvoidlist", null, false);
            }
        });
    }

    allOpenAPQStatus() {
        this.query.update(q => ({
            ...q,
            apqStatus: q.statusList.map(item => item.id).filter(id => id !== 'CLS')
        }));
    }

    clearAPQStatus() {
        this.query.update(q => ({
            ...q,
            apqStatus: []
        }));
    }
}
