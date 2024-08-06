
import { AfterViewInit, Component, OnInit, ViewChild, Input, EventEmitter, Output } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';

@Component({
    selector: 'tip-popup',
    templateUrl: './tip-popup.html'
})
export class TipPopupComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() moduleType: any;
    angularDataService: AngularDataService;
    userData: any;
    name: string;
    popupData: any;
    screenIsViewOnly: boolean = false;
    popupId: number;
    popupView: TipPopupUiElement[];
    record: any;
    lineItem: any;
    moduleSn: number;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;
    dataEdited: boolean;

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'tipPopup';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.initialize();
    }
    
    ngAfterViewInit(): void {
        this.popupData = this.popupView.find((element) => element.popupId === this.popupId);
    }

    clickPopupOkFunction() {
        if (this.isPreview || !this.dataEdited) {
            hideModal('#tipPopupModal');
        } else {
            let params: any = this.prepareParamsForOkFunction();
            this.tipPopupService.saveTipPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }  {
                    hideModal('#tipPopupModal');
                }
            });
        }
    }

    prepareParamsForOkFunction() {
        let popupParams = {
            popupId: this.popupId,
            businessUnit: this.record.businessUnit, 
            moduleType: this.moduleType,
            letter: this.letter,
            modulesn: this.moduleSn,
            letterOrd: this.letterOrd,
            rstatus: "A",
        };
        // popupParams[this.popupData.model] = {};

        return popupParams;
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData() {
        let params: any = {
            "popupId": this.popupId,
            "modulesn":         this.moduleSn,
            "businessUnit": this.record.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "fromAuditTrail": false, 
            "rStatus": "A"
        };

        this.tipPopupService.getTipPopupData(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                // this.popupData = data.popUPList[0]? data.popUPList[0] : {};
            }
        });
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, moduleSn?: number, letter?: string,
    record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean}) {
        this.popupId = params.popupId;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.moduleSn = params.moduleSn;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        if (!this.isPreview) {
            this.getPopupData();
        }
        
        setTimeout(() => {
            showModal('#tipPopupModal');
        }, 0);
    }

    clickPopupCancelFunction() {
        
    }

    clickAudit() {
        let params: any = {
            "modulesn":         this.moduleSn,
            "businessUnit":  this.record?.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "isPreview" : this.isPreview,
        };
        // this.auditTrailModal.loadComponent().then((element) => {
        //     element.showAuditTrail(params);
        // });
    }

    initialize() {
        this.popupView = [
            {
                "popupId": 12,
                "popupTitle": "NC_CA_POPUP_1",
                "model": "ncCaPopup1List",
                "moduleType": "NC",
                "auditTrail": false,
                "data": [
                    {
                        "id":                      "",
                        "elementType":             "",
                        "displayLabelID":          "",
                        "cssClass":                "",
                        "isVisible":               true,
                        "isReadOnly":              false,
                        "isRequired":              true,
                        "drawRedBorder":           false,
                        "maxlength":               255,
                        "dataSource":              {},
                        "bindValue":               "",
                        "ngChangeEvent":           null,
                        "zoomMemoEvent":           null,
                        "helpdoc_key":             ""
                    }
                ]
            },
        ];
    }
}

interface TipPopupUiElement {
    popupId: number;
    popupTitle: string;
    model: string;
    moduleType: string;
    auditTrail: boolean;
    data: TipQaUiElement[];
}

