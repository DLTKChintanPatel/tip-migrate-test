import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnDestroy, Output, ViewChild, ChangeDetectionStrategy, ChangeDetectorRef, SimpleChanges, input, output, viewChild, model, effect, untracked } from '@angular/core';

@Component({
  selector: 'tip-auto-growable-text-box',
  templateUrl: './auto-growable-text-box.html',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class AutoGrowableTextBoxComponent implements AfterViewInit, OnDestroy {
    elementId = input<string | number>();
    maxWidth = input<number>();
    minWidth = input<number>();
    widthInUnit = input<'%' | 'px'>();
    parentSelector = input<string>();
    className = input<string>();
    blurOnEnter = input<boolean>();
    textValue = model<string>();
    siblingSelectorToNegate = input<string>();
    extraSpace = input<number>();
    textValueChange = output<string>();
    onFocusOut = output<void>();

    textAreaElement = viewChild<ElementRef>('textAreaElement');

    previousParentWidth : number = 0;
    inputMaxWidth: number;
    inputMinWidth: number;
    testSubject: any;
    input: any;
    observer: ResizeObserver;
    private lastTextValue: string | undefined;


    constructor() {
        effect(() => {
            const textVal = this.textValue();
            // ✅ Only run if value actually changed (prevent infinite loop)
            if (textVal !== undefined && this.input && textVal !== this.lastTextValue) {
                this.lastTextValue = textVal;
                this.check(false);
            }
        });
    }

    ngAfterViewInit(): void {
        this.initialize();

        this.observer = new ResizeObserver(entries => {
            entries.forEach(() => {
                this.inputMaxWidth = this.getInputMaxWidth();
                this.inputMinWidth = this.getInputMinWidth();
                this.check(false);
            });
        });

        this.observer.observe(this.getParentElement(this.textAreaElement().nativeElement));
    }

    ngOnDestroy(): void {
        if (this.testSubject) {
            this.testSubject.remove();
        }
        if (this.observer) {
            this.observer.disconnect();
        }
    }

    getWidthOfParentElement(): number {
        if (this.textAreaElement()) {
            return this.getParentElement(this.input).width();
        }
        return 0;
    }

    getParentElement(element) {
        if (this.parentSelector() && element) {
            return element.closest(this.parentSelector());
        }
        return element.parent;
    }

    getInputMaxWidth(): number {
        return this.calculateWidth(this.maxWidth(), this.widthInUnit(), this.getWidthOfParentElement()) - this.getSiblingSelectorWidth() - this.getExtraSpace();
    }

    getInputMinWidth(): number {
        return this.calculateWidth(this.minWidth(), this.widthInUnit(), 10);
    }

    initialize(): void {
            this.input = $(this.textAreaElement().nativeElement);
            this.inputMaxWidth = this.getInputMaxWidth();
            this.inputMinWidth = this.getInputMinWidth();
            this.testSubject = $('<tester/>').css({
                "position":      'absolute',
                "display":       'none',
                "top":           -9999,
                "left":          -9999,
                "width":         'auto',
                "fontSize":      this.input.css('fontSize'),
                "fontFamily":    this.input.css('fontFamily'),
                "fontWeight":    this.input.css('fontWeight'),
                "letterSpacing": this.input.css('letterSpacing'),
                "whiteSpace":    'nowrap'
            });
            this.testSubject.insertAfter(this.input);
            this.input.trigger('focus');
            this.check(false);
    }

    getSiblingSelectorWidth(): number {
        const parentElement = this.getParentElement(this.input);
        if (this.siblingSelectorToNegate() && parentElement) {
            let sibling = parentElement.find(this.siblingSelectorToNegate());
            if (sibling.length > 0) {
                return sibling.outerWidth(true);
            }
        }
        return 0;
    }

    getExtraSpace(): number {
        let value = 0;
        if (this.extraSpace()) {
            value = this.extraSpace();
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
        let val = input.val();
        let newLineExist = typeof val == "string" && val.match(/(?:\r\n|\r|\n)/g);
        if (this.blurOnEnter() && newLineExist) {
            val = val.replace(/(?:\r\n|\r|\n)/g, ' ');
            this.lastTextValue = val;
            this.textValue.set(val);
        }
        // Enter new content into testSubject
        let escaped = val.replace(/&/g, '&amp;')
            .replace(/\s/g, '&nbsp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        this.testSubject.html(escaped);
        // Calculate new width + whether to change
        const existingPadding = input.innerWidth() - input.width();
        const extraSpace = 2;
        let testerWidth = this.testSubject.width();
        let testerWidthWithPaddingAndExtra = testerWidth + existingPadding + extraSpace;
        let newTotalWidth = testerWidthWithPaddingAndExtra >= this.inputMinWidth ? testerWidthWithPaddingAndExtra : this.inputMinWidth;
        let newWidth = newTotalWidth - existingPadding;
        let currentWidth = input.width();
        let inputMaxWidth = this.inputMaxWidth - extraSpace; // Text area take 2px extra space
        let isValidWidthChange = (newWidth < currentWidth && newTotalWidth >= this.inputMinWidth) ||
            (newTotalWidth > this.inputMinWidth && newTotalWidth < inputMaxWidth);

        // Animate width
        if (isValidWidthChange) {
            input.width(newWidth);
        } else if (newTotalWidth >= inputMaxWidth) {
            input.width(inputMaxWidth - existingPadding);
        }

        let element = input.get(0);
        element.style.height = "20px";
        element.style.height = (element.scrollHeight) + "px";
        if (fromNgChange) {
            this.textValueChange.emit(val);
        }
    }

}
