import { Component, Input, Output, EventEmitter, AfterViewInit, OnInit, ViewChild} from '@angular/core';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { ConditionalFormatListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormat } from 'src/sm_client/app/common/dataservice/domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, ConditionFormatEditType } from './tip-condition-format.types';
import { showModal, makeModalResizableAndDraggable } from 'src/sm_client/app/utils/htmlComponentUtils';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ConditionalFormatSetupResultDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatSetupResultDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipConditionFormatDetailComponent } from './tip-condition-format-detail/tip-condition-format-detail.component';
import { TipConditionFormatListComponent } from './tip-condition-format-list/tip-condition-format-list.component';

@Component({
  selector: 'tip-condition-format',
  templateUrl: './tip-condition-format.html'
})
export class TipConditionFormatComponent implements AfterViewInit, OnInit {
    @Input() lang: Map<string, string>;
    @Input() isQueryViewOnly: boolean;
	userData: any;
	showList: boolean = true;
	conditionFormatParams: ConditionFormatEditType = null;
	setupParams: ConditionalFormatSetupResultDTO;
	moduleType: string;
	columns: ConditionalFieldItem[];
	@ViewChild(TipConditionFormatDetailComponent) conditionFormatDetailComponent: TipConditionFormatDetailComponent;
    @ViewChild(TipConditionFormatListComponent) conditionFormatListComponent: TipConditionFormatListComponent;
    constructor(private tipSharedService: TipSharedService, private dataService: DataService) {
        this.userData = this.dataService.getUser().getUserData();
        this.activate();
    }

	ngOnInit(): void {
		this.activate();
	}

    ngAfterViewInit(): void {
        
    }

    activate() {
		makeModalResizableAndDraggable('#conditionFormatModal');
    }

	getSetup(): void {
        let params = {
            "moduleType": this.moduleType
        };
        this.tipSharedService.angularDataService.getConditionalFormatSetup(params).pipe(map(response => response.body)).subscribe(data => {
            $log.info("getSetup: ", data);
            if (data.message) {
				this.tipSharedService.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setupParams = data;
				for (let item of this.setupParams.fields) {
                    let newc = {
                        "id":      item.id,
                        "name":    this.lang[item.displayKey],
                        "opGroup": item.opGroupName
                    };
                    this.columns.push(newc);
                }

				this.conditionFormatDetailComponent.initSetup(this.setupParams);
            }
        });
    }
}