// LINT_TAG 3DFE936A3EAC80E9C360C7CC4786260952EBC46741BDAB035BAE4150A91BFADB
'use strict';

class TipqaUiLabelController {
    constructor($scope) {
        this.name = 'tipqaUiLabel';
        this.$scope = $scope;
        this.editable = false;
        this.sortableParent = null;
        this.displayLabelId = '';
        this.displayLabelWatcher = null;
        this.$onInit = () => this.initialize();
        this.$onDestroy = () => this.destroyed();
    }

    initialize() {
        this.watchDisplayLabel();
        this.setDisplayLabelId();
    }

    setDisplayLabelId() {
        this.displayLabelId = this.alternateLabelId ? this.alternateLabelId : this.element.displayLabelID;
    }

    destroyed() {
        if (this.displayLabelWatcher) {
            this.displayLabelWatcher();
        }
    }

    deNull(str) {
        return str ? str : '';
    }

    watchDisplayLabel() {
        this.displayLabelWatcher = this.$scope.$watch((scope) => {
            return this.deNull(scope.vm.alternateLabelId) + "#" + this.deNull(scope.vm.element.displayLabelID);
        }, () => {
            this.setDisplayLabelId();
        });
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
            let text = this.element.localizationService.modifiedLang[this.displayLabelId];
            if (text) {
                text = text.trim();
            }
            this.element.localizationService.labelModificationCompleted(this.displayLabelId, text);
        }
        this.editable = false;
    }
}

export default TipqaUiLabelController;
