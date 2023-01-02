import { Component, Input, Output, EventEmitter, AfterViewInit, ViewChild} from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ConditionalFormatListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormat } from 'src/sm_client/app/common/dataservice/domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, EditEvent } from '../tip-condition-format.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import lodash from 'lodash';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GridComponent } from '../../grid/grid.component';
import { GridHelper } from '../../grid/gridHelper.util';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
  selector: 'tip-condition-format-detail',
  templateUrl: './tip-condition-format-detail.html'
})
export class TipConditionFormatDetailComponent implements AfterViewInit {
    @Input() moduleType: string = "";
    @Input() lang: Map<string, string>;
    @Input() currentCondition: ConditionalFormatItem;

    conditionFormatEmailGridContainer: string;
    conditionFormatEmailGridGenericName: string;
    
    @ViewChild('conditionFormatEmailGrid') conditionFormatEmailGrid: GridComponent;
	conditionFormatEmailGridHelper: GridHelper;

    savedConditions: ConditionalFormatItem[] = [];

    
    constructor(private tipSharedService: TipSharedService) {
        this.conditionFormatEmailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONDITION_FORMAT_EMAIL_LIST_GRID_CONTAINER;
        this.conditionFormatEmailGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONDITION_FORMAT_EMAIL_LIST_GENERIC_NAME;
    }

    ngAfterViewInit(): void {
		this.conditionFormatEmailGridHelper = new GridHelper(this.tipSharedService.dataService, this.conditionFormatEmailGridContainer, 
            this.conditionFormatEmailGridGenericName, this.conditionFormatEmailGrid.getGridInstance());
    }
}