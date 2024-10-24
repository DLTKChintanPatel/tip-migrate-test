import { AfterViewInit, Component, Input, ViewChild } from "@angular/core";
import { GridComponent } from "../grid/grid.component";
import { TipQaUiElement } from "../tip-qa-ui/tip-qa-ui.types";
import { GridHelper } from "../grid/gridHelper.util";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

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
    gridHelper: GridHelper;

    constructor(private tipSharedService: TipSharedService) {}

    ngAfterViewInit(): void {
        this.prepareGridHelpAndConfig();
    }

    prepareGridHelpAndConfig() {
        this.element.dataGrid = this.gridComponent;
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.element.gridContainer, this.element.genericName, this.gridComponent.getGridInstance());
        this.element.gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        this.element.gridConfig.toolbar = this.gridHelper.getToolBarConfig(this.element.gridConfig.columns);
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