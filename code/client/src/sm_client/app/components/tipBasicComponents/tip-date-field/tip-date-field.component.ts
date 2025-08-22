import { Component, EventEmitter, Inject, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { ValueChangedEvent } from 'devextreme/ui/date_box';
import moment from 'moment';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { CommonModule } from '@angular/common';
import { DxDateBoxModule } from 'devextreme-angular';
import { DxDateBoxModule } from 'devextreme-angular/ui/date-box';
type AllowedTypes = 'date' | 'datetime'

@Component({
  selector: 'tip-date-field',
  templateUrl: './tip-date-field.component.html',
  styleUrls: ['./tip-date-field.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DxDateBoxModule
  ]
})
export class TipDateFieldComponent implements OnInit, OnDestroy, OnChanges {
  /**
   * The id of the dx date box
   */
  @Input() elementId?: string;
  /**
   * The id of the input html element
   */
  @Input() inputId?: string;
  /**
   * 'date' to show date without time, 'datetime' to show with time.
   * Default is 'date'
   */
  @Input() type?: AllowedTypes = 'date';
  /**
   * In format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
   * Default is '1753-01-01'
   */
  @Input() min?: string = "1753-01-01";
  /**
   * In format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
   * Default is '9999-12-31'
   */
  @Input() max?: string = "9999-12-31";
  /**
   * The message that will be shown when the date is out of the min-max range. The following static method can be used to generate this type of message: getDefaultDateOutOfRangeMessage and this is called by default
   */
  @Input() dateOutOfRangeMessage?: string;
  /**
   * Whether the date out of range warning should be shown in modal.
   * If false, then a red popover warning will be shown just below the date box.
   * By default true.
   */
  @Input() showMessageInModal?: boolean = true;
  /**
   * The css class for the dx date box element
   */
  @Input() className?: any;
  /**
   * Alternate of ngClass
   */
  @Input() cssClassMap?: any;

  @Input() cssStyle?: string;
  /**
   * If true, then the date box will be read-only
   */
  @Input() readOnly?: boolean;
  /**
   * The title that will be shown when hover
   */
  @Input() elementTitle?: string;
  /**
   * The value of the date field. Two way binding supported.
   */
  @Input() value?: any;
  /**
   * If showSeconds is true, then the datetime field will show seconds
   */
  @Input() showSeconds?: boolean;
  /**
   * dx-date-box's width
   */
  @Input() width?: string;
  @Output() valueChange = new EventEmitter<any>();
  @Output() onValueChanged = new EventEmitter<any>();
  @Output() onFocusOut = new EventEmitter<any>();
  @Output() onFocusIn = new EventEmitter<any>();

  maskFormat: string = TipDateFieldComponent.getDefaultDisplayFormat("date", this.showSeconds);
  placeholder: string = TipDateFieldComponent.getDefaultPlaceHolder("date", this.showSeconds);
  showingWarning: boolean = false;
  vari: any;
  enums: any;
  toDeregister: any;
  constructor(private angularDataService: AngularDataService,
    private messageDialogBoxService: MessageDialogBoxService,
    private tipSharedService: TipSharedService) {
    this.vari = this.angularDataService.returnLanguage();
  }

  ngOnInit(): void {
    if (this.vari) {
      this.setMinMaxForDateBoxConfiguration();
    }
    this.toDeregister = this.tipSharedService.appDomain.on('LANGUAGE_READY').subscribe(() => {
      this.vari = this.angularDataService.returnLanguage();
      this.setMinMaxForDateBoxConfiguration();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['type']) {
      this.maskFormat = TipDateFieldComponent.getDefaultDisplayFormat(changes['type'].currentValue, this.showSeconds);
      this.placeholder = TipDateFieldComponent.getDefaultPlaceHolder(changes['type'].currentValue, this.showSeconds);
    }
  }

  ngOnDestroy(): void {
    if (this.toDeregister) {
      this.toDeregister.unsubscribe();
    }
  }

  getOutOfRangeMessageOfComponent(component) {
    return component.option('dateOutOfRangeMessage');
  }

  isNullOrEmpty(field) {
    return field == undefined || field == null || field === "";
  }

  showWarning(message, focusElement) {
    if (!this.showingWarning) {
      this.showingWarning = true;
      this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK).then(() => {
        let validDate = this.isNullOrEmpty(this.min) ? (this.isNullOrEmpty(this.max) ? new Date() : new Date(this.max + 'T00:00:00')) : new Date(this.min + 'T00:00:00');
        this.value = validDate;
        this.valueChange.emit(validDate);
        focusElement.focus();
        this.showingWarning = false;
      });
    }
  }

  setMinMaxForDateBoxConfiguration() {
    if (!this.dateOutOfRangeMessage) {
      this.dateOutOfRangeMessage = TipDateFieldComponent.getDefaultDateOutOfRangeMessage(this.min, this.max, this.vari[0], TipDateFieldComponent.getDefaultDateFormatForMessage(this.type, this.showSeconds));
    }
  }

  validate(e: ValueChangedEvent) {
    if (e.event) {
      if (!e.component.option('isValid')) {
        const message = this.getOutOfRangeMessageOfComponent(e.component);
        if (this.showMessageInModal && message) {
          this.showWarning(message, e.component);
        } else {
          e.component.focus();
        }
      } else {
        this.onValueChanged.emit(this.value)
      }
    }
  }

  static getDefaultDisplayFormat(type: AllowedTypes, showSeconds: boolean) {
    switch (type) {
      case 'date':
        return "MM/dd/yyyy";
      case 'datetime':
        if (showSeconds) {
          return "MM/dd/yyyy hh:mm:ss a";
        } else {
          return "MM/dd/yyyy hh:mm a";
        }
      default:
        return undefined;
    }
  }

  static getDefaultPlaceHolder(type: AllowedTypes, showSeconds: boolean) {
    switch (type) {
      case 'date':
        return "mm/dd/yyyy";
      case 'datetime':
        if (showSeconds) {
          return "mm/dd/yyyy hh:mm:ss";
        } else {
          return "mm/dd/yyyy hh:mm";
        }
      default:
        return undefined;
    }
  }

  static getDefaultDateFormatForMessage(type: AllowedTypes, showSeconds: boolean) {
    switch (type) {
      case 'date':
        return "MM/DD/YYYY";
      case 'datetime':
        if (showSeconds) {
          return "MM/DD/YYYY hh:mm:ss a";
        } else {
          return "MM/DD/YYYY hh:mm a";
        }
      default:
        return "";
    }
  }

  static getDefaultDateOutOfRangeMessage(min, max, lang, displayFormat) {
    if (min && !max) {
      return lang.DATE_CANNOT_BE_BEFORE.replace("%1%", moment(min).format(displayFormat));
    }
    if (!min && max) {
      return lang.DATE_CANNOT_BE_AFTER.replace("%1%", moment(max).format(displayFormat));
    }
    if (min && max) {
      return lang.DATE_NEEDS_TO_BE_WITHIN.replace("%1%", moment(min).format(displayFormat))
        .replace("%2%", moment(max).format(displayFormat));
    }
    return "";
  }
}
