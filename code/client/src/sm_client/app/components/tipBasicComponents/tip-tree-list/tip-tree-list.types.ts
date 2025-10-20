import { DxTreeListComponent } from "devextreme-angular";
import { DxoColumnChooserComponent, DxoEditingComponent, DxoExportComponent, DxoGroupingComponent, DxoGroupPanelComponent, DxoFilterRowComponent, DxoHeaderFilterComponent, DxoSortingComponent, DxoSelectionComponent, DxoPagingComponent, DxoScrollingComponent, DxoStateStoringComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested";
import { CellClickEvent, CellPreparedEvent, Column, ContentReadyEvent, ContextMenuPreparingEvent, EditingStartEvent, EditorPreparingEvent, FocusedRowChangedEvent, InitNewRowEvent, RowClickEvent, RowInsertedEvent, RowInsertingEvent, RowPreparedEvent, RowRemovedEvent, SelectionChangedEvent, ToolbarPreparingEvent } from "devextreme/ui/tree_list";
import { ExportingEvent } from "devextreme/viz/chart";
import { CommonStateStoringConfig, CommonToolbarConfig } from "../abstracts/tip-dx-list-helper";

export type TipTreeListColumn = DxTreeListComponent['columns'][0] & {
    id?: string;
};

type ColumnChooser = {
    enabled?: DxoColumnChooserComponent["enabled"];
    height?: DxoColumnChooserComponent["height"];
    width?: DxoColumnChooserComponent["width"];
    mode?: DxoColumnChooserComponent["mode"];
    emptyPanelText?: DxoColumnChooserComponent["emptyPanelText"];
}

type EditingConfig = {
    mode?: DxoEditingComponent["mode"]
    allowUpdating?: DxoEditingComponent["allowUpdating"]
}
type FilterRowConfig = {
    visible?: DxoFilterRowComponent["visible"]
    applyFilter?: DxoFilterRowComponent["applyFilter"]
}
type HeaderFilterConfig = {
    visible?: DxoHeaderFilterComponent["visible"]
    allowSearch?: DxoHeaderFilterComponent["allowSearch"]
}
type SortingConfig = {
    mode?: DxoSortingComponent["mode"]
}
type SelectionConfig = {
    mode?: DxoSelectionComponent["mode"],
    allowSelectAll?: DxoSelectionComponent["allowSelectAll"],
    selectAllMode?: DxoSelectionComponent["selectAllMode"],
    showCheckBoxesMode?: DxoSelectionComponent["showCheckBoxesMode"],
}
type PagingConfig = {
    enabled?: DxoPagingComponent["enabled"]
    pageSize?: DxoPagingComponent["pageSize"]
}
type ScrollingConfig = {
    mode?: DxoScrollingComponent["mode"];
    showScrollbar?: DxoScrollingComponent["showScrollbar"];
    useNative?: DxoScrollingComponent["useNative"];
    scrollByContent?: DxoScrollingComponent["scrollByContent"];
    scrollByThumb?: DxoScrollingComponent["scrollByThumb"];
}
type StateStoringConfig = CommonStateStoringConfig;
type ToolbarConfig = CommonToolbarConfig;
export type TipTreeListConfig<TRowData> = {
    // Tree types
    dataSource?: DxTreeListComponent["dataSource"];
    columns?: DxTreeListComponent["columns"];
    allowColumnReordering?: DxTreeListComponent["allowColumnReordering"];
    allowColumnResizing?: DxTreeListComponent["allowColumnResizing"];
    cacheEnabled?: DxTreeListComponent["cacheEnabled"];
    columnAutoWidth?: DxTreeListComponent["columnAutoWidth"];
    columnResizingMode?: DxTreeListComponent["columnResizingMode"];
    customizeColumns?: (columns: Array<Column<TRowData>>) => any;
	focusedRowEnabled?: DxTreeListComponent["focusedRowEnabled"];
    height?: DxTreeListComponent["height"];
    keyExpr?: DxTreeListComponent["keyExpr"];
    parentIdExpr?: DxTreeListComponent["parentIdExpr"];
    autoExpandAll?: DxTreeListComponent["autoExpandAll"];
    showRowLines?: DxTreeListComponent["showRowLines"];
    rowAlternationEnabled?: DxTreeListComponent["rowAlternationEnabled"];
    wordWrapEnabled?: DxTreeListComponent["wordWrapEnabled"];
    onCellClick?: ($event: CellClickEvent) => any; 
	onContentReady?: ($event: ContentReadyEvent) => any;
    onContextMenuPreparing?: ($event: ContextMenuPreparingEvent) => void; 
    onEditorPreparing?: ($event: EditorPreparingEvent) => any;
	onEditingStart?: ($event: EditingStartEvent) => any;
    onExporting?: ($event: ExportingEvent) => any; 
	onInitNewRow?: ($event: InitNewRowEvent) => any;
    onRowClick?: ($event: RowClickEvent) => any;
	onRowInserted?: ($event: RowInsertedEvent) => any;
	onRowInserting?: ($event: RowInsertingEvent) => any;
	onRowRemoved?: ($event: RowRemovedEvent) => any;
    onSelectionChanged?: ($event: SelectionChangedEvent) => any;
    onFocusedRowChanged?: ($event: FocusedRowChangedEvent) => any;
    onCellPrepared?: ($event: CellPreparedEvent) => any;
    onRowPrepared?: ($event: RowPreparedEvent) => any;
    
    // Other types
    columnChooser?: ColumnChooser,
    editing?: EditingConfig,
    filterRow?: FilterRowConfig,
    headerFilter?: HeaderFilterConfig,
    sorting?: SortingConfig,
    selection?: SelectionConfig,
    paging?: PagingConfig,
    scrolling?: ScrollingConfig,
    stateStoring?: StateStoringConfig,
    toolbar?: ToolbarConfig,
}