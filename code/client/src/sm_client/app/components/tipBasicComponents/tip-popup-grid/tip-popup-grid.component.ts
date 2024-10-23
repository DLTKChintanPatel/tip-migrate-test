import { AfterViewInit, Component, Input, ViewChild } from "@angular/core";
import { GridComponent } from "../grid/grid.component";
import { TipQaUiElement } from "../tip-qa-ui/tip-qa-ui.types";

@Component({
    selector: 'tip-popup-grid',
    templateUrl: './tip-popup-grid.html'
})
export class TipPopupGridComponent implements AfterViewInit {
    @Input() element: TipQaUiElement;
    @Input() lang: any;

    @ViewChild(GridComponent) gridComponent: GridComponent;

    isGridEdited: boolean = false;
    currentSelectedRecordIndex: number;

    ngAfterViewInit(): void {
        this.element.dataGrid = this.gridComponent;
    }

    allowPrev() {
        return !this.element.isReadOnly;
    }

    allowNext() {
        return !this.element.isReadOnly;
    }

    allowAdd() {
        return !this.element.isReadOnly;
    }

    allowDelete() {
        return !this.element.isReadOnly;
    }

    allowSave() {
        return !this.element.isReadOnly;
    }

    allowCancel() {
        return !this.element.isReadOnly;
    }

    firstRecord() {}

    prevRecord() {}

    nextRecord() {}

    lastRecord() {}

    addNewRow() {}

    deleteRow() {}

    saveChanges() {}

    cancelChanges() {}
}