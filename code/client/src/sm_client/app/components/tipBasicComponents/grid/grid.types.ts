import { DxDataGridComponent } from "devextreme-angular";
import { DxoColumnChooserComponent, DxoExportComponent, DxoFilterRowComponent, DxoGroupingComponent, DxoGroupPanelComponent, DxoHeaderFilterComponent, DxoPagingComponent, DxoScrollingComponent, DxoSelectionComponent, DxoSortingComponent, DxoStateStoringComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested";
import { CellClickEvent, Column as DxGridColumn, ContentReadyEvent, ContextMenuPreparingEvent, ExportingEvent, RowClickEvent, SelectionChangedEvent } from "devextreme/ui/data_grid"

export type TipGridColumn = DxDataGridComponent['columns'][0]

export type ColumnChooser = {
    enabled?: DxoColumnChooserComponent["enabled"];
    height?: DxoColumnChooserComponent["height"];
    width?: DxoColumnChooserComponent["width"];
    mode?: DxoColumnChooserComponent["mode"];
    emptyPanelText?: DxoColumnChooserComponent["emptyPanelText"];
}

export type ExportConfig = {
    enabled?: DxoExportComponent["enabled"]
    fileName?: DxoExportComponent["fileName"]
    allowExportSelectedData?: DxoExportComponent["allowExportSelectedData"]
}

export type GroupingConfig = {
    autoExpandAll?: DxoGroupingComponent["autoExpandAll"];
    expandMode?: DxoGroupingComponent["expandMode"];
}

export type GroupPanelConfig = {
    visible?: DxoGroupPanelComponent["visible"]
}
export type FilterRowConfig = {
    visible?: DxoFilterRowComponent["visible"]
}
export type HeaderFilterConfig = {
    visible?: DxoHeaderFilterComponent["visible"]
    allowSearch?: DxoHeaderFilterComponent["allowSearch"]
}
export type SortingConfig = {
    mode?: DxoSortingComponent["mode"]
}
export type SelectionConfig = {
    mode?: DxoSelectionComponent["mode"]
}
export type PagingConfig = {
    enabled?: DxoPagingComponent["enabled"]
    pageSize?: DxoPagingComponent["pageSize"]
}
export type ScrollingConfig = {
    mode?: DxoScrollingComponent["mode"];
    showScrollbar?: DxoScrollingComponent["showScrollbar"];
    useNative?: DxoScrollingComponent["useNative"];
    scrollByContent?: DxoScrollingComponent["scrollByContent"];
    scrollByThumb?: DxoScrollingComponent["scrollByThumb"];
}
export type StateStoringConfig = {
    enabled?: DxoStateStoringComponent["enabled"];
    savingTimeout?: DxoStateStoringComponent["savingTimeout"];
    type?: DxoStateStoringComponent["type"];
    customLoad?: DxoStateStoringComponent["customLoad"];
    customSave?: DxoStateStoringComponent["customSave"];
}

export type ToolbarConfig = {
    items?: DxoToolbarComponent["items"]
}
export type TipGridConfig<TRowData> = {
    // Grid types
    dataSource?: DxDataGridComponent["dataSource"];
    columns?: DxDataGridComponent["columns"];
    allowColumnReordering?: DxDataGridComponent["allowColumnReordering"];
    allowColumnResizing?: DxDataGridComponent["allowColumnResizing"];
    cacheEnabled?: DxDataGridComponent["cacheEnabled"];
    columnAutoWidth?: DxDataGridComponent["columnAutoWidth"];
    columnResizingMode?: DxDataGridComponent["columnResizingMode"];
    customizeColumns?: (columns: Array<DxGridColumn<TRowData>>) => any;
    height?: DxDataGridComponent["height"];
    rowAlternationEnabled?: DxDataGridComponent["rowAlternationEnabled"];
    wordWrapEnabled?: DxDataGridComponent["wordWrapEnabled"];
    onCellClick?: ($event: CellClickEvent) => any; 
	onContentReady?: ($event: ContentReadyEvent) => any;
    onContextMenuPreparing?: ($event: ContextMenuPreparingEvent) => void; 
    onExporting?: ($event: ExportingEvent) => any; 
    onRowClick?: ($event: RowClickEvent) => any;
    onSelectionChanged?: ($event: SelectionChangedEvent) => any;
    
    // Other types
    columnChooser?: ColumnChooser,
    export?: ExportConfig,
    grouping?: GroupingConfig,
    groupPanel?: GroupPanelConfig,
    filterRow?: FilterRowConfig,
    headerFilter?: HeaderFilterConfig,
    sorting?: SortingConfig,
    selection?: SelectionConfig,
    paging?: PagingConfig,
    scrolling?: ScrollingConfig,
    stateStoring?: StateStoringConfig,
    toolbar?: ToolbarConfig,
}