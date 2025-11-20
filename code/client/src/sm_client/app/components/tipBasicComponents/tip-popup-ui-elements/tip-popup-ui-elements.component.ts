import { AfterViewInit, Component, Input, ViewChild} from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentBarComponent } from '../tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from '../grid/grid.component';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import { TipQaDropDownSelectOptions, TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { EventInfo } from 'devextreme/events';
import dxHtmlEditor from 'devextreme/ui/html_editor';
import { TipDateFieldModule } from '../tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipQaUiDropDownComponent } from '../tip-qa-ui/tip-qa-ui-drop-down/tip-qa-ui-drop-down.component';
import { ValidationSetupComponent } from '../tip-qa-ui/validation-setup/validation-setup.component';
import { TipQaUiLabelComponent } from '../tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.component';
import { TipDateFieldComponent } from '../tip-date-field/tip-date-field.component';
import { DxTextAreaModule } from 'devextreme-angular/ui/text-area';

@Component({
  selector: 'tip-popup-ui-elements',
  templateUrl: './tip-popup-ui-elements.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        TipAttributeDirectivesModule,
        DxTextAreaModule,
        TipQaUiLabelComponent,
        TipDateFieldComponent,
        TipAttributeDirectivesModule,
        TipQaUiDropDownComponent,
        ValidationSetupComponent
    ],})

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
        return this.isString(this.element.dropdownselection) ? this.element.dataSource[this.element.dropdownselection.toString()] : this.element.dropdownselection as TipQaDropDownSelectOptions[];
    }

    checkifFieldIsNullOrUndefined(field: Object) {
        return isNullOrUndefined(field);
    }

    htmlEditorOnContentReady(e: EventInfo<dxHtmlEditor>) {
        let instance = e.component;
        let quillInstane = instance.getQuillInstance();
        quillInstane.on('text-change', (delta, oldDelta, source) => {
            if (source == 'user') {
                this.element.ngChangeEvent && this.element.ngChangeEvent(new Event("text-change"), this.element)
            }
        });
    }
}
