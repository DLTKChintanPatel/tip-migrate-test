// LINT_TAG 84876437C54ACDA8306E5D1CC7B9BFFDD8929E061BC51DD247E136CE523ED228
'use strict';

let lastGeneratedValue = 1;
let activeComponent = 0;

function generateUniqueId() {
    if (activeComponent == 0) {
        lastGeneratedValue = 0;
    }
    lastGeneratedValue++;
    return lastGeneratedValue;
}

class AutoGrowableTextBoxController {
    constructor($timeout, $scope) {
        this.$timeout = $timeout;
        this.name = 'autoGrowableTextBox';
        this.$scope = $scope;
        this.$onInit = () => this.initialize();
        this.$onDestroy = () => this.destroyed();
        this.parentSizeWatcher = null;
    }

    getWidthOfParentController(scope) {
        if (scope.input) {
            if (scope.parentSelector) {
                return scope.input.closest(scope.parentSelector).width();
            } else {
                return scope.input.parent().width();
            }
        }
        return 0;
    }

    watchParentSize() {
        this.parentSizeWatcher = this.$scope.$watch((scope) => {
            return this.getWidthOfParentController(scope.vm);
        }, () => this.check());
    }

    initialize() {
        activeComponent++;
        this.id = this.elementId ? this.elementId : ("tip-auto-growable-text-box-" + generateUniqueId());
        this.$timeout(() => {
            this.input = angular.element("#" + this.id);
            this.inputMaxWidth = this.calculateWidth(this.maxWidth, this.widthInUnit, this.getWidthOfParentController(this));
            this.inputMinWidth = this.calculateWidth(this.minWidth, this.widthInUnit, 10);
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
            this.check();
            if (this.widthInUnit == '%') {
                this.watchParentSize();
            }
        }, 100);
    }

    calculateWidth(width, unit, defaultValue) {
        let calculatedWidth = defaultValue;
        if (width) {
            let value = Number.parseInt(width);
            if (unit == '%') {
                calculatedWidth = (this.getWidthOfParentController(this) * value) / 100;
            } else {
                calculatedWidth = width;
            }
        }
        return calculatedWidth;
    }

    destroyed() {
        if (this.parentSizeWatcher) {
            this.parentSizeWatcher();
        }
        this.testSubject.remove();
        activeComponent--;
    }

    preventEnter($event) {
        $event.preventDefault();
        if (this.onFocusOut) {
            this.onFocusOut();
        }
    }

    check(fromNgChange) {
        let input = this.input;
        let val = input.val();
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
        } else if (newTotalWidth > inputMaxWidth) {
            input.width(inputMaxWidth - existingPadding);
        }

        let element = input.get(0);
        element.style.height = "20px";
        element.style.height = (element.scrollHeight) + "px";
        if (fromNgChange) {
            this.onValueChanged();
        }
    }
}

export default AutoGrowableTextBoxController;
