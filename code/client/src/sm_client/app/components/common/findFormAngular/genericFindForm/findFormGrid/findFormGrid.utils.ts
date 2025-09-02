import { HiddenEvent, ShownEvent } from "devextreme/ui/popup";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { removeNegativeTabIndexFromExistingModals } from "src/sm_client/app/utils/htmlComponentUtils";
import { calculateTimeDifferenceInSeconds } from "src/sm_client/app/utils/dateUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { Enums } from "../../../enums-angular";

export class FindFormGridUtils {
    clickTimer: Date = null,
    currentTimer: Date = null,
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

    getDefaultGridConfigWithPagination <T> (gridComp: GridComponent, params: TipGridConfigPreparationParams, 
        columns: TipGridColumn[], multiSelect?: boolean, gridDoubleClickAction?: Function, 
        onRowSelected?: Function): TipGridConfig<T> {
        const config = gridComp.getDefaultGridConfigWithPagination(params);
        this.updateGridConfigForFindForm(config, columns, multiSelect, gridDoubleClickAction, onRowSelected);

		const superOnSelectionChanged = config.onSelectionChanged
		config.onSelectionChanged = (e) => {
			e.component.option('pager.infoText', gridComp.getGridFooterInfoText(e.selectedRowKeys.length));
			
			if (superOnSelectionChanged) {
				superOnSelectionChanged(e);
			}
		};

        return config;
    }

}
