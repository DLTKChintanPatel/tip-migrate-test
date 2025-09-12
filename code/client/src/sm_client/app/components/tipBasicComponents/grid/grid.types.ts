import { DxDataGridComponent } from "devextreme-angular";
import { DxoColumnChooserComponent, DxoEditingComponent, DxoExportComponent, DxoFilterRowComponent, DxoGroupingComponent, DxoGroupPanelComponent, DxoHeaderFilterComponent, DxoLoadPanelComponent, DxoPagingComponent, DxoRowDraggingComponent, DxoScrollingComponent, DxoSelectionComponent, DxoSortingComponent, DxoStateStoringComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested";
import { CellClickEvent, Column as DxGridColumn, ContentReadyEvent,
    ContextMenuPreparingEvent, EditingStartEvent, EditorPreparingEvent,
    ExportingEvent, InitNewRowEvent, KeyDownEvent, RowClickEvent,
    RowInsertedEvent, RowInsertingEvent, RowRemovedEvent, RowUpdatedEvent,
    SelectionChangedEvent, RowPreparedEvent, CellPreparedEvent, RowUpdatingEvent,
    RowValidatingEvent, DisposingEvent, RowRemovingEvent,InitializedEvent,
    EditCanceledEvent, OptionChangedEvent, EditorPreparedEvent, FocusedCellChangedEvent, 
    FocusedCellChangingEvent } from "devextreme/ui/data_grid";
import { CommonStateStoringConfig, CommonToolbarConfig } from "../abstracts/tip-dx-list-helper";;
import { GridHelper } from "./gridHelper.util";
import { QueryBuilderQueryType } from "../query-builder/query-builder.types";
import { LoadResultObject } from "devextreme/common/data/custom-store";


export type TipGridColumn = DxDataGridComponent['columns'][0] & {
    id?: string;
  };

export type ColumnChooser = {
    enabled?: DxoColumnChooserComponent["enabled"];
    height?: DxoColumnChooserComponent["height"];
    width?: DxoColumnChooserComponent["width"];
    mode?: DxoColumnChooserComponent["mode"];
    emptyPanelText?: DxoColumnChooserComponent["emptyPanelText"];
}

export type EditingConfig = {
    mode?: DxoEditingComponent["mode"]
    allowUpdating?: DxoEditingComponent["allowUpdating"]
    allowAdding?: DxoEditingComponent["allowAdding"]
    allowDeleting?: DxoEditingComponent["allowDeleting"]
    selectTextOnEditStart?: DxoEditingComponent["selectTextOnEditStart"]
    startEditAction?: DxoEditingComponent["startEditAction"]
    texts?: DxoEditingComponent["texts"]
    confirmDelete?: DxoEditingComponent["confirmDelete"] 
    newRowPosition?: DxoEditingComponent["newRowPosition"] 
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
    applyFilter?: DxoFilterRowComponent["applyFilter"]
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
    mode?: DxoSelectionComponent["mode"];
    allowSelectAll?: DxoSelectionComponent["allowSelectAll"];
    selectAllMode?: DxoSelectionComponent["selectAllMode"];
    showCheckBoxesMode?: DxoSelectionComponent["showCheckBoxesMode"];
}
export type PagingConfig = {
    enabled?: DxoPagingComponent["enabled"]
    pageSize?: DxoPagingComponent["pageSize"]
 
}

export type GridLoadingPanelConfig = {
    showIndicator?: DxoLoadPanelComponent["showIndicator"];
    showPane?: DxoLoadPanelComponent["showPane"];
    text?: DxoLoadPanelComponent["text"];
}

export type ScrollingConfig = {
    mode?: DxoScrollingComponent["mode"];
    showScrollbar?: DxoScrollingComponent["showScrollbar"];
    useNative?: DxoScrollingComponent["useNative"];
    scrollByContent?: DxoScrollingComponent["scrollByContent"];
    scrollByThumb?: DxoScrollingComponent["scrollByThumb"];
    columnRenderingMode?: DxoScrollingComponent["columnRenderingMode"];
    rowRenderingMode?: DxoScrollingComponent["rowRenderingMode"];
    preloadEnabled?: DxoScrollingComponent["preloadEnabled"];
    renderAsync?: DxoScrollingComponent["renderAsync"];
}
export type StateStoringConfig = CommonStateStoringConfig;

export type ToolbarConfig = CommonToolbarConfig;

export type RowDraggingConfig = {
    allowReordering?: DxoRowDraggingComponent["allowReordering"],
    onReorder?: DxoRowDraggingComponent["onReorder"],
    showDragIcons?: DxoRowDraggingComponent["showDragIcons"],
}
export type MasterDetailConfig = {
    enabled?: boolean,
    template?: string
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
    customizeColumns?: (columns: Array<DxGridColumn<TRowData>>, refreshColumnOnly?: boolean) => any;
	focusedRowEnabled?: DxDataGridComponent["focusedRowEnabled"];
    hoverStateEnabled?: DxDataGridComponent["hoverStateEnabled"];
    height?: DxDataGridComponent["height"];
    width?: DxDataGridComponent['width'];
    rowAlternationEnabled?: DxDataGridComponent["rowAlternationEnabled"];
    wordWrapEnabled?: DxDataGridComponent["wordWrapEnabled"];
    showBorders?: DxDataGridComponent["showBorders"];
    keyExpr?: DxDataGridComponent["keyExpr"];
    pager?: DxDataGridComponent["pager"];
    remoteOperations?: DxDataGridComponent["remoteOperations"];
    columnMinWidth?: DxDataGridComponent["columnMinWidth"];
    onCellClick?: ($event: CellClickEvent) => any; 
	onContentReady?: ($event: ContentReadyEvent) => any;
    onContextMenuPreparing?: ($event: ContextMenuPreparingEvent) => void; 
    onEditorPreparing?: ($event: EditorPreparingEvent) => any;
	onEditingStart?: ($event: EditingStartEvent) => any;
    onExporting?: ($event: ExportingEvent) => any; 
    onExported?: ($event: ExportingEvent) => any; 
	onInitNewRow?: ($event: InitNewRowEvent) => any;
	onKeyDown?: ($event: KeyDownEvent) => any;
    onRowClick?: ($event: RowClickEvent) => any;
	onRowInserted?: ($event: RowInsertedEvent) => any;
	onRowInserting?: ($event: RowInsertingEvent) => any;
	onRowRemoved?: ($event: RowRemovedEvent) => any;
	onRowUpdated?: ($event: RowUpdatedEvent) => any;
	onRowUpdating?: ($event: RowUpdatingEvent) => any;
    onSelectionChanged?: ($event: SelectionChangedEvent) => any;
	onRowPrepared?: ($event: RowPreparedEvent) => any;
	onCellPrepared?: ($event: CellPreparedEvent) => any;
	onRowValidating?: ($event: RowValidatingEvent) => any;
    onDisposing?:($event: DisposingEvent) => any;
    onEditCanceled?:($event: EditCanceledEvent) => any;
    onEditorPrepared?: ($event: EditorPreparedEvent) => any;
    onRowRemoving?: ($event: RowRemovingEvent) => any;
    onOptionChanged?:($event: OptionChangedEvent) => any;
    onInitialized?: ($event: InitializedEvent) => any;
    onFocusedCellChanging?: ($event: FocusedCellChangingEvent) => any;
    onFocusedCellChanged?: ($event:  FocusedCellChangedEvent) => any;


    // Other types
    columnChooser?: ColumnChooser,
    export?: ExportConfig,
    editing?: EditingConfig,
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
    rowDragging?: RowDraggingConfig,
    masterDetail?: MasterDetailConfig,
    loadPanel?: GridLoadingPanelConfig,
    // preLoadEnabled?: PreLoadEnabled
    
}

export type TipGridDropdownDTO = {
    "key": string,
    "value": string
}

export type TipGridRowCickTrackerType = {
	"clickTimerId"?: number,
	"lastRowClickedId"?: any,
}

export type TipGridConfigPreparationParams = {
	"dataSource": any, 
	"gridContainer"?: string, 
	"gridHelper"?: GridHelper,
	"isListGrid"?: boolean,
	"performTaskAfterQueryFunc"?: () => void,
	"onHeaderSelectionChangedFunc"?: (data: any, navigateToRecord: boolean) => void,
	"isMultiSelect"?: boolean,
}

export type TipPaginatedGridStateInfo = {
	"loadOptions"?:  { [key: string]: string };
	"currentPageIndex"?: number,
    "pageSize"?: number,
    "pageCount"?: number,
    "totalCount"?: number,
	"pageData"?: Map<number, any[]>,
	"shouldUpdateSelectionOnNextLoad"?: boolean,	
	"allSelectedRows"?: TipPaginatedGridRowMetaData[],
	"selectedHeaderRow"?: TipPaginatedGridRowMetaData,
	"listQueryInitiated"?: boolean,
	"selectedRowIndexesInPage"?: Map<number, number[]>,
	"selectedHeaderRowIndex"?: number,
	"selectedHeaderRowPageIndex"?: number,   
	"rowKeyProperty"?: string,
	"compositeKeyProperty"?: string | string[], // Support for composite keys (GT Process)
	
	"isGridRowDeletionPerformed"?: boolean,
	"deletedRowMetaData"?: TipPaginatedGridRowMetaData
}

export type TipPaginatedGridRowMetaData = {
	"rowKey"?: any,
    "rowIndex"? : number,
    "pageIndex"? : number,
    "rowData"? : any
}

export type TipPaginationQueryFunction = (params: QueryBuilderQueryType) => Promise<LoadResultObject>;
