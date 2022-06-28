import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'auto-growable-text-box',
  templateUrl: './autoGrowableTextBox.html'
})



export class AutoGrowableTextBoxComponent implements AfterViewInit, OnDestroy, OnChanges {
    @Input() elementId: string | number;
    @Input() maxWidth: number;
    @Input() minWidth: number;
    @Input() widthInUnit: '%' | 'px';
    @Input() parentSelector: string;
    @Input() className: string;
    @Input() blurOnEnter: boolean;
    @Input() textValue: string;
    @Input() siblingSelectorToNegate: string;
    @Input() extraSpace: number;
    @Output() textValueChange = new EventEmitter<string>();
    @Output() onFocusOut = new EventEmitter();

    @ViewChild('textAreaElement', { static: false }) textAreaElement: ElementRef;

    previousParentWidth : number = 0;
    inputMaxWidth: number;
    inputMinWidth: number;
    testSubject: HTMLElement;
    input: HTMLTextAreaElement;



    
    constructor() {
        // this.parentSizeWatcher = null;
    }

    ngAfterViewInit(): void {
        this.initialize();
    }

    ngOnDestroy(): void {
        this.destroyed();
    }

    ngOnChanges(): void {
        if (this.widthInUnit == '%' && this.previousParentWidth !== this.getWidthOfParentElement()) {
            this.previousParentWidth = this.getWidthOfParentElement();
            this.inputMaxWidth = this.getInputMaxWidth();
            this.inputMinWidth = this.getInputMinWidth();
            this.check(false);
        }
    }

    getWidthOfParentElement(): number {
        if (this.textAreaElement.nativeElement) {
            return this.getParentElement().offsetWidth;
        }
        return 0;
    }

    getParentElement(): HTMLElement{
        if (this.parentSelector) {
            return (this.textAreaElement.nativeElement as HTMLTextAreaElement).closest(this.parentSelector);
        }
        return (this.textAreaElement.nativeElement as HTMLTextAreaElement).parentElement;
    }

    getInputMaxWidth(): number {
        return this.calculateWidth(this.maxWidth, this.widthInUnit, this.getWidthOfParentElement()) - this.getSiblingSelectorWidth() - this.getExtraSpace();
    }

    getInputMinWidth(): number {
        return this.calculateWidth(this.minWidth, this.widthInUnit, 10);
    }

    initialize(): void {
            this.input = this.textAreaElement.nativeElement;
            this.inputMaxWidth = this.getInputMaxWidth();
            this.inputMinWidth = this.getInputMinWidth();
            this.testSubject = new HTMLElement();
            this.testSubject.style.position = 'absolute';
            this.testSubject.style.display = 'none';
            this.testSubject.style.left = "-9999";
            this.testSubject.style.top = "-9999";
            this.testSubject.style.width = "auto";
            this.testSubject.style.whiteSpace = "nowrap";
            this.testSubject.style.fontSize = this.input.style.fontSize;
            this.testSubject.style.fontFamily = this.input.style.fontFamily;
            this.testSubject.style.fontWeight = this.input.style.fontWeight;
            this.testSubject.style.letterSpacing = this.input.style.letterSpacing;
            this.input.parentElement.insertBefore(this.testSubject, this.input);
            this.input.focus();
            this.check(false);
    }

    getSiblingSelectorWidth(): number {
        const parentElement = this.getParentElement();
        if (this.siblingSelectorToNegate && parentElement) {
            let sibling: HTMLElement = parentElement.querySelector(this.siblingSelectorToNegate);
            if (sibling) {
                return sibling.offsetWidth;
            }
        }
        return 0;
    }

    getExtraSpace(): number {
        let value = 0;
        if (this.extraSpace) {
            value = this.extraSpace;
            if (Number.isNaN(value)) {
                value = 0;
            }
        }
        return value;
    }

    calculateWidth(width: number, unit: string, defaultValue: number): number {
        let calculatedWidth = defaultValue;
        if (width) {
            if (unit == '%') {
                calculatedWidth = (this.getWidthOfParentElement() * width) / 100;
            } else {
                calculatedWidth = width;
            }
        }
        return calculatedWidth;
    }

    destroyed(): void {
        this.testSubject.remove();
    }

    focusOut(): void {
        if (this.onFocusOut) {
            this.onFocusOut.emit();
        }
    }

    check(fromNgChange: boolean): void {
        let input = this.input;
        let val = input.value;
        let newLineExist = typeof val == "string" && val.match(/(?:\r\n|\r|\n)/g);
        if (this.blurOnEnter && newLineExist && this.hasOwnProperty("ngModel")) {
            val = val.replace(/(?:\r\n|\r|\n)/g, ' ');
            this.textValue = val;
        }
        // Enter new content into testSubject
        let escaped = val.replace(/&/g, '&amp;')
            .replace(/\s/g, '&nbsp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        this.testSubject.innerHTML = escaped;
        // Calculate new width + whether to change
        const existingPadding = input.offsetWidth - parseInt(input.style.width);
        const extraSpace = 2;
        let testerWidth = this.testSubject.offsetWidth;
        let testerWidthWithPaddingAndExtra = testerWidth + existingPadding + extraSpace;
        let newTotalWidth = testerWidthWithPaddingAndExtra >= this.inputMinWidth ? testerWidthWithPaddingAndExtra : this.inputMinWidth;
        let newWidth = newTotalWidth - existingPadding;
        let currentWidth = parseInt(input.style.width);
        let inputMaxWidth = this.inputMaxWidth - extraSpace; // Text area take 2px extra space
        let isValidWidthChange = (newWidth < currentWidth && newTotalWidth >= this.inputMinWidth) ||
            (newTotalWidth > this.inputMinWidth && newTotalWidth < inputMaxWidth);

        // Animate width
        if (isValidWidthChange) {
            input.style.width = newWidth + "px";
        } else if (newTotalWidth >= inputMaxWidth) {
            input.style.width = (inputMaxWidth - existingPadding) + "px";
        }

        input.style.height = "20px";
        input.style.height = (input.scrollHeight) + "px";
        if (fromNgChange) {
            this.textValueChange.emit(val);
        }
    }
    
}