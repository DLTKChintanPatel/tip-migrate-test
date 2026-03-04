'use strict';
import { AfterViewInit, Component, ElementRef, Input, ViewChild, input, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { objectIsEmpty, isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Enums } from '../enums-angular';
import { INFO_DRILLDOWN_TYPE } from "../enums-angular";
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { KeyValueDTO } from 'src/sm_client/app/common/dataservice/dto/keyValueDTO.model';

@Component({
  selector: 'tip-info-drill-down',
  templateUrl: './tipInfoDrilldown.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TipInfoDrilldownComponent implements AfterViewInit {
	
	@Input() modalTitle: string;
	lang = input<any>();
	@Input() ignoreDrag: boolean = false;
	@Input() ignoreResize: boolean = false;
	@ViewChild('infoDrilldownModal', { static: false }) infoDrilldownModal: ElementRef;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    userData: any;
    refreshDataSource = signal<number>(0);
    infoDrilldownData: (KeyValueDTO)[] = [];
    formCaption: string;
    warningMessage: string;

	constructor(angularDataService: AngularDataService, messageDialogBoxService: MessageDialogBoxService) {
		this.angularDataService = angularDataService;
		this.angularDataService = angularDataService;
		this.messageDialogBoxService = messageDialogBoxService;
        this.userData = angularDataService.getUser().getUserData();
    }

	ngAfterViewInit(): void {
		if (!this.ignoreResize) {
			($(this.infoDrilldownModal.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
		}
		if (!this.ignoreDrag) {
			($(this.infoDrilldownModal.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
		}
        $(this.infoDrilldownModal.nativeElement).on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
	}

	showInfoDrilldownModal(): void {
		($(this.infoDrilldownModal.nativeElement) as any).modal('show');
	}

    clearData(): void {
        this.infoDrilldownData = [];
    }

    getDisabled(): boolean {
        if (objectIsEmpty(this.infoDrilldownData)) {
            this.clearData();
            return true;
        } 
        return false;
    }

    getLangTrans(key): string {
        // do not display untranslatable values, this may be a number like the row, used to simulate a blank "name"
        if (this.lang()?.hasOwnProperty(key)) {
            return this.lang()?.[key];
        } else {
            return '';
        }
    }

    showInfoDrilldown(caption: string, params: InfoDrilldownRequestDTO): void {
        // TODO: Fix hlog usage - $log.info("showInfoDrilldown");
        this.clearData();
        this.formCaption = caption;
        this.refreshDataSource.set(this.refreshDataSource() + 1);

        this.angularDataService.getInfoDrilldownData(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
            } else {
                this.infoDrilldownData = data.items;
                this.refreshDataSource.set(this.refreshDataSource() + 1);
                this.showInfoDrilldownModal();
            }
        });
    }

    viewInfoDrilldown(value: string, caption: string, type: Enums["INFO_DRILLDOWN_TYPE"] | INFO_DRILLDOWN_TYPE) {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type as INFO_DRILLDOWN_TYPE
            };
            if (type == INFO_DRILLDOWN_TYPE.SPCCRITERIA) {
                params.drilldownSn = parseInt(value);
            }
            this.showInfoDrilldown(caption, params);
        }
    }

    trackByIndex = (i: number) => i;

}
