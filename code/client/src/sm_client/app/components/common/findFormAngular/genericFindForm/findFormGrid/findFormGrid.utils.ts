import { HiddenEvent, ShownEvent } from "devextreme/ui/popup";
import { GridComponent } from "../../../../tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "../../../../tipBasicComponents/grid/grid.types";
import { removeNegativeTabIndexFromExistingModals } from "src/sm_client/app/utils/htmlComponentUtils";
import { calculateTimeDifferenceInSeconds } from "src/sm_client/app/utils/dateUtils";
import { GridHelper } from "../../../../tipBasicComponents/grid/gridHelper.util";
import { Enums } from "../../../enums-angular";

export class FindFormGridUtils {
    clickTimer: Date = null;
    currentTimer: Date = null;
    lastRowCLickedId: number = null;
    constructor() {

    }

    updateGridConfigForFindForm <T> (gridConfig: TipGridConfig<T>, columns: TipGridColumn[], multiSelect?: boolean, gridDoubleClickAction?: Function, onRowSelected?: Function): void {
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 320;
        gridConfig.selection = {
            "mode":                 multiSelect ? 'multiple' : 'single',
            "showCheckBoxesMode":   multiSelect ? 'always' : 'none',
            "allowSelectAll":       multiSelect ?  true : false,
            "selectAllMode":        'page'
        }

        gridConfig.paging = {
			"enabled" : true,
			"pageSize": 100
        }

        gridConfig.onInitialized = (e) => {
				const state = e.component?.state();
				if (!state.pageSize) {
					e.component?.pageSize(100); 
				}
		}
        
        let superOnContentReady = gridConfig.onContentReady;
        let isRowSelectionInitialized: boolean = false;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && e.component.option('selection.mode') !== 'multiple' && !isRowSelectionInitialized) {
                e.component.selectRowsByIndexes([0]);
                if (onRowSelected) {
                    let rowdata = e.component.getSelectedRowsData()[0];
                    if (rowdata) {
                        onRowSelected(rowdata);
                    }
                }
                isRowSelectionInitialized = true;
            }
            let headerFilterView = (e.component as any).getView( "headerFilterView" );
            let restoreTabIndex = null
            if ( !headerFilterView._popupContainer ) {
                headerFilterView._initializePopupContainer({});
                headerFilterView.render();
            }
            
            headerFilterView._popupContainer.on( "shown", ( f: ShownEvent ) => {
                console.info( 'colum chooser open event' );
                restoreTabIndex = removeNegativeTabIndexFromExistingModals();
            } );
            
            headerFilterView._popupContainer.on( "hidden", ( f: HiddenEvent ) => {
                console.info( 'colum chooser open event' );
                if(restoreTabIndex) {
                    restoreTabIndex();
                }
            } );

            let columnChooserView = (e.component as any).getView( "columnChooserView" );
            let restoreTabIndexForColumnChooser = null;

            if ( !columnChooserView._popupContainer ) {
                columnChooserView._initializePopupContainer({});
                columnChooserView.render();
            }
            
            columnChooserView._popupContainer.on( "shown", ( f: ShownEvent ) => {
                console.info( 'colum chooser open event' );
                restoreTabIndexForColumnChooser = removeNegativeTabIndexFromExistingModals();
            } );
            
            columnChooserView._popupContainer.on( "hidden", ( f: HiddenEvent ) => {
                console.info( 'colum chooser open event' );
                if(restoreTabIndexForColumnChooser) {
                    restoreTabIndex();
                }
            } );
        };
        if (gridDoubleClickAction || onRowSelected) {
            gridConfig.onRowClick = (e) => {
                // standard gridDoubleClick doesn't work, as we need both single & double click.
                // the only difference is whether or not we navigate to the new page
                this.currentTimer = new Date();
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex && calculateTimeDifferenceInSeconds(this.clickTimer,this.currentTimer) < 2 ) {
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !e.event.ctrlKey) {
                        gridDoubleClickAction(e.component.getSelectedRowsData());
                    }
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                    this.clickTimer = new Date();
                    setTimeout(() => {
                        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            if(onRowSelected) {
                                onRowSelected(e.data);
                            }
                        }
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            };
        }
    }

    getDefaultFindFormGridConfig (gridContainer: string, columns: TipGridColumn[], multiSelect?: boolean, gridDoubleClickAction?: Function, onRowSelected?: Function) {
        let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);
        this.updateGridConfigForFindForm(gridConfig, columns, multiSelect, gridDoubleClickAction, onRowSelected);
        
        return gridConfig;
    }

    getDefaultGridConfigWithPagination <T> (params: TipGridConfigPreparationParams, columns: TipGridColumn[], 
        multiSelect?: boolean, gridDoubleClickAction?: Function, onRowSelected?: Function, 
        exportValidation?: { messageDialogBoxService: any, lang: any, getFindFormGridComponent: () => any }): TipGridConfig<T> {
		const gridComp = new GridComponent();
        const config = gridComp.getDefaultGridConfigWithPagination(params);
        this.updateGridConfigForFindForm(config, columns, multiSelect, gridDoubleClickAction, onRowSelected);

		const superOnSelectionChanged = config.onSelectionChanged
		config.onSelectionChanged = (e) => {
			e.component.option('pager.infoText', gridComp.getGridFooterInfoText(e.selectedRowKeys.length));
			
			if (superOnSelectionChanged) {
				superOnSelectionChanged(e);
			}
		};

        // Add export validation if provided
        if (exportValidation) {
            config.onExporting = (e) => {
                console.log('Export event object:', e);
                console.log('All event properties:', Object.keys(e));
                console.log('Component export options:', e.component.option('export'));
                const gridInstance = e.component;
                const dataSource = gridInstance.getDataSource();
                const totalItems = dataSource ? dataSource.totalCount() : 0;
                const selectedRowKeys = gridInstance.getSelectedRowKeys();

                // Check for "Export All Data" with no data
                if (!e.selectedRowsOnly && totalItems === 0) {
                    const warningMessage = exportValidation.lang.NO_DATA_TO_EXPORT ||
                        "There is no data to be exported. Please adjust filters or query and try again.";
                    exportValidation.messageDialogBoxService.show(warningMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                    e.cancel = true;
                    return;
                }

                // Check for "Export Selected Rows" with no selection
                if (e.selectedRowsOnly && selectedRowKeys.length === 0) {
                    const noSelectionMessage = exportValidation.lang.NO_RECORDS_SELECTED ||
                        "No records selected. Please select at least one row or use 'Export All Data' instead.";
                    exportValidation.messageDialogBoxService.show(noSelectionMessage, new Enums().MESSAGE_DIALOG_BOX.OK);
                    e.cancel = true;
                    return;
                }

                // Set the grid component's isExporting flag
                const findFormGridComponent = exportValidation.getFindFormGridComponent();
                if (findFormGridComponent && findFormGridComponent.dataGrid) {
                    findFormGridComponent.dataGrid.isExporting = true;
                }

                // Call the standard export handler
                GridHelper.handleExporting(e, (value) => {
                    const findFormGridComponent = exportValidation.getFindFormGridComponent();
                    if (findFormGridComponent && findFormGridComponent.dataGrid) {
                        findFormGridComponent.dataGrid.isExporting = value;
                    }
                });
            };
        }

        return config;
    }

}
