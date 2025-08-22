// TODO: Fix hlog import - import $log from "hlog";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';

export class GenericRelationTabUtils {
    constructor() {

    }

    /**
    * @param  component  Realtion tab component, it contains the selectedRelationIndex, selectedRelation, relationIsScreenReadOnly, disableDeleteButton, userData, gridData, gridHelper, gridHelper
    * @param  columns  column list for the realtion tab grid
    * @param  domain  the domain of the module
    * @returns  gridConfig  default grid configuration for a realtion tab grid
    */
    static getDefaultRelationTabGridConfig<T, D, S>(component: RelationTabInterface<T, D, S>, columns: TipGridColumn[],
        domain: RelationTabDomainInterface) {
        let gridConfig = GridComponent.getGridDefaultConfig(component.gridContainer);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
         };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (component.gridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (!component.selectedRelationIndex || component.selectedRelationIndex < 0)) {
                    // TODO: Fix hlog usage - $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    component.selectedRelationIndex = 0;
                    component.selectedRelation = component.gridData[component.selectedRelationIndex];
                } else {
                    if (e.element.id !== 'approvalGroupNcTypeListGridContainer') {
                        e.component.selectRowsByIndexes([component.selectedRelationIndex]);
                    }
                }
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            if (domain.relationDataEdited == false) {
                component.selectedRelationIndex = component.gridData.indexOf(e.selectedRowsData[0]);
                component.selectedRelation = component.gridData[component.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([component.selectedRelationIndex]);
            }
            if (component.relationIsScreenReadOnly || ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != component.userData.businessUnit))) {
                component.disableDeleteButton = true;
            } else {
                component.disableDeleteButton = false;
            }
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = component.gridData.indexOf(e.data);
            if (domain.relationDataEdited == true && index != component.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = component.gridHelper.initGridStateStoring();
        gridConfig.toolbar = component.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}

