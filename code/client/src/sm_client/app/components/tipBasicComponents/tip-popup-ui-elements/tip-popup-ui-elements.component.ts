import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';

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
}
