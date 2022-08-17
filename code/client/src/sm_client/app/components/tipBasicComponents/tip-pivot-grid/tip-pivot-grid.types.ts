import { DxPivotGridComponent } from "devextreme-angular";
import { ContentReadyEvent } from "devextreme/ui/pivot_grid";
import { CommonStateStoringConfig } from "../abstracts/tip-dx-list-helper";
type StateStoringConfig = CommonStateStoringConfig;
export type TipPivotGridConfig = {
    onContentReady?: ($event: ContentReadyEvent) => any;
    allowSortingBySummary?: DxPivotGridComponent["allowSortingBySummary"];
    allowFiltering?: DxPivotGridComponent["allowFiltering"];
    showBorders?: DxPivotGridComponent["showBorders"];
    showColumnGrandTotals?: DxPivotGridComponent["showColumnGrandTotals"];
    showRowGrandTotals?: DxPivotGridComponent["showRowGrandTotals"];
    showRowTotals?: DxPivotGridComponent["showRowTotals"];
    showColumnTotals?: DxPivotGridComponent["showColumnTotals"];
    stateStoring?: StateStoringConfig;
}