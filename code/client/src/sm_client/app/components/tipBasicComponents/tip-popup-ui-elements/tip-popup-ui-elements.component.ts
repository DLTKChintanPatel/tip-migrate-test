import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';

@Component({
  selector: 'tip-popup-ui-elements',
  templateUrl: './tip-popup-ui-elements.html'
})

export class TipPopupUiElements implements AfterViewInit {
    @Input() element: TipQaUiElement;
    @Input() lang: any;
    name: string;
    vari: Array<Map<string, string>>
    
    @ViewChild(TipAttachmentBarComponent) attachmentBarComponent: TipAttachmentBarComponent;
    @ViewChild(GridComponent) gridComponent: GridComponent;

    tipSharedService: TipSharedService;
     
    constructor(angularDataService: AngularDataService, tipSharedService :TipSharedService) {
        this.name = 'tipPopupUi';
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

    isString(value: any): boolean {
        return typeof value === 'string' || value instanceof String;
    }

    getDropDownList(): TipQaDropDownSelectOptions[]{
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection;
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    isTabActive(tabIndex: number): boolean {
        let tabTitle: HTMLElement = document.getElementById('tabTitle'+tabIndex);
		return tabTitle.classList.contains('active');
    }
}
