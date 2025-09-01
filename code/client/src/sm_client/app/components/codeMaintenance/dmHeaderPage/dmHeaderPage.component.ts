import { RouterModule } from '@angular/router';// LINT_TAG B85E68A3587CEE1459B9DB1A5F5319773BE3B2B7638D3BB9F2740D756F85D602
'use strict';
import { Component, OnDestroy, OnInit, Inject, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from '../../baseComponent.controller';
import { DmHeaderPageService } from './dmHeaderPage.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmHeaderPageDomain } from './dmHeaderPage.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessReport } from 'src/sm_client/app/common/dataservice/domain/dmProcessReport.model';
import { DmProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmProcessReportRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';

@Component({
    selector: 'dm-header-page',
    templateUrl: './dmHeaderPage.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class DmHeaderPage extends BaseComponentController implements OnInit, OnDestroy {
    dmHeaderPageService: DmHeaderPageService;
    angularDataService: AngularDataService;
    domain: DmHeaderPageDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    
    constructor(dmHeaderPageService: DmHeaderPageService, angularDataService: AngularDataService, dmHeaderPageDomain: DmHeaderPageDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("dmHeaderPage", angularDataService, navigationService, dmHeaderPageDomain, tipSharedService);

        this.dmHeaderPageService = dmHeaderPageService;
        this.angularDataService = angularDataService;
        this.domain = dmHeaderPageDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();

        this.setIsReadOnlyValue();

        this.validateUnAuthorizedAccess("DMfrmDMRptSetup651", "NOT_AUTHORIZED");

        if (!this.navigationService.getCurrentState().name.includes('app.dmheaderpage')) {
            this.domain.clear();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setIsReadOnlyValue() {
        if (this.userData.menuAccessMap.DMfrmDMRptSetup651 &&
            this.userData.menuAccessMap.DMfrmDMRptSetup651.accessType == 'E' && this.domain.currentSelectedRecord
            && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setIsReadOnlyValue();
        this.domain.currentSelectedRecordOriginalData = {...this.domain.currentSelectedRecord};
        this.domain.dispatchEvent('DM_HEADER_PAGE_RECORD_CHANGED');
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    prevRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.dmHeaderPageGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.dmHeaderPageGridResults && this.domain.dmHeaderPageGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.dmHeaderPageGridResults.length - 1;
            this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
        }
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.dmHeaderPageGridResults.length - 1;
    }

    createNewDmHeaderPage() {
        this.domain.newRecord = true;
        this.dataModified();
        this.domain.currentSelectedRecord = this.getNewDmHeaderPage();
        this.setIsReadOnlyValue();
        this.router.navigate([this.navigationService.getRouteForState('app.dmheaderpage.dmheaderpagegeneral')]));
    }

    getNewDmHeaderPage() {
        return {
            "rptHeader":           null,
            "dmProcessReportPk":   null,
            "rptOrder":            null,
            "dfltLinesHeader":     0,
            "dfltLinesBody":       0,
            "dfltLinesFooter":     0,
            "showReportTitle":     'F',
            "reportTitle":         null,
            "showAuthor":          'F',
            "showOwner":           'F',
            "showTitle":           'F',
            "showProject":         'F',
            "showType":            'F',
            "showCategory":        'F',
            "showDepartment":      'F',
            "showRevision":        'F',
            "showDateReleased":    'F',
            "addPageHeader":       'F',
            "addPageFooter":       'F',
            "showApprovals":       'F',
            "businessUnit":        this.userData.businessUnit,
            "reportApprovalType":  'T',
            "pageHeaderMtsn":      0,
            "pageFooterMtsn":      0,
            "showChkoutinDetails": 'F',
            "showDmRevision":      'F',
            "pageHeaderText":      null,
            "pageFooterText":      null
        };
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params: DmProcessReport = {
            "dmProcessReportPk": this.domain.currentSelectedRecord.dmProcessReportPk,
            "rptHeader":         this.domain.currentSelectedRecord.rptHeader,
            "businessUnit":      this.domain.currentSelectedRecord.businessUnit
        };
        this.dmHeaderPageService.deleteDmHeaderPage(params).subscribe(data => {
            if (data && data.message && data.message !== 'RECORD_DELETED') {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.vari[0].DELETE_RECORD_CONFIRM);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        if (this.domain.dmHeaderPageGridData.length > 0) {
            let index = this.domain.dmHeaderPageGridData.findIndex(item => item.rptHeader === this.domain.currentSelectedRecord.rptHeader);
            if (index != -1) {
                this.domain.dmHeaderPageGridData.splice(index, 1);
                index = this.domain.dmHeaderPageGridResults.findIndex(item => item.rptHeader === this.domain.currentSelectedRecord.rptHeader);
                this.domain.dmHeaderPageGridResults.splice(index, 1);
                this.domain.createMapSource();
                if (this.domain.dmHeaderPageGridResults.length > 0) {
                    if (this.domain.dmHeaderPageGridResults.length == index) {
                        index--;
                    }
                    this.domain.currentRecordIndex = index;
                    this.setRecord(this.domain.dmHeaderPageGridResults[this.domain.currentRecordIndex]);
                } else {
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                }
            }
        }
    }

    saveChanges() {
        // this.domain.convertDataForServer(this.domain.currentSelectedRecord);
        let params: DmProcessReportRequestDTO = this.domain.currentSelectedRecord;
        if (!params.rptHeader) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_DOCUMENT_HEADER_PAGE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (params.rptOrder == null) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_REPORT_SETUP_ORDER_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if ((params.dfltLinesHeader && params.dfltLinesHeader > 7) || (params.dfltLinesFooter && params.dfltLinesFooter > 7) || 
        (params.dfltLinesBody && params.dfltLinesBody > 7)) {
            this.messageDialogBoxService.show(this.vari[0].HEADER_BODY_FOOTER_BLANK_LINES, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.dmHeaderPageService.updateSaveDmHeaderPage(params).subscribe(data => {
                if (data && data.message && data.message !== 'RECORD_UPDATE' && data.message !== 'RECORD_SAVE') {
                    this.messageDialogBoxService.show(this.vari[0].DUPLICATE, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data) {
                        this.domain.currentSelectedRecordOriginalData = data.dmProcessReport;
                        // this.domain.convertDataForUi(this.domain.currentSelectedRecordOriginalData);
                        this.domain.currentSelectedRecord = {...this.domain.currentSelectedRecordOriginalData};
                        this.domain.updateDmHeaderPageGridData();
                        this.domain.clearFlags();
                        this.domain.dispatchEvent('DM_HEADER_PAGE_RECORD_CHANGED');
                    }
                }
            });
        }
    }

    cancelChanges() {
        this.domain.currentSelectedRecord = {...this.domain.currentSelectedRecordOriginalData};
        this.domain.clearFlags();
        this.domain.dispatchEvent('DM_HEADER_PAGE_RECORD_CHANGED');
    }

    checkShouldPreventStateChange(goingToState) {
        let shouldPreventStateChange = false;
        let dmHeaderPageTabList = [
            'dmHeaderPageGeneral',
            'dmHeaderPageBody'
        ];
        if (dmHeaderPageTabList.indexOf(this.name) != -1) {
            let allowedState = [
                'app.dmheaderpage.dmheaderpagegeneral',
                'app.dmheaderpage.dmheaderpagebody'
            ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        console.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                console.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo.goingToState);
                if (shouldPreventStateChange) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
