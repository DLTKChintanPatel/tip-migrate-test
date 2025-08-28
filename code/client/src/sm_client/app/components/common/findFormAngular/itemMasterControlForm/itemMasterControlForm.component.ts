import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import  { Enums } from '../../enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GItemMasterHold } from 'src/sm_client/app/common/dataservice/domain/gItemMasterHold.model';
import { FindFormTextAttachmentUtils } from '../genericFindForm/findFormTextAttachment/findFormTextAttachment.utils';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { Properties } from "devextreme/ui/html_editor";
import { map } from 'rxjs/operators';
// TODO: Fix hlog import - import $log from "hlog";
import { TipInfoDrilldownComponent } from '../../tipInfoDrilldown/tipInfoDrilldown.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { FindFormComponent } from '../genericFindForm/findForm.component';
import { FindFormGridComponent } from '../genericFindForm/findFormGrid/findFormGrid.component';
import { FindFormTextAttachmentComponent } from 'src/sm_client/app/components/common/findFormAngular/genericFindForm/findFormTextAttachment/findFormTextAttachment.component';

@Component({
  selector: 'tip-item-master-control-find-form',
  templateUrl: './itemMasterControlForm.html',
    standalone: true,
    imports: [
        CommonModule,
        FindFormComponent,
        FindFormGridComponent,
        FormsModule,
        FindFormTextAttachmentComponent,
        TipInfoDrilldownComponent
    ]
})

export class ItemMasterControlFindFormComponent implements OnInit {
	@Input() lang: any;
    @Input() loginId: string;
    @Input() businessUnit: string;
    @Output() onOkClicked= new EventEmitter<GItemMasterHold>();
    itemMasterHoldData: GItemMasterHold;
    itemMasterHoldTmpData: GItemMasterHold;
    userData: any;
    enums: Enums;
    warningMessage: string;
    attachmentSettings: TipAttachmentSettings;
    editorConfig: Properties;
    memoText: string;
	@ViewChild('itemMasterControlModal', { static: false }) formElement: ElementRef;
	@ViewChild('showControlMessage', { static: false }) controlMessageElement: ElementRef;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    
	constructor(private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
		this.itemMasterHoldData = {}
		this.itemMasterHoldTmpData = {}
        this.userData = angularDataService.getUser().getUserData();
        this.enums = new Enums();
	}

    ngOnInit(): void {
        this.prepareAttachmentSettings();
        this.prepareEditorConfig();
    }

    getMemoTextAndAttachment () {
        let param = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         this.itemMasterHoldData.reasonForHoldMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( param.mtsn != null && param.mtsn != 0 ) {
            this.angularDataService.getMemo( param ).pipe(map(response => response.body))
                .subscribe( data => {
                    if ( data.message ) {
                        this.memoText = "";
                    } else {
                        this.memoText = data.text;
                    }
                } );
        } else {
            this.memoText = '';
        }
    }

    updateViews () {
        if(this.itemMasterHoldData == null) {
            return;
        }
        this.itemMasterHoldTmpData = this.itemMasterHoldData;
        this.itemMasterHoldTmpData.dateModified = dateToFrmtDate( this.itemMasterHoldTmpData.dateModified );
        this.itemMasterHoldTmpData.dateHeld = dateToFrmtDate( this.itemMasterHoldTmpData.dateHeld );
        this.itemMasterHoldTmpData.dateReleased = dateToFrmtDate( this.itemMasterHoldTmpData.dateReleased );

        this.getMemoTextAndAttachment();
        this.attachmentSettings.businessUnit = this.itemMasterHoldTmpData.businessUnit;
        this.attachmentSettings.attachmentGrp = this.itemMasterHoldTmpData.attachGrpReason;
        if ( this.itemMasterHoldTmpData.partIsOnHold == 'T' ) {
            let msg = this.lang.HOLD_USE_PART_WARNING;
            this.warningMessage = msg.replace( "%1%", this.itemMasterHoldTmpData.partNumber );
        }
    }

    prepareAttachmentSettings() {
        this.attachmentSettings = FindFormTextAttachmentUtils.getDefaultFindFormAttachmentSettings("G", this.userData);
    }
    
    prepareEditorConfig() {
        this.editorConfig = FindFormTextAttachmentUtils.getDefaultFindFormTextEditorConfig();
    }

    btnNoClick () {
        this.clearFields();
    }

    btnYesClick () {
        showModal(this.formElement.nativeElement);
    }

    clickOK() {
        this.onOkClicked.emit();
        hideModal(this.formElement.nativeElement);
    }

    clickCancel() {
        hideModal(this.formElement.nativeElement);
    }

    clearFields() {
		this.itemMasterHoldTmpData = {}
        this.itemMasterHoldData = {};
        this.memoText = '';
        this.attachmentSettings.businessUnit = "";
        this.attachmentSettings.attachmentGrp = 0;
    }

    drilldownRevisedBy() {
        this.infoDrilldown.viewInfoDrilldown(this.itemMasterHoldData.whoModified, this.lang.REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownHeldBy() {
        this.infoDrilldown.viewInfoDrilldown(this.itemMasterHoldData.whoHeld, this.lang.HELD_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownReleasedBy() {
        this.infoDrilldown.viewInfoDrilldown(this.itemMasterHoldData.whoReleased, this.lang.RELEASED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showFindForm(passedPartNumber: string, holdCheckEnums: number[], showItemHoldWarning: boolean) {
        this.clearFields();
        showModal(this.formElement.nativeElement);
        return this.getItemMasterHold(passedPartNumber, holdCheckEnums, showItemHoldWarning);
    }

    getItemMasterHold(passedPartNumber: string, holdCheckEnums: number[], showItemHoldWarning: boolean) {
        let holdCheckEnum = null;
        if ( holdCheckEnums && holdCheckEnums.length > 0 ) {
            holdCheckEnum = holdCheckEnums[0];
        }
        let params = {
            "holdCheck":    holdCheckEnum,
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "partNumber":   passedPartNumber
        };
        return firstValueFrom(this.angularDataService.getItemMasterHold( params ))
            .then( data => {
                let result = [];
                if ( data.message ) {
                    let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.itemMasterHoldData = data.gItemMasterHold;
                    this.updateViews();
                    if ( holdCheckEnum == null ) {
                        showModal(this.formElement.nativeElement);
                    } else if ( this.itemMasterHoldData ) {
                        holdCheckEnums.forEach(holdCheckEnum => {
                            let isHoldError = this.isHoldCheckError( holdCheckEnum );
                            if ( isHoldError ) {
                                result.push( holdCheckEnum );
                            }
                        });
                        if ( showItemHoldWarning && result.length > 0 ) {
                            showModal(this.controlMessageElement.nativeElement);
                        }
                    }
                    if (this.itemMasterHoldData == null) {
                        this.itemMasterHoldData = {};
                    }
                    return result;
                }
            });
    }

    isHoldCheckError ( holdCheckEnum: number ): boolean {
        switch ( holdCheckEnum ) {
            case this.enums.ITEM_MASTER_HOLD.CLOSEWORKORDER:
                return ( this.itemMasterHoldData.holdWoClose == 'T' );
            case this.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS:
                return ( this.itemMasterHoldData.holdSnAssign == 'T' );
            case this.enums.ITEM_MASTER_HOLD.COMPLETECONFIGURATION:
                return ( this.itemMasterHoldData.holdCompleteConfig == 'T' );
            case this.enums.ITEM_MASTER_HOLD.DEVICEAPPROVAL:
                return ( this.itemMasterHoldData.holdDeviceApproval == 'T' );
            case this.enums.ITEM_MASTER_HOLD.ADDLOWERCONFIGURATION:
                return ( this.itemMasterHoldData.holdConfigLower == 'T' );
            case this.enums.ITEM_MASTER_HOLD.INTERNALSERIALS:
                return ( this.itemMasterHoldData.holdInternalSn == 'T' );
            case this.enums.ITEM_MASTER_HOLD.SCANTOSTOCK:
                return ( this.itemMasterHoldData.holdScanStock == 'T' );
            case this.enums.ITEM_MASTER_HOLD.TESTINSPECTION:
                return ( this.itemMasterHoldData.holdTestInspect == 'T' );
            case this.enums.ITEM_MASTER_HOLD.COMPLETEIPINSPECTION:
                return ( this.itemMasterHoldData.holdCompleteInspect == 'T' );
            case this.enums.ITEM_MASTER_HOLD.COMPLETERIINSPECTION:
                return ( this.itemMasterHoldData.holdRiInspect == 'T' );
            case this.enums.ITEM_MASTER_HOLD.GIVEWARNING:
                return ( this.itemMasterHoldData.partIsOnHold == 'T' );
            case this.enums.ITEM_MASTER_HOLD.COMPLETESFEOPERATION:
                return ( this.itemMasterHoldData.holdCompleteSfeOperation == 'T' );
            case this.enums.ITEM_MASTER_HOLD.BEGINIPINSPECTION:
                return ( this.itemMasterHoldData.holdBeginInspect == 'T' );
            case this.enums.ITEM_MASTER_HOLD.BEGINRIINSPECTION:
                return ( this.itemMasterHoldData.holdBeginRiInspect == 'T' );
            case this.enums.ITEM_MASTER_HOLD.BEGINSFEOPERATION:
                return ( this.itemMasterHoldData.holdBeginSfeOperation == 'T' );
            default:
                console.error("Invalid ITEM_MASTER_HOLD enum ");
                return false;
        }
    }
}// Missing CommonModule export
