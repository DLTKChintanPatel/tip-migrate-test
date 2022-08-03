import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
export interface RelationTabInterface<T, D, S> {
    domain: D;
    relationService: S;
    userData: any;
    fromModule: string;
    selectedRelationIndex: number;
    selectedRelation: T;
    selectedRelationOriginalData: T;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation?: boolean;
    gridData: T[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<T>;
    gridContainer: string;
    gridContainerGenericName: string;
}