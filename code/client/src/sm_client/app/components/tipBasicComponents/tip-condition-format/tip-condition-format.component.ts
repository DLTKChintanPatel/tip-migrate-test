import { Component, Input, Output, EventEmitter, AfterViewInit} from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ConditionalFormatListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormat } from 'src/sm_client/app/common/dataservice/domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, EditEvent } from './tip-condition-format.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import lodash from 'lodash';

@Component({
  selector: 'tip-condition-format',
  templateUrl: './tip-condition-format.html'
})
export class TipConditionFormatComponent implements AfterViewInit {
    @Input() lang: Map<string, string>;
    
    constructor(private angularDataService: AngularDataService) {
    }

    ngAfterViewInit(): void {
        
    }
}