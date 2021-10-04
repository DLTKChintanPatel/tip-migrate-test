// LINT_TAG FC206A6303F46E74D0A9839FBC629D80966493BD0CCD9085BC180E41B0084ECE
'use strict';

class TipqaUiLabelController {
    constructor() {
        this.name = 'tipqaUiLabel';
        this.editable = false;
        this.sortableParent = null;
    }

    startLabelEdit($event) {
        if (this.element.labelEditEnabled && this.element.localizationService) {
            if ($event && $event.target) {
                let labelElement = $event.target;
                this.sortableParent = $(labelElement).closest('[ui-sortable]');
                // without disabling sortable element, blur event does not work properly
                if (this.sortableParent && this.sortableParent.sortable) {
                    this.sortableParent.sortable('disable');
                }
                $event.stopPropagation();
                this.editable = true;
            }
        }
    }

    finishLabelEdit() {
        if (this.sortableParent) {
            this.sortableParent.sortable('enable');
            this.sortableParent = null;
        }
        if (this.element.localizationService) {
            let text = this.element.localizationService.modifiedLang[this.element.displayLabelID];
            if (text) {
                text = text.trim();
            }
            this.element.localizationService.labelModificationCompleted(this.element.displayLabelID, text);
        }
        this.editable = false;
    }
}

export default TipqaUiLabelController;
