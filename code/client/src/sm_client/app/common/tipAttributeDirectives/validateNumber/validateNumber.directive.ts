import { computed, Directive, ElementRef, HostListener, Input } from "@angular/core";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "../../dataservice/angularDataService.service";

@Directive({
    selector: 'input[validate-number]',
    standalone: true
})
export class ValidateNumber{
  readonly lang = computed(() => this.angularDataService?.languageObject()?.[0]);
  @Input() min: string;
  @Input() max: string;

  constructor(private element: ElementRef, private messageDialogBoxService: MessageDialogBoxService, public angularDataService: AngularDataService){
  }

  @HostListener('blur', ['$event']) onBlur($event) {
    this.minMaxValidation();
  }

  private minMaxValidation(): void {
    let value = this.element.nativeElement.value;
    let valid = true;
    if (value !== null && value !== undefined && value.length > 0) {
      let firstRegex = /^-?[0-9]+$/g;
      let secondRegex = /^\.[0-9]+$/g;
      let decimalIndex = value.indexOf('.');
      if (decimalIndex == -1) {
        if (!value.match(firstRegex)) {
          valid = false;
        }
      } else {
        if ((decimalIndex > 0 && !value.substring(0, decimalIndex).match(firstRegex)) || !value.substring(decimalIndex).match(secondRegex)) {
          valid = false;
        }
      }
      if (decimalIndex == 0 && valid) {
        this.element.nativeElement.value = '0' + value;
      }
    }
    if (!valid) {
      let warningMessage = this.lang()?.INVALID_NUMERIC_FORMAT;
      this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
        .then(() => {
          this.element.nativeElement.focus()
        });
    }
    if (value !== null && value !== undefined && value.length > 0 && valid) {
      if (typeof value != 'number') {
        value = parseFloat(value);
      }
      if (value == Number.MIN_VALUE || value == Number.MAX_VALUE || value == Infinity || value == -Infinity || isNaN(value)) {
        valid = false;
      }
      if ((this.min !== undefined && this.min !== null && this.min !== '') && value < parseFloat(this.min)) {
        valid = false;
      }
      if ((this.max !== undefined && this.max !== null && this.max !== '') && value > parseFloat(this.max)) {
        valid = false;
      }
      if (!valid) {
        let warningMessage = null;
        if (this.min !== undefined && this.min !== null && this.min !== '') {
          if (this.max !== undefined && this.max !== null && this.max !== '') {
            warningMessage = this.lang()?.INVALID_NUMERIC_RANGE_MIN_MAX.replace('%1%', this.min).replace('%2%', this.max);
          } else {
            warningMessage = this.lang()?.INVALID_NUMERIC_RANGE_MIN.replace('%1%', this.min);
          }
        } else if (this.max !== undefined && this.max !== null && this.max !== '') {
          warningMessage = this.lang()?.INVALID_NUMERIC_RANGE_MAX.replace('%1%', this.max);
        } else {
          warningMessage = this.lang()?.INVALID_NUMERIC_RANGE;
        }
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
          .then(() => {
            this.element.nativeElement.focus()
          });
      }
    }
  }
}