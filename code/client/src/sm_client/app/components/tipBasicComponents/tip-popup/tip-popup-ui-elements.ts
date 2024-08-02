import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { GroupedSelectionOptions, TipQaDropDownSelectOptions, TipQaUiElement } from './tip-qa-ui.types';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import dxHtmlEditor, { Properties } from "devextreme/ui/html_editor";
import { EventInfo } from 'devextreme/events';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tip-qa-ui.html'
})

export class TipQaUiComponent implements AfterViewInit {
    @Input() element: TipQaUiElement;
    @Input() lang: Map<string, string>;
    name: string;
    uniqueGroups: string[]; 
    groupedSelectionOptions: GroupedSelectionOptions[]; 
    dropDownSelectionOptions: TipQaDropDownSelectOptions[] = [];
    checkBoxValue: boolean;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
    
    constructor(angularDataService: AngularDataService, tipSharedService :TipSharedService) {
        this.name = 'tipQaUi';
        this.vari = angularDataService.returnLanguage();
        this.tipSharedService = tipSharedService;
    }

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
        this.element.attachmentBarComponent = this.attachmentBarComponent;
    }

    helpModalListener(name: string, helpPage: string, element: string) : void {
        this.tipSharedService.tipHelpModalService.helpModalListener(name, helpPage, element);
    }
}
