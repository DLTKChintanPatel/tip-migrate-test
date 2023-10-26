
import { AfterViewInit, Component, OnInit, ViewChild, Input } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { Popup5WhyService } from './5WhyPopup.service';
import { MESSAGE_DIALOG_BOX } from '../common/enums-angular';

@Component({
    selector: 'tip-5why-popup',
    templateUrl: './5WhyPopup.html'
})
export class Popup5WhyComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() modalTitle: string;
    angularDataService: AngularDataService;
    userData: any;
    vari: any[];
    name: string;
    popup5WhyData: any;
    isStatusViewOnly: boolean;
    selectedRowKeys: number[];
    expandRowKey: number[];
    recordEdited: boolean;
    saveDataDisable: boolean;
    screenIsViewOnly: boolean = false;
    currentSelectedTemplate: any = {};   


    
    constructor(public popup5WhyService: Popup5WhyService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'popup5Why';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.initialize();
    }
    
    ngAfterViewInit(): void {
        
    }

    initialize() {
        this.popup5WhyData = {};
        this.recordEdited = false;
        this.saveDataDisable = true;
    }

    clickPopup5WhyOkFunction() {
        // let params: popup5WhyDataDTO = {
        //     "ca6MPopupCodes": this.ca6mPopupCodes,
        //     "popup5WhyData":  this.popup5WhyData
        // };
        // this.popup5WhyService.savepopup5WhyData(params).subscribe(data => {
        //     if (data.message) {
        //         this.showWarningMessage(data.message);
        //     } else {
        //         hideModal('#popup5WhyForm');
        //     }
        // });
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.vari[0][msg] ? this.vari[0][msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        // let params: any = {
        //     "casn":         this.caRecord.casn,
        //     "businessUnit": this.caRecord.businessUnit
        // };
        // if (this.caLineItem) {
        //     params.caLetter = this.caLineItem.caLetter;
        // } else {
        //     params.caLetter = " ";
        // }
        // this.popup5WhyService.getpopup5WhyData(params).subscribe(data => {
        //     if (data.message) {
        //         this.showWarningMessage(data.message);
        //     } else {
        //         this.ca6mPopupCodes = data.ca6MPopupCodes;
        //         this.populatePopupGridData();
        //         this.popup5WhyData = data.popup5WhyData;
        //         if (this.popup5WhyData == null) {
        //             this.popup5WhyData = {
        //                 "casn":           this.caRecord.casn,
        //                 "businessUnit":   this.caRecord.businessUnit,
        //                 "primaryCause":   0,
        //                 "secondaryCause": 0,
        //                 "tertiaryCause":  0
        //             };
        //             if (this.caLineItem) {
        //                 this.popup5WhyData.caLetter = this.caLineItem.caLetter;
        //             } else {
        //                 this.popup5WhyData.caLetter = " ";
        //             }
        //         }
        //         this.setupCauseSelections();
        //     }
        // });
    }

    openPopup5Why(params?: {isStatusViewOnly: boolean, caRecord: any, caLineItem: any}) {
        //this.isStatusViewOnly = params.isStatusViewOnly;
        // this.caRecord = params.caRecord;
        // this.caLineItem = params.caLineItem;
        this.getPopupData();

        setTimeout(() => {
            showModal('#popup5WhyForm');
        }, 0);
    }
}
