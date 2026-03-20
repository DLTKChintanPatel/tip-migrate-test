import { Component, computed, input, output, signal, ChangeDetectionStrategy } from '@angular/core';
import { ValueChangedEvent } from 'devextreme/ui/date_box';
import moment from 'moment';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import { CommonModule } from '@angular/common';
import { DxDateBoxModule } from 'devextreme-angular/ui/date-box';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
type AllowedTypes = 'date' | 'datetime'

@Component({
  selector: 'tip-date-field',
  templateUrl: './tip-date-field.component.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    DxDateBoxModule
  ]
})
export class TipDateFieldComponent {
  /**
   * The id of the dx date box
   */
  elementId = input<string>();
  /**
   * The id of the input html element
   */
  inputId = input<string>();
  /**
   * 'date' to show date without time, 'datetime' to show with time.
   * Default is 'date'
   */
  type = input<AllowedTypes>('date');
  /**
   * In format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
   * Default is '1753-01-01'
   */
  min = input<string>("1753-01-01");
  /**
   * In format: yyyy-MM-dd | yyyy-MM-dd hh:mm a. E.g 2021-06-30, 2021-06-30 02:50 PM
   * Default is '9999-12-31'
   */
  max = input<string>("9999-12-31");
  /**
   * The message that will be shown when the date is out of the min-max range. The following static method can be used to generate this type of message: getDefaultDateOutOfRangeMessage and this is called by default
   */
  dateOutOfRangeMessage = input<string>();
  /**
   * Whether the date out of range warning should be shown in modal.
   * If false, then a red popover warning will be shown just below the date box.
   * By default true.
   */
  showMessageInModal = input<boolean>(true);
  /**
   * The css class for the dx date box element
   */
  className = input<any>();
  /**
   * Alternate of ngClass
   */
  cssClassMap = input<any>();

  cssStyle = input<string>();
  /**
   * If true, then the date box will be read-only
   */
  readOnly = input<boolean>();
  /**
   * The title that will be shown when hover
   */
  elementTitle = input<string>();
  /**
   * The value of the date field. Two way binding supported.
   */
  value = input<any>();
  /**
   * If showSeconds is true, then the datetime field will show seconds
   */
  showSeconds = input<boolean>();
  /**
   * dx-date-box's width
   */
  width = input<string>();

  // Signal-based outputs for all events
  readonly valueChange = output<any>();
  readonly onValueChanged = output<any>();
  readonly onFocusOut = output<any>();
  readonly onFocusIn = output<any>();

  readonly lang = computed(() => this.tipSharedService.angularDataService?.languageObject()?.[0]);

  // Compute the effective date out of range message: custom override or default computed message
  readonly effectiveDateOutOfRangeMessage = computed<string>(() => {
    const langValue = this.lang();
    if (!langValue) {
      return "";
    }
    // Use custom message if provided via input, otherwise compute default
    return this.dateOutOfRangeMessage() ||
      TipDateFieldComponent.getDefaultDateOutOfRangeMessage(
        this.min(),
        this.max(),
        langValue,
        TipDateFieldComponent.getDefaultDateFormatForMessage(this.type(), this.showSeconds())
      );
  });

  // Computed signals for format and placeholder based on type and showSeconds inputs
  readonly maskFormat = computed(() =>
    TipDateFieldComponent.getDefaultDisplayFormat(this.type(), this.showSeconds())
  );

  readonly placeholder = computed(() =>
    TipDateFieldComponent.getDefaultPlaceHolder(this.type(), this.showSeconds())
  );

  readonly showingWarning = signal<boolean>(false);

  constructor(readonly tipSharedService: TipSharedService) {
  }

  showWarning(message, focusElement) {
    if (!this.showingWarning()) {
      this.showingWarning.set(true);
      this.tipSharedService.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK).then(() => {
        const min = this.min();
        const max = this.max();
        let validDate: Date;
        if (isNullOrEmpty(min)) {
          validDate = isNullOrEmpty(max) ? new Date() : new Date(max + 'T00:00:00');
        } else {
          validDate = new Date(min + 'T00:00:00');
        }
        this.valueChange.emit(validDate);
        focusElement.focus();
        this.showingWarning.set(false);
      });
    }
  }

  validate(e: ValueChangedEvent) {
    if (e.event) {
      if (e.component.option('isValid')) {
        this.onValueChanged.emit(e);
      } else {
        const message = this.effectiveDateOutOfRangeMessage();
        if (this.showMessageInModal() && message) {
          this.showWarning(message, e.component);
        } else {
          e.component.focus();
        }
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
      return (lang.DATE_CANNOT_BE_BEFORE || "").replace("%1%", moment(min).format(displayFormat));
    }
    if (!min && max) {
      return (lang.DATE_CANNOT_BE_AFTER || "").replace("%1%", moment(max).format(displayFormat));
    }
    if (min && max) {
      return (lang.DATE_NEEDS_TO_BE_WITHIN || "").replace("%1%", moment(min).format(displayFormat))
        .replace("%2%", moment(max).format(displayFormat));
    }
    return "";
  }
}
